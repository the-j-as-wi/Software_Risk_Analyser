
import {
  FileText,
  Download,
  Printer,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Code2,
  Package,
  CalendarDays,
  TrendingUp,
  Activity,
} from "lucide-react";

const reportData = {
  project: "CampusWire",
  scanId: "SCN-2026-001",
  date: "December 2, 2026",
  securityScore: 92,
  qualityScore: 86,
  dependencies: 34,
  vulnerabilities: {
    critical: 0,
    high: 2,
    medium: 5,
    low: 8,
  },
};

const findings = [
  {
    title: "Outdated dependencies",
    description: "Some installed packages may have newer releases available.",
    severity: "Medium",
    recommendation: "Review package versions and update compatible dependencies.",
  },
  {
    title: "Security advisory review",
    description: "Potentially affected packages require verification against advisories.",
    severity: "High",
    recommendation: "Verify affected versions and apply available security patches.",
  },
  {
    title: "Code maintainability",
    description: "Some areas of the codebase could benefit from refactoring.",
    severity: "Low",
    recommendation: "Improve code organization and add appropriate tests.",
  },
];

function Reports() {
  const totalVulnerabilities = Object.values(
    reportData.vulnerabilities
  ).reduce((sum, value) => sum + value, 0);

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="flex items-center gap-2 text-sm text-slate-500">
            <FileText size={16} className="text-blue-500" />
            Project documentation
          </p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            Scan Reports
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Review project analysis results and generate reports.
          </p>
        </div>

        <button
          onClick={handlePrint}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-blue transition hover:bg-blue-700"
        >
          <Printer size={17} />
          Print / Save as PDF
        </button>
      </div>

      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-6 sm:flex-row sm:items-center">
          <div>
            <div className="flex items-center gap-2 text-blue-600">
              <ShieldCheck size={20} />
              <span className="text-sm font-semibold">StackGuard AI</span>
            </div>
            <h2 className="mt-3 text-xl font-bold text-slate-900">
              Project Analysis Report
            </h2>
            <p className="mt-1 text-sm text-slate-500">
              Comprehensive software dependency and quality assessment.
            </p>
          </div>

          <div className="rounded-xl bg-blue-50 px-4 py-3">
            <p className="text-xs text-blue-600">Report status</p>
            <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-blue-700">
              <CheckCircle2 size={16} />
              Sample report
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 border-b border-slate-100 p-6 sm:grid-cols-3">
          <div>
            <p className="text-xs text-slate-400">Project name</p>
            <p className="mt-1 font-semibold text-slate-800">
              {reportData.project}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Scan ID</p>
            <p className="mt-1 font-semibold text-slate-800">
              {reportData.scanId}
            </p>
          </div>
          <div>
            <p className="text-xs text-slate-400">Report date</p>
            <p className="mt-1 flex items-center gap-2 font-semibold text-slate-800">
              <CalendarDays size={15} className="text-blue-500" />
              {reportData.date}
            </p>
          </div>
        </div>

        <div className="p-6">
          <h3 className="font-semibold text-slate-900">Executive Summary</h3>
          <p className="mt-2 text-sm leading-7 text-slate-600">
            This illustrative report summarizes the security, dependency and
            code quality characteristics of the selected project. It provides
            an overview of potential findings and suggested actions for
            improving project reliability and maintainability.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-xl bg-blue-50 p-4">
              <ShieldCheck size={21} className="text-blue-600" />
              <p className="mt-3 text-xs text-slate-500">Security score</p>
              <p className="mt-1 text-2xl font-bold text-blue-700">
                {reportData.securityScore}%
              </p>
            </div>

            <div className="rounded-xl bg-purple-50 p-4">
              <Code2 size={21} className="text-purple-600" />
              <p className="mt-3 text-xs text-slate-500">Code quality</p>
              <p className="mt-1 text-2xl font-bold text-purple-700">
                {reportData.qualityScore}%
              </p>
            </div>

            <div className="rounded-xl bg-emerald-50 p-4">
              <Package size={21} className="text-emerald-600" />
              <p className="mt-3 text-xs text-slate-500">Dependencies</p>
              <p className="mt-1 text-2xl font-bold text-emerald-700">
                {reportData.dependencies}
              </p>
            </div>

            <div className="rounded-xl bg-amber-50 p-4">
              <AlertTriangle size={21} className="text-amber-600" />
              <p className="mt-3 text-xs text-slate-500">Findings</p>
              <p className="mt-1 text-2xl font-bold text-amber-700">
                {totalVulnerabilities}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 p-6">
          <h3 className="font-semibold text-slate-900">
            Vulnerability Breakdown
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Illustrative severity distribution.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              {
                label: "Critical",
                value: reportData.vulnerabilities.critical,
                color: "text-red-600",
                bg: "bg-red-50",
              },
              {
                label: "High",
                value: reportData.vulnerabilities.high,
                color: "text-orange-600",
                bg: "bg-orange-50",
              },
              {
                label: "Medium",
                value: reportData.vulnerabilities.medium,
                color: "text-amber-600",
                bg: "bg-amber-50",
              },
              {
                label: "Low",
                value: reportData.vulnerabilities.low,
                color: "text-blue-600",
                bg: "bg-blue-50",
              },
            ].map((item) => (
              <div key={item.label} className={`${item.bg} rounded-xl p-4`}>
                <p className={`text-sm ${item.color}`}>{item.label}</p>
                <p className={`mt-2 text-2xl font-bold ${item.color}`}>
                  {item.value}
                </p>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-100 p-6">
          <h3 className="font-semibold text-slate-900">
            Analysis Findings
          </h3>

          <div className="mt-4 space-y-4">
            {findings.map((finding, index) => (
              <div
                key={finding.title}
                className="rounded-xl border border-slate-200 p-4"
              >
                <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                  <h4 className="font-semibold text-slate-800">
                    {index + 1}. {finding.title}
                  </h4>
                  <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
                    {finding.severity}
                  </span>
                </div>

                <p className="mt-2 text-sm leading-6 text-slate-500">
                  {finding.description}
                </p>

                <div className="mt-3 flex items-start gap-2 text-sm text-blue-700">
                  <TrendingUp size={16} className="mt-0.5 shrink-0" />
                  <span>{finding.recommendation}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="border-t border-slate-100 bg-slate-50 p-6">
          <div className="flex items-start gap-3">
            <Activity size={20} className="mt-0.5 text-blue-600" />
            <div>
              <h3 className="font-semibold text-slate-900">
                Conclusion and Next Steps
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Review the identified findings, verify security advisories,
                update affected dependencies where appropriate and run
                regression tests. Repeat the analysis after making changes.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 p-6 text-center">
          <p className="text-sm font-semibold text-slate-700">
            Generated by StackGuard AI
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Sample report · Actual scan data will be connected later
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-blue-100 bg-blue-50 p-4">
        <div className="flex items-start gap-3">
          <Download size={19} className="mt-0.5 text-blue-600" />
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Export your report
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Click Print / Save as PDF and select Save as PDF in your
              browser's print dialog. This exports the currently displayed
              sample report. We will connect actual scan results later.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Reports;
