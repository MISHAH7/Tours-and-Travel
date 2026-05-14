import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import DestinationCard from "@/components/DestinationCard";
import EventCard from "@/components/EventCard";
import Footer from "@/components/Footer";
import CurrencySelector from "@/components/CurrencySelector";
import { motion } from "framer-motion";
import { ArrowRight, Wallet, Globe, Shield, Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";
import destCoast from "@/assets/dest-coast.jpg";
import destSafari from "@/assets/dest-safari.jpg";
import destMountain from "@/assets/dest-mountain.jpg";
import destNairobi from "@/assets/dest-nairobi.jpg";
import eventCultural from "@/assets/event-cultural.jpg";

const featuredDestinations = [
  { image: destSafari, title: "Maasai Mara Safari", county: "Narok County", price: 45000, rating: 4.9, category: "Safari" },
  { image: destCoast, title: "Diani Beach Paradise", county: "Kwale County", price: 35000, rating: 4.8, category: "Beach" },
  { image: destMountain, title: "Mt. Kenya Expedition", county: "Nyeri County", price: 55000, rating: 4.7, category: "Adventure" },
  { image: destNairobi, title: "Nairobi City Explorer", county: "Nairobi County", price: 15000, rating: 4.5, category: "Urban" },
];

const featuredEvents = [
  { image: eventCultural, title: "Lamu Cultural Festival 2026", date: "Nov 28 – Dec 1, 2026", location: "Lamu Old Town", county: "Lamu County", type: "Cultural Festival", attendees: 12500 },
  { image: destSafari, title: "Safari Rally Kenya", date: "Jun 19 – 22, 2026", location: "Naivasha", county: "Nakuru County", type: "Safari Rally", attendees: 45000 },
];

const Index = () => {
  return (
    <div className="min-h-screen">
      <Navbar />
      <HeroSection />

      {/* How It Works */}
      <section className="py-24 bg-background">
        <div className="container mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="text-center mb-16">
            <p className="font-body text-sm uppercase tracking-[0.2em] text-primary mb-3">How Tutalii Works</p>
            <h2 className="font-display text-4xl font-bold text-foreground">Travel Made Simple</h2>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {[
              { icon: Globe, step: "01", title: "Discover", desc: "Browse destinations and events across all 47 counties of Kenya" },
              { icon: Wallet, step: "02", title: "Save", desc: "Use Lipa Mdogomdogo to save little by little towards your dream trip" },
              { icon: Calendar, step: "03", title: "Book", desc: "Once your goal is reached, book your trip instantly with one click" },
              { icon: Shield, step: "04", title: "Travel Safe", desc: "Get real-time safety alerts for every county you visit" },
            ].map((item, i) => (
              <motion.div key={item.step} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-primary/10 mb-5">
                  <item.icon className="h-7 w-7 text-primary" />
                </div>
                <p className="font-body text-xs font-bold text-primary mb-2">{item.step}</p>
                <h3 className="font-display text-xl font-semibold text-foreground mb-2">{item.title}</h3>
                <p className="font-body text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="font-body text-sm uppercase tracking-[0.2em] text-primary mb-3">Featured Destinations</p>
              <h2 className="font-display text-4xl font-bold text-foreground">Unforgettable Experiences</h2>
            </div>
            <Link to="/destinations">
              <Button variant="ghost" className="text-primary hover:text-primary/80 font-body gap-1 hidden md:flex">
                View All <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDestinations.map((dest) => (
              <DestinationCard key={dest.title} {...dest} />
            ))}
          </div>
        </div>
      </section>

      {/* Currency Preview */}
      <section className="py-24 bg-background">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <p className="font-body text-sm uppercase tracking-[0.2em] text-primary mb-3">Multi-Currency</p>
              <h2 className="font-display text-4xl font-bold text-foreground mb-6">Pay in Your Currency</h2>
              <p className="font-body text-muted-foreground leading-relaxed mb-6">
                Whether you're paying in Kenyan Shillings, US Dollars, Euros, or East African currencies — Tutalii converts seamlessly so you always know exactly what you're paying.
              </p>
              <div className="flex gap-3 flex-wrap">
                {["🇰🇪 KSH", "🇺🇸 USD", "🇪🇺 EUR", "🇬🇧 GBP", "🇺🇬 UGX", "🇹🇿 TZS"].map((c) => (
                  <span key={c} className="font-body text-sm bg-secondary text-secondary-foreground px-4 py-2 rounded-full">{c}</span>
                ))}
              </div>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }}>
              <CurrencySelector amount={45000} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Upcoming Events */}
      <section className="py-24 bg-secondary/30">
        <div className="container mx-auto">
          <div className="flex items-end justify-between mb-12">
            <div>
              <p className="font-body text-sm uppercase tracking-[0.2em] text-primary mb-3">Upcoming Events</p>
              <h2 className="font-display text-4xl font-bold text-foreground">Don't Miss Out</h2>
            </div>
            <Link to="/events">
              <Button variant="ghost" className="text-primary hover:text-primary/80 font-body gap-1 hidden md:flex">
                All Events <ArrowRight className="h-4 w-4" />
              </Button>
            </Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {featuredEvents.map((ev) => (
              <EventCard key={ev.title} {...ev} />
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-gradient-earth text-earth-foreground">
        <div className="container mx-auto text-center">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-6">Start Your Kenyan Adventure</h2>
            <p className="font-body text-earth-foreground/70 text-lg max-w-2xl mx-auto mb-10">
              Join thousands of travelers saving towards their dream Kenyan experience with Lipa Mdogomdogo.
            </p>
            <div className="flex justify-center gap-4 flex-wrap">
              <Link to="/savings">
                <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 font-body text-base px-10 gap-2">
                  <Wallet className="h-5 w-5" /> Start Saving Today
                </Button>
              </Link>
              <Link to="/destinations">
                <Button size="lg" variant="outline" className="border-earth-foreground/30 text-earth-foreground hover:bg-earth-foreground/10 font-body text-base px-10">
                  Browse Destinations
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Index;
