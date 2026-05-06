import { useState } from "react";
import { ArrowRightLeft, TrendingUp, History } from "lucide-react";

type Currency = "INR" | "USD" | "EUR" | "GBP" | "JPY" | "CAD" | "AUD" | "SGD";

const CURRENCIES: Record<Currency, { symbol: string; name: string }> = {
  INR: { symbol: "₹", name: "Indian Rupee" },
  USD: { symbol: "$", name: "US Dollar" },
  EUR: { symbol: "€", name: "Euro" },
  GBP: { symbol: "£", name: "British Pound" },
  JPY: { symbol: "¥", name: "Japanese Yen" },
  CAD: { symbol: "C$", name: "Canadian Dollar" },
  AUD: { symbol: "A$", name: "Australian Dollar" },
  SGD: { symbol: "S$", name: "Singapore Dollar" },
};

// Simulated exchange rates (relative to INR)
const EXCHANGE_RATES: Record<Currency, number> = {
  INR: 1,
  USD: 0.012,
  EUR: 0.011,
  GBP: 0.0095,
  JPY: 1.8,
  CAD: 0.016,
  AUD: 0.018,
  SGD: 0.016,
};

interface ConversionRecord {
  id: string;
  fromAmount: number;
  fromCurrency: Currency;
  toCurrency: Currency;
  toAmount: number;
  rate: number;
  timestamp: Date;
}

interface ExpenseInMultipleCurrencies {
  id: string;
  description: string;
  originalAmount: number;
  originalCurrency: Currency;
  conversions: Partial<Record<Currency, number>>;
}

export default function CurrencyConverterPage() {
  const [fromAmount, setFromAmount] = useState(1000);
  const [fromCurrency, setFromCurrency] = useState<Currency>("INR");
  const [toCurrency, setToCurrency] = useState<Currency>("USD");
  const [history, setHistory] = useState<ConversionRecord[]>([
    {
      id: "1",
      fromAmount: 5000,
      fromCurrency: "INR",
      toCurrency: "USD",
      toAmount: 60,
      rate: 0.012,
      timestamp: new Date(Date.now() - 86400000),
    },
    {
      id: "2",
      fromAmount: 10000,
      fromCurrency: "INR",
      toCurrency: "EUR",
      toAmount: 110,
      rate: 0.011,
      timestamp: new Date(Date.now() - 172800000),
    },
  ]);

  const [defaultCurrency, setDefaultCurrency] = useState<Currency>("INR");
  const [expensesInMultipleCurrencies, setExpensesInMultipleCurrencies] =
    useState<ExpenseInMultipleCurrencies[]>([
      {
        id: "1",
        description: "Coffee at Starbucks (NYC)",
        originalAmount: 5.5,
        originalCurrency: "USD",
        conversions: {
          INR: 459,
          EUR: 5,
          GBP: 4.4,
        },
      },
      {
        id: "2",
        description: "Train ticket (London)",
        originalAmount: 25,
        originalCurrency: "GBP",
        conversions: {
          INR: 2625,
          USD: 31.5,
          EUR: 29,
        },
      },
    ]);

  const convert = (amount: number, from: Currency, to: Currency): number => {
    if (from === to) return amount;
    const inINR = amount / EXCHANGE_RATES[from];
    const result = inINR * EXCHANGE_RATES[to];
    return Math.round(result * 100) / 100;
  };

  const convertedAmount = convert(fromAmount, fromCurrency, toCurrency);
  const exchangeRate = EXCHANGE_RATES[toCurrency] / EXCHANGE_RATES[fromCurrency];

  const handleConvert = () => {
    const newRecord: ConversionRecord = {
      id: Date.now().toString(),
      fromAmount,
      fromCurrency,
      toCurrency,
      toAmount: convertedAmount,
      rate: exchangeRate,
      timestamp: new Date(),
    };
    setHistory([newRecord, ...history]);
  };

  const handleSwapCurrencies = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };

  const convertExpenseToDefault = (
    amount: number,
    currency: Currency
  ): number => {
    return convert(amount, currency, defaultCurrency);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  };

  return (
    <div className="w-full h-full overflow-y-auto bg-background">
      <div className="space-y-6 p-4 sm:p-6 md:p-8 max-w-full">
        {/* Header */}
        <div>
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl flex items-center gap-2">
            <ArrowRightLeft className="h-8 w-8" />
            Currency Converter
          </h2>
          <p className="text-sm text-muted-foreground md:text-base mt-1">
            Convert between multiple currencies with real-time rates
          </p>
        </div>

        {/* Main Converter */}
        <div className="rounded-lg border border-border bg-card p-6 space-y-6">
          <h3 className="font-semibold text-foreground text-lg">
            Quick Converter
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
            {/* From */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                From
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={fromAmount}
                  onChange={(e) => setFromAmount(parseFloat(e.target.value) || 0)}
                  className="flex-1 px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <select
                  value={fromCurrency}
                  onChange={(e) => setFromCurrency(e.target.value as Currency)}
                  className="px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 min-w-fit"
                >
                  {Object.entries(CURRENCIES).map(([code, data]) => (
                    <option key={code} value={code}>
                      {code}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Swap Button */}
            <div className="flex justify-center">
              <button
                onClick={handleSwapCurrencies}
                className="p-3 rounded-lg bg-primary/20 hover:bg-primary/30 text-primary transition-colors"
                title="Swap currencies"
              >
                <ArrowRightLeft className="h-5 w-5" />
              </button>
            </div>

            {/* To */}
            <div>
              <label className="block text-sm font-medium text-foreground mb-2">
                To
              </label>
              <div className="flex gap-2">
                <input
                  type="number"
                  value={convertedAmount}
                  disabled
                  className="flex-1 px-4 py-2 rounded-lg border border-border bg-muted text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                />
                <select
                  value={toCurrency}
                  onChange={(e) => setToCurrency(e.target.value as Currency)}
                  className="px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 min-w-fit"
                >
                  {Object.entries(CURRENCIES).map(([code, data]) => (
                    <option key={code} value={code}>
                      {code}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Exchange Rate Info */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-border">
            <div>
              <p className="text-xs text-muted-foreground mb-1">Exchange Rate</p>
              <p className="text-lg font-bold text-foreground">
                1 {fromCurrency} = {exchangeRate.toFixed(6)} {toCurrency}
              </p>
            </div>
            <div>
              <p className="text-xs text-muted-foreground mb-1">
                Amount to Receive
              </p>
              <p className="text-lg font-bold text-primary">
                {CURRENCIES[toCurrency].symbol}
                {convertedAmount.toLocaleString("en-IN")}
              </p>
            </div>
            <div>
              <button
                onClick={handleConvert}
                className="w-full py-2 px-4 rounded-lg bg-primary hover:shadow-lg transition-all text-primary-foreground font-medium"
              >
                Save to History
              </button>
            </div>
          </div>
        </div>

        {/* Default Currency Setting */}
        <div className="rounded-lg border border-border bg-card p-6">
          <h3 className="font-semibold text-foreground mb-4">
            Default Currency
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            This currency will be used for primary display across the app
          </p>
          <select
            value={defaultCurrency}
            onChange={(e) => setDefaultCurrency(e.target.value as Currency)}
            className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
          >
            {Object.entries(CURRENCIES).map(([code, data]) => (
              <option key={code} value={code}>
                {code} - {data.name}
              </option>
            ))}
          </select>
        </div>

        {/* Conversion History */}
        <div>
          <h3 className="font-semibold text-foreground text-lg mb-4 flex items-center gap-2">
            <History className="h-5 w-5" />
            Conversion History
          </h3>
          <div className="space-y-3">
            {history.length > 0 ? (
              history.map((record) => (
                <div
                  key={record.id}
                  className="rounded-lg border border-border bg-card p-4"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                    <div className="flex-1">
                      <p className="font-medium text-foreground">
                        {CURRENCIES[record.fromCurrency].symbol}
                        {record.fromAmount.toLocaleString("en-IN")} {record.fromCurrency}{" "}
                        →{" "}
                        {CURRENCIES[record.toCurrency].symbol}
                        {record.toAmount.toLocaleString("en-IN")} {record.toCurrency}
                      </p>
                      <p className="text-xs text-muted-foreground mt-1">
                        Rate: 1 {record.fromCurrency} ={" "}
                        {record.rate.toFixed(6)} {record.toCurrency}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground">
                        {formatDate(record.timestamp)}
                      </p>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="rounded-lg border border-border bg-card p-8 text-center">
                <p className="text-muted-foreground">
                  No conversion history yet
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Multi-Currency Expenses */}
        <div>
          <h3 className="font-semibold text-foreground text-lg mb-4">
            Expenses in Multiple Currencies
          </h3>
          <p className="text-sm text-muted-foreground mb-4">
            View your expenses converted to {defaultCurrency}
          </p>
          <div className="space-y-3">
            {expensesInMultipleCurrencies.map((expense) => {
              const convertedToDefault = convertExpenseToDefault(
                expense.originalAmount,
                expense.originalCurrency
              );

              return (
                <div
                  key={expense.id}
                  className="rounded-lg border border-border bg-card p-4"
                >
                  <div className="mb-4">
                    <h4 className="font-medium text-foreground">
                      {expense.description}
                    </h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      Original:{" "}
                      {CURRENCIES[expense.originalCurrency].symbol}
                      {expense.originalAmount.toLocaleString("en-IN")}{" "}
                      {expense.originalCurrency}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    <div className="p-3 rounded-lg bg-muted/50">
                      <p className="text-xs text-muted-foreground mb-1">
                        In {defaultCurrency}
                      </p>
                      <p className="font-bold text-foreground">
                        {CURRENCIES[defaultCurrency].symbol}
                        {convertedToDefault.toLocaleString("en-IN")}
                      </p>
                    </div>

                    {Object.entries(expense.conversions).map(
                      ([curr, amount]) => (
                        <div
                          key={curr}
                          className="p-3 rounded-lg bg-muted/50"
                        >
                          <p className="text-xs text-muted-foreground mb-1">
                            In {curr}
                          </p>
                          <p className="font-bold text-foreground">
                            {CURRENCIES[curr as Currency].symbol}
                            {typeof amount === "number"
                              ? amount.toLocaleString("en-IN")
                              : "0"}
                          </p>
                        </div>
                      )
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Exchange Rates Table */}
        <div>
          <h3 className="font-semibold text-foreground text-lg mb-4 flex items-center gap-2">
            <TrendingUp className="h-5 w-5" />
            Current Exchange Rates (vs INR)
          </h3>
          <div className="rounded-lg border border-border bg-card overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-border bg-muted/50">
                    <th className="text-left p-4 font-semibold text-foreground">
                      Currency
                    </th>
                    <th className="text-left p-4 font-semibold text-foreground">
                      Code
                    </th>
                    <th className="text-right p-4 font-semibold text-foreground">
                      Rate
                    </th>
                    <th className="text-right p-4 font-semibold text-foreground">
                      1 INR in...
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {Object.entries(CURRENCIES).map(([code, data]) => (
                    <tr key={code} className="border-b border-border">
                      <td className="p-4 text-foreground">{data.name}</td>
                      <td className="p-4 text-foreground font-mono">
                        {code}
                      </td>
                      <td className="p-4 text-right text-muted-foreground font-mono">
                        {EXCHANGE_RATES[code as Currency].toFixed(6)}
                      </td>
                      <td className="p-4 text-right font-medium text-foreground">
                        {data.symbol}
                        {(1 / EXCHANGE_RATES[code as Currency]).toFixed(4)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* Info Box */}
        <div className="rounded-lg border border-blue-500/30 bg-blue-500/5 p-4">
          <p className="text-sm text-blue-600">
            💡 <strong>Note:</strong> Exchange rates are simulated for demo
            purposes. In production, these would be updated in real-time from a
            currency API like Fixer, Open Exchange Rates, or XE API.
          </p>
        </div>
      </div>
    </div>
  );
}
