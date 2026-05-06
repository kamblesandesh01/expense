import { Plus, Target, TrendingUp, Zap, Calendar, Edit2, Trash2, CheckCircle } from "lucide-react";
import { useState } from "react";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney } from "@/lib/money";

interface Goal {
  id: string;
  name: string;
  description: string;
  targetAmount: number;
  currentAmount: number;
  deadline: string;
  category: string;
  icon: string;
  status: "active" | "completed" | "abandoned";
}

export default function GoalsPage() {
  const { currency } = useSettings();
  const [goals, setGoals] = useState<Goal[]>([
    {
      id: "1",
      name: "Dream Vacation",
      description: "Trip to Bali with family",
      targetAmount: 200000,
      currentAmount: 85000,
      deadline: "2025-12-31",
      category: "Travel",
      icon: "✈️",
      status: "active",
    },
    {
      id: "2",
      name: "Car Down Payment",
      description: "Save for a new car",
      targetAmount: 500000,
      currentAmount: 320000,
      deadline: "2026-06-30",
      category: "Transportation",
      icon: "🚗",
      status: "active",
    },
    {
      id: "3",
      name: "Emergency Fund",
      description: "6 months of living expenses",
      targetAmount: 300000,
      currentAmount: 250000,
      deadline: "2025-06-30",
      category: "Safety",
      icon: "🛡️",
      status: "active",
    },
    {
      id: "4",
      name: "Home Renovation",
      description: "Kitchen and bathroom upgrade",
      targetAmount: 400000,
      currentAmount: 180000,
      deadline: "2026-03-31",
      category: "Home",
      icon: "🏠",
      status: "active",
    },
  ]);

  const activeGoals = goals.filter((g) => g.status === "active");
  const completedGoals = goals.filter((g) => g.status === "completed");

  const totalTarget = activeGoals.reduce((sum, g) => sum + g.targetAmount, 0);
  const totalSaved = activeGoals.reduce((sum, g) => sum + g.currentAmount, 0);
  const overallProgress = Math.round((totalSaved / totalTarget) * 100);

  const GoalCard = ({ goal }: { goal: Goal }) => {
    const progress = Math.round((goal.currentAmount / goal.targetAmount) * 100);
    const daysLeft = Math.ceil(
      (new Date(goal.deadline).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
    );
    const monthlyNeeded = Math.ceil(
      (goal.targetAmount - goal.currentAmount) / (daysLeft > 0 ? daysLeft / 30 : 1)
    );

    return (
      <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
        {/* Header */}
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-start gap-3 flex-1">
            <div className="text-2xl">{goal.icon}</div>
            <div className="flex-1 min-w-0">
              <h3 className="text-base sm:text-lg font-semibold text-foreground">
                {goal.name}
              </h3>
              <p className="text-xs sm:text-sm text-muted-foreground mt-1">
                {goal.description}
              </p>
            </div>
          </div>
          <div className="flex gap-2 ml-2 flex-shrink-0">
            <button className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-muted-foreground hover:bg-muted transition-colors">
              <Edit2 className="h-4 w-4" />
            </button>
            <button className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-destructive hover:bg-destructive/10 transition-colors">
              <Trash2 className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-muted-foreground">
              {formatMoney(goal.currentAmount, currency, { maximumFractionDigits: 0 })} /{" "}
              {formatMoney(goal.targetAmount, currency, { maximumFractionDigits: 0 })}
            </span>
            <span className="text-xs font-semibold text-accent">
              {progress}%
            </span>
          </div>
          <div className="h-2 rounded-full bg-muted overflow-hidden">
            <div
              className="h-full bg-accent transition-all"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Details Grid */}
        <div className="grid grid-cols-3 gap-3 text-xs sm:text-sm">
          <div className="rounded-lg bg-muted/50 p-3">
            <p className="text-muted-foreground">Deadline</p>
            <p className="font-semibold text-foreground mt-1">
              {daysLeft > 0 ? `${daysLeft} days` : "Overdue"}
            </p>
          </div>
          <div className="rounded-lg bg-muted/50 p-3">
            <p className="text-muted-foreground">Monthly Target</p>
            <p className="font-semibold text-foreground mt-1">
              {formatMoney(monthlyNeeded, currency, { maximumFractionDigits: 0 })}
            </p>
          </div>
          <div className="rounded-lg bg-muted/50 p-3">
            <p className="text-muted-foreground">Category</p>
            <p className="font-semibold text-foreground mt-1">
              {goal.category}
            </p>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="w-full h-full overflow-y-auto bg-background">
      <div className="space-y-6 p-4 sm:p-6 md:p-8 max-w-full">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
              Financial Goals
            </h2>
            <p className="text-sm text-muted-foreground md:text-base">
              Track your savings goals and monitor progress
            </p>
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium transition-all hover:shadow-lg hover:opacity-90 sm:px-6 sm:py-3 flex-shrink-0">
            <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="text-sm sm:text-base">Add Goal</span>
          </button>
        </div>

        {/* Overall Progress */}
        <div className="rounded-lg border border-border bg-gradient-to-br from-primary/10 to-accent/10 p-4 sm:p-6 shadow-sm">
          <div className="flex items-start justify-between mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Overall Progress
              </p>
              <p className="text-3xl sm:text-4xl font-bold text-foreground mt-2">
                {overallProgress}%
              </p>
              <p className="text-xs sm:text-sm text-muted-foreground mt-2">
                {formatMoney(totalSaved, currency, { maximumFractionDigits: 0 })} of{" "}
                {formatMoney(totalTarget, currency, { maximumFractionDigits: 0 })}
              </p>
            </div>
            <div className="text-4xl">🎯</div>
          </div>
          <div className="h-3 rounded-full bg-muted overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-primary to-accent transition-all"
              style={{ width: `${overallProgress}%` }}
            />
          </div>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 w-full">
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Active Goals
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-foreground mt-2 sm:mt-3">
              {activeGoals.length}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              In progress
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Amount Saved
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-accent mt-2 sm:mt-3">
              {formatMoney(totalSaved, currency, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Across all goals
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Completed Goals
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-green-500 mt-2 sm:mt-3">
              {completedGoals.length}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Achievements unlocked
            </p>
          </div>
        </div>

        {/* Active Goals */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground flex items-center gap-2">
            <Target className="h-5 w-5" />
            Active Goals
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
            {activeGoals.map((goal) => (
              <GoalCard key={goal.id} goal={goal} />
            ))}
          </div>
        </div>

        {/* Goal Recommendations */}
        <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
            <Zap className="h-5 w-5 text-yellow-500" />
            Smart Recommendations
          </h3>
          <div className="space-y-3">
            {[
              {
                title: "Increase Monthly Savings",
                desc: `You're saving ${formatMoney(8500, currency, { maximumFractionDigits: 0 })}/month on average. Increasing to ${formatMoney(12000, currency, { maximumFractionDigits: 0 })} will help you reach goals faster.`,
              },
              {
                title: "Allocate Surplus to Emergency Fund",
                desc: `Your emergency fund is at 83%. Just ${formatMoney(50000, currency, { maximumFractionDigits: 0 })} more to reach 6 months of expenses.`,
              },
              {
                title: "Create a Wedding Fund",
                desc: "Based on your spending patterns, consider starting a dedicated fund for future events.",
              },
            ].map((rec, index) => (
              <div
                key={index}
                className="rounded-lg border border-border bg-muted/50 p-3 sm:p-4"
              >
                <p className="text-sm font-medium text-foreground">{rec.title}</p>
                <p className="text-xs text-muted-foreground mt-1">{rec.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
