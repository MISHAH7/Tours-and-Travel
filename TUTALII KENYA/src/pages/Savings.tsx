import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SavingsWidget from "@/components/SavingsWidget";
import CurrencySelector from "@/components/CurrencySelector";
import { Wallet, TrendingUp, PiggyBank, Target } from "lucide-react";
import { motion } from "framer-motion";

const stats = [
  { icon: PiggyBank, value: "KSH 95,500", label: "Total Saved" },
  { icon: Target, value: "3", label: "Active Goals" },
  { icon: TrendingUp, value: "63%", label: "Avg. Progress" },
];

const SavingsPage = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-12 bg-gradient-earth">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary/20 text-primary font-body text-sm px-4 py-1.5 rounded-full mb-6">
            <Wallet className="h-4 w-4" /> Lipa Mdogomdogo
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-earth-foreground mb-4">Save Little by Little</h1>
          <p className="font-body text-earth-foreground/70 max-w-xl mx-auto">Set trip goals and contribute incrementally. When you reach your target, book instantly!</p>
        </div>
      </div>

      <div className="container mx-auto py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, i) => (
            <motion.div key={stat.label} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }} className="bg-card rounded-xl border border-border p-6 text-center">
              <stat.icon className="h-8 w-8 text-primary mx-auto mb-3" />
              <p className="font-display text-2xl font-bold text-foreground">{stat.value}</p>
              <p className="font-body text-sm text-muted-foreground mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <h2 className="font-display text-2xl font-semibold text-foreground mb-6">Your Savings Goals</h2>
            <SavingsWidget />
          </div>
          <div className="space-y-6">
            <h3 className="font-display text-lg font-semibold text-foreground">Currency Converter</h3>
            <CurrencySelector amount={45000} />
            <div className="bg-card rounded-xl border border-border p-6">
              <h4 className="font-display text-sm font-semibold text-foreground mb-3">How It Works</h4>
              <ol className="font-body text-sm text-muted-foreground space-y-3">
                <li className="flex gap-3"><span className="font-bold text-primary">1.</span> Choose a trip destination</li>
                <li className="flex gap-3"><span className="font-bold text-primary">2.</span> Set your savings target</li>
                <li className="flex gap-3"><span className="font-bold text-primary">3.</span> Contribute any amount, anytime via M-Pesa</li>
                <li className="flex gap-3"><span className="font-bold text-primary">4.</span> Reach 100% and book instantly!</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default SavingsPage;
