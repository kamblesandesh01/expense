import { Plus, Search, Eye, Edit2, Trash2, Shield, User as UserIcon, MoreVertical, CheckCircle, Clock } from "lucide-react";
import { useState } from "react";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney } from "@/lib/money";

interface User {
  id: string;
  name: string;
  email: string;
  role: "admin" | "user";
  status: "active" | "inactive" | "pending";
  joinDate: string;
  lastActive: string;
  totalTransactions: number;
  monthlySpend: number;
}

export default function UsersPage() {
  const { currency } = useSettings();
  const [users, setUsers] = useState<User[]>([
    {
      id: "1",
      name: "Sanjana Kamble",
      email: "sanjana@example.com",
      role: "admin",
      status: "active",
      joinDate: "2024-01-15",
      lastActive: "2025-02-15",
      totalTransactions: 542,
      monthlySpend: 45820,
    },
    {
      id: "2",
      name: "Alex Johnson",
      email: "alex@example.com",
      role: "user",
      status: "active",
      joinDate: "2024-03-20",
      lastActive: "2025-02-14",
      totalTransactions: 189,
      monthlySpend: 12450,
    },
    {
      id: "3",
      name: "Priya Singh",
      email: "priya@example.com",
      role: "user",
      status: "active",
      joinDate: "2024-05-10",
      lastActive: "2025-02-13",
      totalTransactions: 267,
      monthlySpend: 28900,
    },
    {
      id: "4",
      name: "Rahul Patel",
      email: "rahul@example.com",
      role: "user",
      status: "inactive",
      joinDate: "2024-06-05",
      lastActive: "2024-12-20",
      totalTransactions: 45,
      monthlySpend: 5600,
    },
    {
      id: "5",
      name: "Neha Desai",
      email: "neha@example.com",
      role: "user",
      status: "pending",
      joinDate: "2025-02-10",
      lastActive: "2025-02-10",
      totalTransactions: 0,
      monthlySpend: 0,
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [filterRole, setFilterRole] = useState<"all" | "admin" | "user">("all");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive" | "pending">("all");

  const filteredUsers = users.filter((user) => {
    const matchesSearch =
      user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      user.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesRole = filterRole === "all" || user.role === filterRole;
    const matchesStatus = filterStatus === "all" || user.status === filterStatus;
    return matchesSearch && matchesRole && matchesStatus;
  });

  const activeUsers = users.filter((u) => u.status === "active").length;
  const totalUsers = users.length;

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-accent/10 text-accent border-accent/30";
      case "inactive":
        return "bg-muted/50 text-muted-foreground border-muted";
      case "pending":
        return "bg-blue-500/10 text-blue-600 border-blue-500/30";
      default:
        return "";
    }
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "active":
        return <CheckCircle className="h-4 w-4" />;
      case "inactive":
        return <Clock className="h-4 w-4" />;
      case "pending":
        return <Clock className="h-4 w-4" />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full h-full overflow-y-auto bg-background">
      <div className="space-y-6 p-4 sm:p-6 md:p-8 max-w-full">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
              Users
            </h2>
            <p className="text-sm text-muted-foreground md:text-base">
              Manage application users and their permissions
            </p>
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium transition-all hover:shadow-lg hover:opacity-90 sm:px-6 sm:py-3 flex-shrink-0">
            <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="text-sm sm:text-base">Invite User</span>
          </button>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 w-full">
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Total Users
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-foreground mt-2 sm:mt-3">
              {totalUsers}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Registered accounts
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Active Users
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-accent mt-2 sm:mt-3">
              {activeUsers}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              {Math.round((activeUsers / totalUsers) * 100)}% of total
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Administrators
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-primary mt-2 sm:mt-3">
              {users.filter((u) => u.role === "admin").length}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Admin accounts
            </p>
          </div>
        </div>

        {/* Search and Filters */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <input
              type="text"
              placeholder="Search by name or email..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full rounded-lg border border-border bg-card px-4 py-2 pl-10 text-sm placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
            />
          </div>

          <div className="flex gap-2 flex-wrap">
            <div className="flex gap-2">
              <span className="text-xs font-medium text-muted-foreground pt-2">Role:</span>
              {["all", "admin", "user"].map((role) => (
                <button
                  key={role}
                  onClick={() => setFilterRole(role as any)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                    filterRole === role
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted hover:bg-muted/80 text-foreground"
                  }`}
                >
                  {role.charAt(0).toUpperCase() + role.slice(1)}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <span className="text-xs font-medium text-muted-foreground pt-2">Status:</span>
              {["all", "active", "inactive", "pending"].map((status) => (
                <button
                  key={status}
                  onClick={() => setFilterStatus(status as any)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium transition-colors ${
                    filterStatus === status
                      ? "bg-primary text-primary-foreground"
                      : "bg-muted hover:bg-muted/80 text-foreground"
                  }`}
                >
                  {status.charAt(0).toUpperCase() + status.slice(1)}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Users Table */}
        <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
          <div className="hidden md:block">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">
                    User
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">
                    Role
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">
                    Status
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-foreground">
                    Joined
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-foreground">
                    Transactions
                  </th>
                  <th className="px-6 py-3 text-right text-xs font-semibold text-foreground">
                    Monthly Spend
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {filteredUsers.map((user) => (
                  <tr key={user.id} className="hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4">
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          {user.name}
                        </p>
                        <p className="text-xs text-muted-foreground">
                          {user.email}
                        </p>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {user.role === "admin" ? (
                          <Shield className="h-4 w-4 text-primary" />
                        ) : (
                          <UserIcon className="h-4 w-4 text-muted-foreground" />
                        )}
                        <span className="text-sm text-foreground capitalize">
                          {user.role}
                        </span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div
                        className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border text-xs font-medium ${getStatusColor(
                          user.status
                        )}`}
                      >
                        {getStatusIcon(user.status)}
                        {user.status.charAt(0).toUpperCase() +
                          user.status.slice(1)}
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-muted-foreground">
                      {new Date(user.joinDate).toLocaleDateString("en-IN")}
                    </td>
                    <td className="px-6 py-4 text-center text-sm font-medium text-foreground">
                      {user.totalTransactions}
                    </td>
                    <td className="px-6 py-4 text-right text-sm font-medium text-foreground">
                      {formatMoney(user.monthlySpend, currency, { maximumFractionDigits: 0 })}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-muted-foreground hover:bg-muted transition-colors"
                          title="View"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-muted-foreground hover:bg-muted transition-colors"
                          title="Edit"
                        >
                          <Edit2 className="h-4 w-4" />
                        </button>
                        <button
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
          <div className="md:hidden space-y-3 p-4">
            {filteredUsers.map((user) => (
              <div
                key={user.id}
                className="rounded-lg border border-border bg-muted/50 p-3 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex-1">
                    <p className="text-sm font-medium text-foreground">
                      {user.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {user.email}
                    </p>
                  </div>
                  <div
                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-full border text-xs font-medium ${getStatusColor(
                      user.status
                    )}`}
                  >
                    {getStatusIcon(user.status)}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
                  <div className="bg-card rounded p-2">
                    <p className="text-muted-foreground">Role</p>
                    <p className="font-semibold text-foreground capitalize">
                      {user.role}
                    </p>
                  </div>
                  <div className="bg-card rounded p-2">
                    <p className="text-muted-foreground">Joined</p>
                    <p className="font-semibold text-foreground">
                      {new Date(user.joinDate).toLocaleDateString("en-IN")}
                    </p>
                  </div>
                  <div className="bg-card rounded p-2">
                    <p className="text-muted-foreground">Transactions</p>
                    <p className="font-semibold text-foreground">
                      {user.totalTransactions}
                    </p>
                  </div>
                  <div className="bg-card rounded p-2">
                    <p className="text-muted-foreground">Spend</p>
                    <p className="font-semibold text-foreground">
                      {formatMoney(user.monthlySpend / 1000, currency, { maximumFractionDigits: 1 })}k
                    </p>
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-border hover:bg-muted transition-colors px-3 py-2 text-xs font-medium text-foreground">
                    <Edit2 className="h-3.5 w-3.5" />
                    Edit
                  </button>
                  <button className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-destructive/30 bg-destructive/5 hover:bg-destructive/10 transition-colors px-3 py-2 text-xs font-medium text-destructive">
                    <Trash2 className="h-3.5 w-3.5" />
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {filteredUsers.length === 0 && (
          <div className="flex items-center justify-center h-64 rounded-lg border border-border bg-card">
            <div className="text-center">
              <UserIcon className="h-12 w-12 text-muted-foreground/30 mx-auto mb-3" />
              <p className="text-foreground font-medium">No users found</p>
              <p className="text-xs text-muted-foreground mt-1">
                Try adjusting your search or filter criteria
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
