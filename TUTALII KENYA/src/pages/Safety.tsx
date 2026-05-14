import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SafetyDashboard from "@/components/SafetyDashboard";
import { Shield } from "lucide-react";

const SafetyPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-12 bg-gradient-earth">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-safety-green/20 text-safety-green font-body text-sm px-4 py-1.5 rounded-full mb-6">
            <Shield className="h-4 w-4" /> Safety Dashboard
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-earth-foreground mb-4">Travel Safely in Kenya</h1>
          <p className="font-body text-earth-foreground/70 max-w-xl mx-auto">Real-time county-level safety advisories to keep you informed before and during your trip</p>
        </div>
      </div>

      <div className="container mx-auto py-12 max-w-4xl">
        <SafetyDashboard />
      </div>
      <Footer />
    </div>
  );
};

export default SafetyPage;
