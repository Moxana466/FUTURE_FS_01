import { useState, useEffect } from "react";
import { Terminal, Menu, X, CheckCircle, Wifi } from "lucide-react";

interface NavbarProps {
  activeSection: string;
}

export default function Navbar({ activeSection }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [serverStatus, setServerStatus] = useState<"connecting" | "online" | "offline">("connecting");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);

    // Ping the backend to check active full-stack server state
    fetch("/api/contact/messages")
      .then((res) => {
        if (res.ok) setServerStatus("online");
        else setServerStatus("offline");
      })
      .catch(() => setServerStatus("offline"));

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#home", id: "home" },
    { label: "About & Resume", href: "#about", id: "about" },
    { label: "Projects", href: "#projects", id: "projects" },
    { label: "Career AI", href: "#ai-chat", id: "ai-chat" },
    { label: "Guestbook & Contact", href: "#contact", id: "contact" },
  ];

  return (
    <nav
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-slate-950/90 backdrop-blur-md border-b border-slate-800 py-3 shadow-lg"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-14">
          {/* Logo & Branding */}
          <a
            href="#home"
            className="flex items-center space-x-2.5 font-display text-lg tracking-wider font-semibold text-white group"
          >
            <div className="p-1.5 rounded-lg bg-brand-500 text-white group-hover:bg-brand-400 transition-colors">
              <Terminal className="h-5 w-5" />
            </div>
            <span className="font-mono text-sm tracking-tight text-slate-400 group-hover:text-white transition-colors">
              MOHANA_V // <span className="text-white font-semibold font-display">PORTFOLIO</span>
            </span>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden md:flex items-center space-x-1">
            {navItems.map((item) => (
              <a
                key={item.id}
                href={item.href}
                className={`px-4 py-2 rounded-full text-xs font-medium font-mono transition-all duration-200 ${
                  activeSection === item.id
                    ? "bg-brand-500/10 text-brand-300 border border-brand-500/20"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/40"
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>

          {/* Server Status Telemetry */}
          <div className="hidden lg:flex items-center space-x-2 bg-slate-900 border border-slate-800 rounded-full py-1 px-3 text-[10px] font-mono">
            <Wifi className={`h-3 w-3 ${serverStatus === "online" ? "text-emerald-400 animate-pulse" : "text-amber-400"}`} />
            <span className="text-slate-400">STATUS:</span>
            <span className={serverStatus === "online" ? "text-emerald-400 font-semibold" : "text-amber-400 font-semibold"}>
              {serverStatus.toUpperCase()}
            </span>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 focus:outline-none"
              aria-label="Toggle menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-950 border-b border-slate-800 px-4 pt-2 pb-4 space-y-1">
          {navItems.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setIsMobileMenuOpen(false)}
              className={`block px-3 py-2.5 rounded-lg text-sm font-medium ${
                activeSection === item.id
                  ? "bg-brand-500/10 text-brand-300 border border-brand-500/10"
                  : "text-slate-400 hover:text-white hover:bg-slate-800/40"
              }`}
            >
              {item.label}
            </a>
          ))}
          <div className="pt-3 border-t border-slate-800 flex items-center space-x-2 text-xs text-slate-400 font-mono px-3">
            <CheckCircle className="h-4 w-4 text-emerald-400" />
            <span>Full-Stack Mode Connected</span>
          </div>
        </div>
      )}
    </nav>
  );
}
