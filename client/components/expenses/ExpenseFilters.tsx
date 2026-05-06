import { useState } from "react";
import { Search, Filter, X } from "lucide-react";
import { cn } from "@/lib/utils";

export interface ExpenseFiltersState {
  search: string;
  dateFrom?: string;
  dateTo?: string;
  category?: string;
  paymentMethod?: string;
  taxApplicable?: boolean;
}

interface ExpenseFiltersProps {
  filters: ExpenseFiltersState;
  onFiltersChange: (filters: ExpenseFiltersState) => void;
  onClearFilters: () => void;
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

export default function ExpenseFilters({
  filters,
  onFiltersChange,
  onClearFilters,
}: ExpenseFiltersProps) {
  const [showFilters, setShowFilters] = useState(false);

  const hasActiveFilters =
    filters.search ||
    filters.dateFrom ||
    filters.dateTo ||
    filters.category ||
    filters.paymentMethod ||
    filters.taxApplicable !== undefined;

  return (
    <div className="space-y-4 w-full">
      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <input
          type="text"
          placeholder="Search by description..."
          value={filters.search}
          onChange={(e) =>
            onFiltersChange({ ...filters, search: e.target.value })
          }
          className="w-full rounded-lg border border-border bg-card px-4 py-2 pl-10 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
        />
      </div>

      {/* Filter Toggle */}
      <div className="flex gap-2 flex-wrap">
        <button
          onClick={() => setShowFilters(!showFilters)}
          className="flex items-center gap-2 rounded-lg border border-border bg-card hover:bg-muted transition-colors px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-foreground"
        >
          <Filter className="h-4 w-4" />
          <span className="hidden sm:inline">Filters</span>
          {hasActiveFilters && (
            <span className="ml-1 h-2 w-2 rounded-full bg-primary" />
          )}
        </button>

        {hasActiveFilters && (
          <button
            onClick={onClearFilters}
            className="flex items-center gap-2 rounded-lg border border-border/50 bg-muted/50 hover:bg-muted transition-colors px-3 sm:px-4 py-2 text-xs sm:text-sm font-medium text-muted-foreground"
          >
            <X className="h-4 w-4" />
            <span className="hidden sm:inline">Clear</span>
          </button>
        )}
      </div>

      {/* Expandable Filters Panel */}
      {showFilters && (
        <div className="rounded-lg border border-border bg-card p-3 sm:p-4 space-y-4 w-full">
          {/* Date Range */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-foreground mb-2">
                From Date
              </label>
              <input
                type="date"
                value={filters.dateFrom || ""}
                onChange={(e) =>
                  onFiltersChange({
                    ...filters,
                    dateFrom: e.target.value || undefined,
                  })
                }
                className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-foreground mb-2">
                To Date
              </label>
              <input
                type="date"
                value={filters.dateTo || ""}
                onChange={(e) =>
                  onFiltersChange({
                    ...filters,
                    dateTo: e.target.value || undefined,
                  })
                }
                className="w-full rounded-lg border border-border bg-card px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
              />
            </div>
          </div>

          {/* Category */}
          <div>
            <label className="block text-xs font-medium text-foreground mb-2">
              Category
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() =>
                    onFiltersChange({
                      ...filters,
                      category: filters.category === cat ? undefined : cat,
                    })
                  }
                  className={cn(
                    "rounded-lg px-2 sm:px-3 py-2 text-xs font-medium transition-colors text-center",
                    filters.category === cat
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted hover:bg-muted/80 text-foreground"
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Payment Method */}
          <div>
            <label className="block text-xs font-medium text-foreground mb-2">
              Payment Method
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {paymentMethods.map((method) => (
                <button
                  key={method}
                  onClick={() =>
                    onFiltersChange({
                      ...filters,
                      paymentMethod:
                        filters.paymentMethod === method ? undefined : method,
                    })
                  }
                  className={cn(
                    "rounded-lg px-2 sm:px-3 py-2 text-xs font-medium transition-colors text-center",
                    filters.paymentMethod === method
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted hover:bg-muted/80 text-foreground"
                  )}
                >
                  {method}
                </button>
              ))}
            </div>
          </div>

          {/* Tax Applicable */}
          <div>
            <label className="block text-xs font-medium text-foreground mb-2">
              Tax Status
            </label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {[
                { label: "All", value: undefined },
                { label: "Taxable Only", value: true },
                { label: "Non-Taxable Only", value: false },
              ].map((option) => (
                <button
                  key={String(option.value)}
                  onClick={() =>
                    onFiltersChange({
                      ...filters,
                      taxApplicable:
                        filters.taxApplicable === option.value
                          ? undefined
                          : option.value,
                    })
                  }
                  className={cn(
                    "rounded-lg px-2 sm:px-3 py-2 text-xs font-medium transition-colors text-center",
                    filters.taxApplicable === option.value
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted hover:bg-muted/80 text-foreground"
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
