import { AlertCircle, CheckCircle, FileText, Download, Plus } from "lucide-react";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney } from "@/lib/money";

export default function TaxationPage() {
  const { currency } = useSettings();
  const taxableItems = [
    { category: "Shopping", amount: 7200, tax: 720, rate: "10%" },
    { category: "Food & Dining", amount: 3450, tax: 345, rate: "10%" },
    { category: "Healthcare", amount: 800, tax: 120, rate: "15%" },
    { category: "Entertainment", amount: 1500, tax: 150, rate: "10%" },
  ];

  const totalTaxableAmount = taxableItems.reduce((sum, item) => sum + item.amount, 0);
  const totalTaxPayable = taxableItems.reduce((sum, item) => sum + item.tax, 0);

  return (
    <div className="w-full h-full overflow-y-auto bg-background">
      <div className="space-y-6 p-4 sm:p-6 md:p-8 max-w-full">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
              Taxation
            </h2>
            <p className="text-sm text-muted-foreground md:text-base">
              Track and manage your tax-related transactions
            </p>
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium transition-all hover:shadow-lg hover:opacity-90 sm:px-6 sm:py-3 flex-shrink-0">
            <Download className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="text-sm sm:text-base">Export Report</span>
          </button>
        </div>

        {/* Key Tax Metrics */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 w-full">
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Taxable Amount
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-foreground mt-2 sm:mt-3">
              {formatMoney(totalTaxableAmount, currency, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Across {taxableItems.length} categories
            </p>
          </div>

          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Total Tax Payable
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-destructive mt-2 sm:mt-3">
              {formatMoney(totalTaxPayable, currency, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              {Math.round((totalTaxPayable / totalTaxableAmount) * 100)}% average tax rate
            </p>
          </div>

          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Tax Paid
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-accent mt-2 sm:mt-3">
              {formatMoney(totalTaxPayable * 0.8, currency, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              80% of tax liability
            </p>
          </div>

          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Tax Due
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-yellow-600 mt-2 sm:mt-3">
              {formatMoney(totalTaxPayable * 0.2, currency, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Remaining balance
            </p>
          </div>
        </div>

        {/* Tax Category Breakdown */}
        <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm">
          <h3 className="text-lg font-semibold text-foreground mb-6">
            Taxable Transactions by Category
          </h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="border-b border-border">
                <tr>
                  <th className="text-left px-4 py-3 text-xs font-semibold text-foreground">Category</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-foreground">Amount</th>
                  <th className="text-center px-4 py-3 text-xs font-semibold text-foreground">Tax Rate</th>
                  <th className="text-right px-4 py-3 text-xs font-semibold text-foreground">Tax Amount</th>
                  <th className="text-center px-4 py-3 text-xs font-semibold text-foreground">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {taxableItems.map((item) => (
                  <tr key={item.category} className="hover:bg-muted/50 transition-colors">
                    <td className="px-4 py-3 text-foreground font-medium">
                      {item.category}
                    </td>
                    <td className="px-4 py-3 text-right text-foreground">
                      {formatMoney(item.amount, currency, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="px-4 py-3 text-center text-muted-foreground">
                      {item.rate}
                    </td>
                    <td className="px-4 py-3 text-right font-semibold text-destructive">
                      {formatMoney(item.tax, currency, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="px-4 py-3 text-center">
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-accent">
                        <CheckCircle className="h-4 w-4" />
                        Recorded
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Summary Row */}
          <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
            <span className="text-sm font-semibold text-foreground">Total</span>
            <div className="flex gap-8">
              <span className="text-sm font-semibold text-foreground">
                {formatMoney(totalTaxableAmount, currency, { maximumFractionDigits: 0 })}
              </span>
              <span className="text-sm font-semibold text-destructive">
                {formatMoney(totalTaxPayable, currency, { maximumFractionDigits: 0 })}
              </span>
            </div>
          </div>
        </div>

        {/* Tax Filing Status */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 w-full">
          {/* Filing Status */}
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-foreground mb-6 flex items-center gap-2">
              <FileText className="h-5 w-5" />
              Filing Status
            </h3>
            <div className="space-y-4">
              {[
                { name: "FY 2023-24", status: "filed", date: "Jun 2024" },
                { name: "FY 2024-25", status: "pending", date: "Due: Mar 2025" },
              ].map((filing) => (
                <div
                  key={filing.name}
                  className="flex items-center justify-between p-3 rounded-lg border border-border bg-muted/50"
                >
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      {filing.name}
                    </p>
                    <p className="text-xs text-muted-foreground">{filing.date}</p>
                  </div>
                  {filing.status === "filed" ? (
                    <CheckCircle className="h-5 w-5 text-accent" />
                  ) : (
                    <AlertCircle className="h-5 w-5 text-yellow-600" />
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Tax Tips */}
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-foreground mb-6">
              Tax Optimization Tips
            </h3>
            <ul className="space-y-3">
              {[
                "Keep detailed receipts for all taxable transactions",
                "Track investments and savings for deductions",
                "File returns on time to avoid penalties",
                "Consider tax-saving schemes and instruments",
                "Maintain separate personal and business records",
                "Review tax calculations quarterly",
              ].map((tip, index) => (
                <li key={index} className="flex gap-3 text-sm">
                  <CheckCircle className="h-4 w-4 text-accent flex-shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">{tip}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
