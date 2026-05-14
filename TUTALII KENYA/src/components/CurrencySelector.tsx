import { useState } from "react";
import { motion } from "framer-motion";
import { RefreshCw } from "lucide-react";

const currencies = [
  { code: "KSH", name: "Kenyan Shilling", symbol: "KSh", rate: 1 },
  { code: "USD", name: "US Dollar", symbol: "$", rate: 0.0065 },
  { code: "EUR", name: "Euro", symbol: "€", rate: 0.006 },
  { code: "GBP", name: "British Pound", symbol: "£", rate: 0.0051 },
  { code: "UGX", name: "Ugandan Shilling", symbol: "USh", rate: 28.5 },
  { code: "TZS", name: "Tanzanian Shilling", symbol: "TSh", rate: 19.8 },
];

interface CurrencySelectorProps {
  amount: number;
}

const CurrencySelector = ({ amount }: CurrencySelectorProps) => {
  const [selected, setSelected] = useState("KSH");

  const selectedCurrency = currencies.find((c) => c.code === selected)!;
  const converted = amount * selectedCurrency.rate;

  return (
    <div className="bg-card rounded-xl border border-border p-5">
      <div className="flex items-center justify-between mb-4">
        <h4 className="font-display text-sm font-semibold text-foreground">Multi-Currency View</h4>
        <RefreshCw className="h-4 w-4 text-muted-foreground" />
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        {currencies.map((c) => (
          <button
            key={c.code}
            onClick={() => setSelected(c.code)}
            className={`font-body text-xs px-3 py-1.5 rounded-full border transition-all ${
              selected === c.code
                ? "bg-primary text-primary-foreground border-primary"
                : "bg-background text-muted-foreground border-border hover:border-primary/50"
            }`}
          >
            {c.code}
          </button>
        ))}
      </div>
      <motion.div key={selected} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-3">
        <p className="font-body text-sm text-muted-foreground">{selectedCurrency.name}</p>
        <p className="font-display text-3xl font-bold text-foreground mt-1">
          {selectedCurrency.symbol} {converted.toLocaleString(undefined, { maximumFractionDigits: 2 })}
        </p>
        <p className="font-body text-xs text-muted-foreground mt-1">≈ KSh {amount.toLocaleString()}</p>
      </motion.div>
    </div>
  );
};

export default CurrencySelector;
