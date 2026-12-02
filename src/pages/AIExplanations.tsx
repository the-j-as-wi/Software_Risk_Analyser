
import { useMemo, useState } from "react";
import {
  Sparkles,
  Search,
  AlertTriangle,
  ShieldCheck,
  Lightbulb,
  Bug,
  Code2,
  ChevronDown,
  ChevronUp,
  CheckCircle2,
  ArrowRight,
  FileText,
} from "lucide-react";

const explanations = [
  {
    id: "AI-001",
    title: "Outdated dependency detected",
    package: "lodash",
    category: "Dependency Risk",
    severity: "High",
    summary:
      "The installed package version is older than the latest available release.",
    impact:
      "Older versions may miss important bug fixes and security improvements. This does not automatically mean the installed version is vulnerable.",
    recommendation:
      "Review the package changelog, check compatibility with your application, and plan a controlled update.",
    steps: [
      "Check the currently installed package version.",
      "Review the changelog for breaking changes.",
      "Update to a compatible maintained version.",
      "Run automated tests after updating.",
    ],
  },
  {
    id: "AI-002",
    title: "Potential security vulnerability",
    package: "example-package",
    category: "Security",
    severity: "Critical",
    summary:
      "A sample vulnerability record indicates a potentially affected dependency.",
    impact:
      "Depending on the affected component and usage, an exploitable vulnerability could expose application data or affect service availability.",
    recommendation:
      "Verify the advisory against the exact installed version and upgrade to a patched release if one is available.",
    steps: [
      "Confirm the package name and installed version.",
      "Verify the advisory using a trusted vulnerability database.",
      "Identify a patched version.",
      "Update the dependency and run security checks again.",
    ],
  },
  {
    id: "AI-003",
    title: "Missing dependency maintenance review",
    package: "legacy-library",
    category: "Maintenance",
    severity: "Medium",
    summary:
      "The sample analysis suggests that this package requires a maintenance review.",
    impact:
      "Packages with limited maintenance may receive fixes slowly and can become harder to integrate with newer tools.",
    recommendation:
      "Check repository activity, release history, open issues and available alternatives.",
    steps: [
      "Review the package's official repository.",
      "Check recent releases and maintenance activity.",
      "Evaluate compatible alternatives.",
      "Document the decision before replacing the package.",
    ],
  },
];

const severityStyles: Record<string, string> = {
  Critical: "bg-red-50 text-red-700 border-red-100",
  High: "bg-orange-50 text-orange-700 border-orange-100",
  Medium: "bg-amber-50 text-amber-700 border-amber-100",
};

function AIExplanations() {
  const [search, setSearch] = useState("");
  const [severity, setSeverity] = useState("All");
  const [expanded, setExpanded] = useState<string[]>(["AI-001"]);

  const filtered = useMemo(() => {
    return explanations.filter((item) => {
      const matchesSearch =
        item.title.toLowerCase().includes(search.toLowerCase()) ||
        item.package.toLowerCase().includes(search.toLowerCase()) ||
        item.summary.toLowerCase().includes(search.toLowerCase());

      const matchesSeverity =
        severity === "All" || item.severity === severity;

      return matchesSearch && matchesSeverity;
    });
  }, [search, severity]);

  const toggleExpanded = (id: string) => {
    setExpanded((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id]
    );
  };

  return (
    <div className="space-y-6 pb-8">
      <div>
        <p className="flex items-center gap-2 text-sm text-blue-600">
          <Sparkles size={16} />
          Intelligent analysis
        </p>
        <h1 className="mt-2 text-2xl font-bold text-slate-900">
          AI Explanations
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          Understand software risks, their impact and possible solutions.
        </p>
      </div>

      <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-700 to-blue-600 p-6 text-white shadow-lg">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-sm text-blue-100">
              <Sparkles size={17} />
              StackGuard AI Assistant
            </div>
            <h2 className="mt-3 text-xl font-bold">
              Make complex technical risks easier to understand
            </h2>
            <p className="mt-2 text-sm leading-6 text-blue-100">
              Explore explanations in simple language, understand possible
              impacts and follow practical remediation steps.
            </p>
          </div>
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
            <Lightbulb size={38} />
          </div>
        </div>
      </section>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <Bug size={21} className="text-red-500" />
          <p className="mt-3 text-sm text-slate-500">Security explanations</p>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">01</h2>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <AlertTriangle size={21} className="text-amber-500" />
          <p className="mt-3 text-sm text-slate-500">Risk explanations</p>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">02</h2>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <CheckCircle2 size={21} className="text-emerald-500" />
          <p className="mt-3 text-sm text-slate-500">Suggested action plans</p>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">03</h2>
        </div>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">
              Explanation Library
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Browse sample technical explanations.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search explanations..."
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-400"
            />
          </div>
        </div>

        <div className="mt-4 flex flex-wrap gap-2">
          {["All", "Critical", "High", "Medium"].map((item) => (
            <button
              key={item}
              onClick={() => setSeverity(item)}
              className={`rounded-lg px-4 py-2 text-xs font-medium transition ${
                severity === item
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-5 space-y-4">
          {filtered.map((item) => {
            const isExpanded = expanded.includes(item.id);

            return (
              <div
                key={item.id}
                className="overflow-hidden rounded-xl border border-slate-200"
              >
                <button
                  onClick={() => toggleExpanded(item.id)}
                  className="flex w-full items-center justify-between gap-4 p-4 text-left transition hover:bg-slate-50"
                >
                  <div className="flex min-w-0 items-start gap-3">
                    <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                      <FileText size={20} />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-semibold text-slate-900">
                          {item.title}
                        </h3>
                        <span
                          className={`rounded-full border px-2.5 py-1 text-[10px] font-semibold ${
                            severityStyles[item.severity]
                          }`}
                        >
                          {item.severity}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-slate-500">
                        {item.id} · {item.package} · {item.category}
                      </p>
                      <p className="mt-2 text-sm text-slate-600">
                        {item.summary}
                      </p>
                    </div>
                  </div>
                  {isExpanded ? (
                    <ChevronUp size={19} className="shrink-0 text-slate-400" />
                  ) : (
                    <ChevronDown size={19} className="shrink-0 text-slate-400" />
                  )}
                </button>

                {isExpanded && (
                  <div className="space-y-5 border-t border-slate-100 bg-slate-50/60 p-5">
                    <div>
                      <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                        <AlertTriangle size={16} className="text-amber-500" />
                        Potential impact
                      </h4>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {item.impact}
                      </p>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                        <Lightbulb size={16} className="text-blue-500" />
                        Recommended action
                      </h4>
                      <p className="mt-2 text-sm leading-6 text-slate-600">
                        {item.recommendation}
                      </p>
                    </div>

                    <div>
                      <h4 className="flex items-center gap-2 text-sm font-semibold text-slate-800">
                        <ShieldCheck size={16} className="text-emerald-500" />
                        Suggested steps
                      </h4>
                      <div className="mt-3 space-y-3">
                        {item.steps.map((step, index) => (
                          <div key={step} className="flex items-start gap-3">
                            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-100 text-xs font-bold text-blue-700">
                              {index + 1}
                            </span>
                            <p className="pt-1 text-sm text-slate-600">{step}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 border-t border-slate-200 pt-4 text-xs text-slate-500">
                      <Code2 size={15} />
                      <span>Explanation based on illustrative sample data</span>
                      <ArrowRight size={14} className="ml-auto" />
                    </div>
                  </div>
                )}
              </div>
            );
          })}

          {filtered.length === 0 && (
            <p className="py-10 text-center text-sm text-slate-400">
              No matching explanations found.
            </p>
          )}
        </div>
      </section>

      <section className="rounded-2xl border border-blue-100 bg-blue-50 p-5">
        <div className="flex items-start gap-3">
          <Sparkles size={21} className="mt-0.5 text-blue-600" />
          <div>
            <h3 className="font-semibold text-slate-900">
              AI integration comes next
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              This page currently uses predefined sample explanations. Later,
              we can connect an AI service to generate explanations from actual
              scan findings, package information and vulnerability records.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AIExplanations;
