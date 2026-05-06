import { Save, Bell, Lock, Palette, User, Zap, HelpCircle, LogOut, ChevronRight } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";
import { useSettings, type ThemeSetting } from "@/contexts/SettingsContext";
import { formatMoney } from "@/lib/money";

export default function SettingsPage() {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const { theme, setTheme, currency, setCurrency } = useSettings();
  const [activeTab, setActiveTab] = useState("account");
  const [formData, setFormData] = useState({
    fullName: "Alex Johnson",
    email: "alex@example.com",
    phone: "+91 98765 43210",
  });
  const [savedMessage, setSavedMessage] = useState(false);
  const [notifications, setNotifications] = useState({
    budgetAlerts: true,
    expenseReminders: true,
    transactionAlerts: true,
    weeklySummary: true,
  });
  const [dateFormat, setDateFormat] = useState("DD/MM/YYYY");
  const [twoFactorEnabled, setTwoFactorEnabled] = useState(false);
  const [confirmAction, setConfirmAction] = useState<null | { title: string; description: string; onConfirm: () => void }>(null);

  const settingsSections = [
    { id: "account", label: "Account", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "security", label: "Security", icon: Lock },
    { id: "preferences", label: "Preferences", icon: Palette },
    { id: "billing", label: "Billing", icon: Zap },
    { id: "help", label: "Help & Support", icon: HelpCircle },
  ];

  return (
    <div className="w-full h-full overflow-y-auto bg-background">
      <div className="space-y-6 p-4 sm:p-6 md:p-8 max-w-full">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
            Settings
          </h2>
          <p className="text-sm text-muted-foreground md:text-base mt-1">
            Manage your account preferences and settings
          </p>
        </div>

        {/* Settings Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Navigation */}
          <div className="lg:col-span-1">
            <div className="rounded-lg border border-border bg-card p-2 space-y-1 sticky top-20">
              {settingsSections.map((section) => {
                const Icon = section.icon;
                return (
                  <button
                    key={section.id}
                    onClick={() => setActiveTab(section.id)}
                    className={`w-full flex items-center gap-3 rounded-lg px-4 py-3 transition-colors text-left ${
                      activeTab === section.id
                        ? "bg-primary text-primary-foreground"
                        : "text-foreground hover:bg-muted"
                    }`}
                  >
                    <Icon className="h-4 w-4" />
                    <span className="text-sm font-medium">{section.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Settings Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Account Settings */}
            {activeTab === "account" && (
              <div className="space-y-6">
                <div className="rounded-lg border border-border bg-card p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    Profile Information
                  </h3>
                  <div className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={formData.fullName}
                          onChange={(e) =>
                            setFormData({ ...formData, fullName: e.target.value })
                          }
                          className="w-full rounded-lg border border-border bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-foreground mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={(e) =>
                            setFormData({ ...formData, email: e.target.value })
                          }
                          className="w-full rounded-lg border border-border bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-foreground mb-2">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full rounded-lg border border-border bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                      />
                    </div>
                    <button
                      onClick={() => {
                        setSavedMessage(true);
                        setTimeout(() => setSavedMessage(false), 3000);
                      }}
                      className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium transition-all hover:shadow-lg"
                    >
                      <Save className="h-4 w-4" />
                      Save Changes
                    </button>
                    {savedMessage && (
                      <p className="text-xs text-accent font-medium">
                        ✓ Changes saved successfully!
                      </p>
                    )}
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-card p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    Account Status
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <span className="text-sm text-foreground">Plan Type</span>
                      <span className="text-sm font-semibold text-primary">Premium</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <span className="text-sm text-foreground">Member Since</span>
                      <span className="text-sm font-semibold">Jan 15, 2024</span>
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg bg-muted/50">
                      <span className="text-sm text-foreground">Renewal Date</span>
                      <span className="text-sm font-semibold">Jan 15, 2026</span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Notification Settings */}
            {activeTab === "notifications" && (
              <div className="rounded-lg border border-border bg-card p-4 sm:p-6">
                <h3 className="text-lg font-semibold text-foreground mb-6">
                  Notification Preferences
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => setNotifications({ ...notifications, budgetAlerts: !notifications.budgetAlerts })}
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">Budget Alerts</p>
                      <p className="text-xs text-muted-foreground mt-1">Get notified when approaching budget limits</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifications.budgetAlerts}
                      onChange={() => {}}
                      className="h-5 w-5 rounded border-border text-primary cursor-pointer"
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => setNotifications({ ...notifications, expenseReminders: !notifications.expenseReminders })}
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">Expense Reminders</p>
                      <p className="text-xs text-muted-foreground mt-1">Daily reminders to log expenses</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifications.expenseReminders}
                      onChange={() => {}}
                      className="h-5 w-5 rounded border-border text-primary cursor-pointer"
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => setNotifications({ ...notifications, transactionAlerts: !notifications.transactionAlerts })}
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">Transaction Alerts</p>
                      <p className="text-xs text-muted-foreground mt-1">Large transaction notifications</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifications.transactionAlerts}
                      onChange={() => {}}
                      className="h-5 w-5 rounded border-border text-primary cursor-pointer"
                    />
                  </div>
                  <div className="flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors cursor-pointer"
                    onClick={() => setNotifications({ ...notifications, weeklySummary: !notifications.weeklySummary })}
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">Weekly Summary</p>
                      <p className="text-xs text-muted-foreground mt-1">Weekly financial summary email</p>
                    </div>
                    <input
                      type="checkbox"
                      checked={notifications.weeklySummary}
                      onChange={() => {}}
                      className="h-5 w-5 rounded border-border text-primary cursor-pointer"
                    />
                  </div>
                </div>
              </div>
            )}

            {/* Security Settings */}
            {activeTab === "security" && (
              <div className="space-y-6">
                <div className="rounded-lg border border-border bg-card p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    Password
                  </h3>
                  <button
                    onClick={() => toast.info("Password change will be added soon")}
                    className="flex items-center justify-between w-full p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors"
                  >
                    <span className="text-sm text-foreground">Change Password</span>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </button>
                </div>

                <div className="rounded-lg border border-border bg-card p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    Two-Factor Authentication
                  </h3>
                  <div
                    onClick={() => setTwoFactorEnabled(!twoFactorEnabled)}
                    className="flex items-center justify-between p-4 rounded-lg border border-border bg-muted/50 hover:bg-muted transition-colors cursor-pointer"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        Enable 2FA {twoFactorEnabled && "(Active)"}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Add an extra layer of security to your account
                      </p>
                    </div>
                    <input
                      type="checkbox"
                      checked={twoFactorEnabled}
                      onChange={() => {}}
                      className="h-5 w-5 rounded border-border text-primary cursor-pointer"
                    />
                  </div>
                </div>

                <div className="rounded-lg border border-border bg-card p-4 sm:p-6">
                  <h3 className="text-lg font-semibold text-foreground mb-4">
                    Active Sessions
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                      <div>
                        <p className="text-sm font-medium text-foreground">
                          Chrome on Windows
                        </p>
                        <p className="text-xs text-muted-foreground">
                          Last active: 2 hours ago
                        </p>
                      </div>
                      <span className="text-xs text-accent font-semibold">
                        Current
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Preferences */}
            {activeTab === "preferences" && (
              <div className="rounded-lg border border-border bg-card p-4 sm:p-6">
                <h3 className="text-lg font-semibold text-foreground mb-6">
                  Display Preferences
                </h3>
                <div className="space-y-4">
                  <div>
                    <label className="text-sm font-medium text-foreground block mb-2">
                      Theme
                    </label>
                    <select
                      value={theme}
                      onChange={(e) => {
                        const nextTheme = e.target.value as ThemeSetting;
                        setTheme(nextTheme);
                        toast.success(`Theme set to ${nextTheme}`);
                      }}
                      className="w-full rounded-lg border border-border bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      <option value="light">Light</option>
                      <option value="dark">Dark</option>
                      <option value="system">System</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground block mb-2">
                      Currency
                    </label>
                    <select
                      value={currency}
                      onChange={(e) => {
                        const nextCurrency = e.target.value;
                        setCurrency(nextCurrency);
                        toast.success(
                          `Currency set to ${formatMoney(1234.56, nextCurrency)}`,
                        );
                      }}
                      className="w-full rounded-lg border border-border bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      <option value="INR">Indian Rupee (₹)</option>
                      <option value="USD">US Dollar ($)</option>
                      <option value="EUR">Euro (€)</option>
                    </select>
                  </div>
                  <div>
                    <label className="text-sm font-medium text-foreground block mb-2">
                      Date Format
                    </label>
                    <select
                      value={dateFormat}
                      onChange={(e) => {
                        setDateFormat(e.target.value);
                        localStorage.setItem("dateFormat", e.target.value);
                      }}
                      className="w-full rounded-lg border border-border bg-background px-4 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50"
                    >
                      <option value="DD/MM/YYYY">DD/MM/YYYY</option>
                      <option value="MM/DD/YYYY">MM/DD/YYYY</option>
                      <option value="YYYY-MM-DD">YYYY-MM-DD</option>
                    </select>
                  </div>
                </div>
              </div>
            )}

            {/* Billing */}
            {activeTab === "billing" && (
              <div className="rounded-lg border border-border bg-card p-4 sm:p-6">
                <h3 className="text-lg font-semibold text-foreground mb-6">
                  Billing Information
                </h3>
                <div className="space-y-4">
                  <div className="p-4 rounded-lg bg-muted/50">
                    <p className="text-sm text-muted-foreground">
                      Current Plan: <span className="text-foreground font-semibold">Premium</span>
                    </p>
                    <p className="text-sm text-muted-foreground mt-2">
                      {formatMoney(499, currency, { maximumFractionDigits: 0 })}/month • Auto-renew on Jan 15, 2026
                    </p>
                  </div>
                  <button
                    onClick={() => toast.info("Payment method management will be added soon")}
                    className="w-full flex items-center justify-center gap-2 rounded-lg border border-border hover:bg-muted transition-colors px-4 py-2 text-sm font-medium text-foreground"
                  >
                    Manage Payment Method
                  </button>
                  <button
                    onClick={() => {
                      setConfirmAction({
                        title: "Cancel Subscription",
                        description:
                          "Are you sure you want to cancel your subscription? You can re-subscribe any time.",
                        onConfirm: () => {
                          toast.success(
                            "Subscription cancellation initiated. You will receive a confirmation email.",
                          );
                        },
                      });
                    }}
                    className="w-full flex items-center justify-center gap-2 rounded-lg border border-border hover:bg-muted transition-colors px-4 py-2 text-sm font-medium text-destructive hover:text-destructive/80"
                  >
                    Cancel Subscription
                  </button>
                </div>
              </div>
            )}

            {/* Help & Support */}
            {activeTab === "help" && (
              <div className="rounded-lg border border-border bg-card p-4 sm:p-6">
                <h3 className="text-lg font-semibold text-foreground mb-6">
                  Help & Support
                </h3>
                <div className="space-y-3">
                  <button
                    onClick={() => toast.info("Documentation will be added soon")}
                    className="w-full flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors text-left"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">Documentation</p>
                      <p className="text-xs text-muted-foreground mt-1">Read our comprehensive guides</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  </button>
                  <button
                    onClick={() => toast.info("Contact support will be added soon")}
                    className="w-full flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors text-left"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">Contact Support</p>
                      <p className="text-xs text-muted-foreground mt-1">Get help from our support team</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  </button>
                  <button
                    onClick={() => toast.info("Bug report will be added soon")}
                    className="w-full flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors text-left"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">Report a Bug</p>
                      <p className="text-xs text-muted-foreground mt-1">Help us improve the app</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  </button>
                  <button
                    onClick={() => toast.info("Feature requests will be added soon")}
                    className="w-full flex items-center justify-between p-4 rounded-lg border border-border hover:bg-muted/50 transition-colors text-left"
                  >
                    <div>
                      <p className="text-sm font-medium text-foreground">Request Feature</p>
                      <p className="text-xs text-muted-foreground mt-1">Suggest a new feature</p>
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                  </button>
                </div>

                <div className="mt-6 pt-6 border-t border-border">
                  <button
                    onClick={() => {
                      setConfirmAction({
                        title: "Sign out",
                        description: "Are you sure you want to sign out?",
                        onConfirm: () => {
                          logout();
                          toast.success("Signed out");
                          navigate("/login", { replace: true });
                        },
                      });
                    }}
                    className="flex items-center gap-2 text-sm font-medium text-destructive hover:text-destructive/80 transition-colors"
                  >
                    <LogOut className="h-4 w-4" />
                    Sign Out
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {confirmAction && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-5">
            <div>
              <h3 className="text-xl font-bold text-foreground">{confirmAction.title}</h3>
              <p className="text-sm text-muted-foreground mt-1">{confirmAction.description}</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setConfirmAction(null)}
                className="flex-1 py-2 px-4 rounded-lg border border-border hover:bg-muted transition-colors text-foreground font-medium"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  const action = confirmAction;
                  setConfirmAction(null);
                  action.onConfirm();
                }}
                className="flex-1 py-2 px-4 rounded-lg bg-destructive text-destructive-foreground hover:opacity-90 transition-all font-medium"
              >
                Confirm
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
