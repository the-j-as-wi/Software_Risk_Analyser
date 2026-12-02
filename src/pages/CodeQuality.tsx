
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

const issues = [
  {
    id: "CQ-001",
    file: "src/api/auth.py",
    rule: "Security",
    severity: "High",
    message: "Potential hardcoded secret detected.",
    line: 42,
    status: "Open",
  },
  {
    id: "CQ-002",
    file: "src/utils/helper.py",
    rule: "Maintainability",
    severity: "Medium",
    message: "Function contains too many nested conditions.",
    line: 86,
    status: "Open",
  },
  {
    id: "CQ-003",
    file: "src/main.py",
    rule: "Code Style",
    severity: "Low",
    message: "Unused variable detected.",
    line: 24,
    status: "Resolved",
  },
  {
    id: "CQ-004",
    file: "src/database.py",
    rule: "Reliability",
    severity: "High",
    message: "Possible unhandled database exception.",
    line: 115,
    status: "Open",
  },
  {
    id: "CQ-005",
    file: "src/services/user.py",
    rule: "Maintainability",
    severity: "Medium",
    message: "Function exceeds recommended complexity.",
    line: 67,
    status: "In Progress",
  },
  {
    id: "CQ-006",
    file: "src/config.py",
    rule: "Code Style",
    severity: "Low",
    message: "Unused import detected.",
    line: 8,
    status: "Resolved",
  },
];

const severityStyles: Record<string, string> = {
  High: "bg-red-50 text-red-600",
  Medium: "bg-amber-50 text-amber-600",
  Low: "bg-blue-50 text-blue-600",
};

function CodeQuality() {
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("All");
  const [category, setCategory] = useState("All");

  const filteredIssues = useMemo(() => {
    return issues.filter((issue) => {
      const matchesSearch =
        issue.file.toLowerCase().includes(search.toLowerCase()) ||
        issue.message.toLowerCase().includes(search.toLowerCase());

      const matchesSeverity =
        severity === "All" || issue.severity === severity;

      const matchesCategory =
        category === "All" || issue.rule === category;

      return matchesSearch && matchesSeverity && matchesCategory;
    });
  }, [search, severity, category]);

  const metrics = [
    {
      title: "Quality Score",
      value: "86",
      suffix: "/100",
      description: "Overall code quality",
      icon: Gauge,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Code Issues",
      value: "24",
      suffix: "",
      description: "Issues identified",
      icon: Bug,
      color: "bg-red-50 text-red-600",
    },
    {
      title: "Files Analyzed",
      value: "128",
      suffix: "",
      description: "Source files inspected",
      icon: FileCode2,
      color: "bg-violet-50 text-violet-600",
    },
    {
      title: "Maintainability",
      value: "A",
      suffix: "",
      description: "Maintainability grade",
      icon: ShieldCheck,
      color: "bg-emerald-50 text-emerald-600",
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
      </section>

      {/* Quality score banner */}
      <section className="flex flex-col justify-between gap-5 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-white p-6 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-semibold text-blue-600">
            Overall Code Quality
          </p>

          <div className="mt-2 flex items-baseline gap-2">
            <h3 className="text-5xl font-extrabold text-slate-900">
              86
            </h3>
            <span className="text-lg font-semibold text-slate-400">
              /100
            </span>
          </div>

          <p className="mt-2 text-sm text-slate-500">
            Your sample project demonstrates good code quality.
          </p>
        </div>

        <div className="w-full max-w-xs">
          <div className="mb-2 flex justify-between text-xs font-semibold">
            <span className="text-slate-500">Quality progress</span>
            <span className="text-blue-600">86%</span>
          </div>

          <div className="h-3 overflow-hidden rounded-full bg-slate-200">
            <div className="h-full w-[86%] rounded-full bg-blue-600" />
          </div>

          <div className="mt-3 flex items-center gap-2 text-xs font-medium text-emerald-600">
            <ArrowUpRight size={15} />
            Good quality rating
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
              <div className="rounded-xl p-3 w-fit bg-slate-50">
                <Icon size={21} className={metric.color.split(" ")[1]} />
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

      {/* Quality categories */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <h3 className="font-bold text-slate-900">
            Quality Breakdown
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Scores across different quality dimensions
          </p>

          <div className="mt-6 space-y-5">
            {[
              { name: "Code Reliability", score: 92, color: "bg-emerald-500" },
              { name: "Maintainability", score: 86, color: "bg-blue-500" },
              { name: "Code Security", score: 78, color: "bg-violet-500" },
              { name: "Code Readability", score: 90, color: "bg-cyan-500" },
            ].map((item) => (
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
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${item.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <h3 className="font-bold text-slate-900">
            Issue Distribution
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Code issues grouped by severity
          </p>

          <div className="mt-7 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-red-50 p-4 text-center">
              <Bug size={20} className="mx-auto text-red-600" />
              <p className="mt-3 text-2xl font-extrabold text-red-600">04</p>
              <p className="mt-1 text-xs text-red-700">High</p>
            </div>

            <div className="rounded-xl bg-amber-50 p-4 text-center">
              <AlertTriangle size={20} className="mx-auto text-amber-600" />
              <p className="mt-3 text-2xl font-extrabold text-amber-600">12</p>
              <p className="mt-1 text-xs text-amber-700">Medium</p>
            </div>

            <div className="rounded-xl bg-blue-50 p-4 text-center">
              <Activity size={20} className="mx-auto text-blue-600" />
              <p className="mt-3 text-2xl font-extrabold text-blue-600">08</p>
              <p className="mt-1 text-xs text-blue-700">Low</p>
            </div>
          </div>

          <div className="mt-6 flex items-start gap-3 rounded-xl bg-emerald-50 p-4">
            <CheckCircle2 size={20} className="mt-0.5 text-emerald-600" />
            <div>
              <p className="text-sm font-semibold text-emerald-800">
                Quality improvement opportunity
              </p>
              <p className="mt-1 text-xs leading-relaxed text-emerald-700">
                Addressing high-severity issues first can improve
                code reliability and maintainability.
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
            Review detected issues and their locations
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
              <option value="High">High</option>
              <option value="Medium">Medium</option>
              <option value="Low">Low</option>
            </select>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none"
            >
              <option value="All">All Categories</option>
              <option value="Security">Security</option>
              <option value="Maintainability">Maintainability</option>
              <option value="Reliability">Reliability</option>
              <option value="Code Style">Code Style</option>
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
              {filteredIssues.map((issue) => (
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
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${severityStyles[issue.severity]}`}>
                      {issue.severity}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-500">
                    {issue.line}
                  </td>

                  <td className="px-6 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      issue.status === "Resolved"
                        ? "bg-emerald-50 text-emerald-600"
                        : issue.status === "In Progress"
                        ? "bg-blue-50 text-blue-600"
                        : "bg-amber-50 text-amber-600"
                    }`}>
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
                      No issues found
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      Try changing your search or filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="border-t border-slate-100 px-6 py-4">
          <p className="text-xs text-slate-400">
            Showing {filteredIssues.length} of {issues.length} sample issues
          </p>
        </div>
      </section>
    </div>
  );
}

export default CodeQuality;