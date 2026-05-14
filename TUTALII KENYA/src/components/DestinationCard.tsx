import { MapPin, Star } from "lucide-react";
import { motion } from "framer-motion";

interface DestinationCardProps {
  image: string;
  title: string;
  county: string;
  price: number;
  currency?: string;
  rating: number;
  category: string;
}

const DestinationCard = ({ image, title, county, price, currency = "KSH", rating, category }: DestinationCardProps) => {
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group rounded-xl overflow-hidden bg-card border border-border shadow-sm hover:shadow-xl transition-shadow duration-300"
    >
      <div className="relative h-56 overflow-hidden">
        <img src={image} alt={title} loading="lazy" width={800} height={600} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute top-3 left-3 bg-primary/90 text-primary-foreground font-body text-xs font-semibold px-3 py-1 rounded-full">
          {category}
        </div>
        <div className="absolute top-3 right-3 bg-earth/80 backdrop-blur-sm text-earth-foreground font-body text-xs font-semibold px-3 py-1 rounded-full flex items-center gap-1">
          <Star className="h-3 w-3 fill-savannah text-savannah" /> {rating}
        </div>
      </div>
      <div className="p-5">
        <h3 className="font-display text-lg font-semibold text-foreground mb-1">{title}</h3>
        <p className="font-body text-sm text-muted-foreground flex items-center gap-1 mb-3">
          <MapPin className="h-3.5 w-3.5" /> {county}
        </p>
        <div className="flex items-end justify-between">
          <div>
            <p className="font-body text-xs text-muted-foreground">From</p>
            <p className="font-display text-xl font-bold text-primary">{currency} {price.toLocaleString()}</p>
          </div>
          <button className="font-body text-sm font-semibold text-primary hover:underline">View Trip →</button>
        </div>
      </div>
    </motion.div>
  );
};

export default DestinationCard;
