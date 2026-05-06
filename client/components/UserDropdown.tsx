import { useState, useRef, useEffect } from "react";
import { LogOut, Settings, HelpCircle, User } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@/contexts/AuthContext";

export default function UserDropdown() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  // Close dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [isOpen]);

  const userMenuItems = [
    { icon: User, label: "Profile", href: "#" },
    { icon: Settings, label: "Settings", href: "#" },
    { icon: HelpCircle, label: "Help & Support", href: "#" },
  ];

  return (
    <div className="relative" ref={dropdownRef}>
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 rounded-lg p-2 text-foreground transition-colors hover:bg-muted md:gap-3"
      >
        <div className="hidden items-center gap-2 sm:flex">
          <div className="text-right">
            <p className="text-sm font-medium leading-none">
              {user?.fullName ?? "User"}
            </p>
            <p className="text-xs text-muted-foreground">{user?.role ?? "user"}</p>
          </div>
        </div>
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-primary-foreground font-semibold text-sm hover:opacity-90 transition-opacity">
          {user?.fullName?.[0]?.toUpperCase() ?? "U"}
        </div>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-30"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full z-40 mt-2 w-56 rounded-lg border border-border bg-card shadow-lg">
            {/* User Info Section */}
            <div className="border-b border-border px-4 py-3 sm:hidden">
              <p className="text-sm font-medium text-foreground">
                {user?.fullName ?? "User"}
              </p>
              <p className="text-xs text-muted-foreground">{user?.email ?? ""}</p>
            </div>

            {/* Menu Items */}
            <div className="py-1">
              {userMenuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    onClick={(e) => {
                      e.preventDefault();
                      setIsOpen(false);
                    }}
                    className="flex items-center gap-3 px-4 py-2 text-sm text-foreground transition-colors hover:bg-muted first:rounded-t-lg"
                  >
                    <Icon className="h-4 w-4" />
                    <span>{item.label}</span>
                  </a>
                );
              })}
            </div>

            {/* Logout Section */}
            <div className="border-t border-border py-1">
              <button
                onClick={() => {
                  setIsOpen(false);
                  logout();
                  navigate("/login", { replace: true });
                }}
                className="flex w-full items-center gap-3 px-4 py-2 text-sm text-destructive transition-colors hover:bg-destructive/5 rounded-b-lg"
              >
                <LogOut className="h-4 w-4" />
                <span>Logout</span>
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
