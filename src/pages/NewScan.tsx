
import { ScanSearch, ShieldCheck } from "lucide-react";
import ProjectScanner from "../components/scanner/ProjectScanner";

function NewScan() {
  return (
    <div className="space-y-7">
      {/* Page heading */}
      <div>
        <div className="mb-2 flex items-center gap-2 text-sm font-medium text-blue-600">
          <ScanSearch size={17} />
          Project Analysis
        </div>

        <h2 className="text-2xl font-extrabold text-slate-900">
          Start a New Scan
        </h2>

        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-500">
          Analyze your software project to identify vulnerable dependencies,
          outdated packages, code quality issues and opportunities to improve
          your technology stack.
        </p>
      </div>

      {/* Scanner */}
      <ProjectScanner />

      {/* Information */}
      <div className="flex items-start gap-3 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
        <ShieldCheck size={22} className="mt-0.5 shrink-0 text-blue-600" />

        <div>
          <h3 className="text-sm font-bold text-slate-800">
            Your project security matters
          </h3>
          <p className="mt-1 text-sm leading-relaxed text-slate-500">
            StackGuard will help inspect dependencies, identify security
            risks and provide recommendations. Actual scanning will be
            enabled once the backend integration is complete.
          </p>
        </div>
      </div>
    </div>
  );
}

export default NewScan;
