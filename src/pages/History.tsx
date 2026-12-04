
import { useMemo, useState } from "react";
import {
  Search,
  History as HistoryIcon,
  CalendarDays,
  ShieldCheck,
  CheckCircle2,
  Clock,
  Filter,
  Eye,
  AlertCircle,
} from "lucide-react";
import { useScan } from "../context/ScanContext";

function History() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [showDetails, setShowDetails] = useState(false);

  const { scanResult, scanSource } = useScan();

  const result = scanResult as any;
  const summary = result?.project_summary ?? {};

  const hasScan = Boolean(scanResult);

  const dependencies = Array.isArray(result?.dependencies)
    ? result.dependencies
    : [];

  const riskLevel = summary.project_risk_level ?? "Not available";
  const riskScore = summary.project_risk_score;
  const totalDependencies =
    summary.total_dependencies ?? dependencies.length;

  const source =
    scanSource === "github"
      ? "GitHub Repository"
      : scanSource === "upload"
        ? "File Upload"
        : "Unknown source";

  const scan = hasScan
    ? {
        id: "Latest session scan",
        project: result?.project_name ?? result?.repository_name ?? "Scanned Project",
        source,
        status: "Completed",
        risk: riskLevel,
        score: riskScore,
        dependencies: totalDependencies,
      }
    : null;

  const matchesSearch =
    scan &&
    `${scan.project} ${scan.id} ${scan.source}`
      .toLowerCase()
      .includes(search.toLowerCase());

  const matchesStatus =
    status === "All" || status === "Completed";

  const filteredScans =
    scan && matchesSearch && matchesStatus ? [scan] : [];

  const completedCount = hasScan ? 1 : 0;

  const vulnerableCount =
    summary.vulnerable_packages ??
    dependencies.filter((dependency: any) => dependency?.vulnerable).length;

  const failedScans = 0;

  const averageScore =
    typeof riskScore === "number" ? riskScore : null;

  return (
    <div className="space-y-6 pb-8">
      {/* Heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="flex items-center gap-2 text-sm text-slate-500">
            <HistoryIcon size={16} className="text-blue-500" />
            Project activity
          </p>

          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            Scan History
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Review scan activity and available project results.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
          <CalendarDays size={17} />
          Current session
        </div>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Available scans</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            {completedCount}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Current session only
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Completed</p>
          <h2 className="mt-2 text-3xl font-bold text-emerald-600">
            {completedCount}
          </h2>
          <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
            <CheckCircle2 size={13} />
            Successful scans
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Vulnerable packages</p>
          <h2 className="mt-2 text-3xl font-bold text-red-500">
            {hasScan ? vulnerableCount : 0}
          </h2>
          <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
            <AlertCircle size={13} />
            From latest scan
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Project risk score</p>
          <h2 className="mt-2 text-3xl font-bold text-blue-600">
            {averageScore !== null ? averageScore : "—"}
          </h2>
          <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
            <ShieldCheck size={13} />
            Latest scan result
          </p>
        </div>
      </div>

      {/* Scan table */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">
              Previous Scans
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Search and filter available scan records.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Search
                size={16}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search project..."
                className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-400 sm:w-60"
              />
            </div>

            <div className="relative">
              <Filter
                size={15}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 py-2.5 pl-9 pr-8 text-sm outline-none focus:border-blue-400 sm:w-40"
              >
                <option value="All">All statuses</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[750px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-400">
                <th className="px-4 py-3 font-medium">Project</th>
                <th className="px-4 py-3 font-medium">Source</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Risk Level</th>
                <th className="px-4 py-3 font-medium">Risk Score</th>
                <th className="px-4 py-3 font-medium">Dependencies</th>
                <th className="px-4 py-3 text-right font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredScans.map((item) => (
                <tr
                  key={item.id}
                  className="border-b border-slate-50 transition hover:bg-slate-50"
                >
                  <td className="px-4 py-4">
                    <p className="text-sm font-semibold text-slate-800">
                      {item.project}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {item.id}
                    </p>
                  </td>

                  <td className="px-4 py-4 text-sm text-slate-600">
                    {item.source}
                  </td>

                  <td className="px-4 py-4">
                    <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-medium text-emerald-700">
                      Completed
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <span className="rounded-full bg-blue-50 px-3 py-1.5 text-xs font-medium text-blue-700">
                      {item.risk}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-sm font-bold text-slate-800">
                    {item.score ?? "—"}
                  </td>

                  <td className="px-4 py-4 text-sm text-slate-600">
                    {item.dependencies}
                  </td>

                  <td className="px-4 py-4 text-right">
                    <button
                      onClick={() => setShowDetails(true)}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-blue-600 transition hover:bg-blue-50"
                    >
                      <Eye size={14} />
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredScans.length === 0 && (
            <div className="py-14 text-center">
              <HistoryIcon
                size={32}
                className="mx-auto text-slate-300"
              />
              <p className="mt-3 text-sm font-semibold text-slate-600">
                {hasScan ? "No matching scan found" : "No scan history available"}
              </p>
              <p className="mt-1 text-xs text-slate-400">
                {hasScan
                  ? "Try changing your search or filter."
                  : "Run a project scan to see its results here."}
              </p>
            </div>
          )}
        </div>
      </section>

      {/* Selected scan details */}
      {showDetails && hasScan && (
        <section className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-blue-600">
                Scan details
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-900">
                {result?.project_name ?? result?.repository_name ?? "Scanned Project"}
              </h3>
            </div>

            <button
              onClick={() => setShowDetails(false)}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-white"
            >
              Close
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <p className="text-xs text-slate-500">Status</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                Completed
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Risk level</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {riskLevel}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Risk score</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {riskScore ?? "Not available"}
              </p>
            </div>

            <div>
              <p className="text-xs text-slate-500">Dependencies</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {totalDependencies}
              </p>
            </div>
          </div>

          <div className="mt-4 flex items-center gap-2 text-xs text-slate-500">
            <Clock size={13} />
            Scan timestamp is not currently provided by the available frontend context.
          </div>
        </section>
      )}

      {/* Backend integration note */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-start gap-3">
          <HistoryIcon size={21} className="mt-0.5 text-blue-600" />
          <div>
            <h3 className="font-semibold text-slate-900">
              Persistent scan history
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              This page currently displays the latest scan held in the
              current session. To show previous scans across sessions,
              the backend needs to provide a scan-history endpoint with
              saved scan records and timestamps.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default History;
