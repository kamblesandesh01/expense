import { useState } from "react";
import { ChevronUp, ChevronDown, Edit2, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney } from "@/lib/money";

export interface Expense {
  id: string;
  description: string;
  amount: number;
  category: string;
  paymentMethod: string;
  date: string;
  taxApplicable: boolean;
  taxAmount: number;
  notes?: string;
}

type SortField = keyof Expense;
type SortOrder = "asc" | "desc";

interface ExpenseTableProps {
  expenses: Expense[];
  onEdit: (expense: Expense) => void;
  onDelete: (expense: Expense) => void;
  isLoading?: boolean;
}

export default function ExpenseTable({
  expenses,
  onEdit,
  onDelete,
  isLoading = false,
}: ExpenseTableProps) {
  const { currency } = useSettings();
  const [sortField, setSortField] = useState<SortField>("date");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortOrder(sortOrder === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortOrder("desc");
    }
  };

  const sortedExpenses = [...expenses].sort((a, b) => {
    const aValue = a[sortField];
    const bValue = b[sortField];

    if (typeof aValue === "string") {
      return sortOrder === "asc"
        ? aValue.localeCompare(bValue as string)
        : (bValue as string).localeCompare(aValue);
    }

    if (typeof aValue === "number") {
      return sortOrder === "asc"
        ? (aValue as number) - (bValue as number)
        : (bValue as number) - (aValue as number);
    }

    return 0;
  });

  const SortIcon = ({ field }: { field: SortField }) => {
    if (sortField !== field) {
      return <div className="h-4 w-4" />;
    }
    return sortOrder === "asc" ? (
      <ChevronUp className="h-4 w-4" />
    ) : (
      <ChevronDown className="h-4 w-4" />
    );
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="h-8 w-8 rounded-full border-4 border-border border-t-primary animate-spin mx-auto mb-3" />
          <p className="text-sm text-muted-foreground">Loading expenses...</p>
        </div>
      </div>
    );
  }

  if (expenses.length === 0) {
    return (
      <div className="flex items-center justify-center h-64 rounded-lg border border-border bg-card">
        <div className="text-center">
          <div className="h-12 w-12 rounded-full bg-muted flex items-center justify-center mx-auto mb-3">
            <svg
              className="h-6 w-6 text-muted-foreground"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m0 0h6m-6-6h6m0 0h6"
              />
            </svg>
          </div>
          <p className="text-foreground font-medium">No expenses found</p>
          <p className="text-xs text-muted-foreground">
            Add your first expense to get started
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
      {/* Desktop Table */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border bg-muted/50">
              <th className="px-6 py-3 text-left">
                <button
                  onClick={() => handleSort("date")}
                  className="flex items-center gap-2 text-xs font-semibold text-foreground hover:text-primary transition-colors"
                >
                  Date <SortIcon field="date" />
                </button>
              </th>
              <th className="px-6 py-3 text-left">
                <button
                  onClick={() => handleSort("description")}
                  className="flex items-center gap-2 text-xs font-semibold text-foreground hover:text-primary transition-colors"
                >
                  Description <SortIcon field="description" />
                </button>
              </th>
              <th className="px-6 py-3 text-left">
                <button
                  onClick={() => handleSort("category")}
                  className="flex items-center gap-2 text-xs font-semibold text-foreground hover:text-primary transition-colors"
                >
                  Category <SortIcon field="category" />
                </button>
              </th>
              <th className="px-6 py-3 text-left">
                <button
                  onClick={() => handleSort("paymentMethod")}
                  className="flex items-center gap-2 text-xs font-semibold text-foreground hover:text-primary transition-colors"
                >
                  Payment <SortIcon field="paymentMethod" />
                </button>
              </th>
              <th className="px-6 py-3 text-right">
                <button
                  onClick={() => handleSort("amount")}
                  className="flex items-center gap-2 justify-end text-xs font-semibold text-foreground hover:text-primary transition-colors ml-auto"
                >
                  Amount <SortIcon field="amount" />
                </button>
              </th>
              <th className="px-6 py-3 text-center text-xs font-semibold text-foreground">
                Tax
              </th>
              <th className="px-6 py-3 text-center">
                <span className="text-xs font-semibold text-foreground">
                  Actions
                </span>
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border">
            {sortedExpenses.map((expense) => (
              <tr
                key={expense.id}
                className="hover:bg-muted/50 transition-colors"
              >
                <td className="px-6 py-4 text-sm text-foreground whitespace-nowrap">
                  {new Date(expense.date).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                  })}
                </td>
                <td className="px-6 py-4 text-sm text-foreground">
                  <div>
                    <p className="font-medium">{expense.description}</p>
                    {expense.notes && (
                      <p className="text-xs text-muted-foreground">
                        {expense.notes}
                      </p>
                    )}
                  </div>
                </td>
                <td className="px-6 py-4 text-sm text-foreground">
                  <span className="inline-block rounded-full bg-primary/10 px-2.5 py-0.5 text-xs font-medium text-primary">
                    {expense.category}
                  </span>
                </td>
                <td className="px-6 py-4 text-sm text-muted-foreground">
                  {expense.paymentMethod}
                </td>
                <td className="px-6 py-4 text-right">
                  <p className="text-sm font-semibold text-foreground">
                    {formatMoney(expense.amount, currency)}
                  </p>
                  {expense.taxApplicable && (
                    <p className="text-xs text-muted-foreground">
                      +{formatMoney(expense.taxAmount, currency)} tax
                    </p>
                  )}
                </td>
                <td className="px-6 py-4 text-center">
                  {expense.taxApplicable ? (
                    <span className="inline-block h-2 w-2 rounded-full bg-accent" />
                  ) : (
                    <span className="text-xs text-muted-foreground">—</span>
                  )}
                </td>
                <td className="px-6 py-4 text-center">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      onClick={() => onEdit(expense)}
                      className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-muted-foreground hover:bg-muted transition-colors"
                      title="Edit"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => onDelete(expense)}
                      className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-destructive hover:bg-destructive/10 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Cards */}
      <div className="md:hidden space-y-3 p-3 sm:p-4">
        {sortedExpenses.map((expense) => (
          <div
            key={expense.id}
            className="rounded-lg border border-border bg-muted/50 p-3 sm:p-4 hover:border-primary/50 transition-colors"
          >
            <div className="flex items-start justify-between gap-3 mb-3">
              <div className="flex-1">
                <p className="font-medium text-foreground">
                  {expense.description}
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  {new Date(expense.date).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-primary">
                  {formatMoney(expense.amount, currency)}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 mb-3 text-xs">
              <span className="inline-block rounded-full bg-primary/10 px-2 py-0.5 text-primary">
                {expense.category}
              </span>
              <span className="text-muted-foreground">
                {expense.paymentMethod}
              </span>
              {expense.taxApplicable && (
                <>
                  <span className="h-1 w-1 rounded-full bg-border" />
                  <span className="text-accent font-medium">
                    Tax {formatMoney(expense.taxAmount, currency)}
                  </span>
                </>
              )}
            </div>

            {expense.notes && (
              <p className="text-xs text-muted-foreground mb-3">
                {expense.notes}
              </p>
            )}

            <div className="flex gap-2">
              <button
                onClick={() => onEdit(expense)}
                className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-border hover:bg-muted transition-colors px-3 py-2 text-xs font-medium text-foreground"
              >
                <Edit2 className="h-3.5 w-3.5" />
                Edit
              </button>
              <button
                onClick={() => onDelete(expense)}
                className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-destructive/30 bg-destructive/5 hover:bg-destructive/10 transition-colors px-3 py-2 text-xs font-medium text-destructive"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Footer Stats */}
      <div className="border-t border-border bg-muted/30 px-4 sm:px-6 py-4 grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4">
        <div>
          <p className="text-xs font-medium text-muted-foreground">Total</p>
          <p className="text-base sm:text-lg font-semibold text-foreground mt-1">
            {formatMoney(expenses.reduce((sum, e) => sum + e.amount, 0), currency)}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-muted-foreground">
            Taxable Expenses
          </p>
          <p className="text-base sm:text-lg font-semibold text-accent mt-1">
            {expenses.filter((e) => e.taxApplicable).length}
          </p>
        </div>
        <div>
          <p className="text-xs font-medium text-muted-foreground">
            Total Tax
          </p>
          <p className="text-base sm:text-lg font-semibold text-foreground mt-1">
            {formatMoney(
              expenses.reduce(
                (sum, e) => sum + (e.taxApplicable ? e.taxAmount : 0),
                0,
              ),
              currency,
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
