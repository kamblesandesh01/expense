import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  Line,
  ComposedChart,
} from "recharts";
import { useMemo } from "react";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney, getCurrencySymbol } from "@/lib/money";

const spendingData = [
  { date: "Jan 1", spending: 2400, budget: 3000 },
  { date: "Jan 5", spending: 3210, budget: 3000 },
  { date: "Jan 10", spending: 2900, budget: 3000 },
  { date: "Jan 15", spending: 3800, budget: 3000 },
  { date: "Jan 20", spending: 3490, budget: 3000 },
  { date: "Jan 25", spending: 4300, budget: 3000 },
  { date: "Jan 31", spending: 4100, budget: 3000 },
];

const CustomTooltip = (props: any) => {
  const { active, payload } = props;
  if (active && payload && payload.length) {
    return (
      <div className="rounded-lg border border-border bg-card p-3 shadow-lg">
        <p className="text-xs font-medium text-foreground">
          {payload[0].payload.date}
        </p>
        <p className="text-sm font-semibold text-primary">
          {payload[0].payload.__formattedSpending ?? payload[0].value}
        </p>
        {payload[1] && (
          <p className="text-xs text-muted-foreground">
            Budget: {payload[0].payload.__formattedBudget ?? payload[1].value}
          </p>
        )}
      </div>
    );
  }
  return null;
};

export default function SpendingChart() {
  const { currency, dateRange } = useSettings();
  const currencySymbol = useMemo(() => getCurrencySymbol(currency), [currency]);

  const data = useMemo(() => {
    const base =
      dateRange === "today"
        ? spendingData.slice(-1)
        : dateRange === "thisWeek"
          ? spendingData.slice(-3)
          : dateRange === "thisMonth"
            ? spendingData
            : spendingData; // thisYear uses same mock series

    return base.map((row) => ({
      ...row,
      __formattedSpending: formatMoney(row.spending, currency, {
        maximumFractionDigits: 0,
      }),
      __formattedBudget: formatMoney(row.budget, currency, {
        maximumFractionDigits: 0,
      }),
    }));
  }, [currency, dateRange]);

  const highest = useMemo(() => {
    const max = data.reduce(
      (acc, row) => (row.spending > acc.spending ? row : acc),
      data[0] ?? { date: "", spending: 0, budget: 0 },
    );
    return max;
  }, [data]);

  return (
    <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm w-full">
      <div className="mb-6">
        <h3 className="text-base sm:text-lg font-semibold text-foreground">
          Spending Over Time
        </h3>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Your spending trend for the selected range
        </p>
      </div>

      <div className="w-full overflow-x-auto">
        <ResponsiveContainer width="100%" height={280} minWidth={280}>
          <ComposedChart
            data={data}
            margin={{ top: 10, right: 20, left: -20, bottom: 10 }}
          >
            <defs>
              <linearGradient id="spendingGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#4F46E5" stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              strokeDasharray="3 3"
              stroke="hsl(var(--border))"
              vertical={false}
            />

            <XAxis
              dataKey="date"
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: "11px" }}
              tick={{ fill: "hsl(var(--muted-foreground))" }}
              interval={1}
            />

            <YAxis
              stroke="hsl(var(--muted-foreground))"
              style={{ fontSize: "11px" }}
              tick={{ fill: "hsl(var(--muted-foreground))" }}
              label={{
                value: currencySymbol,
                angle: -90,
                position: "insideLeft",
                offset: 5,
                style: { fill: "hsl(var(--muted-foreground))", fontSize: "11px" },
              }}
            />

            <Tooltip content={<CustomTooltip />} />

            <Legend
              wrapperStyle={{ paddingTop: "15px", fontSize: "12px" }}
              iconType="line"
            />

            {/* Spending Area */}
            <Area
              type="monotone"
              dataKey="spending"
              name="Spending"
              stroke="#4F46E5"
              strokeWidth={2}
              fill="url(#spendingGradient)"
              dot={{
                fill: "#4F46E5",
                r: 3,
                strokeWidth: 1.5,
                stroke: "hsl(var(--card))",
              }}
              activeDot={{
                r: 5,
                strokeWidth: 1.5,
              }}
            />

            {/* Budget Line */}
            <Line
              type="monotone"
              dataKey="budget"
              name="Budget"
              stroke="#F59E0B"
              strokeWidth={2}
              strokeDasharray="5 5"
              dot={false}
              isAnimationActive={false}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>

      {/* Chart Info */}
      <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div className="rounded-lg bg-muted/50 p-3 sm:p-4">
          <p className="text-xs font-medium text-muted-foreground">
            Highest Spend
          </p>
          <p className="text-base sm:text-lg font-semibold text-foreground mt-1">
            {formatMoney(highest?.spending ?? 0, currency, { maximumFractionDigits: 0 })}
          </p>
          <p className="text-xs text-muted-foreground">{highest?.date ?? "—"}</p>
        </div>
        <div className="rounded-lg bg-muted/50 p-3 sm:p-4">
          <p className="text-xs font-medium text-muted-foreground">
            Budget Overflow
          </p>
          <p className="text-base sm:text-lg font-semibold text-destructive mt-1">
            {formatMoney(
              Math.max(0, (highest?.spending ?? 0) - (highest?.budget ?? 0)),
              currency,
              { maximumFractionDigits: 0 },
            )}
          </p>
          <p className="text-xs text-muted-foreground">+43% over</p>
        </div>
      </div>
    </div>
  );
}
