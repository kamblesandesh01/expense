import { useLocation } from "react-router-dom";

export default function Placeholder() {
  const location = useLocation();

  const pages: Record<string, { title: string; description: string }> = {
    "/expenses": {
      title: "Expenses",
      description: "Track and manage all your expenses in detail",
    },
    "/budgets": {
      title: "Budgets",
      description: "Create and manage your spending budgets by category",
    },
    "/analytics": {
      title: "Analytics",
      description: "View detailed insights and reports about your spending patterns",
    },
    "/taxation": {
      title: "Taxation",
      description: "Track tax-related expenses and prepare for tax season",
    },
    "/reports": {
      title: "Reports",
      description: "Generate and download detailed financial reports",
    },
    "/settings": {
      title: "Settings",
      description: "Configure your ExpenseSpy account and preferences",
    },
    "/users": {
      title: "Users",
      description: "Manage user accounts and permissions",
    },
  };

  const pageInfo = pages[location.pathname] || {
    title: "Page",
    description: "This page is coming soon",
  };

  return (
    <div className="flex items-center justify-center min-h-full p-4">
      <div className="text-center">
        <div className="mb-6 flex justify-center">
          <div className="h-16 w-16 rounded-full bg-primary/10 flex items-center justify-center">
            <svg
              className="h-8 w-8 text-primary"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 6v6m0 0v6m0-6h6m0 0h6m-6-6h6m0 0h6"
              />
            </svg>
          </div>
        </div>
        <h1 className="text-3xl font-bold text-foreground mb-2">
          {pageInfo.title}
        </h1>
        <p className="text-muted-foreground mb-6 max-w-md">
          {pageInfo.description}
        </p>
        <p className="text-sm text-muted-foreground/70">
          Continue chatting with Fusion to build out this page
        </p>
      </div>
    </div>
  );
}
