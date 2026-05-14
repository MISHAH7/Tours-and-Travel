import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { z } from "zod";
import { Globe, Loader2, Shield, Smartphone } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { lovable } from "@/integrations/lovable/index";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { toast } from "@/hooks/use-toast";

const signUpSchema = z.object({
  fullName: z.string().trim().min(2, "Name too short").max(100),
  email: z.string().trim().email("Invalid email").max(255),
  phone: z.string().trim().regex(/^\+?[0-9]{9,15}$/, "Use international format e.g. +254712345678"),
  password: z.string().min(8, "At least 8 characters").max(72),
});

const signInSchema = z.object({
  identifier: z.string().trim().min(3, "Required").max(255),
  password: z.string().min(1, "Required").max(72),
});


const isPhone = (s: string) => /^\+?[0-9]{9,15}$/.test(s.replace(/\s/g, ""));

type MfaState = { factorId: string; challengeId: string; qr?: string; secret?: string } | null;

const AuthPage = () => {
  const navigate = useNavigate();
  const [tab, setTab] = useState<"signin" | "signup">("signin");
  const [busy, setBusy] = useState(false);

  // forms
  const [signInData, setSignInData] = useState({ identifier: "", password: "" });
  const [signUpData, setSignUpData] = useState({ fullName: "", email: "", phone: "", password: "" });

  // MFA
  const [mfa, setMfa] = useState<MfaState>(null);
  const [mfaCode, setMfaCode] = useState("");
  const [mfaMode, setMfaMode] = useState<"verify" | "enroll">("verify");

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session && !mfa) navigate("/");
    });
  }, [navigate, mfa]);

  const handleSignUp = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = signUpSchema.safeParse(signUpData);
    if (!parsed.success) {
      toast({ title: "Invalid input", description: parsed.error.issues[0].message, variant: "destructive" });
      return;
    }
    setBusy(true);
    const { data, error } = await supabase.auth.signUp({
      email: parsed.data.email,
      password: parsed.data.password,
      options: {
        emailRedirectTo: `${window.location.origin}/`,
        data: { full_name: parsed.data.fullName },
      },
    });
    if (error) {
      setBusy(false);
      toast({ title: "Sign up failed", description: error.message, variant: "destructive" });
      return;
    }
    if (data.user) {
      await supabase.from("profiles").update({ phone: parsed.data.phone, full_name: parsed.data.fullName }).eq("user_id", data.user.id);
    }
    toast({ title: "Account created", description: "Now set up two-step authentication." });
    await beginEnroll();
    setBusy(false);
  };

  const handleSignIn = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = signInSchema.safeParse(signInData);
    if (!parsed.success) {
      toast({ title: "Invalid input", description: parsed.error.issues[0].message, variant: "destructive" });
      return;
    }
    setBusy(true);
    let email = parsed.data.identifier;
    if (isPhone(email)) {
      const phone = email.replace(/\s/g, "");
      const { data: foundEmail, error: lookupErr } = await supabase.rpc("get_email_by_phone", { _phone: phone });
      if (lookupErr || !foundEmail) {
        setBusy(false);
        toast({ title: "Sign in failed", description: "No account found for that phone number.", variant: "destructive" });
        return;
      }
      email = foundEmail;
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password: parsed.data.password });
    if (error) {
      setBusy(false);
      toast({ title: "Sign in failed", description: error.message, variant: "destructive" });
      return;
    }
    // Check if MFA challenge is required
    const { data: aal } = await supabase.auth.mfa.getAuthenticatorAssuranceLevel();
    if (aal?.nextLevel === "aal2" && aal.nextLevel !== aal.currentLevel) {
      const { data: factors } = await supabase.auth.mfa.listFactors();
      const totp = factors?.totp?.[0];
      if (totp) {
        const { data: ch, error: chErr } = await supabase.auth.mfa.challenge({ factorId: totp.id });
        if (chErr || !ch) {
          setBusy(false);
          toast({ title: "MFA error", description: chErr?.message ?? "Could not start challenge", variant: "destructive" });
          return;
        }
        setMfaMode("verify");
        setMfa({ factorId: totp.id, challengeId: ch.id });
        setBusy(false);
        return;
      }
    }
    setBusy(false);
    navigate("/");
  };

  const beginEnroll = async () => {
    const { data, error } = await supabase.auth.mfa.enroll({ factorType: "totp" });
    if (error || !data) {
      toast({ title: "Enroll error", description: error?.message ?? "Failed", variant: "destructive" });
      return;
    }
    setMfaMode("enroll");
    setMfa({ factorId: data.id, challengeId: "", qr: data.totp.qr_code, secret: data.totp.secret });
  };

  const verifyMfa = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!mfa) return;
    setBusy(true);
    let challengeId = mfa.challengeId;
    if (mfaMode === "enroll") {
      const { data: ch, error: chErr } = await supabase.auth.mfa.challenge({ factorId: mfa.factorId });
      if (chErr || !ch) {
        setBusy(false);
        toast({ title: "Challenge failed", description: chErr?.message ?? "Failed", variant: "destructive" });
        return;
      }
      challengeId = ch.id;
    }
    const { error } = await supabase.auth.mfa.verify({ factorId: mfa.factorId, challengeId, code: mfaCode });
    setBusy(false);
    if (error) {
      toast({ title: "Invalid code", description: error.message, variant: "destructive" });
      return;
    }
    toast({ title: "Verified", description: "Welcome to Tutalii!" });
    setMfa(null);
    navigate("/");
  };

  const handleGoogle = async () => {
    setBusy(true);
    const result = await lovable.auth.signInWithOAuth("google", {
      redirect_uri: window.location.origin,
    });
    if (result.error) {
      setBusy(false);
      toast({ title: "Google sign-in failed", description: result.error.message ?? "Please try again", variant: "destructive" });
      return;
    }
    if (result.redirected) return;
    setBusy(false);
    navigate("/");
  };

  if (mfa) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-earth p-4">
        <Card className="w-full max-w-md p-8">
          <div className="flex items-center gap-2 mb-6">
            <Shield className="h-6 w-6 text-primary" />
            <h1 className="font-display text-2xl font-bold">Two-Step Verification</h1>
          </div>
          {mfaMode === "enroll" && mfa.qr && (
            <div className="mb-6 text-center">
              <p className="font-body text-sm text-muted-foreground mb-3">
                Scan this QR with Google Authenticator, Authy, or 1Password.
              </p>
              <div dangerouslySetInnerHTML={{ __html: mfa.qr }} className="inline-block bg-white p-3 rounded-lg" />
              <p className="font-body text-xs text-muted-foreground mt-3 break-all">
                Or enter manually: <span className="font-mono">{mfa.secret}</span>
              </p>
            </div>
          )}
          <form onSubmit={verifyMfa} className="space-y-4">
            <Label className="font-body">Enter the 6-digit code</Label>
            <InputOTP maxLength={6} value={mfaCode} onChange={setMfaCode}>
              <InputOTPGroup>
                {[0, 1, 2, 3, 4, 5].map((i) => <InputOTPSlot key={i} index={i} />)}
              </InputOTPGroup>
            </InputOTP>
            <Button type="submit" disabled={busy || mfaCode.length !== 6} className="w-full">
              {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Verify"}
            </Button>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-earth p-4">
      <Card className="w-full max-w-md p-8">
        <Link to="/" className="flex items-center gap-2 mb-6 justify-center">
          <Globe className="h-7 w-7 text-primary" />
          <span className="font-display text-2xl font-bold">Tutalii</span>
        </Link>

        <Tabs value={tab} onValueChange={(v) => setTab(v as "signin" | "signup")}>
          <TabsList className="grid grid-cols-2 w-full mb-6">
            <TabsTrigger value="signin">Sign In</TabsTrigger>
            <TabsTrigger value="signup">Sign Up</TabsTrigger>
          </TabsList>

          <TabsContent value="signin">
            <form onSubmit={handleSignIn} className="space-y-4">
              <div>
                <Label>Email or Phone</Label>
                <Input
                  required
                  placeholder="you@example.com or +254712345678"
                  value={signInData.identifier}
                  onChange={(e) => setSignInData({ ...signInData, identifier: e.target.value })}
                />
                <p className="text-xs text-muted-foreground mt-1">Sign in with the email or phone number you registered.</p>
              </div>
              <div>
                <Label>Password</Label>
                <Input type="password" required value={signInData.password}
                  onChange={(e) => setSignInData({ ...signInData, password: e.target.value })} />
              </div>
              <Button type="submit" disabled={busy} className="w-full">
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Sign In"}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="signup">
            <form onSubmit={handleSignUp} className="space-y-4">
              <div>
                <Label>Full Name</Label>
                <Input required value={signUpData.fullName}
                  onChange={(e) => setSignUpData({ ...signUpData, fullName: e.target.value })} />
              </div>
              <div>
                <Label>Email</Label>
                <Input type="email" required value={signUpData.email}
                  onChange={(e) => setSignUpData({ ...signUpData, email: e.target.value })} />
              </div>
              <div>
                <Label className="flex items-center gap-1.5"><Smartphone className="h-3.5 w-3.5" /> Phone Number</Label>
                <Input placeholder="+254712345678" required value={signUpData.phone}
                  onChange={(e) => setSignUpData({ ...signUpData, phone: e.target.value })} />
              </div>
              <div>
                <Label>Password</Label>
                <Input type="password" required value={signUpData.password}
                  onChange={(e) => setSignUpData({ ...signUpData, password: e.target.value })} />
                <p className="text-xs text-muted-foreground mt-1">At least 8 characters. Two-step authentication required next.</p>
              </div>
              <Button type="submit" disabled={busy} className="w-full">
                {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Create Account"}
              </Button>
            </form>
          </TabsContent>
        </Tabs>

        <div className="mt-6">
          <div className="relative my-4">
            <div className="absolute inset-0 flex items-center"><span className="w-full border-t" /></div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground">Or</span>
            </div>
          </div>
          <Button variant="outline" className="w-full" onClick={handleGoogle}>Continue with Google</Button>
        </div>
      </Card>
    </div>
  );
};

export default AuthPage;
