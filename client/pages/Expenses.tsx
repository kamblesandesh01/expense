import { useMemo, useState } from "react";
import { Plus } from "lucide-react";
import ExpenseFilters, { ExpenseFiltersState } from "@/components/expenses/ExpenseFilters";
import ExpenseTable, { Expense } from "@/components/expenses/ExpenseTable";
import ExpenseModal, { ExpenseData } from "@/components/expenses/ExpenseModal";
import { useCreateExpense, useDeleteExpense, useExpenses, useUpdateExpense } from "@/hooks/useExpenses";
import { toast } from "sonner";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney } from "@/lib/money";

export default function ExpensesPage() {
  const { data: expenses = [], isLoading: isFetchingExpenses } = useExpenses();
  const { currency } = useSettings();
  const createExpense = useCreateExpense();
  const updateExpense = useUpdateExpense();
  const deleteExpense = useDeleteExpense();
  const [filters, setFilters] = useState<ExpenseFiltersState>({
    search: "",
  });
  const [modalState, setModalState] = useState<{
    isOpen: boolean;
    mode: "add" | "edit" | "delete";
    expense?: Expense;
  }>({
    isOpen: false,
    mode: "add",
  });

  // Filter expenses
  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) => {
      // Search filter
      if (
        filters.search &&
        !expense.description
          .toLowerCase()
          .includes(filters.search.toLowerCase())
      ) {
        return false;
      }

      // Date range filter
      if (filters.dateFrom && expense.date < filters.dateFrom) {
        return false;
      }
      if (filters.dateTo && expense.date > filters.dateTo) {
        return false;
      }

      // Category filter
      if (filters.category && expense.category !== filters.category) {
        return false;
      }

      // Payment method filter
      if (
        filters.paymentMethod &&
        expense.paymentMethod !== filters.paymentMethod
      ) {
        return false;
      }

      // Tax filter
      if (filters.taxApplicable !== undefined) {
        if (filters.taxApplicable && !expense.taxApplicable) {
          return false;
        }
        if (!filters.taxApplicable && expense.taxApplicable) {
          return false;
        }
      }

      return true;
    });
  }, [expenses, filters]);

  const isSavingExpense = createExpense.isPending || updateExpense.isPending;
  const isDeletingExpense = deleteExpense.isPending;
  const isModalLoading = isSavingExpense || isDeletingExpense;

  const handleAddExpense = () => {
    setModalState({
      isOpen: true,
      mode: "add",
    });
  };

  const handleEditExpense = (expense: Expense) => {
    setModalState({
      isOpen: true,
      mode: "edit",
      expense,
    });
  };

  const handleDeleteExpense = (expense: Expense) => {
    setModalState({
      isOpen: true,
      mode: "delete",
      expense,
    });
  };

  const handleSaveExpense = async (formData: ExpenseData) => {
    try {
      if (modalState.mode === "add") {
        await createExpense.mutateAsync(formData);
        toast.success("Expense added");
      } else if (modalState.mode === "edit" && modalState.expense) {
        await updateExpense.mutateAsync({ id: modalState.expense.id, payload: formData });
        toast.success("Expense updated");
      }

      setModalState({ isOpen: false, mode: "add" });
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to save expense";
      toast.error(message);
    }
  };

  const handleDeleteConfirm = async (expenseId: string) => {
    try {
      await deleteExpense.mutateAsync(expenseId);
      setModalState({ isOpen: false, mode: "add" });
      toast.success("Expense deleted");
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to delete expense";
      toast.error(message);
    }
  };

  const handleClearFilters = () => {
    setFilters({ search: "" });
  };

  return (
    <div className="w-full h-full overflow-y-auto bg-background">
      <div className="space-y-6 p-4 sm:p-6 md:p-8 max-w-full">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
              Expenses
            </h2>
            <p className="text-sm text-muted-foreground md:text-base">
              Track and manage all your expenses
            </p>
          </div>
          <button
            onClick={handleAddExpense}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium transition-all hover:shadow-lg hover:opacity-90 sm:px-6 sm:py-3 flex-shrink-0"
          >
            <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="text-sm sm:text-base">Add Expense</span>
          </button>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 w-full">
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Total Expenses
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-foreground mt-2 sm:mt-3">
              {formatMoney(expenses.reduce((sum, e) => sum + e.amount, 0), currency)}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              {expenses.length} {expenses.length === 1 ? 'transaction' : 'transactions'}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Average Expense
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-foreground mt-2 sm:mt-3">
              {expenses.length > 0
                ? formatMoney(
                    expenses.reduce((sum, e) => sum + e.amount, 0) /
                      expenses.length,
                    currency,
                  )
                : formatMoney(0, currency)}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Per transaction
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Tax Amount
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-accent mt-2 sm:mt-3">
              {formatMoney(
                expenses.reduce(
                  (sum, e) => sum + (e.taxApplicable ? e.taxAmount : 0),
                  0,
                ),
                currency,
              )}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              {expenses.filter((e) => e.taxApplicable).length} {expenses.filter((e) => e.taxApplicable).length === 1 ? 'item' : 'items'} taxable
            </p>
          </div>
        </div>

        {/* Filters */}
        <ExpenseFilters
          filters={filters}
          onFiltersChange={setFilters}
          onClearFilters={handleClearFilters}
        />

        {/* Table */}
        <ExpenseTable
          expenses={filteredExpenses}
          onEdit={handleEditExpense}
          onDelete={handleDeleteExpense}
          isLoading={isFetchingExpenses && expenses.length === 0}
        />

        {/* Modal */}
        <ExpenseModal
          isOpen={modalState.isOpen}
          mode={modalState.mode}
          expense={modalState.expense}
          onClose={() => setModalState({ isOpen: false, mode: "add" })}
          onSave={handleSaveExpense}
          onDelete={handleDeleteConfirm}
          isLoading={isModalLoading}
        />
      </div>
    </div>
  );
}
