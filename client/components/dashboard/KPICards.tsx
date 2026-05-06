import { TrendingUp, TrendingDown } from "lucide-react";
import { useMemo } from "react";
import { useExpenses } from "@/hooks/useExpenses";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney } from "@/lib/money";
import { endOfDay, startOfDay, startOfMonth, startOfWeek, startOfYear } from "date-fns";

interface KPICard {
  label: string;
  value: string | number;
  unit?: string;
  percentage?: number;
  trend?: "up" | "down" | "neutral";
  trendValue?: number;
  color: string;
}

function getDateRangeBounds(range: "today" | "thisWeek" | "thisMonth" | "thisYear") {
  const now = new Date();
  switch (range) {
    case "today":
      return { from: startOfDay(now), to: endOfDay(now) };
    case "thisWeek":
      return { from: startOfWeek(now, { weekStartsOn: 1 }), to: endOfDay(now) };
    case "thisMonth":
      return { from: startOfMonth(now), to: endOfDay(now) };
    case "thisYear":
      return { from: startOfYear(now), to: endOfDay(now) };
  }
}

interface CircularProgressProps {
  value: number;
  color: string;
}

function CircularProgress({ value, color }: CircularProgressProps) {
  const circumference = 2 * Math.PI * 45;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center w-full h-full min-h-24 sm:min-h-32">
      <svg
        className="w-full h-full max-w-[120px] sm:max-w-[160px] transform -rotate-90"
        viewBox="0 0 120 120"
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Background circle */}
        <circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke="currentColor"
          strokeWidth="8"
          className="text-muted opacity-20"
        />
        {/* Progress circle */}
        <circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke={color}
          strokeWidth="8"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          strokeLinecap="round"
          className="transition-all duration-500"
        />
      </svg>
      <div className="absolute text-center flex flex-col items-center justify-center">
        <p className="text-xl sm:text-2xl font-bold text-foreground">{value}%</p>
      </div>
    </div>
  );
}

export default function KPICards() {
  const { currency, dateRange } = useSettings();
  const { data: expenses = [] } = useExpenses();

  const { from, to } = useMemo(
    () => getDateRangeBounds(dateRange),
    [dateRange],
  );

  const filtered = useMemo(() => {
    return expenses.filter((e) => {
      const d = new Date(e.date);
      return d >= from && d <= to;
    });
  }, [expenses, from, to]);

  const total = useMemo(
    () => filtered.reduce((sum, e) => sum + e.amount, 0),
    [filtered],
  );

  const avg = useMemo(
    () => (filtered.length ? total / filtered.length : 0),
    [filtered.length, total],
  );

  // Mock budget system (no backend budget model yet)
  const budget = 20000;
  const usagePct = budget > 0 ? Math.min(100, Math.round((total / budget) * 100)) : 0;
  const remaining = Math.max(0, budget - total);

  const kpiData: KPICard[] = [
    {
      label: "Total Expenses",
      value: formatMoney(total, currency),
      percentage: Math.min(100, Math.round((total / budget) * 100) || 0),
      trend: "neutral",
      color: "#FF5252",
    },
    {
      label: "Average Expense",
      value: formatMoney(avg, currency),
      percentage: Math.min(100, Math.round((avg / 2000) * 100) || 0),
      trend: "neutral",
      color: "#00E676",
    },
    {
      label: "Budget Usage",
      value: `${usagePct}%`,
      percentage: usagePct,
      trend: usagePct >= 85 ? "up" : "neutral",
      trendValue: usagePct >= 85 ? usagePct - 85 : undefined,
      color: "#FF9100",
    },
  ];

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 w-full">
      {kpiData.map((kpi) => (
        <div
          key={kpi.label}
          className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all"
        >
          {/* Header */}
          <div className="flex items-start justify-between mb-4 sm:mb-6">
            <div className="flex-1">
              <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground truncate">
                {kpi.label}
              </p>
              <p className="text-2xl sm:text-3xl font-bold text-foreground mt-1 sm:mt-2">
                {kpi.value}
              </p>
            </div>
            {kpi.trend && kpi.trendValue && (
              <div
                className={`flex items-center gap-1 px-2 py-1 rounded-lg flex-shrink-0 ml-2 ${
                  kpi.trend === "up"
                    ? "bg-accent/10"
                    : kpi.trend === "down"
                      ? "bg-destructive/10"
                      : "bg-muted/10"
                }`}
              >
                {kpi.trend === "up" ? (
                  <TrendingUp className="h-3 w-3 sm:h-4 sm:w-4 text-accent" />
                ) : kpi.trend === "down" ? (
                  <TrendingDown className="h-3 w-3 sm:h-4 sm:w-4 text-destructive" />
                ) : null}
                <span
                  className={`text-xs font-semibold ${
                    kpi.trend === "up"
                      ? "text-accent"
                      : kpi.trend === "down"
                        ? "text-destructive"
                        : "text-muted-foreground"
                  }`}
                >
                  {kpi.trend === "up" ? "+" : ""}
                  {kpi.trendValue}%
                </span>
              </div>
            )}
          </div>

          {/* Circular Progress */}
          <div className="flex justify-center my-4">
            <div className="w-24 h-24 sm:w-32 sm:h-32">
              <CircularProgress
                value={kpi.percentage || 0}
                color={kpi.color}
              />
            </div>
          </div>

          {/* Footer */}
          <div className="mt-4 pt-4 border-t border-border">
            <p className="text-xs text-muted-foreground text-center">
              {kpi.label === "Budget Usage"
                ? `${formatMoney(remaining, currency)} remaining`
                : `vs last month`}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
}
