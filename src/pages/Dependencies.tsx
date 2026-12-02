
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

const dependencies = [
  {
    name: "react",
    version: "18.3.1",
    latest: "19.0.0",
    type: "Direct",
    license: "MIT",
    status: "Outdated",
    risk: "Low",
  },
  {
    name: "axios",
    version: "1.7.2",
    latest: "1.7.9",
    type: "Direct",
    license: "MIT",
    status: "Outdated",
    risk: "Medium",
  },
  {
    name: "express",
    version: "4.19.2",
    latest: "4.21.2",
    type: "Direct",
    license: "MIT",
    status: "Outdated",
    risk: "Low",
  },
  {
    name: "lodash",
    version: "4.17.21",
    latest: "4.17.21",
    type: "Transitive",
    license: "MIT",
    status: "Up to date",
    risk: "High",
  },
  {
    name: "typescript",
    version: "5.5.4",
    latest: "5.7.2",
    type: "Direct",
    license: "Apache-2.0",
    status: "Outdated",
    risk: "Low",
  },
  {
    name: "tailwindcss",
    version: "3.4.10",
    latest: "3.4.17",
    type: "Direct",
    license: "MIT",
    status: "Outdated",
    risk: "Low",
  },
  {
    name: "vite",
    version: "5.4.8",
    latest: "6.0.5",
    type: "Direct",
    license: "MIT",
    status: "Outdated",
    risk: "Medium",
  },
  {
    name: "zod",
    version: "3.23.8",
    latest: "3.23.8",
    type: "Transitive",
    license: "MIT",
    status: "Up to date",
    risk: "Low",
  },
];

function Dependencies() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");
  const [sortBy, setSortBy] = useState("name");

  const filteredDependencies = useMemo(() => {
    return dependencies
      .filter((dependency) => {
        const matchesSearch =
          dependency.name.toLowerCase().includes(search.toLowerCase()) ||
          dependency.license.toLowerCase().includes(search.toLowerCase());

        const matchesType =
          typeFilter === "All" || dependency.type === typeFilter;

        const matchesStatus =
          statusFilter === "All" || dependency.status === statusFilter;

        return matchesSearch && matchesType && matchesStatus;
      })
      .sort((a, b) => {
        return a[sortBy as keyof typeof a].localeCompare(
          b[sortBy as keyof typeof b]
        );
      });
  }, [search, typeFilter, statusFilter, sortBy]);

  const stats = [
    {
      title: "Total Dependencies",
      value: "248",
      description: "Across all projects",
      icon: Package,
      color: "blue",
    },
    {
      title: "Direct Dependencies",
      value: "86",
      description: "Declared packages",
      icon: ShieldCheck,
      color: "violet",
    },
    {
      title: "Outdated Packages",
      value: "32",
      description: "Updates available",
      icon: Clock,
      color: "amber",
    },
    {
      title: "High Risk Packages",
      value: "08",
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
        </div>

        <button
          type="button"
          className="flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-slate-50"
          onClick={() => {
            setSearch("");
            setTypeFilter("All");
            setStatusFilter("All");
            setSortBy("name");
          }}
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
                <span className="font-bold text-slate-800">86 (35%)</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-[35%] rounded-full bg-blue-500" />
              </div>
            </div>

            <div>
              <div className="mb-2 flex justify-between text-sm">
                <span className="font-medium text-slate-600">
                  Transitive Dependencies
                </span>
                <span className="font-bold text-slate-800">162 (65%)</span>
              </div>
              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full w-[65%] rounded-full bg-violet-500" />
              </div>
            </div>
          </div>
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
              <p className="text-2xl font-extrabold text-emerald-600">216</p>
              <p className="mt-1 text-xs text-emerald-700">Healthy</p>
            </div>

            <div className="rounded-xl bg-amber-50 p-4 text-center">
              <p className="text-2xl font-extrabold text-amber-600">24</p>
              <p className="mt-1 text-xs text-amber-700">Outdated</p>
            </div>

            <div className="rounded-xl bg-red-50 p-4 text-center">
              <p className="text-2xl font-extrabold text-red-600">8</p>
              <p className="mt-1 text-xs text-red-700">Critical</p>
            </div>
          </div>

          <p className="mt-4 text-xs leading-relaxed text-slate-400">
            Package health is based on illustrative project data and will
            be calculated from actual scan results after backend integration.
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
              </select>
            </div>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[850px] text-left">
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
              {filteredDependencies.map((dependency) => (
                <tr
                  key={dependency.name}
                  className="border-t border-slate-100 transition hover:bg-slate-50/70"
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <div className="rounded-lg bg-blue-50 p-2">
                        <Package size={15} className="text-blue-600" />
                      </div>
                      <span className="text-sm font-semibold text-slate-800">
                        {dependency.name}
                      </span>
                    </div>
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {dependency.version}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-600">
                    {dependency.latest}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-500">
                    {dependency.type}
                  </td>

                  <td className="px-6 py-4 text-sm text-slate-500">
                    {dependency.license}
                  </td>

                  <td className="px-6 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      dependency.status === "Up to date"
                        ? "bg-emerald-50 text-emerald-600"
                        : "bg-amber-50 text-amber-600"
                    }`}>
                      {dependency.status}
                    </span>
                  </td>

                  <td className="px-6 py-4">
                    <span className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      dependency.risk === "High"
                        ? "bg-red-50 text-red-600"
                        : dependency.risk === "Medium"
                        ? "bg-amber-50 text-amber-600"
                        : "bg-emerald-50 text-emerald-600"
                    }`}>
                      {dependency.risk}
                    </span>
                  </td>
                </tr>
              ))}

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

        <div className="flex flex-col justify-between gap-2 border-t border-slate-100 px-6 py-4 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-400">
            Showing {filteredDependencies.length} of {dependencies.length} sample packages
          </p>

          <button
            type="button"
            onClick={() => setSortBy(sortBy === "name" ? "version" : "name")}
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
