
import { useEffect, useRef, useState } from "react";

import {
  GitBranch,
  Upload,
  Link2,
  FileText,
  ShieldCheck,
  ArrowRight,
  X,
  AlertCircle,
  CheckCircle2,
  LockKeyhole,
  Loader2,
} from "lucide-react";

import { useScan } from "../../context/ScanContext";
import {
  uploadRequirementsFile,
  scanGithubRepository,
} from "../../api/scanService";

type ScanMode = "github" | "upload";

const scanActivities = [
  "Initializing project analysis...",
  "Discovering project dependencies...",
  "Analyzing package versions...",
  "Checking vulnerability intelligence...",
  "Evaluating package maintenance...",
  "Reviewing license compatibility...",
  "Preparing security report...",
];

function getErrorMessage(error: any) {
  const detail = error?.response?.data?.detail;

  if (typeof detail === "string") return detail;

  if (Array.isArray(detail)) {
    return detail
      .map((item: any) => item.msg || "Validation error")
      .join(", ");
  }

  return (
    error?.message ||
    "Unable to complete the scan. Please check the backend connection and try again."
  );
}

function ProjectScanner() {
  const [mode, setMode] = useState<ScanMode>("github");
  const [githubUrl, setGithubUrl] = useState("");
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [error, setError] = useState("");
  const [previewReady, setPreviewReady] = useState(false);
  const [isScanning, setIsScanning] = useState(false);
  const [scanActivity, setScanActivity] = useState(0);

  const {
    scanResult,
    setScanResult,
    clearScanResult,
    setScanSource,
  } = useScan();

  const fileInputRef = useRef<HTMLInputElement>(null);

  const result = scanResult as any;
  const summary = result?.project_summary ?? {};
  const health = result?.health_summary ?? {};
  const dependencies = Array.isArray(result?.dependencies)
    ? result.dependencies
    : [];

  const outdatedCount =
    health?.versions?.outdated ??
    dependencies.filter(
      (dependency: any) =>
        dependency?.version_health?.update_available
    ).length;

  const vulnerableCount =
    summary.vulnerable_packages ??
    dependencies.filter(
      (dependency: any) => dependency?.vulnerable
    ).length;

  useEffect(() => {
    if (!isScanning) return;

    const activityTimer = setInterval(() => {
      setScanActivity((previous) =>
        Math.min(previous + 1, scanActivities.length - 1)
      );
    }, 2500);

    return () => clearInterval(activityTimer);
  }, [isScanning]);

  const validateGithubUrl = (value: string) => {
    try {
      const url = new URL(value.trim());

      const parts = url.pathname.split("/").filter(Boolean);

      return (
        url.protocol === "https:" &&
        url.hostname === "github.com" &&
        parts.length >= 2 &&
        !["settings", "topics", "marketplace", "login"].includes(parts[0])
      );
    } catch {
      return false;
    }
  };

  const handleFileChange = (file?: File) => {
    setError("");
    setPreviewReady(false);

    if (!file) return;

    if (!file.name.toLowerCase().endsWith(".txt")) {
      setSelectedFile(null);
      setError("Currently, only requirements.txt files are supported.");
      return;
    }

    if (file.size > 20 * 1024 * 1024) {
      setSelectedFile(null);
      setError("File size must be less than 20 MB.");
      return;
    }

    setSelectedFile(file);
  };

  const handleScan = async () => {
    setError("");
    setPreviewReady(false);

    if (isScanning) return;

    if (mode === "github") {
      if (!githubUrl.trim()) {
        setError("Please enter a GitHub repository URL.");
        return;
      }

      if (!validateGithubUrl(githubUrl)) {
        setError("Enter a valid public GitHub repository URL.");
        return;
      }
    } else {
      if (!selectedFile) {
        setError("Please select a requirements.txt file first.");
        return;
      }
    }

    try {
      setIsScanning(true);
      setScanActivity(0);

      let response;

      if (mode === "github") {
        response = await scanGithubRepository(githubUrl.trim());
      } else {
        response = await uploadRequirementsFile(selectedFile!);
      }

      if (!response || typeof response !== "object") {
        throw new Error("The backend returned an invalid scan response.");
      }

      // Store the real backend response for all dashboard pages.
      setScanResult(response);
      setScanSource(mode);

      setPreviewReady(true);
    } catch (err: any) {
      console.error("Project scan failed:", err);
      setError(getErrorMessage(err));
    } finally {
      setIsScanning(false);
    }
  };

  const resetScanner = () => {
    if (isScanning) return;

    setGithubUrl("");
    setSelectedFile(null);
    setError("");
    setPreviewReady(false);
    clearScanResult();

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  };

  return (
    <section
      id="scanner"
      className="relative overflow-hidden px-6 py-28 md:px-12 lg:px-20"
    >
      <div className="absolute left-0 top-20 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" />
      <div className="absolute bottom-10 right-0 h-72 w-72 rounded-full bg-indigo-200/30 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-brand-600">
            Project scanner
          </span>

          <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-dark sm:text-5xl">
            Analyze your project.
            <span className="block text-brand-600">
              Discover what needs attention.
            </span>
          </h2>

          <p className="mt-5 leading-7 text-slate-500">
            Connect a GitHub repository or upload your project
            to begin a software health and security analysis.
          </p>
        </div>

        <div className="glass mx-auto mt-14 max-w-3xl rounded-[2rem] p-5 shadow-glass sm:p-9">
          {/* Mode selector */}
          <div className="grid grid-cols-2 gap-3 rounded-2xl bg-slate-100/80 p-2">
            <button
              type="button"
              disabled={isScanning}
              onClick={() => {
                setMode("github");
                setError("");
                setPreviewReady(false);
              }}
              className={`flex items-center justify-center gap-2 rounded-xl px-4 py-4 text-sm font-semibold transition ${
                mode === "github"
                  ? "bg-white text-brand-600 shadow-sm"
                  : "text-slate-500 hover:text-dark"
              }`}
            >
              <GitBranch size={19} />
              GitHub Repository
            </button>

            <button
              type="button"
              disabled={isScanning}
              onClick={() => {
                setMode("upload");
                setError("");
                setPreviewReady(false);
              }}
              className={`flex items-center justify-center gap-2 rounded-xl px-4 py-4 text-sm font-semibold transition ${
                mode === "upload"
                  ? "bg-white text-brand-600 shadow-sm"
                  : "text-slate-500 hover:text-dark"
              }`}
            >
              <Upload size={19} />
              Upload Project
            </button>
          </div>

          {/* GitHub input */}
          {mode === "github" && (
            <div className="mt-8">
              <label className="mb-3 block text-sm font-semibold text-dark">
                Public GitHub repository URL
              </label>

              <div className="flex flex-col gap-3 sm:flex-row">
                <div className="flex flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-4 transition focus-within:border-blue-400 focus-within:ring-4 focus-within:ring-blue-100">
                  <Link2 className="shrink-0 text-slate-400" size={20} />

                  <input
                    type="url"
                    value={githubUrl}
                    disabled={isScanning}
                    onChange={(event) => {
                      setGithubUrl(event.target.value);
                      setError("");
                      setPreviewReady(false);
                    }}
                    placeholder="https://github.com/username/repository"
                    className="w-full bg-transparent text-sm text-dark outline-none placeholder:text-slate-400"
                  />

                  {githubUrl && (
                    <button
                      type="button"
                      disabled={isScanning}
                      onClick={() => setGithubUrl("")}
                      aria-label="Clear GitHub URL"
                    >
                      <X size={17} className="text-slate-400" />
                    </button>
                  )}
                </div>
              </div>

              <p className="mt-3 text-xs text-slate-400">
                Currently designed for public GitHub repositories.
              </p>
            </div>
          )}

          {/* Upload input */}
          {mode === "upload" && (
            <div className="mt-8">
              <label className="mb-3 block text-sm font-semibold text-dark">
                Upload your project file
              </label>

              <input
                ref={fileInputRef}
                type="file"
                accept=".txt"
                disabled={isScanning}
                className="hidden"
                onChange={(event) =>
                  handleFileChange(event.target.files?.[0])
                }
              />

              {!selectedFile ? (
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isScanning}
                  className="flex w-full flex-col items-center justify-center rounded-2xl border-2 border-dashed border-blue-200 bg-blue-50/50 px-5 py-12 transition hover:border-blue-400 hover:bg-blue-50"
                >
                  <div className="rounded-2xl bg-white p-4 text-blue-600 shadow-sm">
                    <Upload size={28} />
                  </div>

                  <p className="mt-4 font-semibold text-dark">
                    Click to browse files
                  </p>

                  <p className="mt-2 text-xs text-slate-500">
                    requirements.txt · Maximum 20 MB
                  </p>
                </button>
              ) : (
                <div className="flex items-center gap-4 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
                  <div className="rounded-xl bg-white p-3 text-blue-600">
                    <FileText size={25} />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="truncate font-semibold text-dark">
                      {selectedFile.name}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {(selectedFile.size / 1024).toFixed(1)} KB
                    </p>
                  </div>

                  <button
                    type="button"
                    disabled={isScanning}
                    onClick={() => {
                      setSelectedFile(null);
                      setError("");
                      setPreviewReady(false);

                      if (fileInputRef.current) {
                        fileInputRef.current.value = "";
                      }
                    }}
                    aria-label="Remove selected file"
                    className="rounded-full p-2 text-slate-500 hover:bg-white hover:text-red-500"
                  >
                    <X size={19} />
                  </button>
                </div>
              )}

              <p className="mt-3 text-xs text-slate-400">
                The current backend upload endpoint accepts requirements.txt.
                ZIP scanning is not enabled yet.
              </p>
            </div>
          )}

          {/* Error */}
          {error && (
            <div className="mt-5 flex items-start gap-2 rounded-xl bg-red-50 p-4 text-sm text-red-600">
              <AlertCircle size={18} className="mt-0.5 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {/* Live scan activity */}
          {isScanning && (
            <div className="mt-6 rounded-2xl border border-blue-100 bg-blue-50/70 p-5">
              <div className="flex items-center gap-3">
                <Loader2 size={20} className="animate-spin text-blue-600" />
                <div>
                  <p className="text-sm font-bold text-blue-800">
                    Analyzing your project
                  </p>
                  <p className="mt-1 text-xs text-blue-600">
                    {scanActivities[scanActivity]}
                  </p>
                </div>
              </div>
              <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-blue-100">
                <div className="h-full w-1/2 animate-pulse rounded-full bg-blue-500" />
              </div>
              <p className="mt-2 text-xs text-blue-500">
                Waiting for the backend scan to finish...
              </p>
            </div>
          )}

          {/* Scan result preview */}
          {previewReady && result && (
            <div className="mt-6 space-y-5">
              <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="flex items-center gap-2 text-sm font-semibold text-emerald-800">
                      <CheckCircle2 size={18} />
                      Scan completed successfully
                    </p>
                    <p className="mt-2 text-sm text-emerald-700">
                      Project risk level: {summary.project_risk_level ?? "Not provided"}
                    </p>
                  </div>

                  <div className="text-right">
                    <p className="text-3xl font-bold text-emerald-700">
                      {summary.project_risk_score ?? "—"}
                    </p>
                    <p className="text-xs text-emerald-600">Risk Score</p>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  ["Dependencies", summary.total_dependencies ?? dependencies.length],
                  ["Vulnerable", vulnerableCount],
                  ["Vulnerabilities", summary.total_vulnerabilities ?? "—"],
                  ["Outdated", outdatedCount],
                ].map(([label, value]) => (
                  <div
                    key={label}
                    className="rounded-xl border border-slate-200 bg-white p-4"
                  >
                    <p className="text-xs text-slate-500">{label}</p>
                    <p className="mt-2 text-2xl font-bold text-dark">
                      {value}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4">
                <h3 className="mb-4 font-bold text-dark">
                  Dependency Analysis
                </h3>

                {dependencies.length === 0 ? (
                  <p className="text-sm text-slate-500">
                    No dependency details were provided in this scan response.
                  </p>
                ) : (
                  <div className="max-h-96 space-y-3 overflow-y-auto">
                    {dependencies.map((dependency: any, index: number) => {
                      const vulnerable = Boolean(dependency?.vulnerable);
                      const updateAvailable = Boolean(
                        dependency?.version_health?.update_available
                      );

                      return (
                        <div
                          key={`${dependency?.name ?? "dependency"}-${index}`}
                          className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3 last:border-0"
                        >
                          <div>
                            <p className="font-semibold text-dark">
                              {dependency?.name ?? "Unknown package"}
                            </p>
                            <p className="text-xs text-slate-500">
                              Installed: {dependency?.version ?? "Not provided"}
                            </p>
                            <p className="text-xs text-slate-500">
                              Latest: {dependency?.version_health?.latest_version ?? "Not provided"}
                            </p>
                          </div>

                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              vulnerable
                                ? "bg-red-100 text-red-700"
                                : updateAvailable
                                  ? "bg-amber-100 text-amber-700"
                                  : "bg-emerald-100 text-emerald-700"
                            }`}
                          >
                            {vulnerable
                              ? "Vulnerable"
                              : updateAvailable
                                ? "Update Available"
                                : "No issue reported"}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={resetScanner}
                className="w-full rounded-full border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
              >
                Start Another Scan
              </button>
            </div>
          )}

          {/* Scan button */}
          {!previewReady && (
            <button
              type="button"
              onClick={handleScan}
              disabled={isScanning}
              className="mt-7 flex w-full items-center justify-center gap-3 rounded-full bg-dark px-7 py-4 font-semibold text-white shadow-xl transition hover:-translate-y-1 hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-70"
            >
              {isScanning ? (
                <Loader2 size={20} className="animate-spin" />
              ) : (
                <ShieldCheck size={20} />
              )}

              {isScanning ? "Scanning Project..." : "Validate Project"}

              {!isScanning && <ArrowRight size={19} />}
            </button>
          )}

          <div className="mt-5 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-slate-400">
            <span className="flex items-center gap-2">
              <ShieldCheck size={14} className="text-emerald-500" />
              Secure input validation
            </span>

            <span className="flex items-center gap-2">
              <LockKeyhole size={14} className="text-emerald-500" />
              No code execution in preview
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProjectScanner;
