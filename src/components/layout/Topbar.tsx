
import { Search, Bell, ChevronDown, Command } from "lucide-react";

interface TopbarProps {
  title?: string;
  subtitle?: string;
}

function Topbar({
  title = "Dashboard",
  subtitle = "Monitor your software project health.",
}: TopbarProps) {
  return (
    <header className="sticky top-0 z-30 flex h-20 items-center justify-between border-b border-slate-200/70 bg-white/80 px-8 backdrop-blur-xl">
      {/* Page title */}
      <div>
        <h1 className="text-xl font-bold tracking-tight text-slate-900">
          {title}
        </h1>
        <p className="mt-1 text-xs text-slate-500">{subtitle}</p>
      </div>

      {/* Right section */}
      <div className="flex items-center gap-5">
        {/* Search */}
        <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2.5 md:flex">
          <Search size={17} className="text-slate-400" />
          <input
            type="text"
            placeholder="Search anything..."
            className="w-36 bg-transparent text-xs text-slate-700 outline-none placeholder:text-slate-400"
          />
          <div className="flex items-center gap-1 rounded-md border border-slate-200 bg-white px-1.5 py-1 text-[10px] text-slate-400">
            <Command size={10} /> K
          </div>
        </div>

        {/* Notifications */}
        <button
          type="button"
          aria-label="Notifications"
          className="relative rounded-xl border border-slate-200 p-2.5 text-slate-500 transition hover:bg-slate-50"
        >
          <Bell size={18} />
          <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-blue-600" />
        </button>

        {/* Profile */}
        <button
          type="button"
          className="flex items-center gap-2 rounded-xl p-1.5 transition hover:bg-slate-50"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-sm font-bold text-blue-700">
            C
          </div>

          <div className="hidden text-left sm:block">
            <p className="text-xs font-semibold text-slate-800">
              Chiranth
            </p>
            <p className="text-[10px] text-slate-400">
              Project Analyst
            </p>
          </div>

          <ChevronDown size={15} className="text-slate-400" />
        </button>
      </div>
    </header>
  );
}

export default Topbar;
