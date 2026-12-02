
import {
  LayoutDashboard,
  ScanSearch,
  Package,
  ShieldAlert,
  Code2,
  Lightbulb,
  History,
  FileText,
  Settings,
  ShieldCheck,
  FolderTree,
  Sparkles
} from "lucide-react";

import { NavLink } from "react-router-dom";

const menuItems = [
  { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
  { name: "New Scan", path: "/scan", icon: ScanSearch },
  { name: "Dependencies", path: "/dependencies", icon: Package },
  { name: "Security", path: "/security", icon: ShieldAlert },
  { name: "Code Quality", path: "/code-quality", icon: Code2 },
  {name: "Project Inspector",path: "/project-inspector",icon: FolderTree,},
  {name: "AI Explanations",path: "/ai-explanations",icon: Sparkles,},
  { name: "Recommendations", path: "/recommendations", icon: Lightbulb },
  { name: "Scan History", path: "/history", icon: History },
  { name: "Reports", path: "/reports", icon: FileText },
];

function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 z-40 flex h-screen w-64 flex-col border-r border-slate-200 bg-white px-5 py-6">
      {/* Logo */}
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-blue">
          <ShieldCheck size={23} />
        </div>

        <div>
          <h1 className="text-lg font-extrabold tracking-tight text-slate-900">
            StackGuard
          </h1>
          <p className="text-[10px] font-semibold uppercase tracking-[2px] text-slate-400">
            AI Intelligence
          </p>
        </div>
      </div>

      {/* Navigation */}
      <p className="mb-4 px-3 text-[10px] font-bold uppercase tracking-[2px] text-slate-400">
        Workspace
      </p>

      <nav className="flex-1 space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.name}
              to={item.path}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-blue-50 text-blue-700 shadow-sm"
                    : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
                }`
              }
            >
              <Icon size={19} />
              {item.name}
            </NavLink>
          );
        })}
      </nav>

      {/* Bottom Settings */}
      <div className="border-t border-slate-100 pt-4">
        <NavLink
          to="/settings"
          className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-500 transition hover:bg-slate-50 hover:text-slate-900"
        >
          <Settings size={19} />
          Settings
        </NavLink>

        <div className="mt-5 rounded-2xl bg-slate-50 p-4">
          <div className="mb-2 flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-emerald-500" />
            <span className="text-xs font-semibold text-slate-700">
              System Status
            </span>
          </div>
          <p className="text-[11px] text-slate-500">
            StackGuard is ready to analyze your projects.
          </p>
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
