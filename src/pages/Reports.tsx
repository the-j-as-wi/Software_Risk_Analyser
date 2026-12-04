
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

import { useScan } from "../context/ScanContext";

function Reports() {
  const { scanResult, scanSource } = useScan();

  const result = scanResult as any;
  const summary = result?.project_summary ?? {};
  const dependencies = Array.isArray(result?.dependencies)
    ? result.dependencies
    : [];

  const quality =
    result?.code_quality ??
    result?.code_quality_summary ??
    result?.quality_analysis ??
    {};

  const totalDependencies =
    summary.total_dependencies ?? dependencies.length;

  const scannedDependencies =
    summary.scanned_dependencies ?? null;

  const vulnerablePackages =
    summary.vulnerable_packages ?? null;

  const totalVulnerabilities =
    summary.total_vulnerabilities ?? null;

  const riskScore =
    typeof summary.project_risk_score === "number"
      ? summary.project_risk_score
      : null;

  const riskLevel =
    summary.project_risk_level ?? "Unavailable";

  const qualityScore =
    quality.quality_score ??
    quality.score ??
    quality.overall_score ??
    quality.code_quality_score ??
    null;

  const vulnerabilitySources = [
    result?.vulnerabilities,
    result?.security_findings,
    result?.findings,
  ];

  let vulnerabilities: any[] = [];

  for (const source of vulnerabilitySources) {
    if (Array.isArray(source)) {
      vulnerabilities = source;
      break;
    }
  }

  if (vulnerabilities.length === 0) {
    vulnerabilities = dependencies.flatMap((dependency: any) => {
      const items =
        dependency.vulnerabilities ??
        dependency.security_findings ??
        [];

      if (!Array.isArray(items)) return [];

      return items.map((item: any) => ({
        ...item,
        package_name:
          item.package_name ?? dependency.name,
      }));
    });
  }

  const getSeverity = (item: any) =>
    String(
      item?.severity ??
        item?.risk_level ??
        item?.vulnerability_severity ??
        "Unknown"
    ).toLowerCase();

  const severityCounts = {
    critical: vulnerabilities.filter(
      (item) => getSeverity(item) === "critical"
    ).length,
    high: vulnerabilities.filter(
      (item) => getSeverity(item) === "high"
    ).length,
    medium: vulnerabilities.filter(
      (item) => getSeverity(item) === "medium"
    ).length,
    low: vulnerabilities.filter(
      (item) => getSeverity(item) === "low"
    ).length,
  };

  const outdatedDependencies = dependencies.filter(
    (dependency: any) =>
      dependency?.version_health?.update_available === true
  );

  const codeQualityIssues =
    result?.code_quality_issues ??
    result?.code_issues ??
    result?.quality_issues ??
    quality?.issues ??
    [];

  const findings: {
    title: string;
    description: string;
    severity: string;
    recommendation: string;
  }[] = [];

  vulnerabilities.forEach((item: any, index: number) => {
    findings.push({
      title:
        item.title ??
        item.name ??
        item.id ??
        `Security finding ${index + 1}`,
      description:
        item.description ??
        item.summary ??
        item.details ??
        "A security finding was returned by the backend.",
      severity: getSeverity(item),
      recommendation:
        item.recommendation ??
        item.remediation ??
        item.fixed_version ??
        item.recommended_version ??
        "Review the finding and apply the appropriate security fix.",
    });
  });

  if (outdatedDependencies.length > 0) {
    findings.push({
      title: "Outdated dependencies",
      description: `${outdatedDependencies.length} dependencies have newer versions available.`,
      severity: "medium",
      recommendation:
        "Review available versions and update compatible dependencies.",
    });
  }

  if (Array.isArray(codeQualityIssues)) {
    codeQualityIssues.forEach((item: any, index: number) => {
      findings.push({
        title:
          item.title ??
          item.name ??
          item.rule ??
          `Code quality issue ${index + 1}`,
        description:
          item.description ??
          item.message ??
          "A code quality issue was returned by the backend.",
        severity:
          item.severity ??
          item.priority ??
          "Unknown",
        recommendation:
          item.recommendation ??
          item.fix ??
          item.remediation ??
          "Review this issue and improve the affected code.",
      });
    });
  }

  const reportDate = new Date().toLocaleDateString("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  const projectName =
    result?.project_name ??
    result?.project?.name ??
    result?.repository_name ??
    result?.repository ??
    "Scanned Project";

  const scanId =
    result?.scan_id ??
    result?.id ??
    "Not provided by backend";

  const sourceLabel =
    scanSource === "github"
      ? "GitHub Repository"
      : scanSource === "upload"
        ? "Requirements File Upload"
        : "Scan";

  const formatValue = (value: any, suffix = "") =>
    value === null || value === undefined
      ? "Unavailable"
      : `${value}${suffix}`;

  const handlePrint = () => {
    window.print();
  };

  if (!scanResult) {
    return (
      <div className="space-y-6 pb-8">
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

        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-16 text-center shadow-sm">
          <FileText
            size={42}
            className="mx-auto text-slate-300"
          />
          <h2 className="mt-4 text-lg font-semibold text-slate-800">
            No scan report available
          </h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500">
            Run a GitHub repository scan or upload a requirements
            file first. Your report will appear here using the
            returned scan results.
          </p>
        </div>
      </div>
    );
  }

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
            Report generated from the latest project analysis.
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
              <span className="text-sm font-semibold">
                StackGuard AI
              </span>
            </div>

            <h2 className="mt-3 text-xl font-bold text-slate-900">
              Project Analysis Report
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Software dependency and security assessment.
            </p>
          </div>

          <div className="rounded-xl bg-emerald-50 px-4 py-3">
            <p className="text-xs text-emerald-600">
              Report status
            </p>
            <p className="mt-1 flex items-center gap-2 text-sm font-semibold text-emerald-700">
              <CheckCircle2 size={16} />
              Scan completed
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 border-b border-slate-100 p-6 sm:grid-cols-3">
          <div>
            <p className="text-xs text-slate-400">
              Project name
            </p>
            <p className="mt-1 font-semibold text-slate-800">
              {projectName}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400">Scan ID</p>
            <p className="mt-1 break-all font-semibold text-slate-800">
              {scanId}
            </p>
          </div>

          <div>
            <p className="text-xs text-slate-400">
              Report generated
            </p>
            <p className="mt-1 flex items-center gap-2 font-semibold text-slate-800">
              <CalendarDays
                size={15}
                className="text-blue-500"
              />
              {reportDate}
            </p>
          </div>
        </div>

        <div className="p-6">
          <h3 className="font-semibold text-slate-900">
            Executive Summary
          </h3>

          <p className="mt-2 text-sm leading-7 text-slate-600">
            This report summarizes the results returned by the
            StackGuard AI backend. It includes dependency analysis,
            project risk information, security findings and code
            quality information when those results are available.
          </p>

          <div className="mt-4 rounded-xl bg-slate-50 p-4">
            <p className="text-xs text-slate-400">
              Scan source
            </p>
            <p className="mt-1 font-semibold text-slate-800">
              {sourceLabel}
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <div className="rounded-xl bg-blue-50 p-4">
              <ShieldCheck
                size={21}
                className="text-blue-600"
              />
              <p className="mt-3 text-xs text-slate-500">
                Project risk score
              </p>
              <p className="mt-1 text-2xl font-bold text-blue-700">
                {formatValue(riskScore)}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Risk level: {riskLevel}
              </p>
            </div>

            <div className="rounded-xl bg-purple-50 p-4">
              <Code2
                size={21}
                className="text-purple-600"
              />
              <p className="mt-3 text-xs text-slate-500">
                Code quality score
              </p>
              <p className="mt-1 text-2xl font-bold text-purple-700">
                {formatValue(qualityScore, "%")}
              </p>
            </div>

            <div className="rounded-xl bg-emerald-50 p-4">
              <Package
                size={21}
                className="text-emerald-600"
              />
              <p className="mt-3 text-xs text-slate-500">
                Total dependencies
              </p>
              <p className="mt-1 text-2xl font-bold text-emerald-700">
                {formatValue(totalDependencies)}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Scanned: {formatValue(scannedDependencies)}
              </p>
            </div>

            <div className="rounded-xl bg-amber-50 p-4">
              <AlertTriangle
                size={21}
                className="text-amber-600"
              />
              <p className="mt-3 text-xs text-slate-500">
                Vulnerabilities
              </p>
              <p className="mt-1 text-2xl font-bold text-amber-700">
                {formatValue(totalVulnerabilities)}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Affected packages: {formatValue(vulnerablePackages)}
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 p-6">
          <h3 className="font-semibold text-slate-900">
            Vulnerability Breakdown
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Severity counts from the available vulnerability findings.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {[
              {
                label: "Critical",
                value: severityCounts.critical,
                color: "text-red-600",
                bg: "bg-red-50",
              },
              {
                label: "High",
                value: severityCounts.high,
                color: "text-orange-600",
                bg: "bg-orange-50",
              },
              {
                label: "Medium",
                value: severityCounts.medium,
                color: "text-amber-600",
                bg: "bg-amber-50",
              },
              {
                label: "Low",
                value: severityCounts.low,
                color: "text-blue-600",
                bg: "bg-blue-50",
              },
            ].map((item) => (
              <div
                key={item.label}
                className={`${item.bg} rounded-xl p-4`}
              >
                <p className={`text-sm ${item.color}`}>
                  {item.label}
                </p>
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

          {findings.length > 0 ? (
            <div className="mt-4 space-y-4">
              {findings.map((finding, index) => (
                <div
                  key={`${finding.title}-${index}`}
                  className="rounded-xl border border-slate-200 p-4"
                >
                  <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
                    <h4 className="font-semibold text-slate-800">
                      {index + 1}. {finding.title}
                    </h4>

                    <span className="w-fit rounded-full bg-slate-100 px-3 py-1 text-xs font-medium capitalize text-slate-600">
                      {finding.severity}
                    </span>
                  </div>

                  <p className="mt-2 text-sm leading-6 text-slate-500">
                    {finding.description}
                  </p>

                  <div className="mt-3 flex items-start gap-2 text-sm text-blue-700">
                    <TrendingUp
                      size={16}
                      className="mt-0.5 shrink-0"
                    />
                    <span>{finding.recommendation}</span>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-4 rounded-xl border border-slate-200 p-6 text-center">
              <CheckCircle2
                size={28}
                className="mx-auto text-emerald-500"
              />
              <p className="mt-2 font-semibold text-slate-800">
                No detailed findings available
              </p>
              <p className="mt-1 text-sm text-slate-500">
                The backend did not return individual findings
                for this scan.
              </p>
            </div>
          )}
        </div>

        <div className="border-t border-slate-100 bg-slate-50 p-6">
          <div className="flex items-start gap-3">
            <Activity
              size={20}
              className="mt-0.5 text-blue-600"
            />
            <div>
              <h3 className="font-semibold text-slate-900">
                Conclusion and Next Steps
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-600">
                Review the reported vulnerabilities and outdated
                dependencies. Verify recommended fixes, update
                affected packages where appropriate, and run a
                fresh scan to assess the impact of your changes.
              </p>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-100 p-6 text-center">
          <p className="text-sm font-semibold text-slate-700">
            Generated by StackGuard AI
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Report based on the latest scan response available in this session.
          </p>
        </div>
      </section>

      <section className="rounded-xl border border-blue-100 bg-blue-50 p-4">
        <div className="flex items-start gap-3">
          <Download
            size={19}
            className="mt-0.5 text-blue-600"
          />
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              Export your report
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              Click Print / Save as PDF and select Save as PDF
              in your browser's print dialog. The exported report
              contains the scan data currently displayed here.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Reports;
