
import { useMemo, useState } from "react";
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Search,
  Bug,
  Clock,
  CheckCircle2,
  Activity,
} from "lucide-react";
import { useScan } from "../context/ScanContext";

function Security() {
  const { scanResult, scanSource } = useScan();

  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const dependencies = scanResult?.dependencies ?? [];
  const summary = scanResult?.project_summary ?? {};

  // Support findings returned directly or nested inside dependencies.
  const vulnerabilities = useMemo(() => {
    if (!scanResult) return [];

    const directFindings =
      scanResult.vulnerabilities ??
      scanResult.security_findings ??
      scanResult.findings ??
      [];

    if (Array.isArray(directFindings) && directFindings.length > 0) {
      return directFindings.map((item: any, index: number) => ({
        ...item,
        package:
          item.package ??
          item.package_name ??
          item.dependency_name ??
          "Unknown",
        id:
          item.cve_id ??
          item.cve ??
          item.id ??
          `Finding-${index + 1}`,
      }));
    }

    return dependencies.flatMap((dependency: any) => {
      const findings =
        dependency.vulnerabilities ??
        dependency.security_findings ??
        [];

      if (!Array.isArray(findings)) return [];

      return findings.map((item: any, index: number) => ({
        ...item,
        package: dependency.name ?? "Unknown",
        version: dependency.version ?? "Unknown",
        id:
          item.cve_id ??
          item.cve ??
          item.id ??
          `${dependency.name ?? "Finding"}-${index + 1}`,
      }));
    });
  }, [scanResult, dependencies]);

  const getSeverity = (item: any) => {
    const raw = String(
      item.severity ??
      item.risk_level ??
      item.vulnerability_severity ??
      "Unknown"
    ).toLowerCase();

    if (raw.includes("critical")) return "Critical";
    if (raw.includes("high")) return "High";
    if (raw.includes("medium") || raw.includes("moderate")) return "Medium";
    if (raw.includes("low")) return "Low";

    return "Unknown";
  };

  const getScore = (item: any) => {
    return (
      item.cvss_score ??
      item.cvss ??
      item.score ??
      "—"
    );
  };

  const getDescription = (item: any) => {
    return (
      item.description ??
      item.summary ??
      item.details ??
      "No description provided by the backend."
    );
  };

  const getFix = (item: any) => {
    return (
      item.fixed_version ??
      item.recommended_version ??
      item.fix_version ??
      item.recommendation ??
      item.remediation ??
      "No fix information provided"
    );
  };

  const filteredVulnerabilities = useMemo(() => {
    return vulnerabilities.filter((item: any) => {
      const packageName = String(item.package ?? "").toLowerCase();
      const id = String(item.id ?? "").toLowerCase();

      const matchesSearch =
        packageName.includes(search.toLowerCase()) ||
        id.includes(search.toLowerCase());

      const matchesSeverity =
        severityFilter === "All" ||
        getSeverity(item) === severityFilter;

      const matchesStatus =
        statusFilter === "All" ||
        (statusFilter === "Detected" && true);

      return matchesSearch && matchesSeverity && matchesStatus;
    });
  }, [vulnerabilities, search, severityFilter, statusFilter]);

  const critical = vulnerabilities.filter(
    (item: any) => getSeverity(item) === "Critical"
  ).length;

  const high = vulnerabilities.filter(
    (item: any) => getSeverity(item) === "High"
  ).length;

  const medium = vulnerabilities.filter(
    (item: any) => getSeverity(item) === "Medium"
  ).length;

  const low = vulnerabilities.filter(
    (item: any) => getSeverity(item) === "Low"
  ).length;

  const affectedPackages = new Set(
    vulnerabilities.map((item: any) => item.package)
  ).size;

  const total = vulnerabilities.length;

  const scanned = Number(
    summary.scanned_dependencies ??
    summary.total_dependencies ??
    dependencies.length
  );

  const severityStyles: Record<string, string> = {
    Critical: "bg-red-100 text-red-700",
    High: "bg-orange-100 text-orange-700",
    Medium: "bg-amber-100 text-amber-700",
    Low: "bg-blue-100 text-blue-700",
    Unknown: "bg-slate-100 text-slate-600",
  };

  const stats = [
    {
      title: "Total Vulnerabilities",
      value: scanResult
        ? Number(summary.total_vulnerabilities ?? total)
        : "—",
      description: "Detected in current scan",
      icon: Bug,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Critical Issues",
      value: scanResult ? critical : "—",
      description: "Require immediate attention",
      icon: ShieldAlert,
      color: "bg-red-50 text-red-600",
    },
    {
      title: "High Risk Issues",
      value: scanResult ? high : "—",
      description: "Need priority review",
      icon: AlertTriangle,
      color: "bg-orange-50 text-orange-600",
    },
    {
      title: "Affected Packages",
      value: scanResult ? affectedPackages : "—",
      description: "Packages with findings",
      icon: ShieldCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

  const severityData = [
    { label: "Critical", count: critical, color: "bg-red-500" },
    { label: "High", count: high, color: "bg-orange-500" },
    { label: "Medium", count: medium, color: "bg-amber-500" },
    { label: "Low", count: low, color: "bg-blue-500" },
  ];

  const resetFilters = () => {
    setSearch("");
    setSeverityFilter("All");
    setStatusFilter("All");
  };

  return (
    <div className="space-y-7">
      {/* Heading */}
      <section>
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-blue-600">
          <ShieldAlert size={17} />
          Security Intelligence
        </div>

        <h2 className="text-2xl font-extrabold text-slate-900">
          Security Analysis
        </h2>

        <p className="mt-2 max-w-2xl text-sm text-slate-500">
          Identify security vulnerabilities, assess risk levels and
          monitor findings across your software dependencies.
        </p>

        {scanResult && (
          <p className="mt-2 text-xs font-medium text-emerald-600">
            <CheckCircle2 size={13} className="mr-1 inline" />
            Actual {scanSource === "github" ? "GitHub" : "uploaded file"} scan results
          </p>
        )}
      </section>

      {/* Security status */}
      <section
        className={`flex flex-col justify-between gap-4 rounded-2xl border p-5 sm:flex-row sm:items-center ${
          !scanResult
            ? "border-slate-200 bg-slate-50"
            : critical > 0
            ? "border-red-200 bg-red-50/70"
            : total > 0
            ? "border-amber-200 bg-amber-50/70"
            : "border-emerald-200 bg-emerald-50/70"
        }`}
      >
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-white p-3 text-slate-600 shadow-sm">
            {critical > 0 ? (
              <AlertTriangle size={22} />
            ) : total > 0 ? (
              <ShieldAlert size={22} />
            ) : (
              <ShieldCheck size={22} />
            )}
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              {!scanResult
                ? "Waiting for scan results"
                : critical > 0
                ? "Critical security findings detected"
                : total > 0
                ? "Security findings detected"
                : "No vulnerabilities detected"}
            </h3>

            <p className="mt-1 text-sm text-slate-600">
              {!scanResult
                ? "Run a GitHub or file upload scan to view security analysis."
                : `${total} findings detected across ${affectedPackages} affected packages.`}
            </p>
          </div>
        </div>

        <span className="w-fit rounded-full bg-white/80 px-3 py-1.5 text-xs font-bold text-slate-700">
          {!scanResult ? "Awaiting scan" : total > 0 ? "Findings available" : "No findings"}
        </span>
      </section>

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${stat.color}`}>
                  <Icon size={21} />
                </div>
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                {stat.title}
              </p>

              <h3 className="mt-1 text-3xl font-extrabold text-slate-900">
                {stat.value}
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                {stat.description}
              </p>
            </div>
          );
        })}
      </section>

      {/* Severity overview */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900">
                Vulnerability Severity
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Distribution of detected security issues
              </p>
            </div>
            <Activity size={21} className="text-blue-600" />
          </div>

          <div className="mt-6 space-y-5">
            {severityData.map((item) => {
              const percentage =
                total > 0
                  ? Math.round((item.count / total) * 100)
                  : 0;

              return (
                <div key={item.label}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-medium text-slate-600">
                      {item.label}
                    </span>
                    <span className="font-bold text-slate-800">
                      {scanResult
                        ? `${item.count} issues (${percentage}%)`
                        : "—"}
                    </span>
                  </div>

                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className={`h-full rounded-full ${item.color} transition-all duration-700`}
                      style={{
                        width: `${scanResult ? percentage : 0}%`,
                      }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900">
                Scan Coverage
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Dependency analysis overview
              </p>
            </div>
            <CheckCircle2 size={21} className="text-emerald-600" />
          </div>

          <div className="mt-7 flex items-center justify-center">
            <div className="relative flex h-40 w-40 items-center justify-center rounded-full"
              style={{
                background: `conic-gradient(#10B981 0% ${
                  scanResult && scanned > 0
                    ? (Number(summary.scanned_dependencies ?? scanned) / scanned) * 100
                    : 0
                }%, #E2E8F0 0% 100%)`,
              }}
            >
              <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-3xl font-extrabold text-slate-900">
                  {scanResult ? scanned : "—"}
                </span>
                <span className="text-xs text-slate-400">
                  Dependencies
                </span>
              </div>
            </div>
          </div>

          <div className="mt-5 flex justify-center gap-7">
            <div className="text-center">
              <p className="text-xl font-bold text-emerald-600">
                {scanResult ? dependencies.length : "—"}
              </p>
              <p className="text-xs text-slate-400">Detected</p>
            </div>

            <div className="text-center">
              <p className="text-xl font-bold text-slate-800">
                {scanResult ? total : "—"}
              </p>
              <p className="text-xs text-slate-400">Findings</p>
            </div>
          </div>
        </div>
      </section>

      {/* Vulnerability list */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-6">
          <h3 className="font-bold text-slate-900">
            Detected Vulnerabilities
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Review affected packages and recommended fixes
          </p>

          <div className="mt-5 flex flex-col gap-3 md:flex-row">
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5">
              <Search size={16} className="text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search CVE or package..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400"
              />
            </div>

            <select
              value={severityFilter}
              onChange={(e) => setSeverityFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none"
            >
              <option value="All">All Severities</option>
              <option value="Critical">Critical</option>
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
              <option value="Unknown">Unknown</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="Detected">Detected</option>
            </select>
          </div>
        </div>

        {!scanResult ? (
          <div className="px-6 py-16 text-center">
            <ShieldCheck size={30} className="mx-auto text-slate-300" />
            <p className="mt-3 text-sm font-semibold text-slate-600">
              No scan results available
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Run a project scan to inspect security findings.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead className="bg-slate-50/80">
                <tr className="text-xs text-slate-400">
                  <th className="px-6 py-4 font-semibold">VULNERABILITY</th>
                  <th className="px-6 py-4 font-semibold">PACKAGE</th>
                  <th className="px-6 py-4 font-semibold">SEVERITY</th>
                  <th className="px-6 py-4 font-semibold">CVSS</th>
                  <th className="px-6 py-4 font-semibold">RECOMMENDED FIX</th>
                  <th className="px-6 py-4 font-semibold">STATUS</th>
                </tr>
              </thead>

              <tbody>
                {filteredVulnerabilities.map((item: any, index: number) => {
                  const severity = getSeverity(item);

                  return (
                    <tr
                      key={`${item.id}-${index}`}
                      className="border-t border-slate-100 transition hover:bg-slate-50/70"
                    >
                      <td className="px-6 py-4">
                        <p className="text-sm font-semibold text-slate-800">
                          {item.id}
                        </p>
                        <p className="mt-1 max-w-xs text-xs text-slate-400">
                          {getDescription(item)}
                        </p>
                      </td>

                      <td className="px-6 py-4">
                        <p className="text-sm font-semibold text-slate-700">
                          {item.package}
                        </p>
                        <p className="mt-1 text-xs text-slate-400">
                          v{item.version ?? "Unknown"}
                        </p>
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            severityStyles[severity]
                          }`}
                        >
                          {severity}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm font-bold text-slate-700">
                        {getScore(item)}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {getFix(item)}
                      </td>

                      <td className="px-6 py-4">
                        <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                          Detected
                        </span>
                      </td>
                    </tr>
                  );
                })}

                {filteredVulnerabilities.length === 0 && (
                  <tr>
                    <td colSpan={6} className="px-6 py-12 text-center">
                      <ShieldCheck size={26} className="mx-auto text-slate-300" />
                      <p className="mt-3 text-sm font-semibold text-slate-600">
                        No vulnerabilities found
                      </p>
                      <p className="mt-1 text-xs text-slate-400">
                        No matching findings were returned by this scan.
                      </p>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        )}

        <div className="border-t border-slate-100 px-6 py-4">
          <p className="text-xs text-slate-400">
            Showing {filteredVulnerabilities.length} of {vulnerabilities.length} detected findings
          </p>
        </div>
      </section>

      {/* Security recommendations */}
      <section className="rounded-2xl border border-blue-100 bg-blue-50/60 p-6">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-white p-3 text-blue-600 shadow-sm">
            <Clock size={21} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              Security best practices
            </h3>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              Prioritize critical vulnerabilities, update affected packages,
              review dependency sources and regularly scan your projects.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Security;
