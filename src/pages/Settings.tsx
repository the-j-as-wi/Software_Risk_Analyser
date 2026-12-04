
import { useState } from "react";
import {
  User,
  Bell,
  Shield,
  ScanSearch,
  Palette,
  Save,
  Mail,
  Lock,
  Globe,
  CheckCircle2,
} from "lucide-react";

export default function Settings() {
  const [activeTab, setActiveTab] = useState("profile");
  const [saved, setSaved] = useState(false);

  const [profile, setProfile] = useState({
    name: "Chiranth",
    email: "",
    role: "Project Analyst",
  });

  const [preferences, setPreferences] = useState({
    emailNotifications: true,
    scanCompleted: true,
    vulnerabilityAlerts: true,
    weeklySummary: false,
    autoScan: false,
    includeDevDependencies: true,
    darkMode: false,
  });

  const [scanSettings, setScanSettings] = useState({
    severityThreshold: "Medium",
    scanDepth: "Standard",
    maxDependencies: "500",
  });

  const tabs = [
    { id: "profile", label: "Profile", icon: User },
    { id: "notifications", label: "Notifications", icon: Bell },
    { id: "scanning", label: "Scan Preferences", icon: ScanSearch },
    { id: "security", label: "Security", icon: Shield },
    { id: "appearance", label: "Appearance", icon: Palette },
  ];

  const togglePreference = (key: keyof typeof preferences) => {
    setPreferences((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
    setSaved(false);
  };

  const handleSave = () => {
    setSaved(true);
  };

  const Toggle = ({
    enabled,
    onChange,
  }: {
    enabled: boolean;
    onChange: () => void;
  }) => (
    <button
      type="button"
      role="switch"
      aria-checked={enabled}
      onClick={onChange}
      className={`relative h-6 w-11 rounded-full transition ${
        enabled ? "bg-blue-600" : "bg-slate-300"
      }`}
    >
      <span
        className={`absolute top-1 h-4 w-4 rounded-full bg-white shadow transition-all ${
          enabled ? "left-6" : "left-1"
        }`}
      />
    </button>
  );

  const PreferenceRow = ({
    title,
    description,
    enabled,
    onChange,
  }: {
    title: string;
    description: string;
    enabled: boolean;
    onChange: () => void;
  }) => (
    <div className="flex items-center justify-between gap-4 py-4">
      <div>
        <h4 className="text-sm font-semibold text-slate-800">{title}</h4>
        <p className="mt-1 text-xs text-slate-500">{description}</p>
      </div>
      <Toggle enabled={enabled} onChange={onChange} />
    </div>
  );

  const inputClass =
    "mt-2 w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-700 outline-none transition focus:border-blue-400 focus:ring-4 focus:ring-blue-50";

  return (
    <div className="space-y-6 pb-10">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="text-sm font-medium text-blue-600">Preferences</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-900">
            Settings
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage your account and customize StackGuard AI.
          </p>
        </div>

        <button
          onClick={handleSave}
          className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition hover:bg-blue-700"
        >
          {saved ? <CheckCircle2 size={17} /> : <Save size={17} />}
          {saved ? "Saved successfully" : "Save Changes"}
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-4">
        <div className="h-fit rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
          <p className="px-3 py-3 text-xs font-bold uppercase tracking-wider text-slate-400">
            General Settings
          </p>

          <div className="space-y-1">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;

              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left text-sm font-medium transition ${
                    isActive
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  <Icon size={18} />
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-7 lg:col-span-3">
          {activeTab === "profile" && (
            <div>
              <div className="mb-7">
                <h2 className="text-lg font-bold text-slate-900">
                  Profile Information
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Update your personal account information.
                </p>
              </div>

              <div className="mb-7 flex items-center gap-4 rounded-xl bg-slate-50 p-4">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-100 text-xl font-bold text-blue-700">
                  {profile.name.trim().charAt(0).toUpperCase() || "C"}
                </div>
                <div>
                  <h3 className="font-semibold text-slate-800">
                    {profile.name || "Chiranth"}
                  </h3>
                  <p className="text-sm text-slate-500">{profile.role}</p>
                  <p className="mt-1 text-xs text-blue-600">
                    Profile preview
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-700">
                    Full Name
                  </label>
                  <input
                    value={profile.name}
                    onChange={(e) => {
                      setProfile({ ...profile, name: e.target.value });
                      setSaved(false);
                    }}
                    className={inputClass}
                    placeholder="Enter your name"
                  />
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    value={profile.email}
                    onChange={(e) => {
                      setProfile({ ...profile, email: e.target.value });
                      setSaved(false);
                    }}
                    className={inputClass}
                    placeholder="Enter your email"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Role
                  </label>
                  <select
                    value={profile.role}
                    onChange={(e) => {
                      setProfile({ ...profile, role: e.target.value });
                      setSaved(false);
                    }}
                    className={inputClass}
                  >
                    <option>Project Analyst</option>
                    <option>Developer</option>
                    <option>Security Engineer</option>
                    <option>Project Manager</option>
                    <option>Student</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div className="mt-7 rounded-xl border border-blue-100 bg-blue-50 p-4">
                <div className="flex gap-3">
                  <Mail className="mt-0.5 text-blue-600" size={19} />
                  <div>
                    <h4 className="text-sm font-semibold text-blue-900">
                      Account information
                    </h4>
                    <p className="mt-1 text-xs leading-5 text-blue-700">
                      Profile details are currently managed locally in the
                      frontend. Backend account synchronization can be added
                      when authentication is connected.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === "notifications" && (
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Notification Preferences
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Choose which updates you want to receive.
              </p>

              <div className="mt-6 divide-y divide-slate-100">
                <PreferenceRow
                  title="Email Notifications"
                  description="Receive important updates through email."
                  enabled={preferences.emailNotifications}
                  onChange={() => togglePreference("emailNotifications")}
                />
                <PreferenceRow
                  title="Scan Completion Alerts"
                  description="Get notified when a project scan finishes."
                  enabled={preferences.scanCompleted}
                  onChange={() => togglePreference("scanCompleted")}
                />
                <PreferenceRow
                  title="Vulnerability Alerts"
                  description="Receive alerts when security issues are detected."
                  enabled={preferences.vulnerabilityAlerts}
                  onChange={() => togglePreference("vulnerabilityAlerts")}
                />
                <PreferenceRow
                  title="Weekly Summary"
                  description="Receive a weekly summary of your project health."
                  enabled={preferences.weeklySummary}
                  onChange={() => togglePreference("weeklySummary")}
                />
              </div>
            </div>
          )}

          {activeTab === "scanning" && (
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Scan Preferences
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Configure how StackGuard AI should analyze projects.
              </p>

              <div className="mt-6 divide-y divide-slate-100">
                <PreferenceRow
                  title="Automatic Scanning"
                  description="Automatically scan projects when new versions are detected."
                  enabled={preferences.autoScan}
                  onChange={() => togglePreference("autoScan")}
                />
                <PreferenceRow
                  title="Include Development Dependencies"
                  description="Include development packages in dependency analysis."
                  enabled={preferences.includeDevDependencies}
                  onChange={() => togglePreference("includeDevDependencies")}
                />
              </div>

              <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label className="text-sm font-semibold text-slate-700">
                    Minimum Alert Severity
                  </label>
                  <select
                    value={scanSettings.severityThreshold}
                    onChange={(e) => {
                      setScanSettings({
                        ...scanSettings,
                        severityThreshold: e.target.value,
                      });
                      setSaved(false);
                    }}
                    className={inputClass}
                  >
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Critical</option>
                  </select>
                </div>

                <div>
                  <label className="text-sm font-semibold text-slate-700">
                    Scan Depth
                  </label>
                  <select
                    value={scanSettings.scanDepth}
                    onChange={(e) => {
                      setScanSettings({
                        ...scanSettings,
                        scanDepth: e.target.value,
                      });
                      setSaved(false);
                    }}
                    className={inputClass}
                  >
                    <option>Basic</option>
                    <option>Standard</option>
                    <option>Deep</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="text-sm font-semibold text-slate-700">
                    Maximum Dependencies to Analyze
                  </label>
                  <input
                    type="number"
                    min="1"
                    value={scanSettings.maxDependencies}
                    onChange={(e) => {
                      setScanSettings({
                        ...scanSettings,
                        maxDependencies: e.target.value,
                      });
                      setSaved(false);
                    }}
                    className={inputClass}
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === "security" && (
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Security Settings
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Manage account security preferences.
              </p>

              <div className="mt-6 space-y-4">
                <div className="flex items-center gap-4 rounded-xl border border-slate-200 p-4">
                  <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
                    <Lock size={21} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-slate-800">
                      Password Management
                    </h4>
                    <p className="mt-1 text-xs text-slate-500">
                      Password updates will be available after authentication
                      is connected.
                    </p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
                    Coming soon
                  </span>
                </div>

                <div className="flex items-center gap-4 rounded-xl border border-slate-200 p-4">
                  <div className="rounded-xl bg-emerald-50 p-3 text-emerald-600">
                    <Shield size={21} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-slate-800">
                      Security Monitoring
                    </h4>
                    <p className="mt-1 text-xs text-slate-500">
                      StackGuard AI checks dependencies for known security
                      vulnerabilities during supported scans.
                    </p>
                  </div>
                  <CheckCircle2 className="text-emerald-500" size={20} />
                </div>

                <div className="flex items-center gap-4 rounded-xl border border-slate-200 p-4">
                  <div className="rounded-xl bg-purple-50 p-3 text-purple-600">
                    <Globe size={21} />
                  </div>
                  <div className="flex-1">
                    <h4 className="text-sm font-semibold text-slate-800">
                      Session Management
                    </h4>
                    <p className="mt-1 text-xs text-slate-500">
                      Active session controls will be added with backend
                      authentication.
                    </p>
                  </div>
                  <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-500">
                    Coming soon
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === "appearance" && (
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                Appearance
              </h2>
              <p className="mt-1 text-sm text-slate-500">
                Customize how the application looks.
              </p>

              <div className="mt-6">
                <PreferenceRow
                  title="Dark Mode"
                  description="Enable a darker interface across the application."
                  enabled={preferences.darkMode}
                  onChange={() => togglePreference("darkMode")}
                />
              </div>

              <div className="mt-5 rounded-xl border border-blue-100 bg-blue-50 p-4">
                <div className="flex gap-3">
                  <Palette className="mt-0.5 text-blue-600" size={20} />
                  <div>
                    <h4 className="text-sm font-semibold text-blue-900">
                      Theme preview
                    </h4>
                    <p className="mt-1 text-xs leading-5 text-blue-700">
                      The theme preference is interactive, but applying a
                      global dark theme will be implemented during UI
                      refinement.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          )}

          <div className="mt-8 flex flex-col justify-between gap-3 border-t border-slate-100 pt-6 sm:flex-row sm:items-center">
            <p className="text-xs text-slate-400">
              Changes are currently stored in this page's frontend state only.
            </p>
            <button
              onClick={handleSave}
              className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
            >
              {saved ? <CheckCircle2 size={17} /> : <Save size={17} />}
              {saved ? "Saved" : "Save Settings"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
