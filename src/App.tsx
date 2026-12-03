import NewScan from "./pages/NewScan";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import BackendTest from "./pages/BackendTest";
import Settings from "./pages/Settings";
import Reports from "./pages/Reports";
import History from "./pages/History";
import AIExplanations from "./pages/AIExplanations";
import Recommendations from "./pages/Recommendations";
import ProjectInspector from "./pages/ProjectInspector";
import CodeQuality from "./pages/CodeQuality";
import Security from "./pages/Security";
import { useEffect } from "react";
import { checkBackendHealth } from "./services/healthService";
import { ScanProvider } from "./context/ScanContext";

import Dependencies from "./pages/Dependencies";
import Landing from "./pages/Landing";
import Dashboard from "./pages/Dashboard";
import MainLayout from "./components/layout/MainLayout";

function ComingSoon({ title }: { title: string }) {
  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <h2 className="text-2xl font-bold text-slate-800">{title}</h2>
      <p className="mt-2 text-sm text-slate-500">
        This section is under development.
      </p>
    </div>
  );
}

function App() {
  useEffect(() => {
  checkBackendHealth()
    .then((data) => console.log("Backend connected:", data))
    .catch((error) => console.error("Backend connection failed:", error));
}, []);
  return (
    <ScanProvider>
    <BrowserRouter>
      <Routes>
        {/* Landing page */}
        <Route path="/" element={<Landing />} />

        {/* Dashboard layout and its pages */}
        <Route element={<MainLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/scan" element={<NewScan />} />
          <Route path="/dependencies" element={<Dependencies />} />
          <Route path="/security" element={<Security />} />
          <Route path="/code-quality" element={<CodeQuality />} />
          <Route path="/project-inspector" element={<ProjectInspector />} />
          <Route path="/recommendations" element={<Recommendations />} />
          <Route path="/ai-explanations" element={<AIExplanations />} />
          <Route path="/history" element={<History />} />
          <Route path="/reports" element={<Reports />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/backend-test" element={<BackendTest />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </ScanProvider>
  );
}

export default App;