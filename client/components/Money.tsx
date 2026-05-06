import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney } from "@/lib/money";

export default function Money({
  amount,
  maximumFractionDigits,
  className,
}: {
  amount: number;
  maximumFractionDigits?: number;
  className?: string;
}) {
  const { currency } = useSettings();
  return (
    <span className={className}>
      {formatMoney(amount, currency, maximumFractionDigits !== undefined
        ? { maximumFractionDigits }
        : undefined)}
    </span>
  );
}

