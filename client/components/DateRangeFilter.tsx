import { useState } from "react";
import { Calendar } from "lucide-react";
import { cn } from "@/lib/utils";
import { useSettings, type DateRangeSetting } from "@/contexts/SettingsContext";

interface DateRange {
  label: string;
  value: DateRangeSetting;
}

export default function DateRangeFilter() {
  const [isOpen, setIsOpen] = useState(false);
  const { dateRange, setDateRange } = useSettings();

  const dateRanges: DateRange[] = [
    { label: "Today", value: "today" },
    { label: "This Week", value: "thisWeek" },
    { label: "This Month", value: "thisMonth" },
    { label: "This Year", value: "thisYear" },
  ];

  const selectedLabel =
    dateRanges.find((r) => r.value === dateRange)?.label || "This Month";

  return (
    <div className="relative">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="inline-flex items-center gap-2 rounded-lg border border-border bg-card px-3 py-2 text-sm font-medium text-foreground transition-all hover:bg-muted md:px-4 md:py-2"
      >
        <Calendar className="h-4 w-4" />
        <span className="hidden sm:inline">{selectedLabel}</span>
        <span className="sm:hidden text-xs">
          {selectedLabel.split(" ")[0]}
        </span>
        <svg
          className={cn(
            "h-4 w-4 transition-transform",
            isOpen && "rotate-180"
          )}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </button>

      {isOpen && (
        <>
          <div
            className="fixed inset-0 z-30"
            onClick={() => setIsOpen(false)}
          />
          <div className="absolute right-0 top-full z-40 mt-2 w-48 rounded-lg border border-border bg-card shadow-lg">
            {dateRanges.map((range) => (
              <button
                key={range.value}
                onClick={() => {
                  setDateRange(range.value);
                  setIsOpen(false);
                }}
                className={cn(
                  "block w-full px-4 py-2 text-left text-sm transition-colors first:rounded-t-lg last:rounded-b-lg",
                  dateRange === range.value
                    ? "bg-primary/20 text-primary font-medium"
                    : "text-foreground hover:bg-muted"
                )}
              >
                {range.label}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
