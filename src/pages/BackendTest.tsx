
import { useState } from "react";
import { checkBackendHealth } from "../api/healthCheck";
import { Activity, CheckCircle2, XCircle, Loader2 } from "lucide-react";

export default function BackendTest() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{
    connected: boolean;
    data: unknown;
  } | null>(null);

  const handleTest = async () => {
    setLoading(true);
    setResult(null);

    const response = await checkBackendHealth();

    setResult(response);
    setLoading(false);
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <p className="text-sm font-medium text-blue-600">Integration</p>
        <h1 className="mt-1 text-2xl font-bold text-slate-900">
          Backend Connection Test
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          Check whether StackGuard AI can communicate with its FastAPI backend.
        </p>
      </div>

      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
            <Activity size={24} />
          </div>
          <div>
            <h2 className="font-semibold text-slate-900">
              API Health Check
            </h2>
            <p className="text-sm text-slate-500">
              GET /health
            </p>
          </div>
        </div>

        <button
          onClick={handleTest}
          disabled={loading}
          className="mt-6 flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700 disabled:opacity-60"
        >
          {loading && <Loader2 size={17} className="animate-spin" />}
          {loading ? "Testing Connection..." : "Test Backend Connection"}
        </button>

        {result && (
          <div
            className={`mt-6 rounded-xl border p-5 ${
              result.connected
                ? "border-emerald-200 bg-emerald-50"
                : "border-red-200 bg-red-50"
            }`}
          >
            <div className="flex items-center gap-2">
              {result.connected ? (
                <CheckCircle2 className="text-emerald-600" />
              ) : (
                <XCircle className="text-red-600" />
              )}

              <h3
                className={`font-semibold ${
                  result.connected ? "text-emerald-800" : "text-red-800"
                }`}
              >
                {result.connected
                  ? "Backend Connected Successfully"
                  : "Backend Connection Failed"}
              </h3>
            </div>

            {result.connected && (
              <pre className="mt-4 overflow-x-auto rounded-lg bg-white p-4 text-xs text-slate-700">
                {JSON.stringify(result.data, null, 2)}
              </pre>
            )}

            {!result.connected && (
              <p className="mt-3 text-sm text-red-700">
                Check whether the backend and ngrok tunnel are running,
                and whether FastAPI allows requests from your frontend origin.
                Open the browser console for more details.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
