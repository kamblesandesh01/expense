import { useState, useEffect } from "react";
import { X, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney, getCurrencySymbol } from "@/lib/money";

export interface ExpenseData {
  id?: string;
  description: string;
  amount: number;
  category: string;
  paymentMethod: string;
  date: string;
  taxApplicable: boolean;
  taxAmount: number;
  notes?: string;
}

interface ExpenseModalProps {
  isOpen: boolean;
  mode: "add" | "edit" | "delete";
  expense?: ExpenseData;
  onClose: () => void;
  onSave: (expense: ExpenseData) => void;
  onDelete?: (expenseId: string) => void;
  isLoading?: boolean;
}

const categories = [
  "Food & Dining",
  "Transportation",
  "Entertainment",
  "Shopping",
  "Utilities",
  "Subscriptions",
  "Healthcare",
  "Other",
];

const paymentMethods = [
  "Cash",
  "Credit Card",
  "Debit Card",
  "Bank Transfer",
  "Digital Wallet",
  "Cheque",
];

export default function ExpenseModal({
  isOpen,
  mode,
  expense,
  onClose,
  onSave,
  onDelete,
  isLoading = false,
}: ExpenseModalProps) {
  const { currency } = useSettings();
  const currencySymbol = getCurrencySymbol(currency);
  const [formData, setFormData] = useState<ExpenseData>({
    description: "",
    amount: 0,
    category: categories[0],
    paymentMethod: paymentMethods[0],
    date: new Date().toISOString().split("T")[0],
    taxApplicable: false,
    taxAmount: 0,
    notes: "",
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (expense && mode === "edit") {
      setFormData(expense);
    } else if (mode === "add") {
      setFormData({
        description: "",
        amount: 0,
        category: categories[0],
        paymentMethod: paymentMethods[0],
        date: new Date().toISOString().split("T")[0],
        taxApplicable: false,
        taxAmount: 0,
        notes: "",
      });
    }
    setErrors({});
  }, [isOpen, mode, expense]);

  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    if (!formData.description.trim()) {
      newErrors.description = "Description is required";
    }
    if (formData.amount <= 0) {
      newErrors.amount = "Amount must be greater than 0";
    }
    if (!formData.date) {
      newErrors.date = "Date is required";
    }
    if (formData.taxApplicable && formData.taxAmount < 0) {
      newErrors.taxAmount = "Tax amount cannot be negative";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSave(formData);
    }
  };

  const handleDelete = () => {
    if (expense?.id && onDelete) {
      onDelete(expense.id);
    }
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 z-40 bg-black/50"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md rounded-lg border border-border bg-card shadow-lg">
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border px-6 py-4">
            <h2 className="text-lg font-semibold text-foreground">
              {mode === "add"
                ? "Add Expense"
                : mode === "edit"
                  ? "Edit Expense"
                  : "Delete Expense"}
            </h2>
            <button
              onClick={onClose}
              className="text-muted-foreground hover:text-foreground transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Content */}
          <div className="px-6 py-4">
            {mode === "delete" ? (
              <div className="space-y-4">
                <p className="text-foreground">
                  Are you sure you want to delete this expense?
                </p>
                <div className="rounded-lg bg-muted/50 p-3">
                  <p className="text-sm font-medium text-foreground">
                    {expense?.description}
                  </p>
                  <p className="text-lg font-bold text-primary mt-1">
                    {formatMoney(expense?.amount ?? 0, currency)}
                  </p>
                  <p className="text-xs text-muted-foreground mt-1">
                    {expense?.date}
                  </p>
                </div>
                <p className="text-xs text-destructive">
                  This action cannot be undone.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4">
                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Description
                  </label>
                  <input
                    type="text"
                    value={formData.description}
                    onChange={(e) =>
                      setFormData({ ...formData, description: e.target.value })
                    }
                    placeholder="e.g., Grocery shopping"
                    className={cn(
                      "w-full rounded-lg border bg-card px-3 py-2 text-sm transition-all placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50",
                      errors.description
                        ? "border-destructive/50"
                        : "border-border"
                    )}
                  />
                  {errors.description && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.description}
                    </p>
                  )}
                </div>

                {/* Amount */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Amount ({currencySymbol})
                  </label>
                  <input
                    type="number"
                    step="0.01"
                    value={formData.amount}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        amount: parseFloat(e.target.value) || 0,
                      })
                    }
                    placeholder="0.00"
                    className={cn(
                      "w-full rounded-lg border bg-card px-3 py-2 text-sm transition-all placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50",
                      errors.amount ? "border-destructive/50" : "border-border"
                    )}
                  />
                  {errors.amount && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.amount}
                    </p>
                  )}
                </div>

                {/* Category */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    {categories.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Payment Method */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Payment Method
                  </label>
                  <select
                    value={formData.paymentMethod}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        paymentMethod: e.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    {paymentMethods.map((method) => (
                      <option key={method} value={method}>
                        {method}
                      </option>
                    ))}
                  </select>
                </div>

                {/* Date */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Date
                  </label>
                  <input
                    type="date"
                    value={formData.date}
                    onChange={(e) =>
                      setFormData({ ...formData, date: e.target.value })
                    }
                    className={cn(
                      "w-full rounded-lg border bg-card px-3 py-2 text-sm transition-all focus:outline-none focus:ring-2 focus:ring-primary/50",
                      errors.date ? "border-destructive/50" : "border-border"
                    )}
                  />
                  {errors.date && (
                    <p className="text-xs text-destructive mt-1">
                      {errors.date}
                    </p>
                  )}
                </div>

                {/* Tax Applicable */}
                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="taxApplicable"
                    checked={formData.taxApplicable}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        taxApplicable: e.target.checked,
                        taxAmount: e.target.checked ? formData.taxAmount : 0,
                      })
                    }
                    className="rounded border border-border bg-card cursor-pointer"
                  />
                  <label
                    htmlFor="taxApplicable"
                    className="text-sm font-medium text-foreground cursor-pointer"
                  >
                    Tax Applicable
                  </label>
                </div>

                {/* Tax Amount */}
                {formData.taxApplicable && (
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-1">
                      Tax Amount ({currencySymbol})
                    </label>
                    <input
                      type="number"
                      step="0.01"
                      value={formData.taxAmount}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          taxAmount: parseFloat(e.target.value) || 0,
                        })
                      }
                      placeholder="0.00"
                      className={cn(
                        "w-full rounded-lg border bg-card px-3 py-2 text-sm transition-all placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50",
                        errors.taxAmount
                          ? "border-destructive/50"
                          : "border-border"
                      )}
                    />
                    {errors.taxAmount && (
                      <p className="text-xs text-destructive mt-1">
                        {errors.taxAmount}
                      </p>
                    )}
                  </div>
                )}

                {/* Notes */}
                <div>
                  <label className="block text-sm font-medium text-foreground mb-1">
                    Notes (Optional)
                  </label>
                  <textarea
                    value={formData.notes || ""}
                    onChange={(e) =>
                      setFormData({ ...formData, notes: e.target.value })
                    }
                    placeholder="Add any notes..."
                    rows={3}
                    className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm transition-all placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                  />
                </div>
              </form>
            )}
          </div>

          {/* Footer */}
          <div className="flex gap-3 border-t border-border px-6 py-4">
            <button
              onClick={onClose}
              className="flex-1 rounded-lg border border-border bg-card px-4 py-2 text-sm font-medium text-foreground hover:bg-muted transition-colors"
            >
              Cancel
            </button>
            {mode === "delete" ? (
              <button
                onClick={handleDelete}
                disabled={isLoading}
                className="flex-1 rounded-lg bg-destructive text-destructive-foreground px-4 py-2 text-sm font-medium hover:opacity-90 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
              >
                {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                Delete
              </button>
            ) : (
              <button
                onClick={handleSubmit}
                disabled={isLoading}
                className="flex-1 rounded-lg bg-primary text-primary-foreground px-4 py-2 text-sm font-medium hover:opacity-90 disabled:opacity-50 transition-all flex items-center justify-center gap-2"
              >
                {isLoading && <Loader2 className="h-4 w-4 animate-spin" />}
                {mode === "add" ? "Add Expense" : "Save Changes"}
              </button>
            )}
          </div>
        </div>
      </div>
    </>
  );
}
