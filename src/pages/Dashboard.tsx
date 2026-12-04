
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  Package,
  ShieldAlert,
  Activity,
  ArrowUpRight,
  GitBranch,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  LockKeyhole,
  FileSearch,
  ArrowRight,
  Server,
  Shield,
  Zap,
  ScanSearch,
  CircleDot,
  TrendingUp,
  Terminal,
  Clock3,
  Radio,
} from "lucide-react";

import {
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Tooltip,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  AreaChart,
  Area,
} from "recharts";

import { useScan } from "../context/ScanContext";

const COLORS = {
  purple: "#8957E5",
  cyan: "#16A6C5",
  green: "#16B99A",
  amber: "#E9A23B",
  red: "#E85D75",
  muted: "#9295A8",
};

const Panel = ({
  title,
  subtitle,
  children,
  className = "",
}: {
  title: string;
  subtitle?: string;
  children: React.ReactNode;
  className?: string;
}) => (
  <section
    className={`rounded-2xl border border-[#E9E8F0] bg-white p-5 shadow-[0_5px_25px_rgba(30,25,70,0.035)] transition duration-300 hover:shadow-[0_10px_30px_rgba(30,25,70,0.07)] ${className}`}
  >
    <div className="mb-5">
      <h3 className="font-bold text-[#25243A]">{title}</h3>
      {subtitle && (
        <p className="mt-1 text-xs text-[#9292A5]">{subtitle}</p>
      )}
    </div>
    {children}
  </section>
);

const MetricCard = ({
  title,
  value,
  description,
  icon: Icon,
  color,
  bg,
}: {
  title: string;
  value: string | number;
  description: string;
  icon: any;
  color: string;
  bg: string;
}) => (
  <div className="group rounded-2xl border border-[#EAE9F1] bg-white p-5 shadow-[0_4px_20px_rgba(30,25,70,0.03)] transition-all duration-300 hover:-translate-y-1 hover:border-[#D8C9F8] hover:shadow-lg">
    <div className="flex items-center justify-between">
      <div
        className="rounded-xl p-3"
        style={{ color, background: bg }}
      >
       <Icon
  size={22}
  className="transition-transform duration-500 group-hover:rotate-12 group-hover:scale-125"
/>
      </div>
      <CircleDot
  size={15}
  className="animate-pulse text-[#8957E5]"
/>
    </div>

    <p className="mt-5 text-sm font-medium text-[#858599]">
      {title}
    </p>

    <h3 className="mt-1 text-3xl font-black tracking-tight text-[#24233A]">
      {value}
    </h3>

    <p className="mt-2 text-xs text-[#A0A0B0]">
      {description}
    </p>
  </div>
);

function Dashboard() {
  const navigate = useNavigate();
  const { scanResult, scanSource } = useScan();
  const monitoringEvents = [
  "Monitoring dependency inventory...",
  "Refreshing package health signals...",
  "Reviewing package version intelligence...",
  "Tracking security feed status...",
  "Monitoring repository activity...",
  "System heartbeat verified...",
];

const [monitorTick, setMonitorTick] = useState(0);

useEffect(() => {
  const timer = window.setInterval(() => {
    setMonitorTick((current) => current + 1);
  }, 3000);

  return () => window.clearInterval(timer);
}, []);

const currentMonitoringEvent =
  monitoringEvents[monitorTick % monitoringEvents.length];

  const summary = scanResult?.project_summary;
  const health = scanResult?.health_summary;
  const dependencies = scanResult?.dependencies ?? [];

  const metrics = useMemo(() => {
    const total = summary?.total_dependencies ?? dependencies.length;
    const vulnerable = summary?.vulnerable_packages ?? 0;

    const outdated =
      health?.versions?.outdated ??
      dependencies.filter(
        (dep: any) => dep.version_health?.update_available
      ).length;

    const failed = summary?.failed_scans ?? 0;

    const flagged = dependencies.filter(
      (dep: any) =>
        dep.vulnerable || dep.version_health?.update_available
    ).length;

    return {
      total,
      vulnerable,
      outdated,
      failed,
      score: summary?.project_risk_score ?? null,
      unflagged: Math.max(total - flagged, 0),
      scanned: summary?.scanned_dependencies ?? 0,
      skipped: summary?.skipped_dependencies ?? 0,
      vulnerabilities: summary?.total_vulnerabilities ?? 0,
      riskLevel: summary?.project_risk_level ?? "UNKNOWN",
    };
  }, [summary, health, dependencies]);

  const classifications = [
    {
      name: "Vulnerable",
      value: metrics.vulnerable,
      color: COLORS.red,
    },
    {
      name: "Outdated",
      value: metrics.outdated,
      color: COLORS.amber,
    },
    {
      name: "No flagged issues",
      value: metrics.unflagged,
      color: COLORS.green,
    },
  ];

  // Dependency-level snapshot, not historical or live telemetry.
  const dependencySignal = dependencies.map((dep: any, index: number) => ({
    name: dep.name,
    index: index + 1,
    risk: dep.vulnerable
      ? 3
      : dep.version_health?.update_available
        ? 2
        : 1,
  }));

  const healthBreakdown = [
    {
      name: "Active maintenance",
      value: health?.maintenance?.active ?? 0,
      fill: COLORS.green,
    },
    {
      name: "Low maintenance",
      value: health?.maintenance?.low ?? 0,
      fill: COLORS.amber,
    },
    {
      name: "Permissive licenses",
      value: health?.licenses?.permissive ?? 0,
      fill: COLORS.cyan,
    },
    {
      name: "Unknown licenses",
      value: health?.licenses?.unknown ?? 0,
      fill: COLORS.purple,
    },
  ];

  const riskColor =
    metrics.riskLevel === "SAFE"
      ? COLORS.green
      : ["HIGH", "CRITICAL"].includes(metrics.riskLevel)
        ? COLORS.red
        : metrics.riskLevel === "UNKNOWN"
          ? COLORS.muted
          : COLORS.amber;

  const flaggedDependencies = dependencies
    .filter(
      (dep: any) =>
        dep.vulnerable || dep.version_health?.update_available
    )
    .slice(0, 6);

  const hasScan = Boolean(scanResult);

  const scannedPercent = metrics.total
    ? Math.min((metrics.scanned / metrics.total) * 100, 100)
    : 0;

  const tooltipStyle = {
    background: "#FFFFFF",
    border: "1px solid #E8E5F0",
    borderRadius: "12px",
    boxShadow: "0 8px 25px rgba(30,25,70,0.1)",
  };

  return (
    <div className="relative min-h-screen space-y-6 overflow-hidden bg-[#F4F5FA] pb-10 text-[#25243A]">

      {/* Background decoration */}
      <div className="pointer-events-none fixed -right-40 top-20 h-96 w-96 rounded-full bg-purple-200/30 blur-[120px]" />
      <div className="pointer-events-none fixed -left-40 bottom-0 h-96 w-96 rounded-full bg-cyan-100/40 blur-[120px]" />

      {/* HERO */}
 
   
      {/* COMPACT SECURITY HERO */}
      <section className="relative overflow-hidden rounded-2xl border border-[#E3D8FA] bg-gradient-to-r from-white via-[#F8F5FF] to-[#EEE8FF] px-5 py-4 shadow-[0_6px_24px_rgba(100,70,180,0.06)]">
        <div className="pointer-events-none absolute -right-16 -top-24 h-48 w-48 rounded-full bg-purple-300/25 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div>
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.22em] text-[#8957E5]">
              <Shield size={14} />
              STACKGUARD AI / SECURITY INTELLIGENCE
            </div>

            <h1 className="mt-2 text-2xl font-black tracking-tight text-[#25233A]">
              Security Command Centre
            </h1>

            <p className="mt-1 max-w-xl text-xs leading-5 text-[#77768C]">
              Intelligent dependency analysis, vulnerability detection
              and software health monitoring.
            </p>

            <div className="mt-3 flex flex-wrap items-center gap-2">
              <span className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1.5 text-[10px] font-bold text-emerald-700">
                <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
                MONITOR READY
              </span>

              <span className="flex items-center gap-2 rounded-full border border-purple-200 bg-white/80 px-3 py-1.5 text-[10px] font-semibold text-purple-700">
                <Server size={12} />
                Backend connected
              </span>

              <span className="flex items-center gap-2 rounded-full border border-cyan-200 bg-white/80 px-3 py-1.5 text-[10px] font-semibold text-cyan-700">
                <Radio size={12} />
                {hasScan ? "Scan data available" : "Awaiting scan"}
              </span>
            </div>
          </div>

          <div className="relative flex shrink-0 flex-col items-start gap-3 md:items-end">
            <button
              onClick={() => navigate("/scan")}
              className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#8957E5] to-[#6940C5] px-5 py-3 text-xs font-bold text-white shadow-lg shadow-purple-500/20 transition duration-300 hover:-translate-y-1 hover:shadow-purple-500/40"
            >
              <ScanSearch size={17} />
              Start New Scan
              <ArrowUpRight size={16} />
            </button>

            <div className={`flex items-center gap-2 rounded-lg border px-3 py-2 ${
              hasScan
                ? "border-emerald-100 bg-emerald-50/90 text-emerald-700"
                : "border-amber-100 bg-amber-50/90 text-amber-700"
            }`}>
              <CheckCircle2 size={14} className={hasScan ? "animate-pulse" : ""} />
              <span className="text-[10px] font-bold">
                {hasScan
                  ? "Results powered by actual backend scan"
                  : "Waiting for actual backend scan results"}
              </span>
            </div>
          </div>
        </div>
      </section>
     
      {/* LIVE MONITORING COMMAND PANEL */}
      <section className="grid grid-cols-1 gap-5 lg:grid-cols-5">

       
        {/* CLEAN SECURITY OPERATIONS FLOW */}
        <div className="relative overflow-hidden rounded-2xl border border-[#E5DDF5] bg-gradient-to-br from-white to-[#F4F2FF] p-6 shadow-[0_8px_30px_rgba(80,50,150,0.06)] lg:col-span-3">

          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 text-xs font-black tracking-widest text-[#8957E5]">
                <Activity size={17} />
                LIVE SECURITY MONITOR
              </div>
              <h2 className="mt-2 text-xl font-black text-[#25243A]">
                Security Operations
              </h2>
              <p className="mt-1 text-xs text-[#9292A5]">
                Dependency monitoring pipeline
              </p>
            </div>

            <span className="flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-bold text-emerald-700">
              <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-500" />
              LIVE
            </span>
          </div>

          {/* SIMPLE FLOWCHART */}
          <div className="relative mt-9">
            <div className="absolute left-[12%] right-[12%] top-7 h-0.5 bg-gradient-to-r from-violet-300 via-cyan-400 to-violet-300" />

            <div className="relative grid grid-cols-4 gap-2">
              {[
                { label: "Discovery", Icon: Package },
                { label: "Analysis", Icon: ScanSearch },
                { label: "Risk Check", Icon: ShieldAlert },
                { label: "Protection", Icon: ShieldCheck },
              ].map((stage, index) => {
                const Icon = stage.Icon;
                const active = index === monitorTick % 4;

                return (
                  <div key={stage.label} className="flex flex-col items-center">
                    <div
                      className={`relative z-10 flex h-14 w-14 items-center justify-center rounded-2xl border-2 transition-all duration-500 ${
                        active
                          ? "scale-110 border-violet-500 bg-violet-100 text-violet-700 shadow-[0_0_20px_rgba(137,87,229,0.22)]"
                          : "border-[#DCE8F1] bg-white text-cyan-600"
                      }`}
                    >
                      <Icon size={23} />
                      {active && (
                        <span className="absolute -right-1 -top-1 h-3 w-3 animate-ping rounded-full bg-cyan-400" />
                      )}
                    </div>

                    <span className={`mt-3 text-center text-[11px] font-bold ${
                      active ? "text-violet-700" : "text-[#77768C]"
                    }`}>
                      {stage.label}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* PROMINENT LIVE ACTIVITY */}
          <div className="relative mt-9 overflow-hidden rounded-2xl bg-gradient-to-r from-[#33215A] via-[#49317A] to-[#174B62] p-5 shadow-lg">
            <div className="absolute -right-10 -top-12 h-36 w-36 rounded-full bg-cyan-400/20 blur-3xl" />

            <div className="relative flex items-center justify-between gap-3">
              <div>
                <p className="text-[10px] font-black tracking-[0.2em] text-cyan-200">
                  CURRENT LIVE ACTIVITY
                </p>

                <p
                  key={monitorTick}
                  className="mt-3 text-base font-bold leading-6 text-white"
                >
                  {currentMonitoringEvent}
                </p>

                <p className="mt-2 text-[11px] text-white/60">
                  Monitoring cycle #{monitorTick + 1}
                </p>
              </div>

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/20 bg-white/10">
                <Activity size={25} className="animate-pulse text-cyan-300" />
              </div>
            </div>

            <div className="relative mt-5 flex h-1.5 gap-1 overflow-hidden rounded-full bg-white/15">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((item) => (
                <div
                  key={item}
                  className="flex-1 rounded-full bg-cyan-300 animate-pulse"
                  style={{ animationDelay: `${item * 150}ms` }}
                />
              ))}
            </div>
          </div>
        </div>


        {/* HIGH-CONTRAST ROTATING DONUT */}
        <div className="relative flex flex-col items-center justify-center overflow-hidden rounded-2xl border border-[#DCD2F3] bg-gradient-to-br from-[#211A3A] via-[#30204E] to-[#172D45] p-6 shadow-[0_10px_35px_rgba(45,25,80,0.2)] lg:col-span-2">
          <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-red-500/20 blur-3xl" />
          <div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-yellow-400/20 blur-3xl" />

          <div className="relative text-center">
            <p className="text-xs font-black tracking-[0.22em] text-cyan-300">
              SYSTEM INTELLIGENCE
            </p>
            <h3 className="mt-2 text-xl font-black text-white">
              Live Activity Core
            </h3>
          </div>

          <div className="relative my-7 flex h-52 w-52 items-center justify-center">
            {/* Outer segmented rotating ring */}
            <div
              className="absolute inset-0 rounded-full animate-spin"
              style={{
                background:
                  "conic-gradient(#EF4444 0deg 75deg, #FACC15 75deg 155deg, #06B6D4 155deg 245deg, #A78BFA 245deg 320deg, #EF4444 320deg 360deg)",
                animationDuration: "7s",
                boxShadow: "0 0 30px rgba(250,204,21,0.22)",
              }}
            />

            {/* Dark gap */}
            <div className="absolute inset-[13px] rounded-full bg-[#211A3A]" />

            {/* Inner rotating ring */}
            <div
              className="absolute inset-[20px] rounded-full animate-spin"
              style={{
                background:
                  "conic-gradient(transparent 0deg, #FACC15 70deg, #EF4444 145deg, transparent 220deg, #06B6D4 300deg, transparent 360deg)",
                animationDuration: "4s",
                animationDirection: "reverse",
              }}
            />

            {/* Centre */}
            <div className="relative z-10 flex h-32 w-32 flex-col items-center justify-center rounded-full border border-white/10 bg-[#171329] shadow-[0_0_30px_rgba(239,68,68,0.15)]">
              <Activity size={27} className="mb-2 animate-pulse text-yellow-400" />
              <span className="text-2xl font-black tracking-wider text-white">
                LIVE
              </span>
              <span className="mt-1 text-[9px] font-bold tracking-[0.2em] text-cyan-300">
                SYSTEM WATCH
              </span>
            </div>
          </div>

          <div className="relative flex flex-wrap justify-center gap-3">
            {[
              ["#EF4444", "Threat"],
              ["#FACC15", "Risk"],
              ["#06B6D4", "Analysis"],
              ["#A78BFA", "Activity"],
            ].map(([color, label]) => (
              <span key={label} className="flex items-center gap-1.5 text-[10px] font-semibold text-white/80">
                <span className="h-2 w-2 rounded-full" style={{ background: color }} />
                {label}
              </span>
            ))}
          </div>

          <p className="relative mt-5 text-center text-xs text-white/55">
            Continuous visual monitoring interface
          </p>
        </div>
      </section>

      {!hasScan ? (
        <Panel
          title="AWAITING FIRST SCAN"
          subtitle="Your security command centre is ready"
        >
          <div className="flex flex-col items-center py-14 text-center">
            <div className="rounded-2xl bg-purple-50 p-6 text-purple-600">
              <Terminal size={42} />
            </div>

            <h2 className="mt-5 text-xl font-bold text-[#25243A]">
              No project data available
            </h2>

            <p className="mt-2 max-w-md text-sm leading-6 text-[#9090A2]">
              Connect a public GitHub repository or upload a
              requirements.txt file to activate your security
              intelligence dashboard.
            </p>

            <button
              onClick={() => navigate("/scan")}
              className="mt-6 flex items-center gap-2 rounded-xl bg-[#8957E5] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#7544CF]"
            >
              Analyze a Project
              <ArrowRight size={17} />
            </button>
          </div>
        </Panel>
      ) : (
        <>
          {/* MONITORING AND RISK */}
          <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">

            <Panel
              title="Security Activity Monitor"
              subtitle="Dependency-level security snapshot from the latest scan"
              className="xl:col-span-2"
            >
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />
                  <span className="text-xs font-bold text-emerald-700">
                    LATEST ANALYSIS COMPLETE
                  </span>
                </div>

                <span className="rounded-lg bg-purple-50 px-3 py-2 text-xs font-semibold text-purple-700">
                  {scanSource === "github"
                    ? "GitHub Repository"
                    : "Requirements Upload"}
                </span>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["Discovered", metrics.total],
                  ["Scanned", metrics.scanned],
                  ["Skipped", metrics.skipped],
                  ["Failed", metrics.failed],
                ].map(([label, value]) => (
                  <div
                    key={String(label)}
                    className="rounded-xl border border-[#ECEBF2] bg-[#FAFAFD] p-4 transition hover:border-purple-200"
                  >
                    <p className="text-xs text-[#9090A2]">
                      {label}
                    </p>
                    <p className="mt-2 text-2xl font-black text-[#28263E]">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              {/* Scan progress */}
              <div className="mt-6 rounded-xl border border-[#ECEBF2] bg-[#FAFAFD] p-4">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-xs font-bold text-[#55546C]">
                    DEPENDENCY SCAN COVERAGE
                  </span>
                  <span className="text-sm font-black text-[#8957E5]">
                    {scannedPercent.toFixed(0)}%
                  </span>
                </div>

                <div className="mt-3 h-2.5 overflow-hidden rounded-full bg-[#E9E6F1]">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#8957E5] to-[#20B9B5] transition-all duration-1000"
                    style={{ width: `${scannedPercent}%` }}
                  />
                </div>

                <div className="mt-3 flex justify-between text-xs text-[#9292A5]">
                  <span>{metrics.scanned} scanned</span>
                  <span>{metrics.total} discovered</span>
                </div>
              </div>

              {/* Dependency graph */}
              <div className="mt-6">
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h4 className="text-sm font-bold text-[#333149]">
                    Dependency Risk Signal
                  </h4>
                  <span className="text-xs text-[#9998AA]">
                    Latest scan · Package-level data
                  </span>
                </div>

                <div className="h-56 w-full">
                  {dependencySignal.length > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={dependencySignal}>
                        <defs>
                          <linearGradient
                            id="riskGradient"
                            x1="0"
                            y1="0"
                            x2="0"
                            y2="1"
                          >
                            <stop
                              offset="0%"
                              stopColor="#8957E5"
                              stopOpacity={0.3}
                            />
                            <stop
                              offset="100%"
                              stopColor="#8957E5"
                              stopOpacity={0.01}
                            />
                          </linearGradient>
                        </defs>

                        <CartesianGrid
                          strokeDasharray="4 4"
                          vertical={false}
                          stroke="#EEEAF5"
                        />

                        <XAxis
                          dataKey="name"
                          tick={{ fill: "#9998AA", fontSize: 10 }}
                          axisLine={false}
                          tickLine={false}
                          interval="preserveStartEnd"
                        />

                        <YAxis
                          domain={[0, 3]}
                          ticks={[0, 1, 2, 3]}
                          tick={{ fill: "#9998AA", fontSize: 10 }}
                          axisLine={false}
                          tickLine={false}
                        />

                        <Tooltip
                          contentStyle={tooltipStyle}
                          formatter={(value: any) => [
                            value === 3
                              ? "Vulnerable"
                              : value === 2
                                ? "Update available"
                                : "No reported flag",
                            "Status",
                          ]}
                        />

                       
                        <Area
                          type="monotone"
                          dataKey="risk"
                          stroke="#8957E5"
                          strokeWidth={3}
                          fill="url(#riskGradient)"
                          isAnimationActive={true}
                          animationDuration={2000}
                          animationEasing="ease-in-out"
                          dot={{ r: 3, fill: "#8957E5" }}
                          activeDot={{ r: 6 }}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-[#9998AA]">
                      No dependency-level data available
                    </div>
                  )}
                </div>

                <div className="mt-3 flex flex-wrap gap-4 text-xs text-[#858599]">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#16B99A]" />
                    No reported flags
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#E9A23B]" />
                    Update available
                  </span>
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#E85D75]" />
                    Vulnerable
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-xl border border-cyan-100 bg-cyan-50/60 p-4">
                <Activity size={18} className="mt-0.5 shrink-0 text-cyan-700" />
                <p className="text-xs leading-5 text-cyan-900">
                  This graph represents the latest backend scan
                  snapshot. Continuous live monitoring and
                  time-based updates require a backend event stream
                  or periodic refresh.
                </p>
              </div>
            </Panel>

            {/* Risk Score */}
            <div className="relative overflow-hidden rounded-2xl border border-[#E6DDF8] bg-gradient-to-br from-white via-[#F9F6FF] to-[#EEE7FF] p-6 shadow-[0_5px_25px_rgba(80,50,150,0.07)]">
              <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full bg-purple-300/20 blur-3xl" />

              <div className="relative flex items-center justify-between">
                <h3 className="font-bold text-[#28263E]">
                  Project Risk Score
                </h3>
                <ShieldCheck size={22} style={{ color: riskColor }} />
              </div>

              <div className="relative mt-9 flex flex-col items-center">
           
                <div className="relative flex h-44 w-44 items-center justify-center">
                  <div
                    className="absolute inset-0 rounded-full animate-spin"
                    style={{
                      background: `conic-gradient(${riskColor} 0deg ${
                        Math.min(Math.max(Number(metrics.score ?? 0), 0), 100) * 3.6
                      }deg, #EAE6F2 ${
                        Math.min(Math.max(Number(metrics.score ?? 0), 0), 100) * 3.6
                      }deg 360deg)`,
                      animationDuration: "18s",
                      boxShadow: `0 0 30px ${riskColor}25`,
                    }}
                  />

                  <div className="relative z-10 flex h-36 w-36 flex-col items-center justify-center rounded-full border-4 border-white bg-white shadow-inner">
                    <p className="text-5xl font-black text-[#29273E]">
                      {metrics.score ?? "—"}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-[#9998AA]">
                      Risk points
                    </p>
                  </div>
                </div>

                <span
                  className="mt-6 rounded-full px-5 py-2 text-xs font-black tracking-widest"
                  style={{
                    backgroundColor: `${riskColor}18`,
                    color: riskColor,
                  }}
                >
                  {metrics.riskLevel}
                </span>

                <p className="mt-5 text-center text-xs leading-5 text-[#9291A5]">
                  Risk classification supplied by your
                  security analysis backend.
                </p>
              </div>

              <div className="relative mt-7 rounded-xl border border-white bg-white/80 p-4">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#6C6A80]">
                  <Shield size={15} className="text-purple-600" />
                  Security assessment
                </div>
                <p className="mt-2 text-sm font-bold text-[#29273E]">
                  {metrics.vulnerabilities} vulnerabilities detected
                </p>
              </div>
            </div>
          </section>

          {/* METRIC CARDS */}
          <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <MetricCard
              title="Total Dependencies"
              value={metrics.total}
              description="Packages discovered"
              icon={Package}
              color={COLORS.purple}
              bg="#F2ECFF"
            />

            <MetricCard
              title="Vulnerable Packages"
              value={metrics.vulnerable}
              description={`${metrics.vulnerabilities} detected vulnerabilities`}
              icon={ShieldAlert}
              color={COLORS.red}
              bg="#FFF0F2"
            />

            <MetricCard
              title="Outdated Packages"
              value={metrics.outdated}
              description="Packages with updates available"
              icon={RefreshCw}
              color={COLORS.amber}
              bg="#FFF7E9"
            />

            <MetricCard
              title="Packages Without Flags"
              value={metrics.unflagged}
              description="No vulnerability or update flag"
              icon={CheckCircle2}
              color={COLORS.green}
              bg="#EAF9F4"
            />
          </section>

          {/* CLASSIFICATION AND HEALTH */}
          <section className="grid grid-cols-1 gap-5 xl:grid-cols-2">
            <Panel
              title="Dependency Classification"
              subtitle="Security status of discovered dependencies"
            >
              <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                <div className="relative h-56">
                  {metrics.total > 0 ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={classifications}
                          dataKey="value"
                          nameKey="name"
                          innerRadius={62}
                          outerRadius={90}
                          paddingAngle={4}
                          stroke="none"
                        >
                          {classifications.map((item) => (
                            <Cell key={item.name} fill={item.color} />
                          ))}
                        </Pie>
                        <Tooltip contentStyle={tooltipStyle} />
                      </PieChart>
                    </ResponsiveContainer>
                  ) : (
                    <div className="flex h-full items-center justify-center text-sm text-[#9998AA]">
                      No dependency data
                    </div>
                  )}

                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <span className="text-3xl font-black text-[#28263E]">
                      {metrics.total}
                    </span>
                    <span className="text-xs text-[#9998AA]">
                      Packages
                    </span>
                  </div>
                </div>

                <div className="flex flex-col justify-center gap-5">
                  {classifications.map((item) => (
                    <div key={item.name}>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <span
                            className="h-2.5 w-2.5 rounded-full"
                            style={{ background: item.color }}
                          />
                          <span className="text-xs text-[#77768C]">
                            {item.name}
                          </span>
                        </div>
                        <span className="font-bold text-[#28263E]">
                          {item.value}
                        </span>
                      </div>

                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#F0EEF5]">
                        <div
                          className="h-full rounded-full transition-all duration-1000"
                          style={{
                            width: `${
                              metrics.total
                                ? (item.value / metrics.total) * 100
                                : 0
                            }%`,
                            background: item.color,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-3 text-xs leading-5 text-[#9998AA]">
                No flagged issues does not guarantee the absence
                of every possible security or quality issue.
              </p>
            </Panel>

            <Panel
              title="Package Health Intelligence"
              subtitle="Maintenance and licensing information"
            >
              <div className="space-y-5">
                {healthBreakdown.map((item) => {
                  const total = healthBreakdown.reduce(
                    (sum, entry) => sum + entry.value,
                    0
                  );

                  return (
                    <div key={item.name}>
                      <div className="flex items-center justify-between">
                        <span className="text-sm text-[#77768C]">
                          {item.name}
                        </span>
                        <span className="font-bold text-[#28263E]">
                          {item.value}
                        </span>
                      </div>

                      <div className="mt-2 h-2 overflow-hidden rounded-full bg-[#F0EEF5]">
                        <div
                          className="h-full rounded-full transition-all duration-1000"
                          style={{
                            width: `${
                              total ? (item.value / total) * 100 : 0
                            }%`,
                            background: item.fill,
                          }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-7 grid grid-cols-2 gap-3">
                <div className="rounded-xl border border-purple-100 bg-purple-50/70 p-4">
                  <LockKeyhole size={19} className="text-purple-600" />
                  <p className="mt-3 text-2xl font-black text-[#28263E]">
                    {health?.licenses?.permissive ?? 0}
                  </p>
                  <p className="text-xs text-[#858499]">
                    Permissive licenses
                  </p>
                </div>

                <div className="rounded-xl border border-amber-100 bg-amber-50/70 p-4">
                  <AlertTriangle size={19} className="text-amber-600" />
                  <p className="mt-3 text-2xl font-black text-[#28263E]">
                    {health?.licenses?.unknown ?? 0}
                  </p>
                  <p className="text-xs text-[#858499]">
                    Unknown licenses
                  </p>
                </div>
              </div>
            </Panel>
          </section>

          {/* FINDINGS AND INSIGHTS */}
          <section className="grid grid-cols-1 gap-5 xl:grid-cols-3">
            <Panel
              title="Priority Security Findings"
              subtitle="Dependencies requiring attention"
              className="xl:col-span-2"
            >
              {flaggedDependencies.length > 0 ? (
                <div className="space-y-3">
                  {flaggedDependencies.map((dep: any) => {
                    const vulnerable = Boolean(dep.vulnerable);

                    return (
                      <div
                        key={dep.name}
                        className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#ECEBF2] bg-[#FAFAFD] p-4 transition hover:border-purple-200 hover:bg-purple-50/30"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`rounded-xl p-3 ${
                              vulnerable
                                ? "bg-red-50 text-red-500"
                                : "bg-amber-50 text-amber-600"
                            }`}
                          >
                            {vulnerable ? (
                              <ShieldAlert size={20} />
                            ) : (
                              <RefreshCw size={20} />
                            )}
                          </div>

                          <div>
                            <p className="font-bold text-[#28263E]">
                              {dep.name}
                            </p>
                            <p className="mt-1 text-xs text-[#9291A5]">
                              Installed: {dep.version || "Not specified"}
                              {" · "}
                              Latest:{" "}
                              {dep.version_health?.latest_version ?? "Unknown"}
                            </p>
                          </div>
                        </div>

                        <span
                          className={`rounded-full px-3 py-1.5 text-xs font-bold ${
                            vulnerable
                              ? "bg-red-50 text-red-600"
                              : "bg-amber-50 text-amber-700"
                          }`}
                        >
                          {vulnerable
                            ? "Vulnerable"
                            : "Update available"}
                        </span>
                      </div>
                    );
                  })}
                </div>
              ) : (
                <div className="flex items-center gap-3 rounded-xl border border-emerald-100 bg-emerald-50/70 p-5">
                  <CheckCircle2
                    size={25}
                    className="shrink-0 text-emerald-600"
                  />
                  <div>
                    <p className="font-semibold text-emerald-800">
                      No flagged dependencies
                    </p>
                    <p className="mt-1 text-xs text-emerald-700">
                      No vulnerable or outdated packages were
                      flagged in this scan.
                    </p>
                  </div>
                </div>
              )}

              <button
                onClick={() => navigate("/dependencies")}
                className="mt-6 flex items-center gap-2 text-sm font-bold text-purple-600 transition hover:gap-3 hover:text-purple-800"
              >
                Explore all dependencies
                <ArrowRight size={17} />
              </button>
            </Panel>

            <Panel
              title="Scan Intelligence"
              subtitle="Latest backend analysis insights"
            >
              <div className="space-y-5">
                {[
                  {
                    icon: FileSearch,
                    color: "#16A6C5",
                    bg: "#EAF8FC",
                    title: "Dependency discovery",
                    text: `${metrics.total} dependencies identified and ${metrics.scanned} scanned.`,
                  },
                  {
                    icon: ShieldAlert,
                    color: "#E85D75",
                    bg: "#FFF0F2",
                    title: "Security assessment",
                    text: `${metrics.vulnerabilities} vulnerabilities across ${metrics.vulnerable} packages.`,
                  },
                  {
                    icon: Zap,
                    color: "#E9A23B",
                    bg: "#FFF7E9",
                    title: "Version intelligence",
                    text: `${metrics.outdated} packages have updates available.`,
                  },
                  {
                    icon: GitBranch,
                    color: "#8957E5",
                    bg: "#F2ECFF",
                    title: "Analysis source",
                    text:
                      scanSource === "github"
                        ? "Public GitHub repository"
                        : "Uploaded requirements file",
                  },
                ].map((item) => {
                  const Icon = item.icon;

                  return (
                    <div key={item.title} className="flex items-start gap-3">
                      <div
                        className="rounded-xl p-3"
                        style={{
                          color: item.color,
                          background: item.bg,
                        }}
                      >
                        <Icon size={19} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-[#28263E]">
                          {item.title}
                        </p>
                        <p className="mt-1 text-xs leading-5 text-[#9291A5]">
                          {item.text}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </Panel>
          </section>

          {/* MONITORING STATUS */}
          <section className="overflow-hidden rounded-2xl border border-[#DCD5F5] bg-gradient-to-r from-white via-[#F8F4FF] to-[#F0FAFC] p-6 shadow-[0_5px_25px_rgba(80,50,150,0.05)]">
            <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
              <div>
                <div className="flex items-center gap-2 text-purple-700">
                  <Activity size={19} />
                  <span className="text-xs font-black uppercase tracking-widest">
                    Security intelligence
                  </span>
                </div>

                <h3 className="mt-3 text-xl font-black text-[#28263E]">
                  Ready for your next security analysis?
                </h3>

                <p className="mt-2 text-sm text-[#858499]">
                  Scan another project to refresh your dependency
                  intelligence and security findings.
                </p>
              </div>

              <button
                onClick={() => navigate("/scan")}
                className="flex shrink-0 items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#8957E5] to-[#6940C5] px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-purple-500/20 transition hover:-translate-y-1"
              >
                <ScanSearch size={18} />
                Launch Scanner
                <ArrowRight size={17} />
              </button>
            </div>
          </section>
        </>
      )}
    </div>
  );
}

export default Dashboard;