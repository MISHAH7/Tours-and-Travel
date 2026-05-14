import { motion } from "framer-motion";
import { ArrowRight, MapPin, Shield, Wallet } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-savannah.jpg";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-end pb-24 pt-24 overflow-hidden">
      <img
        src={heroImage}
        alt="Maasai Mara savannah at sunset"
        className="absolute inset-0 w-full h-full object-cover"
        width={1920}
        height={1080}
      />
      <div className="absolute inset-0 bg-gradient-hero" />

      <div className="container mx-auto relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <p
            className="text-sm uppercase tracking-[0.3em] mb-4 drop-shadow-lg"
            style={{
              fontFamily: "'Palatino Linotype', 'Book Antiqua', Palatino, serif",
              fontStyle: "italic",
              color: "#FFD700",
              textShadow: "0 2px 8px rgba(0,0,0,0.7), 0 0 20px rgba(255,180,0,0.4)",
              letterSpacing: "0.35em",
            }}
          >
            ✦ Discover • Save • Explore ✦
          </p>
          <h1 className="font-display text-5xl md:text-7xl font-bold text-earth-foreground leading-tight mb-6">
            <span className="text-white">Explore Kenya,{" "}</span>
            <span className="text-black">Your Way</span>
          </h1>
          <p className="font-body text-lg text-earth-foreground/80 max-w-xl mb-10 leading-relaxed">
            Save little by little with <strong>Lipa Mdogomdogo</strong>, discover local events,
            pay in your currency, and travel safe across all 47 counties.
          </p>

          <div className="flex flex-wrap gap-4 mb-16">
            <Link to="/destinations">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-body text-base px-8 gap-2">
                Explore Destinations <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
            <Link to="/savings">
              <Button size="lg" variant="outline" className="border-earth-foreground/30 text-earth-foreground hover:bg-earth-foreground/10 font-body text-base px-8">
                Start Saving
              </Button>
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[
              { icon: Wallet, title: "Lipa Mdogomdogo", desc: "Save incrementally towards your dream trip" },
              { icon: MapPin, title: "47 Counties", desc: "Events & destinations across all of Kenya" },
              { icon: Shield, title: "Travel Safe", desc: "Real-time county-level safety alerts" },
            ].map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 + i * 0.15, duration: 0.6 }}
                className="flex items-start gap-3 bg-earth-foreground/5 backdrop-blur-sm rounded-lg p-4 border border-earth-foreground/10"
              >
                <item.icon className="h-5 w-5 text-primary mt-0.5 shrink-0" />
                <div>
                  <p className="font-body font-semibold text-sm text-earth-foreground">{item.title}</p>
                  <p className="font-body text-xs text-earth-foreground/60">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;