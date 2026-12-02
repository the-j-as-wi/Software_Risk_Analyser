
import {
  ArrowRight,
  ShieldCheck,
  ShieldAlert,
  Activity,
  LockKeyhole,
  Code2,
  Boxes,
  ScanSearch,
  CheckCircle2,
  Zap,
  GitBranch,
  FileSearch,
  BarChart3,
} from "lucide-react";

import Navbar from "../components/layout/navbar";

const features = [
  {
    icon: ShieldCheck,
    title: "Dependency Security",
    description:
      "Identify vulnerable, outdated and risky dependencies before they become a problem.",
    color: "bg-blue-100 text-blue-600",
  },
  {
    icon: Code2,
    title: "Code Quality Analysis",
    description:
      "Discover code quality issues and potential security weaknesses in your project.",
    color: "bg-indigo-100 text-indigo-600",
  },
  {
    icon: Boxes,
    title: "Smart Stack Recommendations",
    description:
      "Find suitable frameworks, databases and technologies for your project.",
    color: "bg-sky-100 text-sky-600",
  },
];

const steps = [
  {
    number: "01",
    icon: GitBranch,
    title: "Connect Your Project",
    description:
      "Enter a public GitHub repository URL or upload your project files.",
  },
  {
    number: "02",
    icon: ScanSearch,
    title: "Analyze Everything",
    description:
      "Inspect dependencies, security vulnerabilities and code quality.",
  },
  {
    number: "03",
    icon: BarChart3,
    title: "Get Actionable Insights",
    description:
      "Explore risk scores, improvement suggestions and technology recommendations.",
  },
];

function SecurityPreview() {
  return (
    <div className="relative mx-auto w-full max-w-[540px]">

      {/* Decorative circles */}
      <div className="absolute -inset-8 rounded-full border border-blue-200/70" />
      <div className="absolute -inset-16 rounded-full border border-blue-100/80" />

      {/* Main dashboard */}
      <div className="glass animate-float relative z-10 rounded-[2rem] p-5 shadow-glass sm:p-7">

        <div className="mb-6 flex items-center justify-between">
          <div>
            <p className="text-xs font-medium text-slate-500">
              PROJECT OVERVIEW
            </p>
            <h3 className="mt-1 text-lg font-bold text-dark">
              Project Health
            </h3>
          </div>

          <div className="rounded-xl bg-blue-50 p-3 text-blue-600">
            <ShieldCheck size={24} />
          </div>
        </div>

        {/* Score */}
        <div className="flex flex-col items-center rounded-2xl bg-white/80 p-6 sm:flex-row sm:justify-between">

          <div>
            <p className="text-sm text-slate-500">
              Overall health score
            </p>

            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-5xl font-extrabold tracking-tight text-dark">
                92
              </span>
              <span className="text-lg text-slate-400">
                /100
              </span>
            </div>

            <span className="mt-2 inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-600">
              <Activity size={13} />
              Healthy status
            </span>
          </div>

          <div className="relative mt-5 flex h-32 w-32 items-center justify-center sm:mt-0">
            <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
              <circle
                cx="60"
                cy="60"
                r="48"
                stroke="#E8EEF8"
                strokeWidth="11"
                fill="none"
              />
              <circle
                cx="60"
                cy="60"
                r="48"
                stroke="#2563EB"
                strokeWidth="11"
                fill="none"
                strokeDasharray="301.6"
                strokeDashoffset="24.1"
                strokeLinecap="round"
              />
            </svg>

            <span className="absolute text-xl font-bold text-dark">
              92%
            </span>
          </div>
        </div>

        {/* Findings */}
        <div className="mt-5">
          <div className="mb-3 flex items-center justify-between">
            <h4 className="font-bold text-dark">
              Security overview
            </h4>
            <span className="text-xs text-slate-400">
              Sample data
            </span>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl bg-white/80 p-4">
              <div className="flex items-center justify-between">
                <Boxes size={20} className="text-blue-600" />
                <span className="text-xs text-emerald-600">
                  Healthy
                </span>
              </div>
              <p className="mt-3 text-2xl font-bold text-dark">
                48
              </p>
              <p className="text-xs text-slate-500">
                Dependencies
              </p>
            </div>

            <div className="rounded-2xl bg-white/80 p-4">
              <div className="flex items-center justify-between">
                <ShieldAlert size={20} className="text-amber-500" />
                <span className="text-xs text-amber-600">
                  Review
                </span>
              </div>
              <p className="mt-3 text-2xl font-bold text-dark">
                03
              </p>
              <p className="text-xs text-slate-500">
                Vulnerabilities
              </p>
            </div>
          </div>
        </div>

        {/* Scan status */}
        <div className="mt-4 flex items-center gap-3 rounded-2xl bg-blue-50/80 p-4">
          <div className="rounded-xl bg-white p-2 text-blue-600">
            <LockKeyhole size={20} />
          </div>

          <div>
            <p className="text-sm font-semibold text-dark">
              Security scan completed
            </p>
            <p className="text-xs text-slate-500">
              Your project analysis is ready
            </p>
          </div>

          <CheckCircle2 className="ml-auto text-emerald-500" size={21} />
        </div>
      </div>

      {/* Floating badge */}
      <div className="glass absolute -right-2 top-10 z-20 hidden items-center gap-3 rounded-2xl p-4 shadow-glass sm:flex">
        <div className="rounded-xl bg-emerald-100 p-2 text-emerald-600">
          <ShieldCheck size={21} />
        </div>
        <div>
          <p className="text-sm font-bold text-dark">
            Protected
          </p>
          <p className="text-xs text-slate-500">
            Security insights
          </p>
        </div>
      </div>

      {/* Floating badge */}
      <div className="glass absolute -bottom-7 -left-5 z-20 hidden items-center gap-3 rounded-2xl p-4 shadow-glass sm:flex">
        <div className="rounded-xl bg-blue-100 p-2 text-blue-600">
          <Zap size={21} />
        </div>
        <div>
          <p className="text-sm font-bold text-dark">
            Smart analysis
          </p>
          <p className="text-xs text-slate-500">
            Actionable recommendations
          </p>
        </div>
      </div>
    </div>
  );
}

function Landing() {
  return (
    <div className="overflow-hidden bg-background">

      <Navbar />

      {/* HERO SECTION */}
      <section
        id="home"
        className="hero-background relative flex min-h-screen items-center px-6 pb-24 pt-36 md:px-12 lg:px-20"
      >
        <div className="mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">

          {/* Left content */}
          <div className="relative z-10">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-white bg-white/80 px-5 py-3 shadow-sm">
              <span className="text-blue-600">
                <ShieldCheck size={20} />
              </span>
              <span className="text-sm font-semibold text-slate-700">
                Intelligent Software Security Platform
              </span>
            </div>

            <h1 className="max-w-2xl text-5xl font-extrabold leading-[1.08] tracking-tight text-dark sm:text-6xl lg:text-7xl">
              Build secure.
              <br />
              Analyze smarter.
              <br />
              <span className="text-brand-600">
                Stay ahead.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:text-lg">
              Understand your software health, detect vulnerable
              dependencies and discover better technology choices
              with StackGuard AI.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">

              <a
                href="#scanner"
                className="inline-flex items-center gap-3 rounded-full bg-dark px-8 py-4 font-semibold text-white shadow-xl transition duration-300 hover:-translate-y-1 hover:bg-brand-600"
              >
                Start Scanning
                <ArrowRight size={19} />
              </a>

              <a
                href="#features"
                className="inline-flex items-center gap-3 rounded-full border border-slate-300 bg-white/70 px-7 py-4 font-semibold text-dark transition hover:border-blue-400 hover:text-brand-600"
              >
                Explore Features
                <ArrowRight size={18} />
              </a>
            </div>

            <div className="mt-12 flex flex-wrap gap-6 text-sm text-slate-500">
              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-500" />
                Dependency analysis
              </span>

              <span className="flex items-center gap-2">
                <CheckCircle2 size={17} className="text-emerald-500" />
                Security insights
              </span>
            </div>
          </div>

          {/* Right illustration */}
          <div className="relative px-3 py-8 sm:px-8">
            <SecurityPreview />
          </div>
        </div>

        {/* Bottom scroll indicator */}
        <a
          href="#features"
          className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-3 text-sm text-slate-500 md:flex"
        >
          <span className="flex h-8 w-5 items-start justify-center rounded-full border border-slate-400 p-1">
            <span className="h-2 w-1 rounded-full bg-blue-600" />
          </span>
          Scroll to explore
        </a>
      </section>

      {/* FEATURE STRIP */}
      <section id="features" className="relative z-20 px-6 md:px-12">
        <div className="glass mx-auto grid max-w-7xl gap-6 rounded-[2rem] p-7 md:grid-cols-3 md:gap-0 md:p-9">

          {[
            {
              icon: ShieldCheck,
              title: "Security",
              subtitle: "Find software vulnerabilities",
            },
            {
              icon: Zap,
              title: "Intelligence",
              subtitle: "Discover better technologies",
            },
            {
              icon: Activity,
              title: "Reliability",
              subtitle: "Understand project health",
            },
          ].map((item, index) => (
            <div
              key={item.title}
              className={`flex items-center gap-5 ${
                index !== 0 ? "md:border-l md:border-slate-200 md:pl-8" : ""
              }`}
            >
              <item.icon
                size={37}
                className="shrink-0 text-blue-600"
              />
              <div>
                <h3 className="font-bold text-dark">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES */}
      <section className="px-6 py-28 md:px-12 lg:px-20">
        <div className="mx-auto max-w-7xl">

          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-brand-600">
              Platform capabilities
            </span>

            <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-dark sm:text-5xl">
              Everything your software needs to stay healthy.
            </h2>

            <p className="mt-5 leading-7 text-slate-500">
              One platform to inspect your project, understand its
              risks and make smarter technical decisions.
            </p>
          </div>

          <div className="mt-16 grid gap-7 md:grid-cols-3">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="group rounded-[2rem] border border-white bg-white/75 p-8 shadow-glass transition duration-300 hover:-translate-y-2 hover:shadow-blue"
              >
                <div className={`inline-flex rounded-2xl p-4 ${feature.color}`}>
                  <feature.icon size={29} />
                </div>

                <h3 className="mt-7 text-xl font-bold text-dark">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-500">
                  {feature.description}
                </p>

                <a
                  href="#scanner"
                  className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-brand-600"
                >
                  Explore feature
                  <ArrowRight
                    size={17}
                    className="transition group-hover:translate-x-1"
                  />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how-it-works"
        className="bg-white/70 px-6 py-28 md:px-12 lg:px-20"
      >
        <div className="mx-auto max-w-7xl">

          <div className="max-w-2xl">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-brand-600">
              Simple workflow
            </span>

            <h2 className="mt-5 text-4xl font-extrabold tracking-tight text-dark sm:text-5xl">
              From project to insights in three steps.
            </h2>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-3">
            {steps.map((step) => (
              <div key={step.number} className="relative">
                <div className="flex items-center justify-between">
                  <div className="rounded-2xl bg-blue-50 p-5 text-blue-600">
                    <step.icon size={31} />
                  </div>

                  <span className="text-5xl font-extrabold text-blue-100">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-7 text-xl font-bold text-dark">
                  {step.title}
                </h3>

                <p className="mt-4 leading-7 text-slate-500">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ABOUT / CTA */}
      <section
        id="about"
        className="px-6 py-28 md:px-12 lg:px-20"
      >
        <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-dark px-8 py-16 text-center sm:px-16">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-white/10 text-blue-300">
            <FileSearch size={32} />
          </div>

          <h2 className="mx-auto mt-7 max-w-3xl text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Ready to understand your software better?
          </h2>

          <p className="mx-auto mt-6 max-w-xl leading-7 text-slate-300">
            Start analyzing your project and discover opportunities
            to improve its security, quality and technology stack.
          </p>

          <a
            href="#scanner"
            className="mt-9 inline-flex items-center gap-3 rounded-full bg-white px-8 py-4 font-bold text-dark transition hover:bg-blue-100"
          >
            Get Started
            <ArrowRight size={19} />
          </a>
        </div>
      </section>

      {/* SCANNER PLACEHOLDER */}
      <section id="scanner" className="px-6 pb-20 text-center">
        <div className="glass mx-auto max-w-3xl rounded-3xl p-8">
          <ScanSearch className="mx-auto text-blue-600" size={36} />
          <h2 className="mt-4 text-2xl font-bold text-dark">
            Project scanner coming next
          </h2>
          <p className="mt-3 text-slate-500">
            We'll build the GitHub repository scanner and project
            upload interface in our next step.
          </p>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-slate-200 px-6 py-9 md:px-12">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
          <div className="flex items-center gap-2">
            <ShieldCheck className="text-blue-600" size={22} />
            <span className="font-extrabold text-dark">
              StackGuard AI
            </span>
          </div>

          <p className="text-center text-sm text-slate-500">
            Intelligent software analysis and technology recommendations.
          </p>

          <p className="text-sm text-slate-400">
            © 2026 StackGuard AI
          </p>
        </div>
      </footer>

    </div>
  );
}

export default Landing;
