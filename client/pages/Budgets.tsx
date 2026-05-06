import { Plus, TrendingUp, AlertCircle, CheckCircle } from "lucide-react";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney } from "@/lib/money";

export default function BudgetsPage() {
  const { currency } = useSettings();
  // Sample budget data
  const budgets = [
    { name: "Food & Dining", limit: 5000, spent: 3450, color: "bg-red-500" },
    { name: "Transportation", limit: 2000, spent: 1850, color: "bg-blue-500" },
    { name: "Shopping", limit: 8000, spent: 7200, color: "bg-yellow-500" },
    { name: "Entertainment", limit: 3000, spent: 1500, color: "bg-green-500" },
    { name: "Utilities", limit: 2500, spent: 2100, color: "bg-purple-500" },
    { name: "Healthcare", limit: 3000, spent: 800, color: "bg-cyan-500" },
  ];

  const totalLimit = budgets.reduce((sum, b) => sum + b.limit, 0);
  const totalSpent = budgets.reduce((sum, b) => sum + b.spent, 0);
  const usagePercentage = Math.round((totalSpent / totalLimit) * 100);

  return (
    <div className="w-full h-full overflow-y-auto bg-background">
      <div className="space-y-6 p-4 sm:p-6 md:p-8 max-w-full">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
              Budgets
            </h2>
            <p className="text-sm text-muted-foreground md:text-base">
              Set and manage spending limits for your categories
            </p>
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium transition-all hover:shadow-lg hover:opacity-90 sm:px-6 sm:py-3 flex-shrink-0">
            <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="text-sm sm:text-base">Add Budget</span>
          </button>
        </div>

        {/* Overall Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 w-full">
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Total Budget Limit
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-foreground mt-2 sm:mt-3">
              {formatMoney(totalLimit, currency, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              {budgets.length} categories
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Total Spent
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-foreground mt-2 sm:mt-3">
              {formatMoney(totalSpent, currency, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              {Math.round((totalSpent / totalLimit) * 100)}% of budget
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Remaining
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-accent mt-2 sm:mt-3">
              {formatMoney(totalLimit - totalSpent, currency, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              {100 - usagePercentage}% available
            </p>
          </div>
        </div>

        {/* Budget Cards */}
        <div className="space-y-4 w-full">
          <h3 className="text-lg font-semibold text-foreground">
            Category Budgets
          </h3>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 w-full">
            {budgets.map((budget) => {
              const percentage = Math.round((budget.spent / budget.limit) * 100);
              const isOverBudget = budget.spent > budget.limit;
              const isNearLimit = percentage >= 80;

              return (
                <div
                  key={budget.name}
                  className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all"
                >
                  {/* Header */}
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`h-3 w-3 rounded-full ${budget.color}`} />
                      <h4 className="font-semibold text-foreground">
                        {budget.name}
                      </h4>
                    </div>
                    {isOverBudget ? (
                      <AlertCircle className="h-5 w-5 text-destructive" />
                    ) : isNearLimit ? (
                      <TrendingUp className="h-5 w-5 text-yellow-500" />
                    ) : (
                      <CheckCircle className="h-5 w-5 text-accent" />
                    )}
                  </div>

                  {/* Progress Bar */}
                  <div className="mb-3">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-muted-foreground">
                        {formatMoney(budget.spent, currency, { maximumFractionDigits: 0 })} /{" "}
                        {formatMoney(budget.limit, currency, { maximumFractionDigits: 0 })}
                      </span>
                      <span
                        className={`text-xs font-semibold ${
                          isOverBudget
                            ? "text-destructive"
                            : isNearLimit
                              ? "text-yellow-600"
                              : "text-accent"
                        }`}
                      >
                        {percentage}%
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-muted overflow-hidden">
                      <div
                        className={`h-full transition-all ${
                          isOverBudget
                            ? "bg-destructive"
                            : isNearLimit
                              ? "bg-yellow-500"
                              : "bg-accent"
                        }`}
                        style={{ width: `${Math.min(percentage, 100)}%` }}
                      />
                    </div>
                  </div>

                  {/* Footer */}
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>
                      {isOverBudget
                        ? `${formatMoney(budget.spent - budget.limit, currency, { maximumFractionDigits: 0 })} over`
                        : `${formatMoney(budget.limit - budget.spent, currency, { maximumFractionDigits: 0 })} left`}
                    </span>
                    <button className="text-primary hover:underline font-medium">
                      Edit
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Budget Tips */}
        <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-foreground mb-4">
            Smart Budget Tips
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                title: "Regular Review",
                description:
                  "Review your budgets weekly to stay on track and adjust limits as needed.",
              },
              {
                title: "Category Allocation",
                description:
                  "Allocate 50% to needs, 30% to wants, and 20% to savings.",
              },
              {
                title: "Alert Notifications",
                description:
                  "Get notified when you're approaching your budget limit.",
              },
              {
                title: "Seasonal Planning",
                description:
                  "Adjust budgets seasonally for categories with variable expenses.",
              },
            ].map((tip, index) => (
              <div
                key={index}
                className="rounded-lg border border-border bg-muted/50 p-3 sm:p-4"
              >
                <h4 className="text-sm font-semibold text-foreground">
                  {tip.title}
                </h4>
                <p className="text-xs text-muted-foreground mt-1">
                  {tip.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
