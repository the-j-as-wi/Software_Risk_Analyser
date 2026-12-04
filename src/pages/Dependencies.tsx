
import { useMemo, useState } from "react";
import {
  Package,
  Search,
  AlertTriangle,
  CheckCircle2,
  Clock,
  ArrowUpDown,
  ShieldCheck,
  Filter,
  RefreshCw,
} from "lucide-react";
import { useScan } from "../context/ScanContext";

function Dependencies() {
  const { scanResult, scanSource } = useScan();

  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState<"name" | "version">("name");

  const dependencies = scanResult?.dependencies ?? [];
  const summary = scanResult?.project_summary ?? {};
  const health = scanResult?.health_summary ?? {};
  const versions = health.versions ?? {};

  const getRisk = (dependency: any) => {
    const level = dependency.risk?.risk_level;

    if (level) return String(level).toUpperCase();

    if (dependency.vulnerable) return "Vulnerable";

    return "Unknown";
  };

  const getStatus = (dependency: any) => {
    if (dependency.scan_status === "failed") return "Failed";

    if (dependency.version_health?.update_available) {
      return "Outdated";
    }

    if (dependency.version_health?.version_status) {
      const status = String(
        dependency.version_health.version_status
      ).toLowerCase();

      if (status.includes("up_to_date") || status.includes("up to date")) {
        return "Up to date";
      }

      if (status.includes("outdated")) return "Outdated";
    }

    return "Unknown";
  };

  const getType = (dependency: any) => {
    const type =
      dependency.dependency_type ??
      dependency.type ??
      (dependency.is_direct === true ? "Direct" : null) ??
      (dependency.is_direct === false ? "Transitive" : null);

    if (!type) return "Unknown";

    const normalized = String(type).toLowerCase();

    if (normalized.includes("direct")) return "Direct";
    if (normalized.includes("transitive")) return "Transitive";

    return String(type);
  };

  const filteredDependencies = useMemo(() => {
    return dependencies
      .filter((dependency: any) => {
        const name = String(dependency.name ?? "").toLowerCase();
        const license = String(
          dependency.license?.license ?? dependency.license ?? ""
        ).toLowerCase();

        const matchesSearch =
          name.includes(search.toLowerCase()) ||
          license.includes(search.toLowerCase());

        const matchesType =
          typeFilter === "All" || getType(dependency) === typeFilter;

        const matchesStatus =
          statusFilter === "All" ||
          getStatus(dependency) === statusFilter;

        return matchesSearch && matchesType && matchesStatus;
      })
      .sort((a: any, b: any) => {
        const first = String(
          sortBy === "name" ? a.name ?? "" : a.version ?? ""
        );

        const second = String(
          sortBy === "name" ? b.name ?? "" : b.version ?? ""
        );

        return first.localeCompare(second);
      });
  }, [dependencies, search, typeFilter, statusFilter, sortBy]);

  const total = Number(
    summary.total_dependencies ?? dependencies.length
  );

  const outdated = Number(
    versions.outdated ??
      dependencies.filter((d: any) => getStatus(d) === "Outdated").length
  );

  const vulnerable = Number(
    summary.vulnerable_packages ??
      dependencies.filter((d: any) => d.vulnerable).length
  );

  const direct = dependencies.filter(
    (d: any) => getType(d) === "Direct"
  ).length;

  const transitive = dependencies.filter(
    (d: any) => getType(d) === "Transitive"
  ).length;

  const highRisk = dependencies.filter((d: any) => {
    const risk = getRisk(d).toLowerCase();
    return (
      risk === "high" ||
      risk === "critical" ||
      risk === "vulnerable"
    );
  }).length;

  const upToDate = Number(
    versions.up_to_date ??
      dependencies.filter((d: any) => getStatus(d) === "Up to date").length
  );

  const failed = Number(
    summary.failed_scans ??
      dependencies.filter((d: any) => d.scan_status === "failed").length
  );

  const directPercent =
    total > 0 ? Math.round((direct / total) * 100) : 0;

  const transitivePercent =
    total > 0 ? Math.round((transitive / total) * 100) : 0;

  const hasScan = Boolean(scanResult);

  const stats = [
    {
      title: "Total Dependencies",
      value: hasScan ? total : "—",
      description: "Detected in current scan",
      icon: Package,
      color: "blue",
    },
    {
      title: "Direct Dependencies",
      value: hasScan ? direct : "—",
      description: "Declared packages",
      icon: ShieldCheck,
      color: "violet",
    },
    {
      title: "Outdated Packages",
      value: hasScan ? outdated : "—",
      description: "Updates available",
      icon: Clock,
      color: "amber",
    },
    {
      title: "High Risk Packages",
      value: hasScan ? highRisk : "—",
      description: "Require attention",
      icon: AlertTriangle,
      color: "red",
    },
  ];

  const colorStyles: Record<string, string> = {
    blue: "bg-blue-50 text-blue-600",
    violet: "bg-violet-50 text-violet-600",
    amber: "bg-amber-50 text-amber-600",
    red: "bg-red-50 text-red-600",
  };

  const riskStyle = (risk: string) => {
    const value = risk.toLowerCase();

    if (value === "critical" || value === "high" || value === "vulnerable") {
      return "bg-red-50 text-red-600";
    }

    if (value === "medium") {
      return "bg-amber-50 text-amber-600";
    }

    if (value === "low") {
      return "bg-emerald-50 text-emerald-600";
    }

    return "bg-slate-100 text-slate-500";
  };

  const resetFilters = () => {
    setSearch("");
    setTypeFilter("All");
    setStatusFilter("All");
    setSortBy("name");
  };

  return (
    <div className="space-y-7">
      {/* Heading */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm font-medium text-blue-600">
            <Package size={17} />
            Dependency Intelligence
          </div>

          <h2 className="text-2xl font-extrabold text-slate-900">
            Dependencies Analysis
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Monitor packages, versions, licenses and dependency risks.
          </p>

          {hasScan && (
            <p className="mt-2 text-xs font-medium text-emerald-600">
              <CheckCircle2 size={13} className="mr-1 inline" />
              Data from actual {scanSource === "github" ? "GitHub" : "uploaded file"} scan
            </p>
          )}
        </div>

        <button
          type="button"
          onClick={resetFilters}
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
        >
          <RefreshCw size={16} />
          Reset Filters
        </button>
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
                <div className={`rounded-xl p-3 ${colorStyles[stat.color]}`}>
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

      {/* Dependency overview */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-2">
        <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900">
                Dependency Breakdown
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Direct and transitive packages
              </p>
            </div>
            <Package size={21} className="text-blue-600" />
          </div>

          <div className="mt-6 space-y-5">
            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="font-medium text-slate-600">
                  Direct Dependencies
                </span>
                <span className="font-bold text-slate-800">
                  {hasScan ? direct : "—"}
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-blue-500 transition-all duration-700"
                  style={{ width: `${directPercent}%` }}
                />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="font-medium text-slate-600">
                  Transitive Dependencies
                </span>
                <span className="font-bold text-slate-800">
                  {hasScan ? transitive : "—"}
                </span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-violet-500 transition-all duration-700"
                  style={{ width: `${transitivePercent}%` }}
                />
              </div>
            </div>
          </div>

          {hasScan && direct + transitive === 0 && (
            <p className="mt-4 text-xs text-slate-400">
              Dependency type information was not provided by the backend.
            </p>
          )}
        </div>

        <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-slate-900">
                Package Health
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Current package maintenance overview
              </p>
            </div>
            <CheckCircle2 size={21} className="text-emerald-600" />
          </div>

          <div className="mt-6 grid grid-cols-3 gap-3">
            <div className="rounded-xl bg-emerald-50 p-4 text-center">
              <p className="text-2xl font-extrabold text-emerald-600">
                {hasScan ? upToDate : "—"}
              </p>
              <p className="mt-1 text-xs text-emerald-700">Up to date</p>
            </div>

            <div className="rounded-xl bg-amber-50 p-4 text-center">
              <p className="text-2xl font-extrabold text-amber-600">
                {hasScan ? outdated : "—"}
              </p>
              <p className="mt-1 text-xs text-amber-700">Outdated</p>
            </div>

            <div className="rounded-xl bg-red-50 p-4 text-center">
              <p className="text-2xl font-extrabold text-red-600">
                {hasScan ? failed : "—"}
              </p>
              <p className="mt-1 text-xs text-red-700">Failed scans</p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            {hasScan
              ? `${vulnerable} vulnerable packages detected across ${total} dependencies.`
              : "Run a GitHub or file upload scan to view actual package health."}
          </p>
        </div>
      </section>

      {/* Dependency table */}
      <section className="overflow-hidden rounded-2xl border border-slate-200/70 bg-white shadow-sm">
        <div className="border-b border-slate-100 p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div>
              <h3 className="font-bold text-slate-900">
                Installed Packages
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Search and inspect individual dependencies
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2.5">
                <Search size={16} className="text-slate-400" />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search packages..."
                  className="w-full bg-transparent text-sm outline-none placeholder:text-slate-400 sm:w-44"
                />
              </div>

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none"
              >
                <option value="All">All Types</option>
                <option value="Direct">Direct</option>
                <option value="Transitive">Transitive</option>
              </select>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-600 outline-none"
              >
                <option value="All">All Status</option>
                <option value="Up to date">Up to date</option>
                <option value="Outdated">Outdated</option>
                <option value="Failed">Failed</option>
                <option value="Unknown">Unknown</option>
              </select>
            </div>
          </div>
        </div>

        {!hasScan ? (
          <div className="px-6 py-16 text-center">
            <Package size={34} className="mx-auto text-slate-300" />
            <p className="mt-4 text-sm font-semibold text-slate-700">
              No scan results available
            </p>
            <p className="mt-1 text-xs text-slate-400">
              Upload a requirements file or scan a GitHub repository to view dependencies.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[950px] text-left">
              <thead className="bg-slate-50/80">
                <tr className="text-xs text-slate-400">
                  <th className="px-6 py-4 font-semibold">PACKAGE</th>
                  <th className="px-6 py-4 font-semibold">INSTALLED</th>
                  <th className="px-6 py-4 font-semibold">LATEST</th>
                  <th className="px-6 py-4 font-semibold">TYPE</th>
                  <th className="px-6 py-4 font-semibold">LICENSE</th>
                  <th className="px-6 py-4 font-semibold">STATUS</th>
                  <th className="px-6 py-4 font-semibold">RISK</th>
                </tr>
              </thead>

              <tbody>
                {filteredDependencies.map((dependency: any, index: number) => {
                  const status = getStatus(dependency);
                  const risk = getRisk(dependency);
                  const type = getType(dependency);

                  const license =
                    dependency.license?.license ??
                    dependency.license?.category ??
                    (typeof dependency.license === "string"
                      ? dependency.license
                      : "Unknown");

                  return (
                    <tr
                      key={`${dependency.name}-${index}`}
                      className="border-t border-slate-100 transition hover:bg-slate-50/70"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="rounded-lg bg-blue-50 p-2">
                            <Package size={15} className="text-blue-600" />
                          </div>
                          <span className="text-sm font-semibold text-slate-800">
                            {dependency.name ?? "Unknown"}
                          </span>
                        </div>
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {dependency.version ?? "—"}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-600">
                        {dependency.version_health?.latest_version ?? "—"}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-500">
                        {type}
                      </td>

                      <td className="px-6 py-4 text-sm text-slate-500">
                        {license}
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            status === "Up to date"
                              ? "bg-emerald-50 text-emerald-600"
                              : status === "Outdated"
                              ? "bg-amber-50 text-amber-600"
                              : status === "Failed"
                              ? "bg-red-50 text-red-600"
                              : "bg-slate-100 text-slate-500"
                          }`}
                        >
                          {status}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${riskStyle(risk)}`}
                        >
                          {risk}
                        </span>
                      </td>
                    </tr>
                  );
                })}

                {filteredDependencies.length === 0 && (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center">
                      <Filter size={25} className="mx-auto text-slate-300" />
                      <p className="mt-3 text-sm font-semibold text-slate-600">
                        No dependencies found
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
        )}

        <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-6 py-4 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-400">
            Showing {filteredDependencies.length} of {dependencies.length} detected packages
          </p>

          <button
            type="button"
            onClick={() =>
              setSortBy(sortBy === "name" ? "version" : "name")
            }
            className="flex items-center gap-2 text-xs font-semibold text-blue-600 hover:text-blue-700"
          >
            <ArrowUpDown size={14} />
            Sort by {sortBy === "name" ? "version" : "name"}
          </button>
        </div>
      </section>
    </div>
  );
}

export default Dependencies;
