
import { useMemo, useState } from "react";
import {
  ShieldAlert,
  ShieldCheck,
  AlertTriangle,
  Search,
  Bug,
  ExternalLink,
  Clock,
  CheckCircle2,
  Activity,
} from "lucide-react";

const vulnerabilities = [
  {
    id: "CVE-2024-3400",
    package: "axios",
    version: "1.6.0",
    severity: "Critical",
    score: "9.8",
    description: "Potential security vulnerability in package handling.",
    fix: "Upgrade to 1.7.9",
    status: "Open",
  },
  {
    id: "CVE-2024-3094",
    package: "xz-utils",
    version: "5.6.1",
    severity: "Critical",
    score: "10.0",
    description: "Malicious code injection vulnerability.",
    fix: "Upgrade to a trusted release",
    status: "Open",
  },
  {
    id: "CVE-2023-44487",
    package: "express",
    version: "4.18.0",
    severity: "High",
    score: "7.5",
    description: "HTTP/2 rapid reset denial-of-service vulnerability.",
    fix: "Update affected dependencies",
    status: "Open",
  },
  {
    id: "CVE-2023-45857",
    package: "axios",
    version: "1.4.0",
    severity: "Medium",
    score: "6.5",
    description: "Cross-site request handling security issue.",
    fix: "Upgrade to latest version",
    status: "In Progress",
  },
  {
    id: "CVE-2022-25883",
    package: "semver",
    version: "7.3.8",
    severity: "Low",
    score: "3.7",
    description: "Regular expression denial-of-service issue.",
    fix: "Upgrade to a patched release",
    status: "Resolved",
  },
];

const severityStyles: Record<string, string> = {
  Critical: "bg-red-100 text-red-700",
  High: "bg-orange-100 text-orange-700",
  Medium: "bg-amber-100 text-amber-700",
  Low: "bg-blue-100 text-blue-700",
};

function Security() {
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const filteredVulnerabilities = useMemo(() => {
    return vulnerabilities.filter((item) => {
      const matchesSearch =
        item.package.toLowerCase().includes(search.toLowerCase()) ||
        item.id.toLowerCase().includes(search.toLowerCase());

      const matchesSeverity =
        severityFilter === "All" || item.severity === severityFilter;

      const matchesStatus =
        statusFilter === "All" || item.status === statusFilter;

      return matchesSearch && matchesSeverity && matchesStatus;
    });
  }, [search, severityFilter, statusFilter]);

  const stats = [
    {
      title: "Total Vulnerabilities",
      value: "18",
      description: "Detected across projects",
      icon: Bug,
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Critical Issues",
      value: "02",
      description: "Require immediate attention",
      icon: ShieldAlert,
      color: "bg-red-50 text-red-600",
    },
    {
      title: "High Risk Issues",
      value: "05",
      description: "Need priority remediation",
      icon: AlertTriangle,
      color: "bg-orange-50 text-orange-600",
    },
    {
      title: "Resolved Issues",
      value: "11",
      description: "Successfully addressed",
      icon: ShieldCheck,
      color: "bg-emerald-50 text-emerald-600",
    },
  ];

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
          monitor remediation progress across your software dependencies.
        </p>
      </section>

      {/* Security status banner */}
      <section className="flex flex-col justify-between gap-4 rounded-2xl border border-amber-200 bg-amber-50/70 p-5 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-white p-3 text-amber-600 shadow-sm">
            <AlertTriangle size={22} />
          </div>

          <div>
            <h3 className="font-bold text-slate-900">
              Security attention required
            </h3>
            <p className="mt-1 text-sm text-slate-600">
              Sample scan data contains critical and high-risk findings.
            </p>
          </div>
        </div>

        <span className="w-fit rounded-full bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-700">
          Action required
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
            {[
              { label: "Critical", count: 2, percentage: 11, color: "bg-red-500" },
              { label: "High", count: 5, percentage: 28, color: "bg-orange-500" },
              { label: "Medium", count: 7, percentage: 39, color: "bg-amber-500" },
              { label: "Low", count: 4, percentage: 22, color: "bg-blue-500" },
            ].map((item) => (
              <div key={item.label}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="font-medium text-slate-600">
                    {item.label}
                  </span>
                  <span className="font-bold text-slate-800">
                    {item.count} issues ({item.percentage}%)
                  </span>
                </div>

                <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className={`h-full rounded-full ${item.color}`}
                    style={{ width: `${item.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900">
                Remediation Progress
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Current vulnerability resolution status
              </p>
            </div>
            <CheckCircle2 size={21} className="text-emerald-600" />
          </div>

          <div className="mt-7 flex items-center justify-center">
            <div className="relative flex h-40 w-40 items-center justify-center rounded-full"
              style={{
                background: "conic-gradient(#10B981 0% 61%, #E2E8F0 61% 100%)",
              }}
            >
              <div className="flex h-32 w-32 flex-col items-center justify-center rounded-full bg-white">
                <span className="text-3xl font-extrabold text-slate-900">
                  61%
                </span>
                <span className="text-xs text-slate-400">Resolved</span>
              </div>
            </div>
          </div>

          <div className="mt-5 flex justify-center gap-7">
            <div className="text-center">
              <p className="text-xl font-bold text-emerald-600">11</p>
              <p className="text-xs text-slate-400">Resolved</p>
            </div>

            <div className="text-center">
              <p className="text-xl font-bold text-slate-800">7</p>
              <p className="text-xs text-slate-400">Remaining</p>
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
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none"
            >
              <option value="All">All Statuses</option>
              <option value="Open">Open</option>
              <option value="In Progress">In Progress</option>
              <option value="Resolved">Resolved</option>
            </select>
          </div>
        </div>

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
              {filteredVulnerabilities.map((item) => (
                <tr
                  key={item.id}
                  className="border-t border-slate-100 transition hover:bg-slate-50/70"
                >
                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-slate-800">
                      {item.id}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {item.description}
                    </p>
                  </td>

                  <td className="px-6 py-4">
                    <p className="text-sm font-semibold text-slate-700">
                      {item.package}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      v{item.version}
                    </p>
                  </td>

                  <td className="px-6 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${severityStyles[item.severity]}`}>
                      {item.severity}
                    </span>
                  </td>

                  <td className="px-6 py-4 text-sm font-bold text-slate-700">
                    {item.score}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {item.fix}
                  </td>

                  <td className="px-6 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      item.status === "Resolved"
                        ? "bg-emerald-50 text-emerald-600"
                        : item.status === "In Progress"
                        ? "bg-blue-50 text-blue-600"
                        : "bg-red-50 text-red-600"
                    }`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))}

              {filteredVulnerabilities.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-6 py-12 text-center">
                    <ShieldCheck size={26} className="mx-auto text-slate-300" />
                    <p className="mt-3 text-sm font-semibold text-slate-600">
                      No vulnerabilities found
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
            Showing {filteredVulnerabilities.length} of {vulnerabilities.length} sample findings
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
