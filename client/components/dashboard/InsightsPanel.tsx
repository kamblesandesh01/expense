import { AlertCircle, TrendingDown, Lightbulb, Award } from "lucide-react";
import { useMemo } from "react";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney } from "@/lib/money";

interface Insight {
  icon: React.ReactNode;
  type: "warning" | "tip" | "achievement";
  title: string;
  description: string;
  action?: string;
}

const typeStyles = {
  warning: {
    bg: "bg-destructive/10",
    border: "border-destructive/30",
    icon: "text-destructive",
    badge: "bg-destructive/20 text-destructive",
  },
  tip: {
    bg: "bg-primary/10",
    border: "border-primary/30",
    icon: "text-primary",
    badge: "bg-primary/20 text-primary",
  },
  achievement: {
    bg: "bg-accent/10",
    border: "border-accent/30",
    icon: "text-accent",
    badge: "bg-accent/20 text-accent",
  },
};

export default function InsightsPanel() {
  const { currency } = useSettings();

  const insights: Insight[] = useMemo(
    () => [
      {
        icon: <TrendingDown className="h-5 w-5" />,
        type: "warning",
        title: "Budget Alert",
        description: `You've exceeded your budget by ${formatMoney(1300, currency)}. Consider cutting back on shopping.`,
        action: "View Details",
      },
      {
        icon: <Lightbulb className="h-5 w-5" />,
        type: "tip",
        title: "Money Saving Tip",
        description: `You could save ${formatMoney(500, currency)}+ monthly by switching to annual subscriptions instead of monthly.`,
        action: "Explore Plans",
      },
      {
        icon: <Award className="h-5 w-5" />,
        type: "achievement",
        title: "Great Achievement!",
        description:
          "You reduced dining expenses by 25% this period compared to last period. Keep it up!",
        action: "View Progress",
      },
      {
        icon: <AlertCircle className="h-5 w-5" />,
        type: "warning",
        title: "Unusual Spending",
        description:
          "Your shopping expenses are 40% higher than usual. Is everything okay?",
        action: "Analyze",
      },
    ],
    [currency],
  );

  return (
    <div className="space-y-4 w-full">
      <div>
        <h3 className="text-base sm:text-lg font-semibold text-foreground">
          Smart Insights
        </h3>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Personalized recommendations based on your spending
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-3 sm:gap-4">
        {insights.map((insight, index) => {
          const styles = typeStyles[insight.type];
          return (
            <div
              key={index}
              className={`rounded-lg border ${styles.border} ${styles.bg} p-3 sm:p-4 transition-all hover:shadow-md`}
            >
              {/* Header */}
              <div className="flex items-start gap-2 sm:gap-3">
                <div className={`flex-shrink-0 mt-1 h-5 w-5 ${styles.icon}`}>
                  {insight.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start gap-2 flex-wrap">
                    <h4 className="text-xs sm:text-sm font-semibold text-foreground">
                      {insight.title}
                    </h4>
                    <span
                      className={`text-xs font-medium px-2 py-0.5 rounded-full flex-shrink-0 ${styles.badge}`}
                    >
                      {insight.type.charAt(0).toUpperCase() +
                        insight.type.slice(1)}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-foreground/70 mt-2 leading-relaxed">
                    {insight.description}
                  </p>
                  {insight.action && (
                    <button className="mt-3 text-xs font-semibold text-primary hover:underline transition-colors">
                      {insight.action} →
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Tips */}
      <div className="rounded-lg border border-border bg-card p-3 sm:p-4 mt-4 sm:mt-6">
        <h4 className="text-xs sm:text-sm font-semibold text-foreground mb-3">
          Quick Tips for Better Budgeting
        </h4>
        <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
          <li className="flex gap-2">
            <span className="text-primary font-bold flex-shrink-0">•</span>
            <span>Track variable expenses like groceries to identify patterns</span>
          </li>
          <li className="flex gap-2">
            <span className="text-primary font-bold flex-shrink-0">•</span>
            <span>Set category limits to keep spending under control</span>
          </li>
          <li className="flex gap-2">
            <span className="text-primary font-bold flex-shrink-0">•</span>
            <span>Review subscriptions monthly to cancel unused services</span>
          </li>
          <li className="flex gap-2">
            <span className="text-primary font-bold flex-shrink-0">•</span>
            <span>Plan large purchases in advance to manage cash flow</span>
          </li>
        </ul>
      </div>
    </div>
  );
}
