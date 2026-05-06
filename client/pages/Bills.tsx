import { Plus, Clock, CheckCircle, AlertCircle, MoreVertical, Edit2, Trash2, Calendar } from "lucide-react";
import { useState } from "react";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney } from "@/lib/money";

interface Bill {
  id: string;
  name: string;
  amount: number;
  dueDate: string;
  frequency: "monthly" | "quarterly" | "annual" | "one-time";
  category: string;
  status: "paid" | "pending" | "overdue";
  paymentMethod: string;
  autoPayEnabled: boolean;
  notes?: string;
}

export default function BillsPage() {
  const { currency } = useSettings();
  const [bills, setBills] = useState<Bill[]>([
    {
      id: "1",
      name: "Electricity Bill",
      amount: 2500,
      dueDate: "2025-02-20",
      frequency: "monthly",
      category: "Utilities",
      status: "pending",
      paymentMethod: "Bank Transfer",
      autoPayEnabled: true,
      notes: "Average monthly consumption",
    },
    {
      id: "2",
      name: "Internet Bill",
      amount: 799,
      dueDate: "2025-02-15",
      frequency: "monthly",
      category: "Utilities",
      status: "pending",
      paymentMethod: "Credit Card",
      autoPayEnabled: true,
    },
    {
      id: "3",
      name: "Water Bill",
      amount: 450,
      dueDate: "2025-02-10",
      frequency: "monthly",
      category: "Utilities",
      status: "pending",
      paymentMethod: "Bank Transfer",
      autoPayEnabled: false,
    },
    {
      id: "4",
      name: "Car Insurance",
      amount: 5000,
      dueDate: "2025-03-05",
      frequency: "annual",
      category: "Insurance",
      status: "pending",
      paymentMethod: "Debit Card",
      autoPayEnabled: false,
    },
    {
      id: "5",
      name: "Gym Membership",
      amount: 2000,
      dueDate: "2025-02-01",
      frequency: "monthly",
      category: "Health",
      status: "paid",
      paymentMethod: "Credit Card",
      autoPayEnabled: true,
    },
    {
      id: "6",
      name: "Phone Bill",
      amount: 499,
      dueDate: "2025-01-30",
      frequency: "monthly",
      category: "Utilities",
      status: "overdue",
      paymentMethod: "Digital Wallet",
      autoPayEnabled: false,
    },
  ]);

  const pendingBills = bills.filter((b) => b.status === "pending");
  const overdueBills = bills.filter((b) => b.status === "overdue");
  const paidBills = bills.filter((b) => b.status === "paid");

  const totalPending = pendingBills.reduce((sum, b) => sum + b.amount, 0);
  const totalOverdue = overdueBills.reduce((sum, b) => sum + b.amount, 0);

  const getBillStatusIcon = (status: string) => {
    switch (status) {
      case "paid":
        return <CheckCircle className="h-5 w-5 text-accent" />;
      case "pending":
        return <Clock className="h-5 w-5 text-blue-500" />;
      case "overdue":
        return <AlertCircle className="h-5 w-5 text-destructive" />;
      default:
        return null;
    }
  };

  const getBillStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-accent/10 text-accent border-accent/30";
      case "pending":
        return "bg-blue-500/10 text-blue-600 border-blue-500/30";
      case "overdue":
        return "bg-destructive/10 text-destructive border-destructive/30";
      default:
        return "";
    }
  };

  return (
    <div className="w-full h-full overflow-y-auto bg-background">
      <div className="space-y-6 p-4 sm:p-6 md:p-8 max-w-full">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
              Bills & Payments
            </h2>
            <p className="text-sm text-muted-foreground md:text-base">
              Track and manage your recurring and one-time bills
            </p>
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium transition-all hover:shadow-lg hover:opacity-90 sm:px-6 sm:py-3 flex-shrink-0">
            <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="text-sm sm:text-base">Add Bill</span>
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 w-full">
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Bills Due This Month
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-blue-600 mt-2 sm:mt-3">
                  {formatMoney(totalPending, currency, { maximumFractionDigits: 0 })}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  {pendingBills.length} bills pending
                </p>
              </div>
              <Clock className="h-8 w-8 text-blue-500/30" />
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Overdue Bills
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-destructive mt-2 sm:mt-3">
                  {formatMoney(totalOverdue, currency, { maximumFractionDigits: 0 })}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  {overdueBills.length} bills overdue
                </p>
              </div>
              <AlertCircle className="h-8 w-8 text-destructive/30" />
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                  Paid This Month
                </p>
                <p className="text-2xl sm:text-3xl font-bold text-accent mt-2 sm:mt-3">
                  {formatMoney(
                    paidBills.reduce((sum, b) => sum + b.amount, 0),
                    currency,
                    { maximumFractionDigits: 0 },
                  )}
                </p>
                <p className="text-xs text-muted-foreground mt-2">
                  {paidBills.length} bills paid
                </p>
              </div>
              <CheckCircle className="h-8 w-8 text-accent/30" />
            </div>
          </div>
        </div>

        {/* Overdue Bills Alert */}
        {overdueBills.length > 0 && (
          <div className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 sm:p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="h-5 w-5 text-destructive flex-shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-semibold text-destructive">
                  You have {overdueBills.length} overdue bill{overdueBills.length > 1 ? 's' : ''}
                </h3>
                <p className="text-xs text-destructive/80 mt-1">
                  Please pay these bills as soon as possible to avoid late fees and penalties.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* Bills List */}
        <div className="space-y-6">
          {/* Pending Bills */}
          {pendingBills.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-blue-500" />
                Upcoming Bills ({pendingBills.length})
              </h3>
              <div className="space-y-3">
                {pendingBills
                  .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
                  .map((bill) => {
                    const daysUntilDue = Math.ceil(
                      (new Date(bill.dueDate).getTime() - new Date().getTime()) / (1000 * 60 * 60 * 24)
                    );
                    return (
                      <div
                        key={bill.id}
                        className="rounded-lg border border-border bg-card p-4 sm:p-6 hover:shadow-md transition-all"
                      >
                        <div className="flex items-start justify-between gap-4 flex-wrap">
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center gap-3 mb-2">
                              <h4 className="text-base sm:text-lg font-semibold text-foreground">
                                {bill.name}
                              </h4>
                              <span className={`text-xs font-semibold px-2 py-1 rounded-full border ${getBillStatusColor(bill.status)}`}>
                                {bill.status.charAt(0).toUpperCase() + bill.status.slice(1)}
                              </span>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs text-muted-foreground mt-3">
                              <div>
                                <p className="text-muted-foreground text-xs">Due Date</p>
                                <p className="font-semibold text-foreground mt-1">
                                  {new Date(bill.dueDate).toLocaleDateString('en-IN')}
                                </p>
                              </div>
                              <div>
                                <p className="text-muted-foreground text-xs">Days Left</p>
                                <p className="font-semibold text-foreground mt-1">
                                  {daysUntilDue} days
                                </p>
                              </div>
                              <div>
                                <p className="text-muted-foreground text-xs">Category</p>
                                <p className="font-semibold text-foreground mt-1">
                                  {bill.category}
                                </p>
                              </div>
                              <div>
                                <p className="text-muted-foreground text-xs">Auto-Pay</p>
                                <p className="font-semibold text-foreground mt-1">
                                  {bill.autoPayEnabled ? '✓ On' : '✗ Off'}
                                </p>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-start gap-2 flex-shrink-0">
                            <div className="text-right">
                              <p className="text-2xl sm:text-3xl font-bold text-foreground">
                                {formatMoney(bill.amount, currency, { maximumFractionDigits: 0 })}
                              </p>
                              <p className="text-xs text-muted-foreground mt-1">
                                {bill.frequency === 'monthly' ? 'Monthly' : bill.frequency === 'annual' ? 'Yearly' : 'One-time'}
                              </p>
                            </div>
                            <div className="flex gap-2">
                              <button className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-muted-foreground hover:bg-muted transition-colors">
                                <Edit2 className="h-4 w-4" />
                              </button>
                              <button className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-destructive hover:bg-destructive/10 transition-colors">
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          )}

          {/* Overdue Bills */}
          {overdueBills.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-destructive mb-4 flex items-center gap-2">
                <AlertCircle className="h-5 w-5" />
                Overdue ({overdueBills.length})
              </h3>
              <div className="space-y-3">
                {overdueBills.map((bill) => (
                  <div
                    key={bill.id}
                    className="rounded-lg border border-destructive/30 bg-destructive/5 p-4 sm:p-6 hover:shadow-md transition-all"
                  >
                    <div className="flex items-start justify-between gap-4 flex-wrap">
                      <div className="flex-1">
                        <h4 className="text-base sm:text-lg font-semibold text-destructive">
                          {bill.name}
                        </h4>
                        <p className="text-xs text-destructive/80 mt-2">
                          Due: {new Date(bill.dueDate).toLocaleDateString('en-IN')}
                        </p>
                      </div>
                      <button className="bg-destructive text-destructive-foreground px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition-all">
                        Pay Now
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Paid Bills */}
          {paidBills.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-foreground mb-4 flex items-center gap-2">
                <CheckCircle className="h-5 w-5 text-accent" />
                Paid This Month ({paidBills.length})
              </h3>
              <div className="space-y-3">
                {paidBills.map((bill) => (
                  <div
                    key={bill.id}
                    className="rounded-lg border border-border bg-muted/50 p-4 sm:p-6"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="text-base sm:text-lg font-semibold text-foreground">
                          {bill.name}
                        </h4>
                        <p className="text-xs text-muted-foreground mt-1">
                          {bill.paymentMethod}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-accent">
                          {formatMoney(bill.amount, currency, { maximumFractionDigits: 0 })}
                        </p>
                        <CheckCircle className="h-5 w-5 text-accent ml-auto mt-1" />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
