import {
  Treemap,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { useState } from "react";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney } from "@/lib/money";

const categoryData = [
  {
    name: "Food & Dining",
    value: 5420,
    color: "#FF6B6B",
    percentage: 18,
  },
  {
    name: "Transportation",
    value: 4230,
    color: "#4F46E5",
    percentage: 14,
  },
  {
    name: "Entertainment",
    value: 3890,
    color: "#10B981",
    percentage: 13,
  },
  {
    name: "Shopping",
    value: 5670,
    color: "#F59E0B",
    percentage: 19,
  },
  {
    name: "Utilities",
    value: 3450,
    color: "#8B5CF6",
    percentage: 12,
  },
  {
    name: "Subscriptions",
    value: 2890,
    color: "#EC4899",
    percentage: 10,
  },
  {
    name: "Healthcare",
    value: 1890,
    color: "#06B6D4",
    percentage: 6,
  },
  {
    name: "Other",
    value: 1320,
    color: "#6B7280",
    percentage: 8,
  },
];

interface CustomNodeProps {
  x?: number;
  y?: number;
  width?: number;
  height?: number;
  name?: string;
  value?: number;
  color?: string;
  percentage?: number;
  __formattedValue?: string;
}

const CustomNode = (props: CustomNodeProps) => {
  const {
    x = 0,
    y = 0,
    width = 0,
    height = 0,
    name,
    value,
    color,
    percentage,
    __formattedValue,
  } = props;

  if (width < 50 || height < 50) {
    return null;
  }

  return (
    <g>
      <rect
        x={x}
        y={y}
        width={width}
        height={height}
        style={{
          fill: color,
          fillOpacity: 0.8,
          stroke: "white",
          strokeWidth: 2,
        }}
      />
      {width > 60 && height > 60 && (
        <>
          <text
            x={x + width / 2}
            y={y + height / 2 - 10}
            textAnchor="middle"
            fill="white"
            fontSize="12"
            fontWeight="bold"
          >
            {name}
          </text>
          <text
            x={x + width / 2}
            y={y + height / 2 + 10}
            textAnchor="middle"
            fill="white"
            fontSize="13"
            fontWeight="600"
          >
            {__formattedValue ?? (typeof value === "number" ? value.toLocaleString() : "")}
          </text>
          <text
            x={x + width / 2}
            y={y + height / 2 + 25}
            textAnchor="middle"
            fill="rgba(255,255,255,0.7)"
            fontSize="11"
          >
            {percentage}%
          </text>
        </>
      )}
    </g>
  );
};

const CustomTooltip = (props: any) => {
  const { active, payload } = props;
  if (active && payload && payload[0]) {
    const data = payload[0].payload;
    return (
      <div className="rounded-lg border border-border bg-card p-3 shadow-lg">
        <p className="text-sm font-semibold text-foreground">{data.name}</p>
        <p className="text-lg font-bold mt-1" style={{ color: data.color }}>
          {data.__formattedValue ?? data.value}
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          {data.percentage}% of total
        </p>
      </div>
    );
  }
  return null;
};

export default function CategoryTreemap() {
  const { currency } = useSettings();
  const [hoveredCategory, setHoveredCategory] = useState<string | null>(null);

  const data = categoryData.map((c) => ({
    ...c,
    __formattedValue: formatMoney(c.value, currency, { maximumFractionDigits: 0 }),
    __formattedShort: formatMoney(c.value / 1000, currency, { maximumFractionDigits: 1 }),
  }));

  return (
    <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm w-full">
      <div className="mb-6">
        <h3 className="text-base sm:text-lg font-semibold text-foreground">
          Expenses by Category
        </h3>
        <p className="text-xs sm:text-sm text-muted-foreground mt-1">
          Interactive breakdown of your spending
        </p>
      </div>

      <div className="bg-gradient-to-br from-primary/5 to-accent/5 rounded-lg p-3 sm:p-4 w-full overflow-x-auto">
        <ResponsiveContainer width="100%" height={280} minWidth={280}>
          <Treemap
            data={data}
            dataKey="value"
            stroke="white"
            fill="#8884d8"
            content={<CustomNode />}
          >
            <Tooltip content={<CustomTooltip />} />
          </Treemap>
        </ResponsiveContainer>
      </div>

      {/* Category Legend */}
      <div className="mt-6">
        <h4 className="text-xs sm:text-sm font-semibold text-foreground mb-4">
          Category Breakdown
        </h4>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 sm:gap-3">
          {data.map((category) => (
            <div
              key={category.name}
              className="rounded-lg border border-border bg-muted/50 p-2 sm:p-3 cursor-pointer transition-all hover:shadow-md hover:border-primary/50"
              onMouseEnter={() => setHoveredCategory(category.name)}
              onMouseLeave={() => setHoveredCategory(null)}
            >
              <div className="flex items-start gap-2">
                <div
                  className="h-2 w-2 sm:h-3 sm:w-3 rounded-full mt-1 flex-shrink-0"
                  style={{ backgroundColor: category.color }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-foreground truncate">
                    {category.name}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-foreground mt-1">
                    {category.__formattedShort}k
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {category.percentage}%
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
