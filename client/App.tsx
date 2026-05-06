import "./global.css";

import { lazy, Suspense } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Layout from "./components/Layout";
import Index from "./pages/Index";
import Expenses from "./pages/Expenses";
import Categories from "./pages/Categories";
import Budgets from "./pages/Budgets";
import RecurringExpenses from "./pages/RecurringExpenses";
import ReceiptScanner from "./pages/ReceiptScanner";
import CurrencyConverter from "./pages/CurrencyConverter";
import SplitExpenses from "./pages/SplitExpenses";
import Taxation from "./pages/Taxation";
import Settings from "./pages/Settings";
import Goals from "./pages/Goals";
import Bills from "./pages/Bills";
import Notifications from "./pages/Notifications";
import Users from "./pages/Users";
import NotFound from "./pages/NotFound";
import LoginForm from "./components/auth/LoginForm";
import SignupForm from "./components/auth/SignupForm";
import { AuthProvider, useAuth } from "./contexts/AuthContext";
import { SettingsProvider } from "./contexts/SettingsContext";

const Insights = lazy(() => import("./pages/Insights"));
const Investments = lazy(() => import("./pages/Investments"));
const Analytics = lazy(() => import("./pages/Analytics"));
const Reports = lazy(() => import("./pages/Reports"));

const queryClient = new QueryClient();

function AppRoutes() {
  const { isAuthenticated, isInitializing } = useAuth();

  if (isInitializing) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <div className="text-sm text-muted-foreground">Loading session...</div>
      </div>
    );
  }

  return (
    <BrowserRouter>
      {isAuthenticated ? (
        <Layout>
          <Suspense
            fallback={
              <div className="min-h-screen flex items-center justify-center text-muted-foreground text-sm">
                Loading page...
              </div>
            }
          >
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/expenses" element={<Expenses />} />
              <Route path="/categories" element={<Categories />} />
              <Route path="/recurring-expenses" element={<RecurringExpenses />} />
              <Route path="/receipt-scanner" element={<ReceiptScanner />} />
              <Route path="/budgets" element={<Budgets />} />
              <Route path="/insights" element={<Insights />} />
              <Route path="/currency-converter" element={<CurrencyConverter />} />
              <Route path="/split-expenses" element={<SplitExpenses />} />
              <Route path="/investments" element={<Investments />} />
              <Route path="/analytics" element={<Analytics />} />
              <Route path="/taxation" element={<Taxation />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/goals" element={<Goals />} />
              <Route path="/bills" element={<Bills />} />
              <Route path="/notifications" element={<Notifications />} />
              <Route path="/users" element={<Users />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/login" element={<Navigate to="/" replace />} />
              <Route path="/signup" element={<Navigate to="/" replace />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </Layout>
      ) : (
        <Routes>
          <Route path="/login" element={<LoginForm />} />
          <Route path="/signup" element={<SignupForm />} />
          <Route path="/" element={<Navigate to="/login" replace />} />
          <Route path="*" element={<Navigate to="/login" replace />} />
        </Routes>
      )}
    </BrowserRouter>
  );
}

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <SettingsProvider>
          <AuthProvider>
            <AppRoutes />
          </AuthProvider>
        </SettingsProvider>
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
