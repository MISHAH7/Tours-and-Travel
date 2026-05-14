import { useState } from "react";
import { motion } from "framer-motion";
import { Wallet, Plus, TrendingUp, Target } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";

interface SavingsGoal {
  id: string;
  tripName: string;
  target: number;
  saved: number;
  currency: string;
  image: string;
}

const mockGoals: SavingsGoal[] = [
  { id: "1", tripName: "Maasai Mara Safari", target: 45000, saved: 28500, currency: "KSH", image: "" },
  { id: "2", tripName: "Diani Beach Getaway", target: 35000, saved: 12000, currency: "KSH", image: "" },
  { id: "3", tripName: "Mt. Kenya Expedition", target: 55000, saved: 55000, currency: "KSH", image: "" },
];

const SavingsWidget = () => {
  const [goals] = useState<SavingsGoal[]>(mockGoals);
  const [contributionAmounts, setContributionAmounts] = useState<Record<string, string>>({});

  const handleContribute = (goalId: string) => {
    const amount = contributionAmounts[goalId];
    if (amount && !isNaN(Number(amount))) {
      alert(`Contribution of KSH ${Number(amount).toLocaleString()} recorded! In a full system, this would integrate with M-Pesa.`);
      setContributionAmounts(prev => ({ ...prev, [goalId]: "" }));
    }
  };

  return (
    <div className="space-y-6">
      {goals.map((goal, i) => {
        const percentage = Math.round((goal.saved / goal.target) * 100);
        const isComplete = percentage >= 100;

        return (
          <motion.div
            key={goal.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className={`rounded-xl border p-6 ${isComplete ? "bg-accent/10 border-accent/30" : "bg-card border-border"}`}
          >
            <div className="flex items-start justify-between mb-4">
              <div>
                <h3 className="font-display text-lg font-semibold text-foreground">{goal.tripName}</h3>
                <p className="font-body text-sm text-muted-foreground mt-1">
                  {isComplete ? "🎉 Goal reached! Ready to book." : `${percentage}% saved`}
                </p>
              </div>
              {isComplete ? (
                <span className="bg-accent text-accent-foreground font-body text-xs font-semibold px-3 py-1 rounded-full">
                  Complete
                </span>
              ) : (
                <Target className="h-5 w-5 text-primary" />
              )}
            </div>

            <div className="mb-3">
              <div className="flex justify-between font-body text-sm mb-2">
                <span className="text-muted-foreground">{goal.currency} {goal.saved.toLocaleString()}</span>
                <span className="font-semibold text-foreground">{goal.currency} {goal.target.toLocaleString()}</span>
              </div>
              <Progress value={Math.min(percentage, 100)} className="h-3" />
            </div>

            {!isComplete && (
              <div className="flex gap-2 mt-4">
                <input
                  type="number"
                  placeholder="Amount (KSH)"
                  value={contributionAmounts[goal.id] || ""}
                  onChange={(e) => setContributionAmounts(prev => ({ ...prev, [goal.id]: e.target.value }))}
                  className="flex-1 rounded-lg border border-input bg-background px-3 py-2 font-body text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary"
                />
                <Button onClick={() => handleContribute(goal.id)} size="sm" className="bg-primary text-primary-foreground hover:bg-primary/90 font-body gap-1">
                  <Plus className="h-4 w-4" /> Contribute
                </Button>
              </div>
            )}

            {isComplete && (
              <Button className="w-full mt-3 bg-accent text-accent-foreground hover:bg-accent/90 font-body gap-2">
                <TrendingUp className="h-4 w-4" /> Book This Trip
              </Button>
            )}
          </motion.div>
        );
      })}

      <Button variant="outline" className="w-full border-dashed border-2 border-primary/30 text-primary hover:bg-primary/5 font-body gap-2 py-6">
        <Wallet className="h-5 w-5" /> Create New Savings Goal
      </Button>
    </div>
  );
};

export default SavingsWidget;
