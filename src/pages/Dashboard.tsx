
import {
  ShieldCheck,
  Package,
  ShieldAlert,
  Activity,
  ArrowUpRight,
  Clock3,
  GitBranch,
  CheckCircle2,
  AlertTriangle,
} from "lucide-react";

import {
  ResponsiveContainer,
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const healthData = [
  { day: "Mon", score: 78 },
  { day: "Tue", score: 82 },
  { day: "Wed", score: 76 },
  { day: "Thu", score: 85 },
  { day: "Fri", score: 81 },
  { day: "Sat", score: 89 },
  { day: "Sun", score: 92 },
];

const riskData = [
  { name: "Low", value: 65, color: "#10B981" },
  { name: "Medium", value: 25, color: "#F59E0B" },
  { name: "High", value: 10, color: "#EF4444" },
];

const recentScans = [
  {
    name: "CampusWire",
    branch: "main",
    date: "Today, 10:42 AM",
    status: "Completed",
    score: 92,
  },
  {
    name: "StudentSphere",
    branch: "development",
    date: "Yesterday, 4:15 PM",
    status: "Completed",
    score: 84,
  },
  {
    name: "Smart Dependency Analyzer",
    branch: "main",
    date: "Nov 28, 2:30 PM",
    status: "Warning",
    score: 68,
  },
];

const stats = [
  {
    title: "Project Health",
    value: "92",
    unit: "/100",
    change: "+8.2%",
    positive: true,
    description: "Overall health score",
    icon: ShieldCheck,
    iconBg: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    title: "Dependencies",
    value: "248",
    unit: "",
    change: "+12",
    positive: true,
    description: "Across all projects",
    icon: Package,
    iconBg: "bg-violet-50",
    iconColor: "text-violet-600",
  },
  {
    title: "Vulnerabilities",
    value: "08",
    unit: "",
    change: "-3",
    positive: true,
    description: "Detected security issues",
    icon: ShieldAlert,
    iconBg: "bg-red-50",
    iconColor: "text-red-600",
  },
  {
    title: "Scans Completed",
    value: "36",
    unit: "",
    change: "+15%",
    positive: true,
    description: "Total analysis runs",
    icon: Activity,
    iconBg: "bg-emerald-50",
    iconColor: "text-emerald-600",
  },
];

function Dashboard() {
  return (
    <div className="space-y-8">

      {/* Welcome section */}
      <section className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm text-slate-500">
            Welcome back!
          </p>
          <h2 className="mt-1 text-2xl font-extrabold text-slate-900">
            Project Overview
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Here's what's happening across your software projects.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-200 transition hover:bg-blue-700">
          <Activity size={17} />
          Start New Scan
          <ArrowUpRight size={16} />
        </button>
      </section>

      {/* Statistics cards */}
      <section className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => {
          const Icon = stat.icon;

          return (
            <div
              key={stat.title}
              className="rounded-2xl border border-slate-200/70 bg-white p-5 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <div className={`rounded-xl p-3 ${stat.iconBg}`}>
                  <Icon size={21} className={stat.iconColor} />
                </div>

                <span className="flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-600">
                  <ArrowUpRight size={13} />
                  {stat.change}
                </span>
              </div>

              <div className="mt-5">
                <p className="text-sm font-medium text-slate-500">
                  {stat.title}
                </p>

                <h3 className="mt-1 text-3xl font-extrabold text-slate-900">
                  {stat.value}
                  <span className="text-base font-semibold text-slate-400">
                    {stat.unit}
                  </span>
                </h3>

                <p className="mt-2 text-xs text-slate-400">
                  {stat.description}
                </p>
              </div>
            </div>
          );
        })}
      </section>

      {/* Charts */}
      <section className="grid grid-cols-1 gap-6 xl:grid-cols-3">

        {/* Health chart */}
        <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm xl:col-span-2">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className="font-bold text-slate-900">
                Project Health Trend
              </h3>
              <p className="mt-1 text-xs text-slate-400">
                Overall health score over the last 7 days
              </p>
            </div>

            <span className="rounded-lg bg-blue-50 px-3 py-2 text-xs font-semibold text-blue-600">
              Last 7 days
            </span>
          </div>

          <div className="mt-6 h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={healthData}>
                <defs>
                  <linearGradient id="healthGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3B82F6" stopOpacity={0.25} />
                    <stop offset="100%" stopColor="#3B82F6" stopOpacity={0} />
                  </linearGradient>
                </defs>

                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                  stroke="#E9EEF5"
                />

                <XAxis
                  dataKey="day"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94A3B8", fontSize: 12 }}
                  dy={10}
                />

                <YAxis
                  domain={[0, 100]}
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: "#94A3B8", fontSize: 12 }}
                />

                <Tooltip />

                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#3B82F6"
                  strokeWidth={3}
                  fill="url(#healthGradient)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk distribution */}
        <div className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
          <h3 className="font-bold text-slate-900">
            Risk Distribution
          </h3>
          <p className="mt-1 text-xs text-slate-400">
            Dependency risk classification
          </p>

          <div className="relative mt-5 h-48">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={riskData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={58}
                  outerRadius={82}
                  paddingAngle={4}
                  stroke="none"
                >
                  {riskData.map((entry) => (
                    <Cell key={entry.name} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>

            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-extrabold text-slate-900">
                248
              </span>
              <span className="text-xs text-slate-400">
                Dependencies
              </span>
            </div>
          </div>

          <div className="mt-3 space-y-3">
            {riskData.map((risk) => (
              <div
                key={risk.name}
                className="flex items-center justify-between"
              >
                <div className="flex items-center gap-2">
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: risk.color }}
                  />
                  <span className="text-sm text-slate-600">
                    {risk.name} Risk
                  </span>
                </div>

                <span className="text-sm font-bold text-slate-800">
                  {risk.value}%
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent scans */}
      <section className="rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm">
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h3 className="font-bold text-slate-900">
              Recent Scans
            </h3>
            <p className="mt-1 text-xs text-slate-400">
              Latest project analysis activity
            </p>
          </div>

          <button className="text-sm font-semibold text-blue-600 hover:text-blue-700">
            View all
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead>
              <tr className="border-b border-slate-100 text-xs text-slate-400">
                <th className="pb-4 font-medium">PROJECT</th>
                <th className="pb-4 font-medium">BRANCH</th>
                <th className="pb-4 font-medium">DATE</th>
                <th className="pb-4 font-medium">STATUS</th>
                <th className="pb-4 text-right font-medium">HEALTH</th>
              </tr>
            </thead>

            <tbody>
              {recentScans.map((scan) => (
                <tr
                  key={scan.name}
                  className="border-b border-slate-50 last:border-0"
                >
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="rounded-lg bg-slate-100 p-2">
                        <GitBranch size={17} className="text-slate-600" />
                      </div>
                      <span className="text-sm font-semibold text-slate-800">
                        {scan.name}
                      </span>
                    </div>
                  </td>

                  <td className="py-4 text-sm text-slate-500">
                    {scan.branch}
                  </td>

                  <td className="py-4 text-sm text-slate-500">
                    {scan.date}
                  </td>

                  <td className="py-4">
                    {scan.status === "Completed" ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
                        <CheckCircle2 size={13} />
                        Completed
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-600">
                        <AlertTriangle size={13} />
                        Warning
                      </span>
                    )}
                  </td>

                  <td className="py-4 text-right">
                    <span className="text-sm font-bold text-slate-800">
                      {scan.score}/100
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Bottom information */}
      <section className="grid grid-cols-1 gap-5 md:grid-cols-2">

        <div className="flex items-start gap-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
          <div className="rounded-xl bg-white p-3 text-blue-600 shadow-sm">
            <Clock3 size={21} />
          </div>

          <div>
            <h4 className="font-bold text-slate-800">
              Keep your dependencies updated
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-slate-500">
              Regular dependency analysis helps identify outdated packages
              and potential security risks.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-4 rounded-2xl border border-emerald-100 bg-emerald-50/70 p-5">
          <div className="rounded-xl bg-white p-3 text-emerald-600 shadow-sm">
            <CheckCircle2 size={21} />
          </div>

          <div>
            <h4 className="font-bold text-slate-800">
              Your workspace is ready
            </h4>
            <p className="mt-1 text-sm leading-relaxed text-slate-500">
              Start a project scan to discover vulnerabilities,
              outdated dependencies and improvement opportunities.
            </p>
          </div>
        </div>

      </section>
    </div>
  );
}

export default Dashboard;
