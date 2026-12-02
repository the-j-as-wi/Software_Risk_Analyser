
import { useMemo, useState } from "react";
import {
  FolderTree,
  Search,
  FileCode2,
  Folder,
  ChevronRight,
  ChevronDown,
  GitBranch,
  Layers,
  Code2,
  Database,
  Server,
  Package,
  ExternalLink,
} from "lucide-react";

const files = [
  { name: "src", type: "folder", level: 0 },
  { name: "components", type: "folder", level: 1 },
  { name: "Dashboard.tsx", type: "file", level: 2 },
  { name: "Navbar.tsx", type: "file", level: 2 },
  { name: "pages", type: "folder", level: 1 },
  { name: "Home.tsx", type: "file", level: 2 },
  { name: "Login.tsx", type: "file", level: 2 },
  { name: "api", type: "folder", level: 1 },
  { name: "client.ts", type: "file", level: 2 },
  { name: "public", type: "folder", level: 0 },
  { name: "index.html", type: "file", level: 1 },
  { name: "package.json", type: "file", level: 0 },
  { name: "tsconfig.json", type: "file", level: 0 },
  { name: "vite.config.ts", type: "file", level: 0 },
  { name: "README.md", type: "file", level: 0 },
];

const technologies = [
  { name: "React", category: "Frontend", version: "18.2.0", icon: Code2 },
  { name: "TypeScript", category: "Language", version: "5.3.3", icon: FileCode2 },
  { name: "Node.js", category: "Runtime", version: "20.x", icon: Server },
  { name: "Vite", category: "Build Tool", version: "5.0.0", icon: Package },
  { name: "Tailwind CSS", category: "Styling", version: "3.4.0", icon: Layers },
  { name: "PostgreSQL", category: "Database", version: "15.x", icon: Database },
];

const languages = [
  { name: "TypeScript", percentage: 45, color: "bg-blue-500" },
  { name: "JavaScript", percentage: 25, color: "bg-yellow-400" },
  { name: "CSS", percentage: 18, color: "bg-purple-500" },
  { name: "HTML", percentage: 12, color: "bg-orange-400" },
];

function ProjectInspector() {
  const [search, setSearch] = useState("");
  const [expanded, setExpanded] = useState<string[]>(["src", "components", "pages", "api"]);
  const [selectedFile, setSelectedFile] = useState("package.json");

  const filteredFiles = useMemo(
    () => files.filter((file) =>
      file.name.toLowerCase().includes(search.toLowerCase())
    ),
    [search]
  );

  const toggleFolder = (name: string) => {
    setExpanded((current) =>
      current.includes(name)
        ? current.filter((item) => item !== name)
        : [...current, name]
    );
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <FolderTree size={16} />
            <span>Analysis</span>
            <ChevronRight size={14} />
            <span>Project Inspector</span>
          </div>
          <h1 className="mt-2 text-2xl font-bold text-slate-900">
            Project Inspector
          </h1>
          <p className="mt-1 text-sm text-slate-500">
            Explore your project's structure, technologies and architecture.
          </p>
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          Sample project data
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {[
          { label: "Total Files", value: "128", icon: FileCode2 },
          { label: "Directories", value: "16", icon: Folder },
          { label: "Technologies", value: "12", icon: Layers },
          { label: "Primary Language", value: "TypeScript", icon: Code2 },
        ].map((item) => (
          <div key={item.label} className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <p className="text-sm text-slate-500">{item.label}</p>
              <item.icon size={19} className="text-blue-500" />
            </div>
            <h2 className="mt-3 text-2xl font-bold text-slate-900">{item.value}</h2>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm xl:col-span-2">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-semibold text-slate-900">Project Structure</h2>
              <p className="mt-1 text-xs text-slate-500">Browse files and directories</p>
            </div>
            <div className="relative">
              <Search size={16} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search files..."
                className="w-full rounded-xl border border-slate-200 py-2 pl-9 pr-3 text-sm outline-none focus:border-blue-400 sm:w-52"
              />
            </div>
          </div>

          <div className="mt-5 space-y-1">
            {filteredFiles.map((file) => {
              const isFolder = file.type === "folder";
              const isExpanded = expanded.includes(file.name);
              const isSelected = selectedFile === file.name;

              return (
                <button
                  key={`${file.name}-${file.level}`}
                  onClick={() =>
                    isFolder ? toggleFolder(file.name) : setSelectedFile(file.name)
                  }
                  className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm transition ${
                    isSelected ? "bg-blue-50 text-blue-700" : "text-slate-600 hover:bg-slate-50"
                  }`}
                  style={{ paddingLeft: `${12 + file.level * 22}px` }}
                >
                  {isFolder ? (
                    isExpanded ? <ChevronDown size={15} /> : <ChevronRight size={15} />
                  ) : (
                    <span className="w-[15px]" />
                  )}
                  {isFolder ? (
                    <Folder size={17} className="text-amber-500" />
                  ) : (
                    <FileCode2 size={16} className="text-blue-500" />
                  )}
                  <span>{file.name}</span>
                  {isFolder && (
                    <span className="ml-auto text-xs text-slate-400">Folder</span>
                  )}
                </button>
              );
            })}
            {filteredFiles.length === 0 && (
              <p className="py-8 text-center text-sm text-slate-400">No matching files found.</p>
            )}
          </div>
        </section>

        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
          <h2 className="font-semibold text-slate-900">Language Distribution</h2>
          <p className="mt-1 text-xs text-slate-500">Illustrative code composition</p>

          <div className="mt-6 flex h-3 overflow-hidden rounded-full bg-slate-100">
            {languages.map((language) => (
              <div
                key={language.name}
                className={language.color}
                style={{ width: `${language.percentage}%` }}
              />
            ))}
          </div>

          <div className="mt-6 space-y-4">
            {languages.map((language) => (
              <div key={language.name}>
                <div className="mb-2 flex justify-between text-sm">
                  <span className="text-slate-600">{language.name}</span>
                  <span className="font-semibold text-slate-800">{language.percentage}%</span>
                </div>
                <div className="h-2 rounded-full bg-slate-100">
                  <div
                    className={`${language.color} h-2 rounded-full`}
                    style={{ width: `${language.percentage}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="font-semibold text-slate-900">Detected Technologies</h2>
            <p className="mt-1 text-xs text-slate-500">Example technology stack</p>
          </div>
          <GitBranch size={20} className="text-blue-500" />
        </div>

        <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {technologies.map((tech) => (
            <div key={tech.name} className="flex items-center gap-3 rounded-xl border border-slate-100 p-4 transition hover:border-blue-200 hover:bg-blue-50/40">
              <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                <tech.icon size={20} />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-semibold text-slate-800">{tech.name}</p>
                <p className="mt-1 text-xs text-slate-500">{tech.category}</p>
              </div>
              <span className="text-xs text-slate-400">{tech.version}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
        <div className="flex items-start gap-3">
          <div className="rounded-xl bg-white p-3 text-blue-600 shadow-sm">
            <FolderTree size={21} />
          </div>
          <div>
            <h3 className="font-semibold text-slate-900">Inspector Preview</h3>
            <p className="mt-1 text-sm leading-6 text-slate-600">
              This page currently displays sample project information. Real repository
              structure, language detection and technology identification will be
              populated after backend integration.
            </p>
            <p className="mt-2 text-xs text-slate-500">
              Selected file: <span className="font-semibold">{selectedFile}</span>
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default ProjectInspector;
