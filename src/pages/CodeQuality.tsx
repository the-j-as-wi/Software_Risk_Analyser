
import { useMemo, useState } from "react";
import {
  Code2,
  Bug,
  AlertTriangle,
  CheckCircle2,
  Search,
  FileCode2,
  Activity,
  ShieldCheck,
  Gauge,
  ArrowUpRight,
} from "lucide-react";
import { useScan } from "../context/ScanContext";

const severityStyles: Record<string, string> = {
  High: "bg-red-50 text-red-600",
  Critical: "bg-red-100 text-red-700",
  Medium: "bg-amber-50 text-amber-600",
  Low: "bg-blue-50 text-blue-600",
  Unknown: "bg-slate-100 text-slate-600",
};

const getValue = (obj: any, keys: string[], fallback: any = null) => {
  for (const key of keys) {
    if (obj?.[key] !== undefined && obj?.[key] !== null) {
      return obj[key];
    }
  }
  return fallback;
};

const formatSeverity = (value: any) => {
  const severity = String(value ?? "").toLowerCase();

  if (severity === "critical") return "Critical";
  if (severity === "high") return "High";
  if (severity === "medium" || severity === "moderate") return "Medium";
  if (severity === "low" || severity === "info" || severity === "informational") {
    return "Low";
  }

  return "Unknown";
};

function CodeQuality() {
  const { scanResult, scanSource } = useScan();

  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("All");
  const [category, setCategory] = useState("All");

  const result = scanResult as any;

  const codeQuality = getValue(
    result,
    ["code_quality", "code_quality_summary", "quality_analysis"],
    {}
  );

  const rawIssues = getValue(
    result,
    ["code_quality_issues", "code_issues", "quality_issues"],
    getValue(codeQuality, ["issues", "findings"], [])
  );

  const issues = useMemo(() => {
    if (!Array.isArray(rawIssues)) return [];

    return rawIssues.map((item: any, index: number) => ({
      id: String(getValue(item, ["id", "issue_id", "key"], `CQ-${index + 1}`)),
      file: String(
        getValue(item, ["file", "file_path", "filename", "path"], "File not specified")
      ),
      rule: String(
        getValue(item, ["rule", "category", "type", "check"], "Uncategorized")
      ),
      severity: formatSeverity(
        getValue(item, ["severity", "risk_level", "priority"])
      ),
      message: String(
        getValue(item, ["message", "description", "summary", "details"], "No description provided")
      ),
      line: getValue(item, ["line", "line_number", "start_line"], null),
      status: String(getValue(item, ["status"], "Reported")),
    }));
  }, [rawIssues]);

  const filteredIssues = useMemo(() => {
    return issues.filter((issue: any) => {
      const searchText = search.toLowerCase();

      const matchesSearch =
        issue.file.toLowerCase().includes(searchText) ||
        issue.message.toLowerCase().includes(searchText) ||
        issue.rule.toLowerCase().includes(searchText);

      const matchesSeverity =
        severity === "All" || issue.severity === severity;

      const matchesCategory =
        category === "All" || issue.rule === category;

      return matchesSearch && matchesSeverity && matchesCategory;
    });
  }, [issues, search, severity, category]);

  const categories = useMemo(
    () => [...new Set(issues.map((issue: any) => issue.rule))],
    [issues]
  );

  const qualityScore = getValue(
    codeQuality,
    ["quality_score", "score", "overall_score", "code_quality_score"],
    getValue(result, ["code_quality_score"], null)
  );

  const issueCount = getValue(
    codeQuality,
    ["total_issues", "issue_count", "total_findings"],
    issues.length
  );

  const filesAnalyzed = getValue(
    codeQuality,
    ["files_analyzed", "analyzed_files", "total_files"],
    null
  );

  const maintainability = getValue(
    codeQuality,
    ["maintainability_grade", "maintainability", "grade"],
    null
  );

  const breakdown = getValue(
    codeQuality,
    ["quality_breakdown", "breakdown", "metrics"],
    null
  );

  const breakdownItems = breakdown && typeof breakdown === "object"
    ? Object.entries(breakdown)
        .filter(([, value]) => typeof value === "number")
        .map(([name, value]) => ({
          name: name
            .replace(/_/g, " ")
            .replace(/\b\w/g, (letter) => letter.toUpperCase()),
          score: Number(value),
        }))
    : [];

  const highCount = issues.filter((issue: any) =>
    ["High", "Critical"].includes(issue.severity)
  ).length;

  const mediumCount = issues.filter(
    (issue: any) => issue.severity === "Medium"
  ).length;

  const lowCount = issues.filter(
    (issue: any) => issue.severity === "Low"
  ).length;

  const hasQualityData =
    qualityScore !== null ||
    issueCount !== null ||
    filesAnalyzed !== null ||
    maintainability !== null ||
    issues.length > 0 ||
    breakdownItems.length > 0;

  const metrics = [
    {
      title: "Quality Score",
      value: qualityScore !== null ? qualityScore : "—",
      suffix: qualityScore !== null ? "/100" : "",
      description: qualityScore !== null
        ? "Backend-reported quality score"
        : "Not provided by scan",
      icon: Gauge,
      color: "text-blue-600",
    },
    {
      title: "Code Issues",
      value: issueCount ?? "—",
      suffix: "",
      description: issueCount !== null
        ? "Reported code quality issues"
        : "Not provided by scan",
      icon: Bug,
      color: "text-red-600",
    },
    {
      title: "Files Analyzed",
      value: filesAnalyzed ?? "—",
      suffix: "",
      description: filesAnalyzed !== null
        ? "Source files inspected"
        : "Not provided by scan",
      icon: FileCode2,
      color: "text-violet-600",
    },
    {
      title: "Maintainability",
      value: maintainability ?? "—",
      suffix: "",
      description: maintainability !== null
        ? "Backend-reported maintainability"
        : "Not provided by scan",
      icon: ShieldCheck,
      color: "text-emerald-600",
    },
  ];

  return (
    <div className="space-y-7">
      {/* Heading */}
      <section>
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-blue-600">
          <Code2 size={17} />
          Code Intelligence
        </div>

        <h2 className="text-2xl font-extrabold text-slate-900">
          Code Quality Analysis
        </h2>

        <p className="mt-2 max-w-2xl text-sm text-slate-500">
          Evaluate source code quality, identify potential bugs,
          inspect maintainability and discover coding improvements.
        </p>

        {scanResult && (
          <p className="mt-3 text-xs font-medium text-emerald-600">
            <CheckCircle2 size={14} className="mr-1 inline" />
            Displaying results from the current {scanSource === "github" ? "GitHub repository" : "uploaded project"} scan
          </p>
        )}
      </section>

      {/* Quality score banner */}
      <section className="flex flex-col justify-between gap-5 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-blue-600">
            Overall Code Quality
          </p>

          <div className="mt-2 flex items-baseline gap-2">
            <h3 className="text-5xl font-extrabold text-slate-900">
              {qualityScore !== null ? qualityScore : "—"}
            </h3>
            <span className="text-lg font-semibold text-slate-400">
              {qualityScore !== null ? "/100" : ""}
            </span>
          </div>

          <p className="mt-2 text-sm text-slate-500">
            {qualityScore !== null
              ? "Quality score returned by the backend scan."
              : "A code quality score has not been provided by the backend."}
          </p>
        </div>

        <div className="w-full max-w-xs">
          <div className="mb-2 flex justify-between text-xs font-semibold">
            <span className="text-slate-500">Quality progress</span>
            <span className="text-blue-600">
              {qualityScore !== null ? `${qualityScore}%` : "Unavailable"}
            </span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-200">
            <div
              className="h-full rounded-full bg-blue-600 transition-all"
              style={{
                width: `${Math.min(100, Math.max(0, Number(qualityScore) || 0))}%`,
              }}
            />
          </div>

          <div className="mt-3 flex items-center gap-2 text-xs font-medium text-slate-500">
            <Activity size={15} />
            {qualityScore !== null
              ? "Backend quality assessment"
              : "Waiting for quality assessment"}
          </div>
        </div>
      </section>

      {/* Metric cards */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div
              key={metric.title}
              className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm"
            >
              <div className="w-fit rounded-xl bg-slate-50 p-3">
                <Icon size={21} className={metric.color} />
              </div>

              <p className="mt-5 text-sm font-medium text-slate-500">
                {metric.title}
              </p>

              <h3 className="mt-1 text-3xl font-extrabold text-slate-900">
                {metric.value}
                <span className="text-base font-semibold text-slate-400">
                  {metric.suffix}
                </span>
              </h3>

              <p className="mt-2 text-xs text-slate-400">
                {metric.description}
              </p>
            </div>
          );
        })}
      </section>

      {/* Quality categories and issue distribution */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <h3 className="font-bold text-slate-900">
            Quality Breakdown
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Scores across different quality dimensions
          </p>

          {breakdownItems.length > 0 ? (
            <div className="mt-6 space-y-5">
              {breakdownItems.map((item) => (
                <div key={item.name}>
                  <div className="mb-2 flex justify-between text-sm">
                    <span className="font-medium text-slate-600">
                      {item.name}
                    </span>
                    <span className="font-bold text-slate-800">
                      {item.score}/100
                    </span>
                  </div>

                  <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                    <div
                      className="h-full rounded-full bg-blue-500"
                      style={{
                        width: `${Math.min(100, Math.max(0, item.score))}%`,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="mt-6 flex min-h-40 flex-col items-center justify-center rounded-xl bg-slate-50 px-4 text-center">
              <Gauge size={25} className="text-slate-300" />
              <p className="mt-3 text-sm font-semibold text-slate-600">
                Breakdown unavailable
              </p>
              <p className="mt-1 max-w-xs text-xs text-slate-400">
                The current scan has not returned individual code quality scores.
              </p>
            </div>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <h3 className="font-bold text-slate-900">
            Issue Distribution
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Reported code issues grouped by severity
          </p>

          <div className="mt-7 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-red-50 p-4 text-center">
              <Bug size={20} className="mx-auto text-red-600" />
              <p className="mt-3 text-2xl font-extrabold text-red-600">
                {highCount}
              </p>
              <p className="mt-1 text-xs text-red-700">High / Critical</p>
            </div>

            <div className="rounded-xl bg-amber-50 p-4 text-center">
              <AlertTriangle size={20} className="mx-auto text-amber-600" />
              <p className="mt-3 text-2xl font-extrabold text-amber-600">
                {mediumCount}
              </p>
              <p className="mt-1 text-xs text-amber-700">Medium</p>
            </div>

            <div className="rounded-xl bg-blue-50 p-4 text-center">
              <Activity size={20} className="mx-auto text-blue-600" />
              <p className="mt-3 text-2xl font-extrabold text-blue-600">
                {lowCount}
              </p>
              <p className="mt-1 text-xs text-blue-700">Low</p>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-xl bg-emerald-50 p-4">
            <CheckCircle2 size={20} className="mt-0.5 text-emerald-600" />
            <div>
              <p className="text-sm font-semibold text-emerald-800">
                Scan-based issue summary
              </p>
              <p className="mt-1 text-xs leading-relaxed text-emerald-700">
                {issues.length > 0
                  ? `${issues.length} code quality issue(s) were returned by the current scan.`
                  : "No code quality issues were returned. This does not necessarily mean the source code is issue-free."}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Issue table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-6">
          <h3 className="font-bold text-slate-900">
            Code Quality Issues
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Review code issues returned by the backend scan
          </p>

          <div className="mt-5 flex flex-col gap-3 md:flex-row">
            <div className="flex flex-1 items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5">
              <Search size={16} className="text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search files or issues..."
                className="w-full bg-transparent text-sm outline-none"
              />
            </div>

            <select
              value={severity}
              onChange={(e) => setSeverity(e.target.value)}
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
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none"
            >
              <option value="All">All Categories</option>
              {categories.map((item: string) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead className="bg-slate-50/80">
              <tr className="text-xs text-slate-400">
                <th className="px-6 py-4 font-semibold">FILE</th>
                <th className="px-6 py-4 font-semibold">CATEGORY</th>
                <th className="px-6 py-4 font-semibold">ISSUE</th>
                <th className="px-6 py-4 font-semibold">SEVERITY</th>
                <th className="px-6 py-4 font-semibold">LINE</th>
                <th className="px-6 py-4 font-semibold">STATUS</th>
              </tr>
            </thead>

            <tbody>
              {filteredIssues.map((issue: any) => (
                <tr
                  key={issue.id}
                  className="border-t border-slate-100 transition hover:bg-slate-50/70"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <FileCode2 size={17} className="text-blue-600" />
                      <span className="text-sm font-semibold text-slate-700">
                        {issue.file}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-500">
                    {issue.rule}
                  </td>

                  <td className="max-w-xs px-6 py-4 text-sm text-slate-600">
                    {issue.message}
                  </td>

                  <td className="px-6 py-4">
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        severityStyles[issue.severity] ?? severityStyles.Unknown
                      }`}
                    >
                      {issue.severity}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-500">
                    {issue.line ?? "—"}
                  </td>

                  <td className="px-6 py-4">
                    <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-600">
                      {issue.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredIssues.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <Search size={25} className="mx-auto text-slate-300" />
                    <p className="mt-3 text-sm font-semibold text-slate-600">
                      {issues.length === 0
                        ? "No code quality findings returned"
                        : "No issues found"}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {issues.length === 0
                        ? "The current backend response does not contain code quality issue details."
                        : "Try changing your search or filters."}
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-6 py-4">
          <p className="text-xs text-slate-400">
            Showing {filteredIssues.length} of {issues.length} backend-reported issues
          </p>
        </div>
      </section>

      {!hasQualityData && (
        <p className="text-xs text-slate-400">
          Code quality analysis data is not currently available in this scan response.
        </p>
      )}
    </div>
  );
}

export default CodeQuality;