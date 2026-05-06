import { useState } from "react";
import {
  Users,
  Plus,
  Trash2,
  Edit,
  Check,
  AlertCircle,
  TrendingDown,
  DollarSign,
} from "lucide-react";
import { toast } from "sonner";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney, getCurrencySymbol } from "@/lib/money";

interface Participant {
  id: string;
  name: string;
  email: string;
  share: number;
  paid: number;
  owed: number;
}

interface SplitExpense {
  id: string;
  title: string;
  description: string;
  totalAmount: number;
  paidBy: string;
  date: Date;
  category: string;
  participants: Participant[];
  status: "pending" | "settled" | "partial";
}

export default function SplitExpensesPage() {
  const { currency } = useSettings();
  const currencySymbol = getCurrencySymbol(currency);
  const [splitExpenses, setSplitExpenses] = useState<SplitExpense[]>([
    {
      id: "1",
      title: "Dinner at Restaurant",
      description: "Group dinner celebration",
      totalAmount: 3600,
      paidBy: "You",
      date: new Date(Date.now() - 86400000),
      category: "Food & Dining",
      participants: [
        { id: "1", name: "You", email: "you@example.com", share: 900, paid: 3600, owed: 0 },
        { id: "2", name: "Alex Kumar", email: "alex@example.com", share: 900, paid: 0, owed: 900 },
        { id: "3", name: "Priya Singh", email: "priya@example.com", share: 900, paid: 0, owed: 900 },
        { id: "4", name: "Rohan Patel", email: "rohan@example.com", share: 900, paid: 0, owed: 900 },
      ],
      status: "partial",
    },
    {
      id: "2",
      title: "Movie Tickets & Popcorn",
      description: "Movie night with friends",
      totalAmount: 1200,
      paidBy: "Alex Kumar",
      date: new Date(Date.now() - 172800000),
      category: "Entertainment",
      participants: [
        { id: "1", name: "You", email: "you@example.com", share: 400, paid: 400, owed: 0 },
        { id: "2", name: "Alex Kumar", email: "alex@example.com", share: 400, paid: 1200, owed: 0 },
        { id: "3", name: "Priya Singh", email: "priya@example.com", share: 400, paid: 400, owed: 0 },
      ],
      status: "settled",
    },
    {
      id: "3",
      title: "Grocery Shopping",
      description: "Shared apartment groceries",
      totalAmount: 2400,
      paidBy: "You",
      date: new Date(Date.now() - 259200000),
      category: "Groceries",
      participants: [
        { id: "1", name: "You", email: "you@example.com", share: 1200, paid: 2400, owed: 0 },
        { id: "2", name: "Roommate A", email: "room@example.com", share: 1200, paid: 0, owed: 1200 },
      ],
      status: "pending",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [splitToDelete, setSplitToDelete] = useState<SplitExpense | null>(null);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    title: "",
    description: "",
    amount: 0,
    paidBy: "You",
    category: "Food & Dining",
    participants: [
      { id: "1", name: "You", email: "you@example.com" },
      { id: "2", name: "", email: "" },
    ],
  });

  const handleSave = () => {
    if (!formData.title.trim() || formData.amount <= 0) {
      toast.error("Please fill in all required fields");
      return;
    }

    const activeParticipants = formData.participants.filter((p) => p.name.trim());
    const sharePerPerson = formData.amount / activeParticipants.length;

    if (editingId) {
      setSplitExpenses(
        splitExpenses.map((exp) =>
          exp.id === editingId
            ? {
                ...exp,
                title: formData.title,
                description: formData.description,
                totalAmount: formData.amount,
                category: formData.category,
                paidBy: formData.paidBy,
                participants: activeParticipants.map((p) => ({
                  ...p,
                  share: sharePerPerson,
                  paid: formData.paidBy === p.name ? formData.amount : 0,
                  owed: formData.paidBy === p.name ? 0 : sharePerPerson,
                })),
              }
            : exp
        )
      );
    } else {
      setSplitExpenses([
        ...splitExpenses,
        {
          id: Date.now().toString(),
          title: formData.title,
          description: formData.description,
          totalAmount: formData.amount,
          paidBy: formData.paidBy,
          date: new Date(),
          category: formData.category,
          participants: activeParticipants.map((p) => ({
            ...p,
            share: sharePerPerson,
            paid: formData.paidBy === p.name ? formData.amount : 0,
            owed: formData.paidBy === p.name ? 0 : sharePerPerson,
          })),
          status: "pending",
        },
      ]);
    }

    resetForm();
    setShowModal(false);
    toast.success(editingId ? "Split updated" : "Split created");
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      amount: 0,
      paidBy: "You",
      category: "Food & Dining",
      participants: [
        { id: "1", name: "You", email: "you@example.com" },
        { id: "2", name: "", email: "" },
      ],
    });
    setEditingId(null);
  };

  const handleEdit = (expense: SplitExpense) => {
    setFormData({
      title: expense.title,
      description: expense.description,
      amount: expense.totalAmount,
      paidBy: expense.paidBy,
      category: expense.category,
      participants: expense.participants.map((p) => ({
        id: p.id,
        name: p.name,
        email: p.email,
      })),
    });
    setEditingId(expense.id);
    setShowModal(true);
  };

  const handleDelete = (expense: SplitExpense) => {
    setSplitToDelete(expense);
  };

  const handleConfirmDelete = () => {
    if (!splitToDelete) return;
    setSplitExpenses(splitExpenses.filter((exp) => exp.id !== splitToDelete.id));
    setSplitToDelete(null);
    toast.success("Split deleted");
  };

  const handleSettleUp = (expenseId: string) => {
    setSplitExpenses(
      splitExpenses.map((exp) =>
        exp.id === expenseId
          ? {
              ...exp,
              status: "settled",
              participants: exp.participants.map((p) => ({
                ...p,
                paid: exp.totalAmount / exp.participants.length,
                owed: 0,
              })),
            }
          : exp
      )
    );
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "settled":
        return "bg-green-500/10 text-green-600 border-green-500/30";
      case "partial":
        return "bg-yellow-500/10 text-yellow-600 border-yellow-500/30";
      default:
        return "bg-red-500/10 text-red-600 border-red-500/30";
    }
  };

  const getStatusLabel = (status: string) => {
    switch (status) {
      case "settled":
        return "✓ Settled";
      case "partial":
        return "⏳ Partial";
      default:
        return "⏳ Pending";
    }
  };

  const totalOwed = splitExpenses.reduce(
    (sum, exp) => sum + exp.participants.find((p) => p.name === "You")?.owed || 0,
    0
  );

  const totalYouOweOthers = splitExpenses.reduce(
    (sum, exp) => {
      const youPaid = exp.participants.find((p) => p.name === "You")?.paid || 0;
      const youShare = exp.participants.find((p) => p.name === "You")?.share || 0;
      return sum + Math.max(0, youShare - youPaid);
    },
    0
  );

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
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl flex items-center gap-2">
              <Users className="h-8 w-8" />
              Split Expenses
            </h2>
            <p className="text-sm text-muted-foreground md:text-base mt-1">
              Share and track expenses with friends
            </p>
          </div>
          <button
            onClick={() => {
              resetForm();
              setShowModal(true);
            }}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium hover:shadow-lg transition-all self-start sm:self-auto"
          >
            <Plus className="h-4 w-4" />
            New Split
          </button>
        </div>

        {/* Summary Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground mb-2">Total Owed to You</p>
            <p className="text-3xl font-bold text-green-600">
              {formatMoney(totalOwed, currency, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              {splitExpenses.filter((e) => e.paidBy === "You" && e.status !== "settled").length} pending
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground mb-2">You Owe Others</p>
            <p className="text-3xl font-bold text-red-600">
              {formatMoney(totalYouOweOthers, currency, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              {splitExpenses.filter((e) => e.paidBy !== "You" && e.status !== "settled").length} pending
            </p>
          </div>
        </div>

        {/* Split Expenses List */}
        <div className="space-y-4">
          <h3 className="font-semibold text-foreground text-lg">Recent Splits</h3>
          {splitExpenses.length > 0 ? (
            splitExpenses.map((expense) => (
              <div
                key={expense.id}
                className="rounded-lg border border-border bg-card p-4 sm:p-6 space-y-4"
              >
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                  <div className="flex-1">
                    <h4 className="font-semibold text-foreground text-lg">
                      {expense.title}
                    </h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {expense.description}
                    </p>
                    <div className="flex flex-wrap gap-3 mt-3 text-sm">
                      <span className="text-muted-foreground">
                        Paid by: <span className="font-medium text-foreground">{expense.paidBy}</span>
                      </span>
                      <span className="text-muted-foreground">
                        {formatDate(expense.date)}
                      </span>
                      <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                        {expense.category}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 flex-shrink-0 sm:flex-col sm:items-end">
                    <p className="text-2xl font-bold text-foreground">
                      {formatMoney(expense.totalAmount, currency, { maximumFractionDigits: 0 })}
                    </p>
                    <div
                      className={`px-3 py-1 rounded-full text-xs font-medium border ${getStatusColor(
                        expense.status
                      )}`}
                    >
                      {getStatusLabel(expense.status)}
                    </div>
                  </div>
                </div>

                {/* Participants */}
                <div className="space-y-2">
                  <p className="text-sm font-medium text-foreground mb-3">
                    Participants ({expense.participants.length})
                  </p>
                  {expense.participants.map((participant) => (
                    <div
                      key={participant.id}
                      className="flex items-center justify-between p-3 rounded-lg bg-muted/50"
                    >
                      <div className="flex-1">
                        <p className="text-sm font-medium text-foreground">
                          {participant.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {participant.email}
                        </p>
                      </div>

                      <div className="text-right">
                        {participant.paid > 0 && (
                          <p className="text-xs text-green-600 font-medium">
                            Paid: {formatMoney(participant.paid, currency, { maximumFractionDigits: 0 })}
                          </p>
                        )}
                        {participant.owed > 0 && (
                          <p className="text-xs text-red-600 font-medium">
                            Owes: {formatMoney(participant.owed, currency, { maximumFractionDigits: 0 })}
                          </p>
                        )}
                        {participant.paid === 0 && participant.owed === 0 && (
                          <p className="text-xs text-gray-500 font-medium">
                            Share: {formatMoney(participant.share, currency, { maximumFractionDigits: 0 })}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Actions */}
                <div className="flex gap-2 pt-4 border-t border-border">
                  {expense.status !== "settled" && (
                    <button
                      onClick={() => handleSettleUp(expense.id)}
                      className="flex-1 flex items-center justify-center gap-2 px-4 py-2 rounded-lg bg-green-500/20 hover:bg-green-500/30 text-green-600 font-medium transition-colors text-sm"
                    >
                      <Check className="h-4 w-4" />
                      Settle Up
                    </button>
                  )}
                  <button
                    onClick={() => handleEdit(expense)}
                    className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground"
                    title="Edit"
                  >
                    <Edit className="h-4 w-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(expense)}
                    className="flex items-center justify-center gap-2 px-4 py-2 rounded-lg hover:bg-destructive/20 transition-colors text-muted-foreground hover:text-destructive"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-lg border border-border bg-card p-8 text-center">
              <Users className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-muted-foreground">No split expenses yet</p>
            </div>
          )}
        </div>

        {/* Info Box */}
        <div className="rounded-lg border border-blue-500/30 bg-blue-500/5 p-4">
          <div className="flex gap-3">
            <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-600">
              <p className="font-medium mb-1">How Split Expenses Work:</p>
              <ul className="list-disc list-inside space-y-1 text-blue-600/80">
                <li>Create a new split expense and add participants</li>
                <li>Amount is divided equally among all participants</li>
                <li>Track who owes whom for each expense</li>
                <li>Mark expenses as settled when payment is complete</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* New/Edit Split Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-y-auto p-6 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-foreground">
                {editingId ? "Edit Split Expense" : "Create New Split"}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {editingId
                  ? "Update the expense details"
                  : "Add a new shared expense"}
              </p>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Expense Title
                </label>
                <input
                  type="text"
                  value={formData.title}
                  onChange={(e) =>
                    setFormData({ ...formData, title: e.target.value })
                  }
                  placeholder="e.g., Dinner, Movie night"
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Description
                </label>
                <textarea
                  value={formData.description}
                  onChange={(e) =>
                    setFormData({ ...formData, description: e.target.value })
                  }
                  placeholder="Optional details..."
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                  rows={2}
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Total Amount ({currencySymbol})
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
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Paid By
                  </label>
                  <select
                    value={formData.paidBy}
                    onChange={(e) =>
                      setFormData({ ...formData, paidBy: e.target.value })
                    }
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    {formData.participants
                      .filter((p) => p.name.trim())
                      .map((p) => (
                        <option key={p.id} value={p.name}>
                          {p.name}
                        </option>
                      ))}
                  </select>
                </div>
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
                  <option>Food & Dining</option>
                  <option>Entertainment</option>
                  <option>Groceries</option>
                  <option>Travel</option>
                  <option>Utilities</option>
                  <option>Other</option>
                </select>
              </div>

              {/* Participants */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Participants
                </label>
                <div className="space-y-2">
                  {formData.participants.map((participant, idx) => (
                    <div key={participant.id} className="flex gap-2">
                      <input
                        type="text"
                        value={participant.name}
                        onChange={(e) => {
                          const newParticipants = [...formData.participants];
                          newParticipants[idx].name = e.target.value;
                          setFormData({
                            ...formData,
                            participants: newParticipants,
                          });
                        }}
                        placeholder="Name"
                        className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                        disabled={idx === 0}
                      />
                      <input
                        type="email"
                        value={participant.email}
                        onChange={(e) => {
                          const newParticipants = [...formData.participants];
                          newParticipants[idx].email = e.target.value;
                          setFormData({
                            ...formData,
                            participants: newParticipants,
                          });
                        }}
                        placeholder="Email"
                        className="flex-1 px-3 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                      />
                    </div>
                  ))}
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

      {splitToDelete && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-5">
            <div>
              <h3 className="text-xl font-bold text-foreground">Delete Split</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Are you sure you want to delete{" "}
                <span className="font-medium text-foreground">{splitToDelete.title}</span>?
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setSplitToDelete(null)}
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
