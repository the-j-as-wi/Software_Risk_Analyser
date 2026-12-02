
import { useMemo, useState } from "react";
import {
  Sparkles,
  Search,
  Code2,
  Database,
  Server,
  Cloud,
  ShieldCheck,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
  Layers,
  Lightbulb,
} from "lucide-react";

const recommendations = [
  {
    name: "React",
    category: "Frontend",
    current: "React",
    version: "18.x",
    score: 96,
    priority: "Excellent fit",
    reason: "A component-based UI library that supports reusable interfaces and a strong ecosystem.",
    benefit: "Maintainable UI",
    icon: Code2,
  },
  {
    name: "FastAPI",
    category: "Backend",
    current: "Node.js",
    version: "0.115+",
    score: 91,
    priority: "Recommended",
    reason: "A Python API framework with automatic documentation and convenient data validation.",
    benefit: "Fast API development",
    icon: Server,
  },
  {
    name: "PostgreSQL",
    category: "Database",
    current: "MongoDB",
    version: "16.x",
    score: 94,
    priority: "Recommended",
    reason: "A relational database with strong consistency and flexible querying for structured application data.",
    benefit: "Reliable data management",
    icon: Database,
  },
  {
    name: "Docker",
    category: "Deployment",
    current: "Manual deployment",
    version: "Latest stable",
    score: 89,
    priority: "Recommended",
    reason: "Containerization helps maintain consistent environments across development and deployment.",
    benefit: "Environment consistency",
    icon: Cloud,
  },
  {
    name: "TypeScript",
    category: "Language",
    current: "JavaScript",
    version: "5.x",
    score: 95,
    priority: "Excellent fit",
    reason: "Static type checking helps catch common mistakes and improves code maintainability.",
    benefit: "Fewer type errors",
    icon: Code2,
  },
  {
    name: "Redis",
    category: "Caching",
    current: "Not detected",
    version: "7.x",
    score: 82,
    priority: "Optional",
    reason: "An in-memory data store that can improve response times when caching is useful.",
    benefit: "Faster repeated requests",
    icon: Layers,
  },
];

const categories = [
  "All",
  "Frontend",
  "Backend",
  "Database",
  "Deployment",
  "Language",
  "Caching",
];

function Recommendations() {
  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  const filteredRecommendations = useMemo(() => {
    return recommendations.filter((item) => {
      const matchesCategory =
        category === "All" || item.category === category;

      const matchesSearch =
        item.name.toLowerCase().includes(search.toLowerCase()) ||
        item.reason.toLowerCase().includes(search.toLowerCase());

      return matchesCategory && matchesSearch;
    });
  }, [category, search]);

  const toggleSelected = (name: string) => {
    setSelected((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name]
    );
  };

  const averageScore = Math.round(
    recommendations.reduce((sum, item) => sum + item.score, 0) /
      recommendations.length
  );

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="flex items-center gap-2 text-sm text-slate-500">
            <Sparkles size={16} className="text-blue-500" />
            AI-powered analysis
          </p>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            Stack Recommendations
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Discover technologies that could improve your software project.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
          <CheckCircle2 size={17} />
          Sample recommendations
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Technologies evaluated</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">24</h2>
          <p className="mt-2 text-xs text-slate-400">Illustrative project analysis</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Recommendations</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            {recommendations.length}
          </h2>
          <p className="mt-2 text-xs text-slate-400">Across different categories</p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Average compatibility</p>
          <h2 className="mt-2 text-3xl font-bold text-blue-600">
            {averageScore}%
          </h2>
          <p className="mt-2 text-xs text-slate-400">Sample compatibility scores</p>
        </div>
      </div>

      <section className="overflow-hidden rounded-2xl bg-gradient-to-r from-blue-700 to-indigo-600 p-6 text-white shadow-lg">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-sm font-medium text-blue-100">
              <Sparkles size={17} />
              StackGuard AI Insights
            </div>
            <h2 className="mt-3 text-xl font-bold">
              Build a stronger technology stack
            </h2>
            <p className="mt-2 text-sm leading-6 text-blue-100">
              Review suggested technologies, understand their benefits, and
              compare them with the technologies currently used by your project.
            </p>
          </div>

          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
            <Lightbulb size={38} />
          </div>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">
              Technology Recommendations
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Search and filter the suggested technologies.
            </p>
          </div>

          <div className="relative w-full lg:w-64">
            <Search
              size={16}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
            />
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search technologies..."
              className="w-full rounded-xl border border-slate-200 py-2.5 pl-9 pr-3 text-sm outline-none focus:border-blue-400"
            />
          </div>
        </div>

        <div className="mt-5 flex flex-wrap gap-2">
          {categories.map((item) => (
            <button
              key={item}
              onClick={() => setCategory(item)}
              className={`rounded-lg px-3 py-2 text-xs font-medium transition ${
                category === item
                  ? "bg-blue-600 text-white"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              }`}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-2">
          {filteredRecommendations.map((item) => {
            const Icon = item.icon;
            const isSelected = selected.includes(item.name);

            return (
              <div
                key={item.name}
                className="rounded-xl border border-slate-200 p-5 transition hover:border-blue-200 hover:shadow-sm"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                      <Icon size={21} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {item.name}
                      </h3>
                      <p className="mt-1 text-xs text-slate-500">
                        {item.category} · {item.version}
                      </p>
                    </div>
                  </div>

                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                    {item.priority}
                  </span>
                </div>

                <div className="mt-5">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-slate-500">Compatibility score</span>
                    <span className="font-bold text-blue-600">{item.score}%</span>
                  </div>
                  <div className="mt-2 h-2 rounded-full bg-slate-100">
                    <div
                      className="h-2 rounded-full bg-blue-500"
                      style={{ width: `${item.score}%` }}
                    />
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-slate-50 p-3">
                  <p className="text-xs font-semibold text-slate-700">
                    Current: {item.current}
                  </p>
                  <div className="my-2 flex items-center gap-2 text-xs text-blue-600">
                    <ArrowRight size={14} />
                    Suggested: {item.name}
                  </div>
                  <p className="text-xs leading-5 text-slate-500">
                    {item.reason}
                  </p>
                </div>

                <div className="mt-4 flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <span className="flex items-center gap-1.5 text-xs text-slate-500">
                    <TrendingUp size={14} className="text-emerald-500" />
                    {item.benefit}
                  </span>

                  <button
                    onClick={() => toggleSelected(item.name)}
                    className={`rounded-lg px-4 py-2 text-xs font-semibold transition ${
                      isSelected
                        ? "border border-blue-200 bg-blue-50 text-blue-700"
                        : "bg-slate-900 text-white hover:bg-slate-700"
                    }`}
                  >
                    {isSelected ? "Selected" : "Select technology"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        {filteredRecommendations.length === 0 && (
          <p className="py-10 text-center text-sm text-slate-400">
            No matching recommendations found.
          </p>
        )}

        <div className="mt-5 flex flex-col justify-between gap-3 rounded-xl bg-blue-50 p-4 sm:flex-row sm:items-center">
          <p className="text-sm text-slate-700">
            <span className="font-semibold">{selected.length}</span>{" "}
            technologies selected
          </p>
          <button
            onClick={() => setSelected([])}
            disabled={selected.length === 0}
            className="rounded-lg border border-blue-200 px-4 py-2 text-xs font-semibold text-blue-700 transition hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
          >
            Clear selection
          </button>
        </div>
      </section>

      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck size={21} className="mt-0.5 text-amber-600" />
          <div>
            <h3 className="font-semibold text-slate-900">
              Recommendation transparency
            </h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              All technologies and scores on this page are sample data.
              Actual recommendations, compatibility scores and explanations
              will be generated from backend analysis after integration.
              Always review compatibility and project requirements before
              changing your technology stack.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Recommendations;
