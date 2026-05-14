import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DestinationCard from "@/components/DestinationCard";
import CurrencySelector from "@/components/CurrencySelector";
import { useState } from "react";
import { Search } from "lucide-react";
import destCoast from "@/assets/dest-coast.jpg";
import destSafari from "@/assets/dest-safari.jpg";
import destMountain from "@/assets/dest-mountain.jpg";
import destNairobi from "@/assets/dest-nairobi.jpg";
import destLamu from "@/assets/dest-lamu.jpg";
import destMalindi from "@/assets/dest-malindi.jpg";
import destAmboseli from "@/assets/dest-amboseli.jpg";
import destHellsgate from "@/assets/dest-hellsgate.jpg";

const allDestinations = [
  { image: destSafari, title: "Maasai Mara Safari", county: "Narok County", price: 45000, rating: 4.9, category: "Safari" },
  { image: destCoast, title: "Diani Beach Paradise", county: "Kwale County", price: 35000, rating: 4.8, category: "Beach" },
  { image: destMountain, title: "Mt. Kenya Expedition", county: "Nyeri County", price: 55000, rating: 4.7, category: "Adventure" },
  { image: destNairobi, title: "Nairobi City Explorer", county: "Nairobi County", price: 15000, rating: 4.5, category: "Urban" },
  { image: destLamu, title: "Lamu Island Heritage", county: "Lamu County", price: 42000, rating: 4.8, category: "Cultural" },
  { image: destMalindi, title: "Malindi Marine Park", county: "Kilifi County", price: 28000, rating: 4.6, category: "Beach" },
  { image: destAmboseli, title: "Amboseli & Kilimanjaro Views", county: "Kajiado County", price: 40000, rating: 4.9, category: "Safari" },
  { image: destHellsgate, title: "Hell's Gate Adventure", county: "Nakuru County", price: 12000, rating: 4.4, category: "Adventure" },
];

const categories = ["All", "Safari", "Beach", "Adventure", "Urban", "Cultural"];

const DestinationsPage = () => {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const filtered = allDestinations.filter(
    (d) =>
      (category === "All" || d.category === category) &&
      (d.title.toLowerCase().includes(search.toLowerCase()) || d.county.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-12 bg-gradient-earth">
        <div className="container mx-auto text-center">
          <h1 className="font-display text-4xl md:text-5xl font-bold text-earth-foreground mb-4">Discover Kenya</h1>
          <p className="font-body text-earth-foreground/70 max-w-xl mx-auto">Explore curated destinations across all 47 counties</p>
        </div>
      </div>

      <div className="container mx-auto py-12">
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search destinations or counties..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-lg border border-input bg-background pl-10 pr-4 py-2.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {categories.map((c) => (
              <button key={c} onClick={() => setCategory(c)} className={`font-body text-sm px-4 py-2 rounded-lg border transition-colors ${category === c ? "bg-primary text-primary-foreground border-primary" : "bg-background text-muted-foreground border-border hover:border-primary/50"}`}>
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 mb-12">
          {filtered.map((dest) => (
            <DestinationCard key={dest.title} {...dest} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="font-body text-lg text-muted-foreground">No destinations found. Try a different search.</p>
          </div>
        )}

        <div className="max-w-md mx-auto">
          <CurrencySelector amount={45000} />
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default DestinationsPage;
