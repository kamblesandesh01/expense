import { BarChart, Bar, LineChart, Line, PieChart, Pie, Cell, ResponsiveContainer, XAxis, YAxis, CartesianGrid, Tooltip, Legend } from "recharts";
import { TrendingUp, TrendingDown, Calendar } from "lucide-react";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney } from "@/lib/money";

export default function AnalyticsPage() {
  const { currency } = useSettings();
  const monthlyData = [
    { month: "Jan", income: 45000, expenses: 28000, savings: 17000 },
    { month: "Feb", income: 45000, expenses: 32000, savings: 13000 },
    { month: "Mar", income: 48000, expenses: 35000, savings: 13000 },
    { month: "Apr", income: 45000, expenses: 38000, savings: 7000 },
    { month: "May", income: 50000, expenses: 40000, savings: 10000 },
    { month: "Jun", income: 52000, expenses: 45000, savings: 7000 },
  ];

  const categoryData = [
    { name: "Food & Dining", value: 22 },
    { name: "Shopping", value: 18 },
    { name: "Entertainment", value: 15 },
    { name: "Transportation", value: 12 },
    { name: "Utilities", value: 18 },
    { name: "Others", value: 15 },
  ];

  const colors = [
    "#FF6B6B",
    "#F59E0B",
    "#10B981",
    "#4F46E5",
    "#8B5CF6",
    "#EC4899",
  ];

  return (
    <div className="w-full h-full overflow-y-auto bg-background">
      <div className="space-y-6 p-4 sm:p-6 md:p-8 max-w-full">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
            Analytics
          </h2>
          <p className="text-sm text-muted-foreground md:text-base mt-1">
            Detailed insights into your spending patterns and trends
          </p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full">
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Total Income
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-foreground mt-2 sm:mt-3">
              {formatMoney(285000, currency, { maximumFractionDigits: 0 })}
            </p>
            <div className="flex items-center gap-2 mt-2">
              <TrendingUp className="h-4 w-4 text-accent" />
              <span className="text-xs text-accent font-medium">+2.5% vs last period</span>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Total Expenses
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-foreground mt-2 sm:mt-3">
              {formatMoney(218000, currency, { maximumFractionDigits: 0 })}
            </p>
            <div className="flex items-center gap-2 mt-2">
              <TrendingUp className="h-4 w-4 text-destructive" />
              <span className="text-xs text-destructive font-medium">+8.3% vs last period</span>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Total Savings
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-accent mt-2 sm:mt-3">
              {formatMoney(67000, currency, { maximumFractionDigits: 0 })}
            </p>
            <div className="flex items-center gap-2 mt-2">
              <TrendingDown className="h-4 w-4 text-destructive" />
              <span className="text-xs text-destructive font-medium">-5.2% vs last period</span>
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Savings Rate
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-accent mt-2 sm:mt-3">
              23.5%
            </p>
            <div className="flex items-center gap-2 mt-2">
              <span className="text-xs text-muted-foreground">of monthly income</span>
            </div>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 w-full">
          {/* Monthly Trend Chart */}
          <div className="lg:col-span-2 rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm">
            <h3 className="text-base sm:text-lg font-semibold text-foreground mb-6">
              Income vs Expenses
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={monthlyData} margin={{ top: 10, right: 20, left: -20, bottom: 10 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" vertical={false} />
                <XAxis
                  dataKey="month"
                  stroke="hsl(var(--muted-foreground))"
                  style={{ fontSize: "12px" }}
                />
                <YAxis stroke="hsl(var(--muted-foreground))" style={{ fontSize: "12px" }} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "hsl(var(--card))",
                    border: "1px solid hsl(var(--border))",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar dataKey="income" fill="#4F46E5" radius={[8, 8, 0, 0]} />
                <Bar dataKey="expenses" fill="#F59E0B" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>

          {/* Category Breakdown Pie */}
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm">
            <h3 className="text-base sm:text-lg font-semibold text-foreground mb-6">
              Expense Distribution
            </h3>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, value }) => `${name} ${value}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={colors[index]} />
                  ))}
                </Pie>
                <Tooltip formatter={(value) => `${value}%`} />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Detailed Analytics */}
        <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-foreground mb-6">
            Monthly Breakdown
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-foreground">Month</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-foreground">Income</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-foreground">Expenses</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-foreground">Savings</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-foreground">Rate</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {monthlyData.map((data) => {
                  const rate = Math.round((data.savings / data.income) * 100);
                  return (
                    <tr key={data.month} className="hover:bg-muted/50 transition-colors">
                      <td className="px-4 py-3 text-foreground font-medium">{data.month}</td>
                      <td className="px-4 py-3 text-right text-foreground">
                        {formatMoney(data.income, currency, { maximumFractionDigits: 0 })}
                      </td>
                      <td className="px-4 py-3 text-right text-foreground">
                        {formatMoney(data.expenses, currency, { maximumFractionDigits: 0 })}
                      </td>
                      <td className="px-4 py-3 text-right text-accent font-semibold">
                        {formatMoney(data.savings, currency, { maximumFractionDigits: 0 })}
                      </td>
                      <td className="px-4 py-3 text-right text-accent font-semibold">
                        {rate}%
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
