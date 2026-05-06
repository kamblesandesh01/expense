import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Menu,
  X,
  BarChart3,
  Wallet,
  TrendingUp,
  Settings,
  FileText,
  PieChart,
  Calculator,
  Users,
  Bell,
  Target,
  Clock,
  Tag,
  RotateCw,
  Camera,
} from "lucide-react";
import { cn } from "@/lib/utils";
import DateRangeFilter from "./DateRangeFilter";
import ThemeToggle from "./ThemeToggle";
import UserDropdown from "./UserDropdown";
import Footer from "./Footer";
import { useAuth } from "@/contexts/AuthContext";
import BrandLogo from "@/components/BrandLogo";

interface LayoutProps {
  children: React.ReactNode;
}

const userNavigation = [
  { name: "Dashboard", href: "/", icon: BarChart3 },
  { name: "Expenses", href: "/expenses", icon: Wallet },
  { name: "Categories", href: "/categories", icon: Tag },
  { name: "Recurring", href: "/recurring-expenses", icon: RotateCw },
  { name: "Receipts", href: "/receipt-scanner", icon: Camera },
  { name: "Budgets", href: "/budgets", icon: PieChart },
  { name: "Insights", href: "/insights", icon: TrendingUp },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Goals", href: "/goals", icon: Target },
  { name: "Bills", href: "/bills", icon: Clock },
  { name: "Notifications", href: "/notifications", icon: Bell },
  { name: "Taxation", href: "/taxation", icon: Calculator },
  { name: "Reports", href: "/reports", icon: FileText },
  { name: "Settings", href: "/settings", icon: Settings },
];

const adminNavigation = [
  { name: "Dashboard", href: "/", icon: BarChart3 },
  { name: "Users", href: "/users", icon: Users },
  { name: "Expenses", href: "/expenses", icon: Wallet },
  { name: "Categories", href: "/categories", icon: Tag },
  { name: "Recurring", href: "/recurring-expenses", icon: RotateCw },
  { name: "Receipts", href: "/receipt-scanner", icon: Camera },
  { name: "Budgets", href: "/budgets", icon: PieChart },
  { name: "Insights", href: "/insights", icon: TrendingUp },
  { name: "Analytics", href: "/analytics", icon: BarChart3 },
  { name: "Goals", href: "/goals", icon: Target },
  { name: "Bills", href: "/bills", icon: Clock },
  { name: "Notifications", href: "/notifications", icon: Bell },
  { name: "Taxation", href: "/taxation", icon: Calculator },
  { name: "Reports", href: "/reports", icon: FileText },
  { name: "Settings", href: "/settings", icon: Settings },
];

const pagetitles: Record<string, string> = {
  "/": "Dashboard",
  "/expenses": "Expenses",
  "/categories": "Categories",
  "/recurring-expenses": "Recurring Expenses",
  "/receipt-scanner": "Receipt Scanner",
  "/budgets": "Budgets",
  "/insights": "Insights",
  "/analytics": "Analytics",
  "/goals": "Goals",
  "/bills": "Bills",
  "/notifications": "Notifications",
  "/taxation": "Taxation",
  "/reports": "Reports",
  "/settings": "Settings",
  "/users": "Users",
};

export default function Layout({ children }: LayoutProps) {
  const { user } = useAuth();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const userRole = user?.role ?? "user";
  const navigation = userRole === "admin" ? adminNavigation : userNavigation;
  const pageTitle = pagetitles[location.pathname] || "Page";

  return (
    <div className="flex h-screen bg-background">
      {/* Mobile Sidebar Overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-50 bg-sidebar text-sidebar-foreground transition-all duration-300 md:relative md:translate-x-0 md:z-0",
          // Mobile: hamburger menu
          "md:w-64",
          // Tablet: collapsible
          sidebarCollapsed ? "md:w-20" : "md:w-64",
          // Mobile state
          sidebarOpen ? "translate-x-0 w-64" : "-translate-x-full md:translate-x-0"
        )}
      >
        <div className="flex h-full flex-col">
          {/* Sidebar Header */}
          <div className="flex items-center justify-between border-b border-sidebar-border px-4 py-4 md:px-6">
            {!sidebarCollapsed && (
              <Link to="/" className="flex items-center gap-2">
                <BrandLogo size={32} className="flex-shrink-0" alt="ExpenseSpy" />
                <span className="text-lg font-bold text-sidebar-primary hidden md:inline">
                  ExpenseSpy
                </span>
              </Link>
            )}
            {sidebarCollapsed && (
              <Link
                to="/"
                className="mx-auto"
              >
                <BrandLogo size={32} alt="ExpenseSpy" />
              </Link>
            )}
            <button
              onClick={() => setSidebarOpen(false)}
              className="md:hidden text-sidebar-foreground hover:text-sidebar-primary"
            >
              <X className="h-5 w-5" />
            </button>
            <button
              onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
              className="hidden md:inline-flex text-sidebar-foreground hover:text-sidebar-primary transition-colors"
              title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            >
              <svg
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    sidebarCollapsed
                      ? "M13 5l7 7m0 0l-7 7m7-7H5"
                      : "M11 19l-7-7m0 0l7-7m-7 7h16"
                  }
                />
              </svg>
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 space-y-1 px-2 py-4 md:px-3">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setSidebarOpen(false)}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 transition-colors",
                    isActive
                      ? "bg-sidebar-primary text-sidebar-primary-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                  title={sidebarCollapsed ? item.name : undefined}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  {!sidebarCollapsed && (
                    <span className="text-sm font-medium">{item.name}</span>
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Sidebar Footer */}
          {!sidebarCollapsed && (
            <div className="border-t border-sidebar-border p-4">
              <div className="rounded-lg bg-sidebar-accent/10 p-3">
                <p className="text-xs font-semibold text-sidebar-accent">
                  Premium Plan
                </p>
                <p className="mt-1 text-xs text-sidebar-foreground/70">
                  Upgrade your account for more features
                </p>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* Main Content */}
      <div className="flex flex-1 flex-col overflow-hidden bg-background">
        {/* Header - Sticky */}
        <header className="sticky top-0 z-20 border-b border-border bg-card/95 backdrop-blur supports-[backdrop-filter]:bg-card/60 shadow-sm flex-shrink-0">
          {/* Mobile/Tablet: Single Row */}
          <div className="flex md:hidden items-center justify-between gap-3 px-4 py-3 sm:px-6">
            <button
              onClick={() => setSidebarOpen(true)}
              className="inline-flex items-center justify-center rounded-md p-2 text-foreground hover:bg-muted transition-colors"
              title="Open menu"
            >
              <Menu className="h-5 w-5" />
            </button>

            <h1 className="text-base font-semibold text-foreground flex-1">
              {pageTitle}
            </h1>

            <div className="flex items-center gap-2">
              <ThemeToggle />
              <UserDropdown />
            </div>
          </div>

          {/* Desktop: Two Rows */}
          <div className="hidden md:block">
            {/* First Row - Title and Date Filter */}
            <div className="flex items-center justify-between gap-4 px-6 py-3 border-b border-border">
              <h1 className="text-2xl font-bold text-foreground">
                {pageTitle}
              </h1>
              <DateRangeFilter />
            </div>

            {/* Second Row - Actions */}
            <div className="flex items-center justify-between gap-4 px-6 py-3">
              <p className="text-sm text-muted-foreground">
                {new Date().toLocaleDateString("en-US", {
                  weekday: "long",
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>

              <div className="flex items-center gap-2 sm:gap-4">
                <button
                  className="rounded-lg p-2 text-foreground hover:bg-muted transition-colors relative"
                  title="Notifications"
                >
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-destructive" />
                </button>

                <div className="h-6 w-px bg-border" />

                <ThemeToggle />
                <UserDropdown />
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-auto bg-background">
          {children}
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
