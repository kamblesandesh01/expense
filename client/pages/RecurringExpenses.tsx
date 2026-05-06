import { useState } from "react";
import {
  Plus,
  Edit,
  Trash2,
  RotateCw,
  Calendar,
  DollarSign,
  Tag,
  Check,
  Search,
} from "lucide-react";
import { toast } from "sonner";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney, getCurrencySymbol } from "@/lib/money";

type Frequency = "daily" | "weekly" | "biweekly" | "monthly" | "quarterly" | "annual";

interface RecurringExpense {
  id: string;
  title: string;
  description: string;
  amount: number;
  category: string;
  frequency: Frequency;
  nextDueDate: Date;
  isActive: boolean;
  lastCreated?: Date;
  createdCount: number;
}

export default function RecurringExpensesPage() {
  const { currency } = useSettings();
  const currencySymbol = getCurrencySymbol(currency);
  const [recurringExpenses, setRecurringExpenses] = useState<RecurringExpense[]>([
    {
      id: "1",
      title: "Rent",
      description: "Monthly house rent",
      amount: 25000,
      category: "Housing",
      frequency: "monthly",
      nextDueDate: new Date("2024-02-15"),
      isActive: true,
      lastCreated: new Date("2024-01-15"),
      createdCount: 5,
    },
    {
      id: "2",
      title: "Internet Bill",
      description: "Monthly internet subscription",
      amount: 999,
      category: "Utilities",
      frequency: "monthly",
      nextDueDate: new Date("2024-02-10"),
      isActive: true,
      lastCreated: new Date("2024-01-10"),
      createdCount: 5,
    },
    {
      id: "3",
      title: "Gym Membership",
      description: "Monthly gym subscription",
      amount: 2500,
      category: "Health",
      frequency: "monthly",
      nextDueDate: new Date("2024-02-20"),
      isActive: true,
      createdCount: 3,
    },
    {
      id: "4",
      title: "Electricity Bill",
      description: "Estimated monthly electricity",
      amount: 1500,
      category: "Utilities",
      frequency: "monthly",
      nextDueDate: new Date("2024-02-05"),
      isActive: true,
      createdCount: 4,
    },
    {
      id: "5",
      title: "Car Insurance",
      description: "Annual car insurance premium",
      amount: 8500,
      category: "Insurance",
      frequency: "annual",
      nextDueDate: new Date("2024-08-15"),
      isActive: true,
      createdCount: 1,
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterStatus, setFilterStatus] = useState<"active" | "inactive" | "all">("active");
  const [showModal, setShowModal] = useState(false);
  const [expenseToDelete, setExpenseToDelete] = useState<RecurringExpense | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    amount: 0,
    category: "Food",
    frequency: "monthly" as Frequency,
    nextDueDate: new Date().toISOString().split("T")[0],
  });

  const filteredExpenses = recurringExpenses.filter((expense) => {
    const matchesSearch =
      expense.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      expense.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus =
      filterStatus === "all" ||
      (filterStatus === "active" && expense.isActive) ||
      (filterStatus === "inactive" && !expense.isActive);
    return matchesSearch && matchesStatus;
  });

  const getFrequencyLabel = (frequency: Frequency): string => {
    const labels: Record<Frequency, string> = {
      daily: "Every day",
      weekly: "Every week",
      biweekly: "Every 2 weeks",
      monthly: "Every month",
      quarterly: "Every 3 months",
      annual: "Every year",
    };
    return labels[frequency];
  };

  const handleSave = () => {
    if (!formData.title.trim()) {
      toast.error("Please enter a title");
      return;
    }

    if (formData.amount <= 0) {
      toast.error("Please enter a valid amount");
      return;
    }

    if (editingId) {
      setRecurringExpenses(
        recurringExpenses.map((exp) =>
          exp.id === editingId
            ? {
                ...exp,
                title: formData.title,
                description: formData.description,
                amount: formData.amount,
                category: formData.category,
                frequency: formData.frequency,
                nextDueDate: new Date(formData.nextDueDate),
              }
            : exp
        )
      );
    } else {
      setRecurringExpenses([
        ...recurringExpenses,
        {
          id: Date.now().toString(),
          title: formData.title,
          description: formData.description,
          amount: formData.amount,
          category: formData.category,
          frequency: formData.frequency,
          nextDueDate: new Date(formData.nextDueDate),
          isActive: true,
          createdCount: 0,
        },
      ]);
    }

    resetForm();
    setShowModal(false);
    toast.success(editingId ? "Template updated" : "Template created");
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      amount: 0,
      category: "Food",
      frequency: "monthly",
      nextDueDate: new Date().toISOString().split("T")[0],
    });
    setEditingId(null);
  };

  const handleEdit = (expense: RecurringExpense) => {
    setFormData({
      title: expense.title,
      description: expense.description,
      amount: expense.amount,
      category: expense.category,
      frequency: expense.frequency,
      nextDueDate: expense.nextDueDate.toISOString().split("T")[0],
    });
    setEditingId(expense.id);
    setShowModal(true);
  };

  const handleDelete = (expense: RecurringExpense) => {
    setExpenseToDelete(expense);
  };

  const handleConfirmDelete = () => {
    if (!expenseToDelete) return;
    setRecurringExpenses(recurringExpenses.filter((exp) => exp.id !== expenseToDelete.id));
    setExpenseToDelete(null);
    toast.success("Template deleted");
  };

  const handleToggleStatus = (id: string) => {
    setRecurringExpenses(
      recurringExpenses.map((exp) =>
        exp.id === id ? { ...exp, isActive: !exp.isActive } : exp
      )
    );
  };

  const handleOpenModal = () => {
    resetForm();
    setShowModal(true);
  };

  const totalMonthlyAmount = recurringExpenses
    .filter((exp) => exp.isActive && exp.frequency === "monthly")
    .reduce((sum, exp) => sum + exp.amount, 0);

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="w-full h-full overflow-y-auto bg-background">
      <div className="space-y-6 p-4 sm:p-6 md:p-8 max-w-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
              Recurring Expenses
            </h2>
            <p className="text-sm text-muted-foreground md:text-base mt-1">
              Manage and automate your regular expenses
            </p>
          </div>
          <button
            onClick={handleOpenModal}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium hover:shadow-lg transition-all self-start sm:self-auto"
          >
            <Plus className="h-4 w-4" />
            Add Template
          </button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground mb-2">Active Templates</p>
            <p className="text-3xl font-bold text-primary">
              {recurringExpenses.filter((e) => e.isActive).length}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground mb-2">Monthly Total</p>
            <p className="text-3xl font-bold text-primary">
              {formatMoney(totalMonthlyAmount, currency, { maximumFractionDigits: 0 })}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground mb-2">Total Expenses Created</p>
            <p className="text-3xl font-bold text-primary">
              {recurringExpenses.reduce((sum, exp) => sum + exp.createdCount, 0)}
            </p>
          </div>
        </div>

        {/* Search and Filter */}
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search recurring expenses..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>
          <div className="flex gap-2">
            {[
              { id: "all", label: "All" },
              { id: "active", label: "Active" },
              { id: "inactive", label: "Inactive" },
            ].map((filter) => (
              <button
                key={filter.id}
                onClick={() => setFilterStatus(filter.id as any)}
                className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                  filterStatus === filter.id
                    ? "bg-primary text-primary-foreground"
                    : "bg-muted text-foreground hover:bg-muted/80"
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </div>

        {/* Recurring Expenses List */}
        <div className="space-y-3">
          {filteredExpenses.length > 0 ? (
            filteredExpenses.map((expense) => (
              <div
                key={expense.id}
                className={`rounded-lg border border-border bg-card p-4 transition-all ${
                  !expense.isActive ? "opacity-60" : ""
                }`}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  {/* Left Content */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-3 mb-2">
                      <RotateCw
                        className={`h-5 w-5 flex-shrink-0 ${
                          expense.isActive
                            ? "text-accent"
                            : "text-muted-foreground"
                        }`}
                      />
                      <div className="flex-1">
                        <h3 className="font-semibold text-foreground">
                          {expense.title}
                        </h3>
                        <p className="text-sm text-muted-foreground">
                          {expense.description}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-3 text-sm text-muted-foreground ml-8">
                      <span className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4" />
                        {formatMoney(expense.amount, currency, { maximumFractionDigits: 0 })}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="h-4 w-4" />
                        {getFrequencyLabel(expense.frequency)}
                      </span>
                      <span className="flex items-center gap-1">
                        <Tag className="h-4 w-4" />
                        {expense.category}
                      </span>
                    </div>
                  </div>

                  {/* Right Content */}
                  <div className="flex items-center justify-between sm:flex-col sm:items-end gap-4">
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">Next due</p>
                      <p className="font-semibold text-foreground">
                        {formatDate(expense.nextDueDate)}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        {expense.createdCount} created
                      </p>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2 flex-shrink-0">
                      <button
                        onClick={() => handleToggleStatus(expense.id)}
                        className={`p-2 rounded-lg transition-colors ${
                          expense.isActive
                            ? "hover:bg-red-500/20 text-red-600"
                            : "hover:bg-green-500/20 text-green-600"
                        }`}
                        title={expense.isActive ? "Deactivate" : "Activate"}
                      >
                        <Check className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleEdit(expense)}
                        className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                        title="Edit"
                      >
                        <Edit className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleDelete(expense)}
                        className="p-2 rounded-lg hover:bg-destructive/20 transition-colors text-muted-foreground hover:text-destructive"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-lg border border-border bg-card p-8 text-center">
              <RotateCw className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-muted-foreground">No recurring expenses found</p>
            </div>
          )}
        </div>

        {/* Info Box */}
        <div className="rounded-lg border border-blue-500/30 bg-blue-500/5 p-4">
          <p className="text-sm text-blue-600">
            💡 <strong>Pro Tip:</strong> Set up recurring expenses for bills, subscriptions, and regular payments. They'll automatically create expense entries on their due dates!
          </p>
        </div>
      </div>

      {/* Add/Edit Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-foreground">
                {editingId ? "Edit Recurring Expense" : "New Recurring Expense"}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {editingId
                  ? "Update the details below"
                  : "Create a new recurring expense template"}
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="e.g., Rent, Utilities"
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Description (Optional)
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Add notes..."
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                  rows={2}
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Amount ({currencySymbol})
                  </label>
                  <input
                    type="number"
                    value={formData.amount}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        amount: parseFloat(e.target.value),
                      })
                    }
                    placeholder="0"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Category
                  </label>
                  <select
                    value={formData.category}
                    onChange={(e) =>
                      setFormData({ ...formData, category: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option>Food</option>
                    <option>Housing</option>
                    <option>Utilities</option>
                    <option>Health</option>
                    <option>Entertainment</option>
                    <option>Insurance</option>
                    <option>Shopping</option>
                    <option>Transport</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Frequency
                  </label>
                  <select
                    value={formData.frequency}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        frequency: e.target.value as Frequency,
                      })
                    }
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="biweekly">Bi-weekly</option>
                    <option value="monthly">Monthly</option>
                    <option value="quarterly">Quarterly</option>
                    <option value="annual">Annual</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Next Due Date
                  </label>
                  <input
                    type="date"
                    value={formData.nextDueDate}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        nextDueDate: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-2 px-4 rounded-lg border border-border hover:bg-muted transition-colors text-foreground font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 py-2 px-4 rounded-lg bg-primary hover:shadow-lg transition-all text-primary-foreground font-medium"
              >
                {editingId ? "Update" : "Create"}
              </button>
            </div>
          </div>
        </div>
      )}

      {expenseToDelete && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-5">
            <div>
              <h3 className="text-xl font-bold text-foreground">Delete Template</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Are you sure you want to delete{" "}
                <span className="font-medium text-foreground">{expenseToDelete.title}</span>?
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setExpenseToDelete(null)}
                className="flex-1 py-2 px-4 rounded-lg border border-border hover:bg-muted transition-colors text-foreground font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="flex-1 py-2 px-4 rounded-lg bg-destructive text-destructive-foreground hover:opacity-90 transition-all font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
