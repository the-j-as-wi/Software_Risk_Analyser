
import { useMemo, useState } from "react";
import {
  Search,
  History as HistoryIcon,
  CalendarDays,
  ShieldCheck,
  FileText,
  CheckCircle2,
  Clock,
  XCircle,
  ExternalLink,
  Filter,
  Eye,
} from "lucide-react";

const scanHistory = [
  {
    id: "SCN-2026-001",
    project: "CampusWire",
    source: "GitHub Repository",
    date: "Dec 02, 2026",
    time: "10:45 AM",
    status: "Completed",
    risk: "Low",
    score: 92,
    dependencies: 34,
  },
  {
    id: "SCN-2026-002",
    project: "StudentSphere",
    source: "File Upload",
    date: "Dec 01, 2026",
    time: "04:20 PM",
    status: "Completed",
    risk: "Medium",
    score: 78,
    dependencies: 28,
  },
  {
    id: "SCN-2026-003",
    project: "Waste Management",
    source: "GitHub Repository",
    date: "Nov 29, 2026",
    time: "11:15 AM",
    status: "Completed",
    risk: "High",
    score: 61,
    dependencies: 42,
  },
  {
    id: "SCN-2026-004",
    project: "Incident Response Agent",
    source: "File Upload",
    date: "Nov 27, 2026",
    time: "02:30 PM",
    status: "Failed",
    risk: "Unknown",
    score: 0,
    dependencies: 0,
  },
  {
    id: "SCN-2026-005",
    project: "Demo Application",
    source: "GitHub Repository",
    date: "Nov 25, 2026",
    time: "09:10 AM",
    status: "Completed",
    risk: "Low",
    score: 95,
    dependencies: 19,
  },
];

const statusStyles: Record<string, string> = {
  Completed: "bg-emerald-50 text-emerald-700",
  Failed: "bg-red-50 text-red-700",
  Running: "bg-blue-50 text-blue-700",
};

const riskStyles: Record<string, string> = {
  Low: "bg-emerald-50 text-emerald-700",
  Medium: "bg-amber-50 text-amber-700",
  High: "bg-red-50 text-red-700",
  Unknown: "bg-slate-100 text-slate-500",
};

function History() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("All");
  const [selectedScan, setSelectedScan] = useState<string | null>(null);

  const filteredScans = useMemo(() => {
    return scanHistory.filter((scan) => {
      const matchesSearch =
        scan.project.toLowerCase().includes(search.toLowerCase()) ||
        scan.id.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        status === "All" || scan.status === status;

      return matchesSearch && matchesStatus;
    });
  }, [search, status]);

  const completedCount = scanHistory.filter(
    (scan) => scan.status === "Completed"
  ).length;

  const averageScore = Math.round(
    scanHistory
      .filter((scan) => scan.status === "Completed")
      .reduce((sum, scan) => sum + scan.score, 0) / completedCount
  );

  const selected = scanHistory.find((scan) => scan.id === selectedScan);

  return (
    <div className="space-y-6 pb-8">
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
            Track previous project scans and review their results.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
          <CalendarDays size={17} />
          Sample scan records
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Total scans</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            {scanHistory.length}
          </h2>
          <p className="mt-2 text-xs text-slate-400">Illustrative records</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Completed</p>
          <h2 className="mt-2 text-3xl font-bold text-emerald-600">
            {completedCount}
          </h2>
          <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
            <CheckCircle2 size={13} />
            Successfully completed
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Failed scans</p>
          <h2 className="mt-2 text-3xl font-bold text-red-500">
            {scanHistory.filter((scan) => scan.status === "Failed").length}
          </h2>
          <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
            <XCircle size={13} />
            Require attention
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Average security score</p>
          <h2 className="mt-2 text-3xl font-bold text-blue-600">
            {averageScore}%
          </h2>
          <p className="mt-2 flex items-center gap-1 text-xs text-slate-400">
            <ShieldCheck size={13} />
            Completed scans only
          </p>
        </div>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">Previous Scans</h2>
            <p className="mt-1 text-xs text-slate-500">
              Search and filter your scan records.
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
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search project or ID..."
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
                onChange={(e) => setStatus(e.target.value)}
                className="w-full appearance-none rounded-xl border border-slate-200 py-2.5 pl-9 pr-8 text-sm outline-none focus:border-blue-400 sm:w-40"
              >
                <option value="All">All statuses</option>
                <option value="Completed">Completed</option>
                <option value="Failed">Failed</option>
                <option value="Running">Running</option>
              </select>
            </div>
          </div>
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-400">
                <th className="px-4 py-3 font-medium">Project</th>
                <th className="px-4 py-3 font-medium">Date & Time</th>
                <th className="px-4 py-3 font-medium">Status</th>
                <th className="px-4 py-3 font-medium">Risk Level</th>
                <th className="px-4 py-3 font-medium">Score</th>
                <th className="px-4 py-3 font-medium">Dependencies</th>
                <th className="px-4 py-3 text-right font-medium">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredScans.map((scan) => (
                <tr
                  key={scan.id}
                  className="border-b border-slate-50 transition hover:bg-slate-50"
                >
                  <td className="px-4 py-4">
                    <p className="text-sm font-semibold text-slate-800">
                      {scan.project}
                    </p>
                    <p className="mt-1 text-xs text-slate-400">
                      {scan.id} · {scan.source}
                    </p>
                  </td>

                  <td className="px-4 py-4">
                    <p className="text-sm text-slate-700">{scan.date}</p>
                    <p className="mt-1 flex items-center gap-1 text-xs text-slate-400">
                      <Clock size={12} />
                      {scan.time}
                    </p>
                  </td>

                  <td className="px-4 py-4">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${statusStyles[scan.status]}`}>
                      {scan.status}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <span className={`rounded-full px-3 py-1.5 text-xs font-medium ${riskStyles[scan.risk]}`}>
                      {scan.risk}
                    </span>
                  </td>

                  <td className="px-4 py-4">
                    <span className="text-sm font-bold text-slate-800">
                      {scan.status === "Completed" ? `${scan.score}%` : "—"}
                    </span>
                  </td>

                  <td className="px-4 py-4 text-sm text-slate-600">
                    {scan.dependencies || "—"}
                  </td>

                  <td className="px-4 py-4 text-right">
                    <button
                      onClick={() => setSelectedScan(scan.id)}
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
            <p className="py-12 text-center text-sm text-slate-400">
              No scan records found.
            </p>
          )}
        </div>
      </section>

      {selected && (
        <section className="rounded-2xl border border-blue-200 bg-blue-50/60 p-5">
          <div className="flex items-start justify-between gap-3">
            <div>
              <p className="text-xs font-medium text-blue-600">
                Selected scan details
              </p>
              <h3 className="mt-1 text-lg font-bold text-slate-900">
                {selected.project}
              </h3>
              <p className="mt-1 text-xs text-slate-500">{selected.id}</p>
            </div>

            <button
              onClick={() => setSelectedScan(null)}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-slate-500 hover:bg-white"
            >
              Close
            </button>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
            <div>
              <p className="text-xs text-slate-500">Status</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {selected.status}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Risk</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {selected.risk}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Security score</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {selected.status === "Completed" ? `${selected.score}%` : "Unavailable"}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-500">Dependencies</p>
              <p className="mt-1 text-sm font-semibold text-slate-800">
                {selected.dependencies || "Unavailable"}
              </p>
            </div>
          </div>

          <p className="mt-4 text-xs text-slate-500">
            This is a sample record. Detailed scan reports will be available
            after backend integration.
          </p>
        </section>
      )}

      <section className="rounded-2xl border border-slate-200 bg-white p-5">
        <div className="flex items-start gap-3">
          <FileText size={21} className="mt-0.5 text-blue-600" />
          <div>
            <h3 className="font-semibold text-slate-900">
              Scan history storage
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-500">
              These records are currently sample data. Persistent scan history,
              real timestamps and detailed report links will be connected to
              the backend later.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default History;
