import { useState } from "react";
import {
  TrendingUp,
  Plus,
  Trash2,
  Edit,
  DollarSign,
  PieChart,
  BarChart3,
  ArrowUp,
  ArrowDown,
} from "lucide-react";
import { toast } from "sonner";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney } from "@/lib/money";

type AssetType = "stock" | "crypto" | "bond" | "mutual_fund";

interface Investment {
  id: string;
  name: string;
  symbol: string;
  type: AssetType;
  quantity: number;
  buyPrice: number;
  currentPrice: number;
  purchaseDate: Date;
  dividends?: number;
}

interface PortfolioSummary {
  totalInvested: number;
  totalCurrentValue: number;
  totalGainLoss: number;
  gainLossPercentage: number;
}

export default function InvestmentsPage() {
  const { currency } = useSettings();
  const [investments, setInvestments] = useState<Investment[]>([
    {
      id: "1",
      name: "Apple Inc.",
      symbol: "AAPL",
      type: "stock",
      quantity: 10,
      buyPrice: 150,
      currentPrice: 185,
      purchaseDate: new Date("2023-06-15"),
      dividends: 25,
    },
    {
      id: "2",
      name: "Microsoft",
      symbol: "MSFT",
      type: "stock",
      quantity: 5,
      buyPrice: 300,
      currentPrice: 420,
      purchaseDate: new Date("2023-08-20"),
      dividends: 15,
    },
    {
      id: "3",
      name: "Bitcoin",
      symbol: "BTC",
      type: "crypto",
      quantity: 0.5,
      buyPrice: 40000,
      currentPrice: 65000,
      purchaseDate: new Date("2023-03-10"),
    },
    {
      id: "4",
      name: "Ethereum",
      symbol: "ETH",
      type: "crypto",
      quantity: 2,
      buyPrice: 2000,
      currentPrice: 3800,
      purchaseDate: new Date("2023-05-05"),
    },
    {
      id: "5",
      name: "Government Bond 10Y",
      symbol: "BOND",
      type: "bond",
      quantity: 100000,
      buyPrice: 100,
      currentPrice: 105,
      purchaseDate: new Date("2022-12-01"),
      dividends: 5000,
    },
    {
      id: "6",
      name: "Index Mutual Fund",
      symbol: "NIFTY50",
      type: "mutual_fund",
      quantity: 50,
      buyPrice: 2000,
      currentPrice: 2450,
      purchaseDate: new Date("2023-01-15"),
      dividends: 1200,
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: "",
    symbol: "",
    type: "stock" as AssetType,
    quantity: 0,
    buyPrice: 0,
    currentPrice: 0,
    purchaseDate: new Date().toISOString().split("T")[0],
  });

  const calculatePortfolio = (): PortfolioSummary => {
    const totalInvested = investments.reduce(
      (sum, inv) => sum + inv.quantity * inv.buyPrice,
      0
    );
    const totalCurrentValue = investments.reduce(
      (sum, inv) => sum + inv.quantity * inv.currentPrice,
      0
    );
    const totalGainLoss = totalCurrentValue - totalInvested;
    const gainLossPercentage =
      totalInvested > 0 ? (totalGainLoss / totalInvested) * 100 : 0;

    return {
      totalInvested,
      totalCurrentValue,
      totalGainLoss,
      gainLossPercentage,
    };
  };

  const portfolio = calculatePortfolio();

  const getAssetTypeColor = (type: AssetType) => {
    switch (type) {
      case "stock":
        return "bg-blue-500/20 text-blue-600";
      case "crypto":
        return "bg-orange-500/20 text-orange-600";
      case "bond":
        return "bg-green-500/20 text-green-600";
      case "mutual_fund":
        return "bg-purple-500/20 text-purple-600";
      default:
        return "bg-gray-500/20 text-gray-600";
    }
  };

  const handleSave = () => {
    if (!formData.name.trim() || formData.quantity <= 0) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (editingId) {
      setInvestments(
        investments.map((inv) =>
          inv.id === editingId
            ? {
                ...inv,
                name: formData.name,
                symbol: formData.symbol,
                type: formData.type,
                quantity: formData.quantity,
                buyPrice: formData.buyPrice,
                currentPrice: formData.currentPrice,
                purchaseDate: new Date(formData.purchaseDate),
              }
            : inv
        )
      );
    } else {
      setInvestments([
        ...investments,
        {
          id: Date.now().toString(),
          name: formData.name,
          symbol: formData.symbol,
          type: formData.type,
          quantity: formData.quantity,
          buyPrice: formData.buyPrice,
          currentPrice: formData.currentPrice,
          purchaseDate: new Date(formData.purchaseDate),
        },
      ]);
    }

    resetForm();
    setShowModal(false);
    toast.success(editingId ? "Investment updated" : "Investment added");
  };

  const resetForm = () => {
    setFormData({
      name: "",
      symbol: "",
      type: "stock",
      quantity: 0,
      buyPrice: 0,
      currentPrice: 0,
      purchaseDate: new Date().toISOString().split("T")[0],
    });
    setEditingId(null);
  };

  const handleEdit = (investment: Investment) => {
    setFormData({
      name: investment.name,
      symbol: investment.symbol,
      type: investment.type,
      quantity: investment.quantity,
      buyPrice: investment.buyPrice,
      currentPrice: investment.currentPrice,
      purchaseDate: investment.purchaseDate.toISOString().split("T")[0],
    });
    setEditingId(investment.id);
    setShowModal(true);
  };

  const [investmentToDelete, setInvestmentToDelete] = useState<Investment | null>(null);

  const handleDelete = (investment: Investment) => {
    setInvestmentToDelete(investment);
  };

  const handleConfirmDelete = () => {
    if (!investmentToDelete) return;
    setInvestments(investments.filter((inv) => inv.id !== investmentToDelete.id));
    setInvestmentToDelete(null);
    toast.success("Investment deleted");
  };

  const typeDistribution = investments.reduce((acc, inv) => {
    const existingType = acc.find((item) => item.type === inv.type);
    const value = inv.quantity * inv.currentPrice;
    if (existingType) {
      existingType.value += value;
      existingType.count += 1;
    } else {
      acc.push({ type: inv.type, value, count: 1 });
    }
    return acc;
  }, [] as Array<{ type: AssetType; value: number; count: number }>);

  const totalDividends = investments.reduce(
    (sum, inv) => sum + (inv.dividends || 0),
    0
  );

  const formatDate = (date: Date) => {
    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <div className="w-full h-full overflow-y-auto bg-background">
      <div className="space-y-6 p-4 sm:p-6 md:p-8 max-w-full">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl flex items-center gap-2">
              <TrendingUp className="h-8 w-8" />
              Investment Portfolio
            </h2>
            <p className="text-sm text-muted-foreground md:text-base mt-1">
              Track stocks, crypto, bonds, and mutual funds
            </p>
          </div>
          <button
            onClick={() => {
              resetForm();
              setShowModal(true);
            }}
            className="flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium hover:shadow-lg transition-all self-start sm:self-auto"
          >
            <Plus className="h-4 w-4" />
            Add Investment
          </button>
        </div>

        {/* Portfolio Summary */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground mb-2">Total Invested</p>
            <p className="text-2xl font-bold text-foreground">
              {formatMoney(portfolio.totalInvested, currency, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              {investments.length} assets
            </p>
          </div>

          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground mb-2">
              Current Value
            </p>
            <p className="text-2xl font-bold text-foreground">
              {formatMoney(portfolio.totalCurrentValue, currency, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Portfolio worth
            </p>
          </div>

          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground mb-2">
              Gain / Loss
            </p>
            <p
              className={`text-2xl font-bold ${
                portfolio.totalGainLoss >= 0
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {portfolio.totalGainLoss >= 0 ? "+" : ""}
              {formatMoney(portfolio.totalGainLoss, currency, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              {portfolio.gainLossPercentage >= 0 ? "+" : ""}
              {portfolio.gainLossPercentage.toFixed(2)}%
            </p>
          </div>

          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground mb-2">Dividends</p>
            <p className="text-2xl font-bold text-green-600">
              {formatMoney(totalDividends, currency, { maximumFractionDigits: 0 })}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Total received
            </p>
          </div>
        </div>

        {/* Asset Type Distribution */}
        <div className="rounded-lg border border-border bg-card p-6">
          <h3 className="font-semibold text-foreground text-lg mb-4 flex items-center gap-2">
            <PieChart className="h-5 w-5" />
            Asset Allocation
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {typeDistribution.map((item) => {
              const percentage =
                (item.value / portfolio.totalCurrentValue) * 100;
              const typeLabel =
                item.type === "stock"
                  ? "Stocks"
                  : item.type === "crypto"
                  ? "Crypto"
                  : item.type === "bond"
                  ? "Bonds"
                  : "Mutual Funds";

              return (
                <div
                  key={item.type}
                  className="rounded-lg border border-border bg-muted/50 p-4"
                >
                  <p className="text-sm font-medium text-foreground">
                    {typeLabel}
                  </p>
                  <p className="text-2xl font-bold text-primary mt-2">
                    {percentage.toFixed(1)}%
                  </p>
                  <p className="text-xs text-muted-foreground mt-2">
                    {formatMoney(item.value, currency, { maximumFractionDigits: 0 })}
                  </p>
                  <p className="text-xs text-muted-foreground">
                    {item.count} {item.count === 1 ? "asset" : "assets"}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Investments List */}
        <div>
          <h3 className="font-semibold text-foreground text-lg mb-4">
            Holdings
          </h3>
          <div className="space-y-3">
            {investments.length > 0 ? (
              investments.map((investment) => {
                const investedAmount =
                  investment.quantity * investment.buyPrice;
                const currentValue =
                  investment.quantity * investment.currentPrice;
                const gainLoss = currentValue - investedAmount;
                const gainLossPercentage =
                  investedAmount > 0
                    ? (gainLoss / investedAmount) * 100
                    : 0;

                return (
                  <div
                    key={investment.id}
                    className="rounded-lg border border-border bg-card p-4 hover:shadow-lg transition-all"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                      {/* Left Content */}
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <div
                            className={`px-3 py-1 rounded-full text-xs font-semibold ${getAssetTypeColor(
                              investment.type
                            )}`}
                          >
                            {investment.type === "stock"
                              ? "Stock"
                              : investment.type === "crypto"
                              ? "Crypto"
                              : investment.type === "bond"
                              ? "Bond"
                              : "Mutual Fund"}
                          </div>
                          <h4 className="font-semibold text-foreground">
                            {investment.name}
                          </h4>
                          <span className="text-sm text-muted-foreground">
                            ({investment.symbol})
                          </span>
                        </div>

                        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mt-2">
                          <span>
                            Qty:{" "}
                            <span className="font-medium text-foreground">
                              {investment.quantity.toLocaleString("en-IN")}
                            </span>
                          </span>
                          <span>
                            Avg Cost:{" "}
                            <span className="font-medium text-foreground">
                              {formatMoney(investment.buyPrice, currency, { maximumFractionDigits: 0 })}
                            </span>
                          </span>
                          <span>
                            Current:{" "}
                            <span className="font-medium text-foreground">
                              {formatMoney(investment.currentPrice, currency, { maximumFractionDigits: 0 })}
                            </span>
                          </span>
                        </div>
                      </div>

                      {/* Right Content */}
                      <div className="flex flex-col items-end gap-3">
                        <div>
                          <p className="text-xs text-muted-foreground">
                            Current Value
                          </p>
                          <p className="text-xl font-bold text-foreground">
                            {formatMoney(currentValue, currency, { maximumFractionDigits: 0 })}
                          </p>
                        </div>

                        <div
                          className={`flex items-center gap-1 text-sm font-medium ${
                            gainLoss >= 0 ? "text-green-600" : "text-red-600"
                          }`}
                        >
                          {gainLoss >= 0 ? (
                            <ArrowUp className="h-4 w-4" />
                          ) : (
                            <ArrowDown className="h-4 w-4" />
                          )}
                          {gainLoss >= 0 ? "+" : ""}
                          {formatMoney(gainLoss, currency, { maximumFractionDigits: 0 })} (
                          {gainLossPercentage >= 0 ? "+" : ""}
                          {gainLossPercentage.toFixed(2)}%)
                        </div>
                      </div>
                    </div>

                    {/* Bottom Info & Actions */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mt-4 pt-4 border-t border-border">
                      <div className="text-xs text-muted-foreground">
                        Purchased: {formatDate(investment.purchaseDate)}
                        {investment.dividends && (
                          <>
                            {" "}
                            • Dividends: {formatMoney(investment.dividends, currency, { maximumFractionDigits: 0 })}
                          </>
                        )}
                      </div>

                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(investment)}
                          className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground hover:text-foreground text-sm"
                        >
                          <Edit className="h-4 w-4" />
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(investment)}
                          className="flex items-center justify-center gap-2 px-3 py-2 rounded-lg hover:bg-destructive/20 transition-colors text-muted-foreground hover:text-destructive text-sm"
                        >
                          <Trash2 className="h-4 w-4" />
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="rounded-lg border border-border bg-card p-8 text-center">
                <TrendingUp className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
                <p className="text-muted-foreground">
                  No investments yet. Start building your portfolio!
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Info Box */}
        <div className="rounded-lg border border-blue-500/30 bg-blue-500/5 p-4">
          <p className="text-sm text-blue-600">
            💡 <strong>Portfolio Tip:</strong> Diversify your investments across
            different asset classes (stocks, crypto, bonds, mutual funds) to
            reduce risk and maximize returns.
          </p>
        </div>
      </div>

      {/* Add/Edit Investment Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-foreground">
                {editingId ? "Edit Investment" : "Add New Investment"}
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                {editingId
                  ? "Update investment details"
                  : "Add a new investment to your portfolio"}
              </p>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Asset Name
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    placeholder="e.g., Apple Inc."
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Symbol
                  </label>
                  <input
                    type="text"
                    value={formData.symbol}
                    onChange={(e) =>
                      setFormData({ ...formData, symbol: e.target.value })
                    }
                    placeholder="e.g., AAPL"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Asset Type
                </label>
                <select
                  value={formData.type}
                  onChange={(e) =>
                    setFormData({
                      ...formData,
                      type: e.target.value as AssetType,
                    })
                  }
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="stock">Stock</option>
                  <option value="crypto">Cryptocurrency</option>
                  <option value="bond">Bond</option>
                  <option value="mutual_fund">Mutual Fund</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Quantity
                  </label>
                  <input
                    type="number"
                    value={formData.quantity}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        quantity: parseFloat(e.target.value),
                      })
                    }
                    placeholder="0"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Buy Price
                  </label>
                  <input
                    type="number"
                    value={formData.buyPrice}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        buyPrice: parseFloat(e.target.value),
                      })
                    }
                    placeholder="0"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Current Price
                  </label>
                  <input
                    type="number"
                    value={formData.currentPrice}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        currentPrice: parseFloat(e.target.value),
                      })
                    }
                    placeholder="0"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Purchase Date
                  </label>
                  <input
                    type="date"
                    value={formData.purchaseDate}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        purchaseDate: e.target.value,
                      })
                    }
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="flex-1 py-2 px-4 rounded-lg border border-border hover:bg-muted transition-colors text-foreground font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleSave}
                className="flex-1 py-2 px-4 rounded-lg bg-primary hover:shadow-lg transition-all text-primary-foreground font-medium"
              >
                {editingId ? "Update" : "Add"}
              </button>
            </div>
          </div>
        </div>
      )}

      {investmentToDelete && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-5">
            <div>
              <h3 className="text-xl font-bold text-foreground">Delete Investment</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Are you sure you want to delete{" "}
                <span className="font-medium text-foreground">{investmentToDelete.name}</span>?
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setInvestmentToDelete(null)}
                className="flex-1 py-2 px-4 rounded-lg border border-border hover:bg-muted transition-colors text-foreground font-medium"
              >
                Cancel
              </button>
              <button
                onClick={handleConfirmDelete}
                className="flex-1 py-2 px-4 rounded-lg bg-destructive text-destructive-foreground hover:opacity-90 transition-all font-medium"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
