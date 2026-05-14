import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import EventCard from "@/components/EventCard";
import { useEffect, useState } from "react";
import { Search, Calendar } from "lucide-react";
import destSafari from "@/assets/dest-safari.jpg";
import destCoast from "@/assets/dest-coast.jpg";
import destNairobi from "@/assets/dest-nairobi.jpg";
import eventCultural from "@/assets/event-cultural.jpg";
import destMountain from "@/assets/dest-mountain.jpg";
import { supabase } from "@/integrations/supabase/client";

const fallbackImages = [eventCultural, destSafari, destNairobi, destCoast, destMountain];

const seedEvents = [
  { image: eventCultural, title: "Lamu Cultural Festival 2026", date: "Nov 28 – Dec 1, 2026", location: "Lamu Old Town", county: "Lamu County", type: "Cultural Festival", attendees: 12500 },
  { image: destSafari, title: "Safari Rally Kenya 2026", date: "Jun 19 – 22, 2026", location: "Naivasha", county: "Nakuru County", type: "Safari Rally", attendees: 45000 },
  { image: destNairobi, title: "Nairobi Jazz Festival", date: "Aug 14 – 16, 2026", location: "KICC", county: "Nairobi County", type: "Concert", attendees: 8000 },
  { image: destCoast, title: "Mombasa Carnival", date: "Nov 10 – 13, 2026", location: "Mombasa CBD", county: "Mombasa County", type: "Cultural Festival", attendees: 20000 },
  { image: destMountain, title: "Mt. Kenya Marathon", date: "Jul 5, 2026", location: "Nanyuki", county: "Laikipia County", type: "Community", attendees: 3500 },
  { image: eventCultural, title: "Maralal Camel Derby", date: "Aug 28 – 30, 2026", location: "Maralal", county: "Samburu County", type: "Cultural Festival", attendees: 7000 },
];

const types = ["All", "Cultural Festival", "Safari Rally", "Concert", "Community"];

const formatRange = (s: string, e: string | null) => {
  const opt: Intl.DateTimeFormatOptions = { month: "short", day: "numeric", year: "numeric" };
  const a = new Date(s).toLocaleDateString("en-US", opt);
  if (!e) return a;
  return `${a} – ${new Date(e).toLocaleDateString("en-US", opt)}`;
};

const EventsPage = () => {
  const [search, setSearch] = useState("");
  const [type, setType] = useState("All");
  const [events, setEvents] = useState(seedEvents);

  useEffect(() => {
    supabase.from("events").select("*").eq("status", "published").order("date_start").then(({ data }) => {
      if (data && data.length > 0) {
        setEvents(data.map((e, i) => ({
          image: e.image_url || fallbackImages[i % fallbackImages.length],
          title: e.title,
          date: formatRange(e.date_start, e.date_end),
          location: e.location,
          county: e.county,
          type: e.type,
          attendees: e.attendees ?? 0,
        })));
      }
    });
  }, []);

  const filtered = events.filter(
    (e) =>
      (type === "All" || e.type === type) &&
      (e.title.toLowerCase().includes(search.toLowerCase()) || e.county.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <div className="pt-24 pb-12 bg-gradient-earth">
        <div className="container mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-primary/20 text-primary font-body text-sm px-4 py-1.5 rounded-full mb-6">
            <Calendar className="h-4 w-4" /> Events Directory
          </div>
          <h1 className="font-display text-4xl md:text-5xl font-bold text-earth-foreground mb-4">Local Events & Festivals</h1>
          <p className="font-body text-earth-foreground/70 max-w-xl mx-auto">Discover cultural festivals, rallies, concerts, and community events across Kenya</p>
        </div>
      </div>

      <div className="container mx-auto py-12">
        <div className="flex flex-col sm:flex-row gap-4 mb-10">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input type="text" placeholder="Search events..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full rounded-lg border border-input bg-background pl-10 pr-4 py-2.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary" />
          </div>
          <div className="flex gap-2 flex-wrap">
            {types.map((t) => (
              <button key={t} onClick={() => setType(t)} className={`font-body text-sm px-4 py-2 rounded-lg border transition-colors ${type === t ? "bg-primary text-primary-foreground border-primary" : "bg-background text-muted-foreground border-border hover:border-primary/50"}`}>
                {t}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filtered.map((ev) => (
            <EventCard key={ev.title} {...ev} />
          ))}
        </div>

        {filtered.length === 0 && (
          <div className="text-center py-16">
            <p className="font-body text-lg text-muted-foreground">No events found matching your criteria.</p>
          </div>
        )}
      </div>
      <Footer />
    </div>
  );
};

export default EventsPage;
