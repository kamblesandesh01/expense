import { useState } from "react";
import {
  Upload,
  Trash2,
  Check,
  AlertCircle,
  Image as ImageIcon,
  DollarSign,
  Calendar,
  MapPin,
  Eye,
  Download,
} from "lucide-react";
import { toast } from "sonner";
import { useSettings } from "@/contexts/SettingsContext";
import { formatMoney, getCurrencySymbol } from "@/lib/money";

interface Receipt {
  id: string;
  imageName: string;
  uploadDate: Date;
  extractedData: {
    vendor?: string;
    amount?: number;
    date?: Date;
    category?: string;
    description?: string;
    confidence: number;
  };
  status: "processing" | "completed" | "error";
  isConverted: boolean;
}

export default function ReceiptScannerPage() {
  const { currency } = useSettings();
  const currencySymbol = getCurrencySymbol(currency);
  const [receipts, setReceipts] = useState<Receipt[]>([
    {
      id: "1",
      imageName: "Starbucks_receipt.jpg",
      uploadDate: new Date(Date.now() - 86400000),
      extractedData: {
        vendor: "Starbucks Coffee",
        amount: 425,
        date: new Date(Date.now() - 86400000),
        category: "Food & Dining",
        description: "Coffee and pastry",
        confidence: 95,
      },
      status: "completed",
      isConverted: true,
    },
    {
      id: "2",
      imageName: "Amazon_receipt.jpg",
      uploadDate: new Date(Date.now() - 172800000),
      extractedData: {
        vendor: "Amazon",
        amount: 3499,
        date: new Date(Date.now() - 172800000),
        category: "Shopping",
        description: "Book - Advanced JavaScript",
        confidence: 92,
      },
      status: "completed",
      isConverted: false,
    },
    {
      id: "3",
      imageName: "Restaurant_receipt.jpg",
      uploadDate: new Date(Date.now() - 259200000),
      extractedData: {
        vendor: "Taj Restaurant",
        amount: 1850,
        date: new Date(Date.now() - 259200000),
        category: "Food & Dining",
        description: "Dinner for 2",
        confidence: 88,
      },
      status: "completed",
      isConverted: true,
    },
  ]);

  const [dragActive, setDragActive] = useState(false);
  const [selectedReceipt, setSelectedReceipt] = useState<Receipt | null>(null);
  const [showPreview, setShowPreview] = useState(false);
  const [editingData, setEditingData] = useState<Receipt["extractedData"] | null>(null);
  const [receiptToDelete, setReceiptToDelete] = useState<Receipt | null>(null);

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true);
    } else if (e.type === "dragleave") {
      setDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setDragActive(false);

    const files = e.dataTransfer.files;
    if (files && files[0]) {
      processFile(files[0]);
    }
  };

  const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const processFile = (file: File) => {
    // Simulate OCR processing
    const newReceipt: Receipt = {
      id: Date.now().toString(),
      imageName: file.name,
      uploadDate: new Date(),
      extractedData: {
        vendor: "New Vendor",
        amount: 0,
        date: new Date(),
        category: "Food & Dining",
        description: "Extracted from receipt",
        confidence: 0,
      },
      status: "processing",
      isConverted: false,
    };

    setReceipts([newReceipt, ...receipts]);

    // Simulate processing delay
    setTimeout(() => {
      setReceipts((prev) =>
        prev.map((r) =>
          r.id === newReceipt.id
            ? {
                ...r,
                status: "completed",
                extractedData: {
                  ...r.extractedData,
                  vendor: "Sample Vendor",
                  amount: Math.floor(Math.random() * 5000) + 100,
                  confidence: Math.floor(Math.random() * 20) + 80,
                },
              }
            : r
        )
      );
    }, 2000);
  };

  const handleConvertToExpense = (receipt: Receipt) => {
    if (editingData) {
      setReceipts(
        receipts.map((r) =>
          r.id === receipt.id
            ? { ...r, extractedData: editingData, isConverted: true }
            : r
        )
      );
    } else {
      setReceipts(
        receipts.map((r) =>
          r.id === receipt.id ? { ...r, isConverted: true } : r
        )
      );
    }
    setShowPreview(false);
    setEditingData(null);
    toast.success("Expense created successfully!");
  };

  const handleDelete = (id: string) => {
    const receipt = receipts.find((r) => r.id === id) || null;
    setReceiptToDelete(receipt);
  };

  const handleConfirmDelete = () => {
    if (!receiptToDelete) return;
    setReceipts(receipts.filter((r) => r.id !== receiptToDelete.id));
    if (selectedReceipt?.id === receiptToDelete.id) {
      setSelectedReceipt(null);
    }
    setReceiptToDelete(null);
    toast.success("Receipt deleted");
  };

  const handleEditField = (field: keyof Receipt["extractedData"], value: any) => {
    if (editingData) {
      setEditingData({ ...editingData, [field]: value });
    }
  };

  const completedReceipts = receipts.filter((r) => r.status === "completed");
  const processingReceipts = receipts.filter((r) => r.status === "processing");
  const convertedReceipts = receipts.filter((r) => r.isConverted);

  const totalExtracted = completedReceipts.reduce(
    (sum, r) => sum + (r.extractedData.amount || 0),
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
        <div>
          <h2 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
            Receipt Scanner
          </h2>
          <p className="text-sm text-muted-foreground md:text-base mt-1">
            Upload receipts and automatically extract expense information
          </p>
        </div>

        {/* Summary Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground mb-2">Total Scanned</p>
            <p className="text-3xl font-bold text-primary">{completedReceipts.length}</p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground mb-2">Amount Extracted</p>
            <p className="text-3xl font-bold text-primary">
              {formatMoney(totalExtracted, currency, { maximumFractionDigits: 0 })}
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4">
            <p className="text-sm text-muted-foreground mb-2">Converted</p>
            <p className="text-3xl font-bold text-primary">{convertedReceipts.length}</p>
          </div>
        </div>

        {/* Upload Area */}
        <div
          className={`rounded-lg border-2 border-dashed p-8 text-center transition-colors ${
            dragActive
              ? "border-primary bg-primary/5"
              : "border-border hover:border-primary/50"
          }`}
          onDragEnter={handleDrag}
          onDragLeave={handleDrag}
          onDragOver={handleDrag}
          onDrop={handleDrop}
        >
          <div className="flex flex-col items-center gap-3">
            <div className="rounded-lg bg-primary/20 p-4">
              <Upload className="h-8 w-8 text-primary" />
            </div>
            <div>
              <h3 className="font-semibold text-foreground mb-1">
                Drop receipts here or click to upload
              </h3>
              <p className="text-sm text-muted-foreground mb-4">
                Supported formats: JPG, PNG, PDF (up to 10MB)
              </p>
              <label className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-primary text-primary-foreground font-medium hover:shadow-lg transition-all cursor-pointer">
                <Upload className="h-4 w-4" />
                Choose File
                <input
                  type="file"
                  accept="image/*,.pdf"
                  onChange={handleFileInput}
                  className="hidden"
                />
              </label>
            </div>
          </div>
        </div>

        {/* Processing Status */}
        {processingReceipts.length > 0 && (
          <div className="rounded-lg border border-blue-500/30 bg-blue-500/5 p-4">
            <p className="text-sm text-blue-600">
              ⏳ <strong>Processing:</strong> {processingReceipts.length} receipt(s) being scanned...
            </p>
          </div>
        )}

        {/* Receipts List */}
        <div className="space-y-3">
          <h3 className="font-semibold text-foreground text-lg">Recent Scans</h3>
          {completedReceipts.length > 0 ? (
            completedReceipts.map((receipt) => (
              <div
                key={receipt.id}
                className="rounded-lg border border-border bg-card p-4 hover:shadow-lg transition-all cursor-pointer"
                onClick={() => {
                  setSelectedReceipt(receipt);
                  setEditingData(receipt.extractedData);
                }}
              >
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                  {/* Left Content */}
                  <div className="flex items-start gap-4 flex-1">
                    <div className="rounded-lg bg-muted/50 p-3 flex-shrink-0">
                      <ImageIcon className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-semibold text-foreground truncate">
                        {receipt.imageName}
                      </h4>
                      <p className="text-sm text-muted-foreground mt-1">
                        {formatDate(receipt.uploadDate)}
                      </p>

                      {receipt.status === "completed" && receipt.extractedData && (
                        <div className="flex flex-wrap gap-3 mt-3 text-sm">
                          {receipt.extractedData.vendor && (
                            <span className="flex items-center gap-1 text-muted-foreground">
                              <MapPin className="h-4 w-4" />
                              {receipt.extractedData.vendor}
                            </span>
                          )}
                          {receipt.extractedData.amount && (
                            <span className="flex items-center gap-1 text-muted-foreground">
                              <DollarSign className="h-4 w-4" />
                              {formatMoney(receipt.extractedData.amount, currency, { maximumFractionDigits: 0 })}
                            </span>
                          )}
                          {receipt.extractedData.category && (
                            <span className="px-2 py-1 rounded-full text-xs bg-primary/10 text-primary">
                              {receipt.extractedData.category}
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>

                  {/* Right Content */}
                  <div className="flex items-center gap-2 flex-shrink-0">
                    {receipt.status === "processing" && (
                      <div className="flex items-center gap-2 text-blue-600">
                        <div className="h-2 w-2 rounded-full bg-blue-600 animate-pulse" />
                        <span className="text-xs">Processing</span>
                      </div>
                    )}
                    {receipt.status === "completed" && (
                      <>
                        <div className="text-right hidden sm:block">
                          {receipt.extractedData.confidence && (
                            <p className="text-xs text-muted-foreground">
                              Confidence: {receipt.extractedData.confidence}%
                            </p>
                          )}
                          <p
                            className={`text-xs font-medium ${
                              receipt.isConverted ? "text-green-600" : "text-yellow-600"
                            }`}
                          >
                            {receipt.isConverted ? "✓ Converted" : "Pending"}
                          </p>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedReceipt(receipt);
                            setEditingData(receipt.extractedData);
                            setShowPreview(true);
                          }}
                          className="p-2 rounded-lg hover:bg-muted transition-colors"
                          title="Preview"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                      </>
                    )}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(receipt.id);
                      }}
                      className="p-2 rounded-lg hover:bg-destructive/20 transition-colors text-muted-foreground hover:text-destructive"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))
          ) : (
            <div className="rounded-lg border border-border bg-card p-8 text-center">
              <ImageIcon className="h-12 w-12 text-muted-foreground mx-auto mb-3 opacity-50" />
              <p className="text-muted-foreground">No receipts scanned yet</p>
            </div>
          )}
        </div>

        {/* Info Box */}
        <div className="rounded-lg border border-blue-500/30 bg-blue-500/5 p-4">
          <div className="flex gap-3">
            <AlertCircle className="h-5 w-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div className="text-sm text-blue-600">
              <p className="font-medium mb-1">How OCR Works:</p>
              <ul className="list-disc list-inside space-y-1 text-blue-600/80">
                <li>Upload a clear photo of the receipt</li>
                <li>Our AI extracts vendor, amount, date, and category</li>
                <li>Review and edit the extracted information</li>
                <li>Create an expense with one click</li>
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* Preview Modal */}
      {showPreview && selectedReceipt && editingData && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-card border-b border-border p-4 flex items-center justify-between">
              <h3 className="text-xl font-bold text-foreground">
                Review Extracted Data
              </h3>
              <button
                onClick={() => setShowPreview(false)}
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                ✕
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Extracted Fields */}
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Vendor/Store Name
                  </label>
                  <input
                    type="text"
                    value={editingData.vendor || ""}
                    onChange={(e) => handleEditField("vendor", e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Amount ({currencySymbol})
                    </label>
                    <input
                      type="number"
                      value={editingData.amount || ""}
                      onChange={(e) =>
                        handleEditField("amount", parseFloat(e.target.value))
                      }
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-foreground mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      value={
                        editingData.date
                          ? editingData.date.toISOString().split("T")[0]
                          : ""
                      }
                      onChange={(e) =>
                        handleEditField("date", new Date(e.target.value))
                      }
                      className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Category
                  </label>
                  <select
                    value={editingData.category || ""}
                    onChange={(e) => handleEditField("category", e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                  >
                    <option>Food & Dining</option>
                    <option>Shopping</option>
                    <option>Utilities</option>
                    <option>Health</option>
                    <option>Entertainment</option>
                    <option>Travel</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-foreground mb-2">
                    Description
                  </label>
                  <textarea
                    value={editingData.description || ""}
                    onChange={(e) => handleEditField("description", e.target.value)}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50 resize-none"
                    rows={3}
                  />
                </div>

                <div className="p-3 rounded-lg bg-muted/50">
                  <p className="text-xs text-muted-foreground mb-1">
                    Recognition Confidence
                  </p>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                      <div
                        className="h-full bg-primary"
                        style={{
                          width: `${editingData.confidence}%`,
                        }}
                      />
                    </div>
                    <span className="text-xs font-medium text-foreground">
                      {editingData.confidence}%
                    </span>
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => setShowPreview(false)}
                  className="flex-1 py-2 px-4 rounded-lg border border-border hover:bg-muted transition-colors text-foreground font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={() => handleConvertToExpense(selectedReceipt)}
                  className="flex-1 py-2 px-4 rounded-lg bg-green-600 hover:bg-green-700 transition-colors text-white font-medium flex items-center justify-center gap-2"
                >
                  <Check className="h-4 w-4" />
                  Create Expense
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {receiptToDelete && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-5">
            <div>
              <h3 className="text-xl font-bold text-foreground">Delete Receipt</h3>
              <p className="text-sm text-muted-foreground mt-1">
                Are you sure you want to delete{" "}
                <span className="font-medium text-foreground">{receiptToDelete.imageName}</span>?
              </p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setReceiptToDelete(null)}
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
