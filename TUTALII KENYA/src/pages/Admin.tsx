import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import { z } from "zod";
import { Loader2, Plus, Pencil, Trash2, CheckCircle2, Clock, ShieldCheck } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { toast } from "@/hooks/use-toast";

interface ProfileRow {
  user_id: string;
  full_name: string | null;
  phone: string | null;
  avatar_url: string | null;
  created_at: string;
  roles: string[];
}

interface EventRow {
  id: string;
  title: string;
  description: string | null;
  date_start: string;
  date_end: string | null;
  location: string;
  county: string;
  type: string;
  image_url: string | null;
  attendees: number | null;
  status: string;
}

const eventSchema = z.object({
  title: z.string().trim().min(3).max(150),
  description: z.string().trim().max(2000).optional(),
  date_start: z.string().min(1),
  date_end: z.string().optional(),
  location: z.string().trim().min(2).max(150),
  county: z.string().trim().min(2).max(100),
  type: z.string().min(1),
  image_url: z.string().trim().url().max(500).optional().or(z.literal("")),
});

const blank = { title: "", description: "", date_start: "", date_end: "", location: "", county: "", type: "Cultural Festival", image_url: "" };

const AdminPage = () => {
  const { user, isAdmin, loading } = useAuth();
  const [events, setEvents] = useState<EventRow[]>([]);
  const [open, setOpen] = useState(false);
  const [editing, setEditing] = useState<EventRow | null>(null);
  const [form, setForm] = useState(blank);
  const [busy, setBusy] = useState(false);
  const [filter, setFilter] = useState<"all" | "draft" | "published">("all");
  const [users, setUsers] = useState<ProfileRow[]>([]);

  const load = async () => {
    const { data, error } = await supabase.from("events").select("*").order("created_at", { ascending: false });
    if (error) toast({ title: "Load error", description: error.message, variant: "destructive" });
    else setEvents(data || []);
  };

  const loadUsers = async () => {
    const [{ data: profiles }, { data: roles }] = await Promise.all([
      supabase.from("profiles").select("*").order("created_at", { ascending: false }),
      supabase.from("user_roles").select("user_id, role"),
    ]);
    const rolesByUser: Record<string, string[]> = {};
    (roles || []).forEach((r: any) => {
      rolesByUser[r.user_id] = [...(rolesByUser[r.user_id] || []), r.role];
    });
    setUsers((profiles || []).map((p: any) => ({ ...p, roles: rolesByUser[p.user_id] || ["user"] })));
  };

  useEffect(() => { if (isAdmin) { load(); loadUsers(); } }, [isAdmin]);

  if (loading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="h-6 w-6 animate-spin" /></div>;
  if (!user) return <Navigate to="/auth" replace />;
  if (!isAdmin) return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="container mx-auto pt-32 pb-20 text-center">
        <ShieldCheck className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
        <h1 className="font-display text-3xl font-bold mb-2">Admin Access Required</h1>
        <p className="text-muted-foreground">Your account does not have admin privileges.</p>
      </div>
      <Footer />
    </div>
  );

  const openCreate = () => { setEditing(null); setForm(blank); setOpen(true); };
  const openEdit = (ev: EventRow) => {
    setEditing(ev);
    setForm({
      title: ev.title,
      description: ev.description ?? "",
      date_start: ev.date_start,
      date_end: ev.date_end ?? "",
      location: ev.location,
      county: ev.county,
      type: ev.type,
      image_url: ev.image_url ?? "",
    });
    setOpen(true);
  };

  const save = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = eventSchema.safeParse(form);
    if (!parsed.success) {
      toast({ title: "Invalid", description: parsed.error.issues[0].message, variant: "destructive" });
      return;
    }
    setBusy(true);
    const d = parsed.data;
    const payload = {
      title: d.title,
      description: d.description || null,
      date_start: d.date_start,
      date_end: d.date_end || null,
      location: d.location,
      county: d.county,
      type: d.type,
      image_url: d.image_url || null,
    };
    const { error } = editing
      ? await supabase.from("events").update(payload).eq("id", editing.id)
      : await supabase.from("events").insert([{ ...payload, created_by: user.id, status: "draft" }]);
    setBusy(false);
    if (error) { toast({ title: "Save failed", description: error.message, variant: "destructive" }); return; }
    toast({ title: editing ? "Updated" : "Created" });
    setOpen(false);
    load();
  };

  const setStatus = async (id: string, status: string) => {
    const { error } = await supabase.from("events").update({ status }).eq("id", id);
    if (error) toast({ title: "Failed", description: error.message, variant: "destructive" });
    else { toast({ title: status === "published" ? "Approved & Published" : "Status updated" }); load(); }
  };

  const remove = async (id: string) => {
    if (!confirm("Delete this event?")) return;
    const { error } = await supabase.from("events").delete().eq("id", id);
    if (error) toast({ title: "Delete failed", description: error.message, variant: "destructive" });
    else { toast({ title: "Deleted" }); load(); }
  };

  const visible = events.filter((e) => filter === "all" || e.status === filter);
  const stats = {
    total: events.length,
    pending: events.filter((e) => e.status === "draft").length,
    live: events.filter((e) => e.status === "published").length,
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-12 bg-gradient-earth">
        <div className="container mx-auto">
          <div className="inline-flex items-center gap-2 bg-primary/20 text-primary font-body text-sm px-4 py-1.5 rounded-full mb-4">
            <ShieldCheck className="h-4 w-4" /> Admin Console
          </div>
          <h1 className="font-display text-4xl font-bold text-earth-foreground mb-2">Events Management</h1>
          <p className="font-body text-earth-foreground/70">Review, approve, and publish events to the public site.</p>
        </div>
      </div>

      <div className="container mx-auto py-10">
        <Tabs defaultValue="events" className="w-full">
          <TabsList className="mb-6">
            <TabsTrigger value="events">Events</TabsTrigger>
            <TabsTrigger value="users">Users ({users.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="events">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <Card className="p-5"><p className="text-sm text-muted-foreground">Total Events</p><p className="font-display text-3xl font-bold">{stats.total}</p></Card>
              <Card className="p-5"><p className="text-sm text-muted-foreground">Pending Review</p><p className="font-display text-3xl font-bold text-sunset">{stats.pending}</p></Card>
              <Card className="p-5"><p className="text-sm text-muted-foreground">Published</p><p className="font-display text-3xl font-bold text-primary">{stats.live}</p></Card>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
              <div className="flex gap-2">
                {(["all", "draft", "published"] as const).map((f) => (
                  <button key={f} onClick={() => setFilter(f)}
                    className={`font-body text-sm px-4 py-2 rounded-lg border ${filter === f ? "bg-primary text-primary-foreground border-primary" : "bg-background border-border hover:border-primary/50"}`}>
                    {f === "all" ? "All" : f === "draft" ? "Pending" : "Published"}
                  </button>
                ))}
              </div>
              <Dialog open={open} onOpenChange={setOpen}>
                <DialogTrigger asChild><Button onClick={openCreate} className="gap-2"><Plus className="h-4 w-4" /> New Event</Button></DialogTrigger>
                <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
                  <DialogHeader><DialogTitle>{editing ? "Edit Event" : "Create Event"}</DialogTitle></DialogHeader>
                  <form onSubmit={save} className="space-y-3">
                    <div><Label>Title</Label><Input required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} /></div>
                    <div><Label>Description</Label><Textarea value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} /></div>
                    <div className="grid grid-cols-2 gap-3">
                      <div><Label>Start Date</Label><Input type="date" required value={form.date_start} onChange={(e) => setForm({ ...form, date_start: e.target.value })} /></div>
                      <div><Label>End Date</Label><Input type="date" value={form.date_end} onChange={(e) => setForm({ ...form, date_end: e.target.value })} /></div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div><Label>Location</Label><Input required value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} /></div>
                      <div><Label>County</Label><Input required value={form.county} onChange={(e) => setForm({ ...form, county: e.target.value })} /></div>
                    </div>
                    <div><Label>Type</Label>
                      <Select value={form.type} onValueChange={(v) => setForm({ ...form, type: v })}>
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          {["Cultural Festival", "Safari Rally", "Concert", "Community"].map((t) => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </div>
                    <div><Label>Image URL</Label><Input placeholder="https://..." value={form.image_url} onChange={(e) => setForm({ ...form, image_url: e.target.value })} /></div>
                    <Button type="submit" disabled={busy} className="w-full">{busy ? <Loader2 className="h-4 w-4 animate-spin" /> : "Save"}</Button>
                  </form>
                </DialogContent>
              </Dialog>
            </div>

            <div className="space-y-3">
              {visible.length === 0 && <p className="text-center text-muted-foreground py-12">No events to show.</p>}
              {visible.map((ev) => (
                <Card key={ev.id} className="p-4 flex flex-col sm:flex-row sm:items-center gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <Badge variant={ev.status === "published" ? "default" : "secondary"} className="capitalize">
                        {ev.status === "published" ? <CheckCircle2 className="h-3 w-3 mr-1" /> : <Clock className="h-3 w-3 mr-1" />}
                        {ev.status}
                      </Badge>
                      <Badge variant="outline">{ev.type}</Badge>
                    </div>
                    <h3 className="font-display font-semibold">{ev.title}</h3>
                    <p className="text-sm text-muted-foreground">{ev.location}, {ev.county} • {ev.date_start}{ev.date_end ? ` → ${ev.date_end}` : ""}</p>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {ev.status === "draft" ? (
                      <Button size="sm" onClick={() => setStatus(ev.id, "published")} className="gap-1"><CheckCircle2 className="h-4 w-4" /> Approve</Button>
                    ) : (
                      <Button size="sm" variant="secondary" onClick={() => setStatus(ev.id, "draft")}>Unpublish</Button>
                    )}
                    <Button size="sm" variant="outline" onClick={() => openEdit(ev)}><Pencil className="h-4 w-4" /></Button>
                    <Button size="sm" variant="destructive" onClick={() => remove(ev.id)}><Trash2 className="h-4 w-4" /></Button>
                  </div>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="users">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
              <Card className="p-5"><p className="text-sm text-muted-foreground">Total Users</p><p className="font-display text-3xl font-bold">{users.length}</p></Card>
              <Card className="p-5"><p className="text-sm text-muted-foreground">Admins</p><p className="font-display text-3xl font-bold text-primary">{users.filter(u => u.roles.includes("admin")).length}</p></Card>
              <Card className="p-5"><p className="text-sm text-muted-foreground">With Phone</p><p className="font-display text-3xl font-bold text-sunset">{users.filter(u => u.phone).length}</p></Card>
            </div>
            <Card className="overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-muted/50 text-left">
                    <tr>
                      <th className="px-4 py-3 font-semibold">Name</th>
                      <th className="px-4 py-3 font-semibold">Phone</th>
                      <th className="px-4 py-3 font-semibold">Role</th>
                      <th className="px-4 py-3 font-semibold">Joined</th>
                    </tr>
                  </thead>
                  <tbody>
                    {users.length === 0 && <tr><td colSpan={4} className="text-center text-muted-foreground py-8">No users yet.</td></tr>}
                    {users.map((u) => (
                      <tr key={u.user_id} className="border-t border-border hover:bg-muted/30">
                        <td className="px-4 py-3 font-medium">{u.full_name || "—"}</td>
                        <td className="px-4 py-3 text-muted-foreground">{u.phone || "—"}</td>
                        <td className="px-4 py-3">
                          {u.roles.map(r => <Badge key={r} variant={r === "admin" ? "default" : "secondary"} className="mr-1 capitalize">{r}</Badge>)}
                        </td>
                        <td className="px-4 py-3 text-muted-foreground">{new Date(u.created_at).toLocaleDateString()}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Card>
            <p className="text-xs text-muted-foreground mt-3">Email addresses are managed in the backend dashboard for privacy. Profile info shown here is from the public profiles table.</p>
          </TabsContent>
        </Tabs>
      </div>
      <Footer />
    </div>
  );
};

export default AdminPage;
