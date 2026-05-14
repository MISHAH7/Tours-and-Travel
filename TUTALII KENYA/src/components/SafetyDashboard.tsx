import { useState } from "react";
import { motion } from "framer-motion";
import { Shield, AlertTriangle, CheckCircle, Info, Search } from "lucide-react";

interface CountySafety {
  county: string;
  status: "safe" | "caution" | "alert";
  message: string;
  updated: string;
}

const safetyData: CountySafety[] = [
  { county: "Nairobi", status: "safe", message: "Normal conditions. Enjoy the city!", updated: "2 hours ago" },
  { county: "Mombasa", status: "safe", message: "All clear. Beach weather excellent.", updated: "1 hour ago" },
  { county: "Narok (Maasai Mara)", status: "safe", message: "Wildlife migration season. Follow park rules.", updated: "3 hours ago" },
  { county: "Turkana", status: "caution", message: "High temperatures expected. Carry extra water.", updated: "5 hours ago" },
  { county: "Lamu", status: "caution", message: "Travel advisory: move in groups in rural areas.", updated: "4 hours ago" },
  { county: "Garissa", status: "alert", message: "Flash flood warning in low-lying areas. Avoid river crossings.", updated: "30 min ago" },
  { county: "Nyeri (Mt. Kenya)", status: "safe", message: "Clear skies. Ideal for hiking.", updated: "2 hours ago" },
  { county: "Kisumu", status: "safe", message: "Lake Victoria region calm. Cultural events ongoing.", updated: "1 hour ago" },
  { county: "Kajiado (Amboseli)", status: "safe", message: "Mt. Kilimanjaro views clear. Park open.", updated: "3 hours ago" },
  { county: "Kwale (Diani)", status: "safe", message: "Beautiful beach conditions. Water sports safe.", updated: "1 hour ago" },
];

const statusConfig = {
  safe: { icon: CheckCircle, color: "text-safety-green", bg: "bg-safety-green/10", border: "border-safety-green/20", label: "Safe" },
  caution: { icon: Info, color: "text-safety-yellow", bg: "bg-safety-yellow/10", border: "border-safety-yellow/20", label: "Caution" },
  alert: { icon: AlertTriangle, color: "text-safety-red", bg: "bg-safety-red/10", border: "border-safety-red/20", label: "Alert" },
};

const SafetyDashboard = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "safe" | "caution" | "alert">("all");

  const filtered = safetyData.filter(
    (d) =>
      (filter === "all" || d.status === filter) &&
      d.county.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <input
            type="text"
            placeholder="Search county..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-lg border border-input bg-background pl-10 pr-4 py-2.5 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>
        <div className="flex gap-2">
          {(["all", "safe", "caution", "alert"] as const).map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`font-body text-sm px-4 py-2 rounded-lg border transition-colors capitalize ${
                filter === f
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground border-border hover:border-primary/50"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-3">
        {filtered.map((item, i) => {
          const config = statusConfig[item.status];
          const Icon = config.icon;
          return (
            <motion.div
              key={item.county}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.05 }}
              className={`flex items-center gap-4 p-4 rounded-xl border ${config.bg} ${config.border}`}
            >
              <Icon className={`h-6 w-6 shrink-0 ${config.color}`} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-0.5">
                  <h4 className="font-display font-semibold text-foreground">{item.county}</h4>
                  <span className={`font-body text-xs font-semibold px-2 py-0.5 rounded-full ${config.bg} ${config.color}`}>
                    {config.label}
                  </span>
                </div>
                <p className="font-body text-sm text-muted-foreground">{item.message}</p>
              </div>
              <p className="font-body text-xs text-muted-foreground shrink-0 hidden sm:block">{item.updated}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default SafetyDashboard;
