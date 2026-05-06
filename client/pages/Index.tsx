import KPICards from "@/components/dashboard/KPICards";
import SpendingChart from "@/components/dashboard/SpendingChart";
import CategoryTreemap from "@/components/dashboard/CategoryTreemap";
import InsightsPanel from "@/components/dashboard/InsightsPanel";

export default function Index() {
  return (
    <div className="w-full h-full overflow-y-auto bg-background">
      <div className="space-y-6 p-4 sm:p-6 md:p-8 max-w-full">
        {/* Welcome Section */}
        <div className="flex flex-col gap-1">
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
            Welcome back, Alex
          </h2>
          <p className="text-sm text-muted-foreground md:text-base">
            Here's your financial insights for this month
          </p>
        </div>

        {/* KPI Cards - Top Metrics */}
        <section className="w-full">
          <KPICards />
        </section>

        {/* Charts Section - Responsive Grid */}
        <div className="grid gap-6 grid-cols-1 lg:grid-cols-3 w-full">
          {/* Spending Over Time Chart */}
          <div className="lg:col-span-2 w-full">
            <SpendingChart />
          </div>

          {/* Insights Panel */}
          <div className="w-full">
            <InsightsPanel />
          </div>
        </div>

        {/* Category Treemap */}
        <section className="w-full">
          <CategoryTreemap />
        </section>
      </div>
    </div>
  );
}
