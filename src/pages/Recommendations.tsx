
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
import { useScan } from "../context/ScanContext";

const getValue = (obj: any, keys: string[], fallback: any = null) => {
  for (const key of keys) {
    if (obj?.[key] !== undefined && obj?.[key] !== null) {
      return obj[key];
    }
  }
  return fallback;
};

const getCategoryIcon = (category: string) => {
  const value = category.toLowerCase();

  if (value.includes("front") || value.includes("language")) return Code2;
  if (value.includes("back")) return Server;
  if (value.includes("database") || value.includes("storage")) return Database;
  if (value.includes("deploy") || value.includes("cloud")) return Cloud;
  if (value.includes("cache") || value.includes("architecture")) return Layers;

  return ShieldCheck;
};

function Recommendations() {
  const { scanResult, scanSource } = useScan();

  const [category, setCategory] = useState("All");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string[]>([]);

  const result = scanResult as any;

  const rawRecommendations = getValue(
    result,
    [
      "recommendations",
      "stack_recommendations",
      "technology_recommendations",
      "tech_recommendations",
    ],
    getValue(
      result?.recommendation_summary,
      ["recommendations", "items"],
      []
    )
  );

  const recommendations = useMemo(() => {
    if (!Array.isArray(rawRecommendations)) return [];

    return rawRecommendations.map((item: any, index: number) => {
      const name = String(
        getValue(item, ["name", "technology", "package", "tool", "title"], "Unnamed technology")
      );

      const categoryName = String(
        getValue(item, ["category", "type", "technology_type"], "Other")
      );

      const score = getValue(
        item,
        ["compatibility_score", "compatibility", "score", "match_score"],
        null
      );

      return {
        id: String(getValue(item, ["id", "recommendation_id"], `${name}-${index}`)),
        name,
        category: categoryName,
        current: String(
          getValue(item, ["current", "current_technology", "current_version"], "Not specified")
        ),
        version: String(
          getValue(item, ["recommended_version", "version", "suggested_version"], "Not specified")
        ),
        score: score !== null && Number.isFinite(Number(score))
          ? Number(score)
          : null,
        priority: String(
          getValue(item, ["priority", "recommendation_level", "rating"], "Suggested")
        ),
        reason: String(
          getValue(item, ["reason", "description", "explanation", "justification"], "No explanation provided.")
        ),
        benefit: String(
          getValue(item, ["benefit", "impact", "advantage"], "Review project requirements")
        ),
      };
    });
  }, [rawRecommendations]);

  const categories = useMemo(
    () => ["All", ...new Set(recommendations.map((item: any) => item.category))],
    [recommendations]
  );

  const filteredRecommendations = useMemo(() => {
    return recommendations.filter((item: any) => {
      const matchesCategory =
        category === "All" || item.category === category;

      const searchText = search.toLowerCase();

      const matchesSearch =
        item.name.toLowerCase().includes(searchText) ||
        item.reason.toLowerCase().includes(searchText) ||
        item.category.toLowerCase().includes(searchText);

      return matchesCategory && matchesSearch;
    });
  }, [recommendations, category, search]);

  const toggleSelected = (name: string) => {
    setSelected((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name]
    );
  };

  const scoredRecommendations = recommendations.filter(
    (item: any) => item.score !== null
  );

  const averageScore = scoredRecommendations.length > 0
    ? Math.round(
        scoredRecommendations.reduce(
          (sum: number, item: any) => sum + item.score,
          0
        ) / scoredRecommendations.length
      )
    : null;

  const summary = result?.project_summary ?? {};

  const dependenciesScanned = getValue(
    summary,
    ["scanned_dependencies", "total_dependencies"],
    null
  );

  const hasScan = Boolean(scanResult);

  return (
    <div className="space-y-6 pb-8">
      {/* Heading */}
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

        <div className={`flex items-center gap-2 rounded-xl border px-4 py-2 text-sm font-medium ${
          hasScan
            ? "border-emerald-200 bg-emerald-50 text-emerald-700"
            : "border-amber-200 bg-amber-50 text-amber-700"
        }`}>
          {hasScan ? <CheckCircle2 size={17} /> : <Sparkles size={17} />}
          {hasScan ? "Scan connected" : "Awaiting project scan"}
        </div>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Dependencies scanned</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            {dependenciesScanned ?? "—"}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            {dependenciesScanned !== null
              ? "From the current project scan"
              : "Not provided by scan"}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Recommendations</p>
          <h2 className="mt-2 text-3xl font-bold text-slate-900">
            {recommendations.length}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            Backend-reported suggestions
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">Average compatibility</p>
          <h2 className="mt-2 text-3xl font-bold text-blue-600">
            {averageScore !== null ? `${averageScore}%` : "—"}
          </h2>
          <p className="mt-2 text-xs text-slate-400">
            {averageScore !== null
              ? "Based on returned compatibility scores"
              : "No compatibility scores provided"}
          </p>
        </div>
      </div>

      {/* Insights banner */}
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
              {recommendations.length > 0
                ? "Review the technologies suggested by your current project analysis and understand their potential benefits."
                : "Technology recommendations will appear here when the backend provides suggestions for your scanned project."}
            </p>
          </div>

          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10">
            <Lightbulb size={38} />
          </div>
        </div>
      </section>

      {/* Recommendations */}
      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="font-semibold text-slate-900">
              Technology Recommendations
            </h2>
            <p className="mt-1 text-xs text-slate-500">
              Search and filter technologies suggested by the backend.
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
          {categories.map((item: string) => (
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

        {filteredRecommendations.length > 0 ? (
          <div className="mt-5 grid grid-cols-1 gap-4 xl:grid-cols-2">
            {filteredRecommendations.map((item: any) => {
              const Icon = getCategoryIcon(item.category);
              const isSelected = selected.includes(item.name);

              return (
                <div
                  key={item.id}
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
                      <span className="text-slate-500">
                        Compatibility score
                      </span>
                      <span className="font-bold text-blue-600">
                        {item.score !== null ? `${item.score}%` : "Not provided"}
                      </span>
                    </div>

                    <div className="mt-2 h-2 rounded-full bg-slate-100">
                      <div
                        className="h-2 rounded-full bg-blue-500"
                        style={{
                          width: `${Math.min(100, Math.max(0, item.score ?? 0))}%`,
                        }}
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
        ) : (
          <div className="mt-5 rounded-xl border border-dashed border-slate-200 px-5 py-12 text-center">
            <Lightbulb size={30} className="mx-auto text-slate-300" />

            <p className="mt-3 text-sm font-semibold text-slate-700">
              {recommendations.length === 0
                ? "No recommendations available"
                : "No matching recommendations found"}
            </p>

            <p className="mx-auto mt-1 max-w-md text-xs leading-5 text-slate-400">
              {recommendations.length === 0
                ? "The current scan response does not contain technology recommendations. These will appear once the backend provides them."
                : "Try another search term or select a different category."}
            </p>
          </div>
        )}

        {/* Selection */}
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

      {/* Transparency */}
      <div className="rounded-2xl border border-amber-200 bg-amber-50 p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck size={21} className="mt-0.5 text-amber-600" />

          <div>
            <h3 className="font-semibold text-slate-900">
              Recommendation transparency
            </h3>

            <p className="mt-1 text-sm leading-6 text-slate-600">
              Recommendations and compatibility scores are displayed only
              when returned by the backend. Selecting a technology currently
              saves your selection within this page; it does not install or
              modify anything in your project.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Recommendations;
