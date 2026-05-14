import { Globe, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-earth text-earth-foreground">
      <div className="container mx-auto py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <Globe className="h-6 w-6 text-primary" />
              <span className="font-display text-xl font-bold">Tutalii</span>
              <span className="text-xs font-body uppercase tracking-widest text-primary">Kenya</span>
            </div>
            <p className="font-body text-sm text-earth-foreground/60 leading-relaxed">
              Making Kenyan tourism accessible, affordable, and safe for everyone.
            </p>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm mb-4">Explore</h4>
            <div className="space-y-2">
              {["Destinations", "Events", "Safety Alerts", "Trip Packages"].map((item) => (
                <p key={item} className="font-body text-sm text-earth-foreground/60 hover:text-primary cursor-pointer transition-colors">{item}</p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm mb-4">Platform</h4>
            <div className="space-y-2">
              {["Lipa Mdogomdogo", "Multi-Currency", "For Tour Operators", "For Travelers"].map((item) => (
                <p key={item} className="font-body text-sm text-earth-foreground/60 hover:text-primary cursor-pointer transition-colors">{item}</p>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-display font-semibold text-sm mb-4">Contact</h4>
            <div className="space-y-3">
              <p className="font-body text-sm text-earth-foreground/60 flex items-center gap-2"><Mail className="h-4 w-4" /> maroaemmanuel78@gmail.com</p>
              <p className="font-body text-sm text-earth-foreground/60 flex items-center gap-2"><Phone className="h-4 w-4" /> +254 711201997</p>
              <p className="font-body text-sm text-earth-foreground/60 flex items-center gap-2"><MapPin className="h-4 w-4" /> Nairobi, Kenya</p>
            </div>
          </div>
        </div>

        <div className="border-t border-earth-foreground/10 mt-12 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-body text-xs text-earth-foreground/40">© 2026 Tutalii Kenya. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
