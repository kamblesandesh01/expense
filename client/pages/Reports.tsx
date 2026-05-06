import { useState } from "react";
import { Download, FileText, Calendar, Eye, Share2, Trash2, Plus, FileJson, FileCode } from "lucide-react";
import { toast } from "sonner";

export default function ReportsPage() {
  const [showExportModal, setShowExportModal] = useState(false);
  const [selectedFormat, setSelectedFormat] = useState<"csv" | "pdf" | "excel" | "json">("csv");
  const [reportTemplate, setReportTemplate] = useState("monthly");

  const downloadReport = (name: string, format: string) => {
    toast.success(`Downloading ${name} in ${format.toUpperCase()} format...`);
    // In production, this would generate and download the actual file
  };

  const generateReport = () => {
    toast.success(
      `Generating ${reportTemplate} report in ${selectedFormat.toUpperCase()} format...`,
    );
    setShowExportModal(false);
  };

  const reports = [
    {
      name: "Monthly Financial Summary - January 2025",
      type: "Financial Summary",
      date: "Jan 31, 2025",
      status: "ready",
      size: "2.4 MB",
    },
    {
      name: "Expense Report - Q4 2024",
      type: "Expense Report",
      date: "Dec 31, 2024",
      status: "ready",
      size: "1.8 MB",
    },
    {
      name: "Tax Filing Report - FY 2023-24",
      type: "Tax Report",
      date: "Jun 15, 2024",
      status: "ready",
      size: "3.2 MB",
    },
    {
      name: "Budget Performance - December 2024",
      type: "Budget Report",
      date: "Dec 31, 2024",
      status: "ready",
      size: "1.2 MB",
    },
  ];

  return (
    <div className="w-full h-full overflow-y-auto bg-background">
      <div className="space-y-6 p-4 sm:p-6 md:p-8 max-w-full">
        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div className="flex flex-col gap-1">
            <h2 className="text-2xl font-bold text-foreground sm:text-3xl md:text-4xl">
              Reports
            </h2>
            <p className="text-sm text-muted-foreground md:text-base">
              Generate and view comprehensive financial reports
            </p>
          </div>
          <button
            onClick={() => setShowExportModal(true)}
            className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-4 py-2 text-primary-foreground font-medium transition-all hover:shadow-lg hover:opacity-90 sm:px-6 sm:py-3 flex-shrink-0"
          >
            <Plus className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="text-sm sm:text-base">Generate Report</span>
          </button>
        </div>

        {/* Quick Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 w-full">
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Total Reports
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-foreground mt-2 sm:mt-3">
              {reports.length}
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              All time
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Reports This Year
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-foreground mt-2 sm:mt-3">
              12
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Monthly reports
            </p>
          </div>
          <div className="rounded-lg border border-border bg-card p-4 sm:p-6 shadow-sm hover:shadow-md transition-all">
            <p className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">
              Total Storage
            </p>
            <p className="text-2xl sm:text-3xl font-bold text-foreground mt-2 sm:mt-3">
              8.6 MB
            </p>
            <p className="text-xs text-muted-foreground mt-2">
              Used of 100 MB
            </p>
          </div>
        </div>

        {/* Report List */}
        <div className="rounded-lg border border-border bg-card shadow-sm overflow-hidden">
          <div className="hidden md:block">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border bg-muted/50">
                  <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">
                    Report Name
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-foreground">
                    Date
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-foreground">
                    Size
                  </th>
                  <th className="px-6 py-3 text-center text-xs font-semibold text-foreground">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                {reports.map((report) => (
                  <tr key={report.name} className="hover:bg-muted/50 transition-colors">
                    <td className="px-6 py-4">
                      <div className="flex items-start gap-3">
                        <FileText className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                        <div>
                          <p className="text-sm font-medium text-foreground">
                            {report.name}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {report.type}
                    </td>
                    <td className="px-6 py-4 text-sm text-muted-foreground">
                      {report.date}
                    </td>
                    <td className="px-6 py-4 text-center text-sm text-muted-foreground">
                      {report.size}
                    </td>
                    <td className="px-6 py-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => toast.info("Opening report: " + report.name)}
                          className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-muted-foreground hover:bg-muted transition-colors"
                          title="View"
                        >
                          <Eye className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => downloadReport(report.name, "pdf")}
                          className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-muted-foreground hover:bg-muted transition-colors"
                          title="Download"
                        >
                          <Download className="h-4 w-4" />
                        </button>
                        <button
                          onClick={() => toast.info("Sharing: " + report.name)}
                          className="inline-flex items-center justify-center h-8 w-8 rounded-lg text-muted-foreground hover:bg-muted transition-colors"
                          title="Share"
                        >
                          <Share2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Cards */}
          <div className="md:hidden space-y-3 p-4">
            {reports.map((report) => (
              <div
                key={report.name}
                className="rounded-lg border border-border bg-muted/50 p-3 hover:border-primary/50 transition-colors"
              >
                <div className="flex items-start gap-3 mb-3">
                  <FileText className="h-5 w-5 text-primary flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-foreground truncate">
                      {report.name}
                    </p>
                    <p className="text-xs text-muted-foreground mt-1">
                      {report.type} • {report.date}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {report.size}
                    </p>
                  </div>
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => toast.info("Opening report: " + report.name)}
                    className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-border hover:bg-muted transition-colors px-3 py-2 text-xs font-medium text-foreground"
                  >
                    <Eye className="h-3.5 w-3.5" />
                    View
                  </button>
                  <button
                    onClick={() => downloadReport(report.name, "pdf")}
                    className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-border hover:bg-muted transition-colors px-3 py-2 text-xs font-medium text-foreground"
                  >
                    <Download className="h-3.5 w-3.5" />
                    Download
                  </button>
                  <button
                    onClick={() => toast.info("Sharing: " + report.name)}
                    className="flex-1 flex items-center justify-center gap-2 rounded-lg border border-border hover:bg-muted transition-colors px-3 py-2 text-xs font-medium text-foreground"
                  >
                    <Share2 className="h-3.5 w-3.5" />
                    Share
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Report Templates */}
        <div className="space-y-4">
          <h3 className="text-lg font-semibold text-foreground">
            Available Report Templates
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              {
                name: "Monthly Summary",
                description:
                  "Income, expenses, and savings overview for the month",
              },
              {
                name: "Expense Analysis",
                description:
                  "Detailed breakdown of expenses by category and period",
              },
              {
                name: "Tax Report",
                description:
                  "Comprehensive tax information for filing purposes",
              },
              {
                name: "Budget Performance",
                description: "Comparison of budgeted vs actual spending",
              },
              {
                name: "Annual Report",
                description: "Year-end financial summary and insights",
              },
              {
                name: "Custom Report",
                description: "Create a report with your own parameters",
              },
            ].map((template) => (
              <div
                key={template.name}
                className="rounded-lg border border-border bg-card p-4 hover:shadow-md transition-all cursor-pointer"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="text-sm font-semibold text-foreground">
                      {template.name}
                    </h4>
                    <p className="text-xs text-muted-foreground mt-1">
                      {template.description}
                    </p>
                  </div>
                  <Calendar className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Export Modal */}
      {showExportModal && (
        <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
          <div className="bg-card border border-border rounded-2xl shadow-2xl max-w-md w-full p-6 space-y-6">
            <div>
              <h3 className="text-2xl font-bold text-foreground">
                Generate New Report
              </h3>
              <p className="text-sm text-muted-foreground mt-1">
                Select a template and export format
              </p>
            </div>

            <div className="space-y-4">
              {/* Report Template Selection */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">
                  Report Template
                </label>
                <select
                  value={reportTemplate}
                  onChange={(e) => setReportTemplate(e.target.value)}
                  className="w-full px-4 py-2 rounded-lg border border-border bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                >
                  <option value="monthly">Monthly Summary</option>
                  <option value="expense">Expense Analysis</option>
                  <option value="tax">Tax Report</option>
                  <option value="budget">Budget Performance</option>
                  <option value="annual">Annual Report</option>
                  <option value="custom">Custom Report</option>
                </select>
              </div>

              {/* Export Format Selection */}
              <div>
                <label className="block text-sm font-medium text-foreground mb-3">
                  Export Format
                </label>
                <div className="space-y-2">
                  {[
                    { id: "csv", label: "CSV", description: "Spreadsheet format", icon: "📊" },
                    { id: "pdf", label: "PDF", description: "Portable document", icon: "📄" },
                    { id: "excel", label: "Excel", description: "Microsoft Excel format", icon: "📈" },
                    { id: "json", label: "JSON", description: "Data interchange format", icon: "{ }" },
                  ].map((format) => (
                    <button
                      key={format.id}
                      onClick={() => setSelectedFormat(format.id as any)}
                      className={`w-full text-left p-3 rounded-lg border-2 transition-colors ${
                        selectedFormat === format.id
                          ? "border-primary bg-primary/10"
                          : "border-border hover:border-primary/50"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-xl">{format.icon}</span>
                        <div>
                          <p className="font-medium text-foreground">
                            {format.label}
                          </p>
                          <p className="text-xs text-muted-foreground">
                            {format.description}
                          </p>
                        </div>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Format Benefits */}
              <div className="p-3 rounded-lg bg-muted/50 border border-border">
                <p className="text-xs text-muted-foreground mb-2 font-medium">
                  Format Details:
                </p>
                {selectedFormat === "csv" && (
                  <p className="text-xs text-muted-foreground">
                    Easy to import into Excel, Google Sheets, or other spreadsheet applications
                  </p>
                )}
                {selectedFormat === "pdf" && (
                  <p className="text-xs text-muted-foreground">
                    Professional, printable format perfect for sharing and archiving
                  </p>
                )}
                {selectedFormat === "excel" && (
                  <p className="text-xs text-muted-foreground">
                    Native Excel format with formulas and multiple sheets
                  </p>
                )}
                {selectedFormat === "json" && (
                  <p className="text-xs text-muted-foreground">
                    Structured data format ideal for API integration and development
                  </p>
                )}
              </div>
            </div>

            {/* Modal Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => setShowExportModal(false)}
                className="flex-1 py-2 px-4 rounded-lg border border-border hover:bg-muted transition-colors text-foreground font-medium"
              >
                Cancel
              </button>
              <button
                onClick={generateReport}
                className="flex-1 py-2 px-4 rounded-lg bg-primary hover:shadow-lg transition-all text-primary-foreground font-medium flex items-center justify-center gap-2"
              >
                <Download className="h-4 w-4" />
                Generate & Download
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
