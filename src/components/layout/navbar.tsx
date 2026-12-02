
import { useState } from "react";
import {
  ArrowRight,
  Menu,
  X,
  ShieldCheck,
} from "lucide-react";

const navItems = [
  { label: "Home", href: "#home" },
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "About", href: "#about" },
];

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="fixed top-5 left-0 z-50 w-full px-5 md:px-10">
      <nav className="glass mx-auto flex max-w-7xl items-center justify-between rounded-full px-5 py-3 md:px-8">

        {/* Logo */}
        <a
          href="#home"
          className="flex items-center gap-2"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
            <ShieldCheck size={23} />
          </div>

          <span className="text-xl font-extrabold tracking-tight text-dark">
            StackGuard<span className="text-brand-600"> AI</span>
          </span>
        </a>

        {/* Desktop navigation */}
        <div className="hidden items-center gap-9 md:flex">
          {navItems.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              className={`relative py-2 text-sm font-medium transition ${
                index === 0
                  ? "text-brand-600 after:absolute after:bottom-0 after:left-0 after:h-0.5 after:w-full after:bg-brand-600"
                  : "text-slate-700 hover:text-brand-600"
              }`}
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop button */}
        <a
          href="#scanner"
          className="hidden items-center gap-2 rounded-full bg-dark px-6 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 md:flex"
        >
          Get Started
          <ArrowRight size={17} />
        </a>

        {/* Mobile menu button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-full p-2 text-dark md:hidden"
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobile navigation */}
      {menuOpen && (
        <div className="glass mx-5 mt-3 rounded-3xl p-5 md:hidden">
          <div className="flex flex-col gap-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="font-medium text-dark hover:text-brand-600"
              >
                {item.label}
              </a>
            ))}

            <a
              href="#scanner"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-center gap-2 rounded-full bg-dark px-5 py-3 text-white"
            >
              Get Started
              <ArrowRight size={17} />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
