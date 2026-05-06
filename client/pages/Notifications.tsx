import { useState } from "react";
import {
  Bell,
  AlertCircle,
  CheckCircle,
  Info,
  Trash2,
  Archive,
  Filter,
} from "lucide-react";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney } from "@/lib/money";

interface Notification {
  id: string;
  type: "alert" | "warning" | "info" | "success";
  title: string;
  message: string;
  timestamp: Date;
  read: boolean;
  action?: { label: string; href: string };
}

export default function NotificationsPage() {
  const { currency } = useSettings();
  const [notifications, setNotifications] = useState<Notification[]>([
    {
      id: "1",
      type: "alert",
      title: "Budget Exceeded",
      message: `Shopping budget has exceeded by ${formatMoney(2500, currency, { maximumFractionDigits: 0 })}. Current spend: ${formatMoney(12500, currency, { maximumFractionDigits: 0 })} / ${formatMoney(10000, currency, { maximumFractionDigits: 0 })}`,
      timestamp: new Date(Date.now() - 3600000),
      read: false,
      action: { label: "View Budget", href: "/budgets" },
    },
    {
      id: "2",
      type: "warning",
      title: "Approaching Budget Limit",
      message: `Food & Dining budget is at 85% usage. Current spend: ${formatMoney(8500, currency, { maximumFractionDigits: 0 })} / ${formatMoney(10000, currency, { maximumFractionDigits: 0 })}`,
      timestamp: new Date(Date.now() - 7200000),
      read: false,
      action: { label: "View Budget", href: "/budgets" },
    },
    {
      id: "3",
      type: "alert",
      title: "Overdue Bill Reminder",
      message: `Electricity bill of ${formatMoney(2499, currency, { maximumFractionDigits: 0 })} is overdue by 5 days`,
      timestamp: new Date(Date.now() - 86400000),
      read: false,
      action: { label: "Pay Now", href: "/bills" },
    },
    {
      id: "4",
      type: "info",
      title: "Weekly Expense Summary",
      message: `You spent ${formatMoney(15234, currency, { maximumFractionDigits: 0 })} this week, 12% more than last week`,
      timestamp: new Date(Date.now() - 172800000),
      read: true,
    },
    {
      id: "5",
      type: "success",
      title: "Goal Milestone Reached",
      message: "Congratulations! You've reached 75% of your Emergency Fund goal",
      timestamp: new Date(Date.now() - 259200000),
      read: true,
      action: { label: "View Goal", href: "/goals" },
    },
    {
      id: "6",
      type: "warning",
      title: "High Spending Alert",
      message: "Your total spending in the last 7 days exceeds your monthly average",
      timestamp: new Date(Date.now() - 345600000),
      read: true,
    },
    {
      id: "7",
      type: "info",
      title: "Budget Reset",
      message: "Monthly budgets have been reset for the new month",
      timestamp: new Date(Date.now() - 432000000),
      read: true,
    },
    {
      id: "8",
      type: "alert",
      title: "Large Transaction Detected",
      message: `A transaction of ${formatMoney(8999, currency, { maximumFractionDigits: 0 })} from Electronics has been detected`,
      timestamp: new Date(Date.now() - 518400000),
      read: true,
      action: { label: "View Expense", href: "/expenses" },
    },
  ]);

  const [filterType, setFilterType] = useState<"all" | "unread" | "alert" | "warning" | "info" | "success">("all");

  const filteredNotifications = notifications.filter((n) => {
    if (filterType === "unread") return !n.read;
    if (filterType === "all") return true;
    return n.type === filterType;
  });

  const unreadCount = notifications.filter((n) => !n.read).length;

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "alert":
        return { icon: AlertCircle, color: "bg-red-500/20 text-red-600" };
      case "warning":
        return { icon: AlertCircle, color: "bg-yellow-500/20 text-yellow-600" };
      case "success":
        return { icon: CheckCircle, color: "bg-green-500/20 text-green-600" };
      default:
        return { icon: Info, color: "bg-blue-500/20 text-blue-600" };
    }
  };

  const getBgColor = (type: string, read: boolean) => {
    if (read) return "bg-background";
    switch (type) {
      case "alert":
        return "bg-red-500/5";
      case "warning":
        return "bg-yellow-500/5";
      case "success":
        return "bg-green-500/5";
      default:
        return "bg-blue-500/5";
    }
  };

  const handleMarkAsRead = (id: string) => {
    setNotifications(
      notifications.map((n) => (n.id === id ? { ...n, read: true } : n))
    );
  };

  const handleMarkAllAsRead = () => {
    setNotifications(notifications.map((n) => ({ ...n, read: true })));
  };

  const handleDelete = (id: string) => {
    setNotifications(notifications.filter((n) => n.id !== id));
  };

  const handleArchive = (id: string) => {
    setNotifications(
      notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      )
    );
  };

  const formatTime = (date: Date) => {
    const now = new Date();
    const diff = now.getTime() - date.getTime();
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(diff / 3600000);
    const days = Math.floor(diff / 86400000);

    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return date.toLocaleDateString();
  };

  return (
    <div className="w-full h-full overflow-y-auto bg-background">
      <div className="space-y-6 p-4 sm:p-6 md:p-8 max-w-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl flex items-center gap-2">
              <Bell className="h-8 w-8" />
              Notifications
            </h2>
            <p className="text-sm text-muted-foreground md:text-base mt-1">
              Stay updated with alerts and reminders
            </p>
          </div>
          {unreadCount > 0 && (
            <button
              onClick={handleMarkAllAsRead}
              className="text-sm text-primary hover:text-primary/80 transition-colors self-start sm:self-auto"
            >
              Mark all as read
            </button>
          )}
        </div>

        {/* Unread Badge */}
        {unreadCount > 0 && (
          <div className="rounded-lg bg-blue-500/10 border border-blue-500/30 p-4 flex items-center justify-between">
            <div>
              <p className="font-medium text-blue-600">
                {unreadCount} unread notification{unreadCount !== 1 ? "s" : ""}
              </p>
              <p className="text-sm text-blue-600/80 mt-1">
                You have important updates to review
              </p>
            </div>
          </div>
        )}

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2">
          {[
            { id: "all", label: "All" },
            { id: "unread", label: "Unread", count: unreadCount },
            { id: "alert", label: "Alerts", icon: "🔴" },
            { id: "warning", label: "Warnings", icon: "🟡" },
            { id: "success", label: "Success", icon: "🟢" },
          ].map((filter) => (
            <button
              key={filter.id}
              onClick={() =>
                setFilterType(filter.id as typeof filterType)
              }
              className={`px-4 py-2 rounded-lg font-medium text-sm transition-colors ${
                filterType === filter.id
                  ? "bg-primary text-primary-foreground"
                  : "bg-muted text-foreground hover:bg-muted/80"
              }`}
            >
              {filter.icon && `${filter.icon} `}
              {filter.label}
              {filter.count !== undefined && ` (${filter.count})`}
            </button>
          ))}
        </div>

        {/* Notifications List */}
        <div className="space-y-3">
          {filteredNotifications.length > 0 ? (
            filteredNotifications.map((notification) => {
              const { icon: IconComponent, color } =
                getNotificationIcon(notification.type);

              return (
                <div
                  key={notification.id}
                  className={`rounded-lg border border-border p-4 transition-colors ${getBgColor(
                    notification.type,
                    notification.read
                  )}`}
                >
                  <div className="flex gap-4">
                    {/* Icon */}
                    <div className={`rounded-lg p-3 flex-shrink-0 ${color}`}>
                      <IconComponent className="h-5 w-5" />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="flex-1">
                          <h3 className="font-semibold text-foreground">
                            {notification.title}
                          </h3>
                          <p className="text-sm text-muted-foreground mt-1">
                            {notification.message}
                          </p>
                          {notification.action && (
                            <a
                              href={notification.action.href}
                              className="text-sm text-primary hover:text-primary/80 font-medium mt-2 inline-block transition-colors"
                            >
                              {notification.action.label} →
                            </a>
                          )}
                        </div>
                        {!notification.read && (
                          <div className="h-3 w-3 rounded-full bg-primary flex-shrink-0 mt-1" />
                        )}
                      </div>

                      {/* Time & Actions */}
                      <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
                        <span>{formatTime(notification.timestamp)}</span>
                        <div className="flex gap-2">
                          {!notification.read && (
                            <button
                              onClick={() => handleMarkAsRead(notification.id)}
                              className="hover:text-foreground transition-colors"
                            >
                              Mark as read
                            </button>
                          )}
                          <button
                            onClick={() => handleArchive(notification.id)}
                            className="hover:text-foreground transition-colors"
                          >
                            <Archive className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(notification.id)}
                            className="hover:text-destructive transition-colors"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })
          ) : (
            <div className="rounded-lg border border-border bg-card p-8 text-center">
              <Bell className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-muted-foreground">No notifications yet</p>
            </div>
          )}
        </div>

        {/* Notification Settings Info */}
        <div className="rounded-lg border border-border bg-card p-4 space-y-3">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <Filter className="h-4 w-4" />
            Notification Settings
          </h3>
          <p className="text-sm text-muted-foreground">
            You can manage your notification preferences in{" "}
            <a href="/settings" className="text-primary hover:text-primary/80">
              Settings
            </a>
            . Choose which alerts you want to receive and their frequency.
          </p>
        </div>
      </div>
    </div>
  );
}
