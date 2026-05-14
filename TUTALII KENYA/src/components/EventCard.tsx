import { Calendar, MapPin, Users } from "lucide-react";
import { motion } from "framer-motion";

interface EventCardProps {
  image: string;
  title: string;
  date: string;
  location: string;
  county: string;
  type: string;
  attendees?: number;
}

const typeColors: Record<string, string> = {
  "Cultural Festival": "bg-sunset text-sunset-foreground",
  "Safari Rally": "bg-savannah text-savannah-foreground",
  "Concert": "bg-ocean text-ocean-foreground",
  "Community": "bg-accent text-accent-foreground",
};

const EventCard = ({ image, title, date, location, county, type, attendees }: EventCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      className="group flex flex-col sm:flex-row rounded-xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-lg transition-all"
    >
      <div className="sm:w-48 h-40 sm:h-auto overflow-hidden shrink-0">
        <img src={image} alt={title} loading="lazy" width={800} height={600} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
      </div>
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className={`font-body text-xs font-semibold px-2.5 py-0.5 rounded-full ${typeColors[type] || "bg-muted text-muted-foreground"}`}>
              {type}
            </span>
          </div>
          <h3 className="font-display text-lg font-semibold text-foreground mb-2">{title}</h3>
          <div className="space-y-1">
            <p className="font-body text-sm text-muted-foreground flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5" /> {date}
            </p>
            <p className="font-body text-sm text-muted-foreground flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5" /> {location}, {county}
            </p>
          </div>
        </div>
        <div className="flex items-center justify-between mt-4">
          {attendees && (
            <p className="font-body text-xs text-muted-foreground flex items-center gap-1">
              <Users className="h-3.5 w-3.5" /> {attendees.toLocaleString()} interested
            </p>
          )}
          <button className="font-body text-sm font-semibold text-primary hover:underline ml-auto">
            Learn More →
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default EventCard;
