import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X, Globe, ShieldCheck, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/hooks/useAuth";
import { supabase } from "@/integrations/supabase/client";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/destinations", label: "Destinations" },
  { to: "/savings", label: "Lipa Mdogomdogo" },
  { to: "/events", label: "Events" },
  { to: "/safety", label: "Safety Alerts" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user, isAdmin } = useAuth();
  const isHome = location.pathname === "/";

  const signOut = async () => {
    await supabase.auth.signOut();
    navigate("/");
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${isHome ? "bg-earth/80 backdrop-blur-md" : "bg-earth shadow-lg"}`}>
      <div className="container mx-auto flex items-center justify-between py-4">
        <Link to="/" className="flex items-center gap-2">
          <Globe className="h-7 w-7 text-primary" />
          <span className="font-display text-2xl font-bold text-earth-foreground">Tutalii</span>
          <span className="text-xs font-body uppercase tracking-widest text-primary">Kenya</span>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className={`font-body text-sm tracking-wide transition-colors hover:text-primary ${
                location.pathname === link.to ? "text-primary font-semibold" : "text-earth-foreground/80"
              }`}
            >
              {link.label}
            </Link>
          ))}
          {isAdmin && (
            <Link to="/admin" className={`font-body text-sm flex items-center gap-1 transition-colors hover:text-primary ${location.pathname === "/admin" ? "text-primary font-semibold" : "text-earth-foreground/80"}`}>
              <ShieldCheck className="h-4 w-4" /> Admin
            </Link>
          )}
          {user ? (
            <Button variant="default" size="sm" onClick={signOut} className="bg-primary text-primary-foreground hover:bg-primary/90 font-body gap-1">
              <LogOut className="h-4 w-4" /> Sign Out
            </Button>
          ) : (
            <Link to="/auth">
              <Button variant="default" size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 font-body">Sign In</Button>
            </Link>
          )}
        </div>

        <button className="md:hidden text-earth-foreground" onClick={() => setOpen(!open)}>
          {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {open && (
        <div className="md:hidden bg-earth border-t border-earth-foreground/10 pb-4">
          {navLinks.map((link) => (
            <Link key={link.to} to={link.to} onClick={() => setOpen(false)}
              className="block px-6 py-3 font-body text-sm text-earth-foreground/80 hover:text-primary transition-colors">
              {link.label}
            </Link>
          ))}
          {isAdmin && (
            <Link to="/admin" onClick={() => setOpen(false)} className="block px-6 py-3 font-body text-sm text-earth-foreground/80 hover:text-primary">
              Admin Console
            </Link>
          )}
          <div className="px-6 pt-2">
            {user ? (
              <Button size="sm" onClick={signOut} className="w-full bg-primary text-primary-foreground font-body">Sign Out</Button>
            ) : (
              <Link to="/auth" onClick={() => setOpen(false)}>
                <Button size="sm" className="w-full bg-primary text-primary-foreground font-body">Sign In</Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
