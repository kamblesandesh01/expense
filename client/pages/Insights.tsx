import { useState } from "react";
import {
  TrendingUp,
  Lightbulb,
  Target,
  AlertCircle,
  ArrowUp,
  ArrowDown,
  BarChart3,
  PieChart as PieChartIcon,
  Calendar,
  CheckCircle,
  Clock,
  Zap,
} from "lucide-react";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney } from "@/lib/money";

interface Insight {
  id: string;
  type: "recommendation" | "warning" | "achievement";
  title: string;
  description: string;
  potential_savings?: number;
  icon: React.ReactNode;
  priority: "high" | "medium" | "low";
}

export default function InsightsPage() {
  const { currency } = useSettings();
  const [selectedPeriod, setSelectedPeriod] = useState("month");

  const insights: Insight[] = [
    {
      id: "1",
      type: "recommendation",
      title: "Reduce Food & Dining Expenses",
      description: "Your food spending increased by 18% this month. Consider meal planning and reducing eating out.",
      potential_savings: 2500,
      icon: <Lightbulb className="h-6 w-6" />,
      priority: "high",
    },
    {
      id: "2",
      type: "warning",
      title: "Shopping Budget Exceeded",
      description: "You've exceeded your shopping budget by 35%. Review unnecessary purchases.",
      icon: <AlertCircle className="h-6 w-6" />,
      priority: "high",
    },
    {
      id: "3",
      type: "recommendation",
      title: "Consolidate Subscriptions",
      description: `You have 4 streaming services. Consider consolidating to save ${formatMoney(500, currency, { maximumFractionDigits: 0 })}/month.`,
      potential_savings: 500,
      icon: <Lightbulb className="h-6 w-6" />,
      priority: "medium",
    },
    {
      id: "4",
      type: "achievement",
      title: "Great Utilities Management",
      description: "Your utility expenses are 20% below average. Keep up the good work!",
      icon: <CheckCircle className="h-6 w-6" />,
      priority: "low",
    },
    {
      id: "5",
      type: "recommendation",
      title: "Track Entertainment Spending",
      description: "Entertainment spending increased by 40% YoY. Set a monthly limit.",
      potential_savings: 1500,
      icon: <Lightbulb className="h-6 w-6" />,
      priority: "medium",
    },
    {
      id: "6",
      type: "achievement",
      title: "Consistent Savings Goal",
      description: "You've maintained 25% savings rate for 3 consecutive months!",
      icon: <CheckCircle className="h-6 w-6" />,
      priority: "low",
    },
  ];

  const spendingData = [
    { category: "Food & Dining", amount: 8500, lastMonth: 7200, trend: "up" },
    { category: "Shopping", amount: 7200, lastMonth: 5500, trend: "up" },
    { category: "Utilities", amount: 3200, lastMonth: 3500, trend: "down" },
    { category: "Entertainment", amount: 2800, lastMonth: 2000, trend: "up" },
    { category: "Health", amount: 1500, lastMonth: 1200, trend: "up" },
    { category: "Transport", amount: 1200, lastMonth: 1100, trend: "up" },
  ];

  const recommendations = [
    {
      title: "Start an Emergency Fund",
      description: "Build 6 months of expenses as an emergency fund",
      status: "not-started",
      progress: 0,
    },
    {
      title: "Reduce Monthly Expenses",
      description: `Target: Save ${formatMoney(3000, currency, { maximumFractionDigits: 0 })} per month on food expenses`,
      status: "in-progress",
      progress: 35,
    },
    {
      title: "Build Investment Portfolio",
      description: "Start investing 20% of income in diversified portfolio",
      status: "not-started",
      progress: 0,
    },
    {
      title: "Debt Repayment Plan",
      description: "Create a plan to clear credit card debt in 12 months",
      status: "in-progress",
      progress: 60,
    },
  ];

  const metrics = [
    {
      title: "Average Daily Spend",
      value: formatMoney(485, currency, { maximumFractionDigits: 0 }),
      change: "+12%",
      trend: "up",
    },
    {
      title: "Total Savings This Month",
      value: formatMoney(12500, currency, { maximumFractionDigits: 0 }),
      change: "+8%",
      trend: "up",
    },
    {
      title: "Savings Rate",
      value: "22%",
      change: "-2%",
      trend: "down",
    },
    {
      title: "Budget Compliance",
      value: "87%",
      change: "+5%",
      trend: "up",
    },
  ];

  const getInsightColor = (type: string, priority: string) => {
    if (type === "recommendation") {
      return priority === "high"
        ? "border-blue-500/30 bg-blue-500/5"
        : "border-blue-500/20 bg-blue-500/3";
    } else if (type === "warning") {
      return "border-red-500/30 bg-red-500/5";
    } else {
      return "border-green-500/30 bg-green-500/5";
    }
  };

  const getInsightIcon = (type: string) => {
    switch (type) {
      case "recommendation":
        return "💡";
      case "warning":
        return "⚠️";
      case "achievement":
        return "🎉";
      default:
        return "📊";
    }
  };

  const totalPotentialSavings = insights
    .filter((i) => i.potential_savings)
    .reduce((sum, i) => sum + (i.potential_savings || 0), 0);

  return (
    <div className="w-full h-full overflow-y-auto bg-background">
      <div className="space-y-6 p-4 sm:p-6 md:p-8 max-w-full">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl flex items-center gap-2">
            <TrendingUp className="h-8 w-8" />
            Financial Insights
          </h2>
          <p className="text-sm text-muted-foreground md:text-base mt-1">
            AI-powered analysis and personalized recommendations
          </p>
        </div>

        {/* Period Selector */}
        <div className="flex gap-2">
          {["week", "month", "quarter", "year"].map((period) => (
            <button
              key={period}
              onClick={() => setSelectedPeriod(period)}
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors capitalize ${
                selectedPeriod === period
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              Last {period}
            </button>
          ))}
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {metrics.map((metric, idx) => (
            <div key={idx} className="rounded-lg border border-border bg-card p-4">
              <p className="text-sm text-muted-foreground mb-2">{metric.title}</p>
              <div className="flex items-end justify-between">
                <p className="text-3xl font-bold text-foreground">{metric.value}</p>
                <div
                  className={`flex items-center gap-1 text-sm font-medium ${
                    metric.trend === "up" ? "text-green-600" : "text-red-600"
                  }`}
                >
                  {metric.trend === "up" ? (
                    <ArrowUp className="h-4 w-4" />
                  ) : (
                    <ArrowDown className="h-4 w-4" />
                  )}
                  {metric.change}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Potential Savings Card */}
        {totalPotentialSavings > 0 && (
          <div className="rounded-lg border border-green-500/30 bg-green-500/5 p-4 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="rounded-lg bg-green-500/20 p-3 flex-shrink-0">
                <Zap className="h-6 w-6 text-green-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-green-600 mb-1">
                  Potential Monthly Savings
                </h3>
                <p className="text-3xl font-bold text-green-600 mb-2">
                  {formatMoney(totalPotentialSavings, currency, { maximumFractionDigits: 0 })}
                </p>
                <p className="text-sm text-green-600/80">
                  By following the recommendations below, you could save this amount monthly.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Insights & Recommendations */}
        <div>
          <h3 className="font-semibold text-foreground text-lg mb-4">
            Insights & Recommendations
          </h3>
          <div className="space-y-3">
            {insights.map((insight) => (
              <div
                key={insight.id}
                className={`rounded-lg border p-4 transition-all ${getInsightColor(
                  insight.type,
                  insight.priority
                )}`}
              >
                <div className="flex gap-4">
                  <div className="text-2xl flex-shrink-0">
                    {getInsightIcon(insight.type)}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-semibold text-foreground">
                          {insight.title}
                        </h4>
                        <p className="text-sm text-muted-foreground mt-1">
                          {insight.description}
                        </p>
                        {insight.potential_savings && (
                          <p className="text-sm text-green-600 font-medium mt-2">
                            Potential savings:{" "}
                            {formatMoney(insight.potential_savings, currency, { maximumFractionDigits: 0 })}/month
                          </p>
                        )}
                      </div>
                      <span
                        className={`px-2 py-1 rounded-full text-xs font-medium flex-shrink-0 ${
                          insight.priority === "high"
                            ? "bg-red-500/20 text-red-600"
                            : insight.priority === "medium"
                            ? "bg-yellow-500/20 text-yellow-600"
                            : "bg-blue-500/20 text-blue-600"
                        }`}
                      >
                        {insight.priority.charAt(0).toUpperCase() +
                          insight.priority.slice(1)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Spending Trends */}
        <div>
          <h3 className="font-semibold text-foreground text-lg mb-4">
            Spending Trends by Category
          </h3>
          <div className="space-y-3">
            {spendingData.map((category, idx) => {
              const change =
                ((category.amount - category.lastMonth) / category.lastMonth) *
                100;
              const isIncrease = change >= 0;

              return (
                <div
                  key={idx}
                  className="rounded-lg border border-border bg-card p-4"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-foreground">
                      {category.category}
                    </h4>
                    <span
                      className={`text-sm font-medium flex items-center gap-1 ${
                        isIncrease ? "text-red-600" : "text-green-600"
                      }`}
                    >
                      {isIncrease ? (
                        <ArrowUp className="h-4 w-4" />
                      ) : (
                        <ArrowDown className="h-4 w-4" />
                      )}
                      {Math.abs(change).toFixed(1)}%
                    </span>
                  </div>

                  <div className="grid grid-cols-2 gap-4 mb-3">
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">
                        This Month
                      </p>
                      <p className="text-lg font-bold text-foreground">
                        {formatMoney(category.amount, currency, { maximumFractionDigits: 0 })}
                      </p>
                    </div>
                    <div>
                      <p className="text-xs text-muted-foreground mb-1">
                        Last Month
                      </p>
                      <p className="text-lg font-bold text-muted-foreground">
                        {formatMoney(category.lastMonth, currency, { maximumFractionDigits: 0 })}
                      </p>
                    </div>
                  </div>

                  <div className="w-full h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        isIncrease ? "bg-red-500" : "bg-green-500"
                      }`}
                      style={{
                        width: `${Math.min(
                          (category.amount / (category.lastMonth * 1.5)) * 100,
                          100
                        )}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Financial Goals & Recommendations */}
        <div>
          <h3 className="font-semibold text-foreground text-lg mb-4">
            Financial Goals
          </h3>
          <div className="space-y-3">
            {recommendations.map((rec, idx) => (
              <div key={idx} className="rounded-lg border border-border bg-card p-4">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <h4 className="font-medium text-foreground">{rec.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {rec.description}
                    </p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-medium flex-shrink-0 ${
                      rec.status === "in-progress"
                        ? "bg-blue-500/20 text-blue-600"
                        : "bg-muted text-muted-foreground"
                    }`}
                  >
                    {rec.status === "in-progress" ? "In Progress" : "Not Started"}
                  </span>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className="h-full bg-primary transition-all"
                      style={{ width: `${rec.progress}%` }}
                    />
                  </div>
                  <span className="text-sm font-medium text-foreground min-w-fit">
                    {rec.progress}%
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Tips Section */}
        <div className="rounded-lg border border-blue-500/30 bg-blue-500/5 p-4 sm:p-6">
          <h3 className="font-semibold text-blue-600 mb-4 flex items-center gap-2">
            <Lightbulb className="h-5 w-5" />
            Money-Saving Tips
          </h3>
          <ul className="space-y-3">
            <li className="flex gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span className="text-sm text-blue-600">
                Review and cancel unused subscriptions every month
              </span>
            </li>
            <li className="flex gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span className="text-sm text-blue-600">
                Set up automatic transfers to savings account (10-20% of income)
              </span>
            </li>
            <li className="flex gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span className="text-sm text-blue-600">
                Use meal planning to reduce food expenses by 15-20%
              </span>
            </li>
            <li className="flex gap-3">
              <CheckCircle className="h-5 w-5 text-green-600 flex-shrink-0 mt-0.5" />
              <span className="text-sm text-blue-600">
                Track expenses daily to stay aware of spending patterns
              </span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
