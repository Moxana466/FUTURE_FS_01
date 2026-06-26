import { useEffect, useState } from "react";
import { ArrowRight, Code, Terminal, Play, Cpu, Sparkles, Download, Mail } from "lucide-react";

export default function Hero() {
  const [terminalLine, setTerminalLine] = useState<string[]>([]);
  const [typedMessage, setTypedMessage] = useState("");

  const fullMessage = "npx init mohana-vicharapu-core --version=latest";

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullMessage.length) {
        setTypedMessage((prev) => prev + fullMessage.charAt(index));
        index++;
      } else {
        clearInterval(interval);
        // Stagger terminal printouts after typing completes
        setTimeout(() => {
          setTerminalLine((prev) => [...prev, "✓ Resolving dependencies... [Done]"]);
        }, 300);
        setTimeout(() => {
          setTerminalLine((prev) => [...prev, "✓ Fetching credentials... B.Tech CSE @ Siddharth Institute"]);
        }, 700);
        setTimeout(() => {
          setTerminalLine((prev) => [...prev, "✓ Bootstrapping skills: [React, Tailwind CSS, Python, Flask, SQL, DevOps]"]);
        }, 1100);
        setTimeout(() => {
          setTerminalLine((prev) => [...prev, "🚀 Mohana Vicharapu is active and ready for software engineering internships!"]);
        }, 1500);
      }
    }, 45);

    return () => clearInterval(interval);
  }, []);

  return (
    <section
      id="home"
      className="relative min-h-screen bg-slate-950 text-white pt-24 pb-16 flex items-center overflow-hidden"
    >
      {/* Background ambient glows */}
      <div className="absolute top-1/4 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[35rem] h-[35rem] bg-brand-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 translate-x-1/2 translate-y-1/2 w-[30rem] h-[30rem] bg-emerald-500/5 rounded-full blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        {/* Left Column: Headline and Bio */}
        <div className="lg:col-span-7 space-y-8">
          <div className="inline-flex items-center space-x-2 bg-slate-900 border border-slate-800 rounded-full py-1.5 px-4">
            <Sparkles className="h-4 w-4 text-brand-300 animate-pulse" />
            <span className="text-xs font-mono font-medium text-brand-300">
              OPEN FOR INTERNSHIP OPPORTUNITIES
            </span>
          </div>

          <div className="space-y-4">
            <h1 className="text-5xl sm:text-6xl font-display font-bold tracking-tight text-white leading-none">
              Hi, I'm <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-300 via-brand-400 to-emerald-300">Mohana Vicharapu</span>
            </h1>
            <p className="text-lg sm:text-xl font-mono text-slate-300 font-medium">
              Computer Science Engineering Student | Aspiring Software Engineer | Full-Stack & DevOps Enthusiast
            </p>
          </div>

          <p className="text-base sm:text-lg text-slate-400 leading-relaxed max-w-xl">
            Building scalable web applications, exploring AI-powered solutions, and continuously learning modern software engineering technologies.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#projects"
              className="inline-flex items-center justify-center bg-brand-500 hover:bg-brand-600 text-white font-medium text-sm py-3 px-6 rounded-xl transition-all shadow-lg hover:shadow-brand-500/20 gap-2 font-display cursor-pointer"
            >
              View Projects
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center justify-center bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 font-medium text-sm py-3 px-6 rounded-xl transition-all gap-2 font-mono cursor-pointer"
            >
              <Mail className="h-4 w-4 text-slate-500" />
              Contact Me
            </a>
            <a
              href="https://learn.microsoft.com/en-us/users/mohanavicharapu-5147/credentials/certification/azure-ai-fundamentals?tab=credentials-tab"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center bg-emerald-600 hover:bg-emerald-700 text-white font-medium text-sm py-3 px-6 rounded-xl transition-all shadow-lg hover:shadow-emerald-600/20 gap-2 font-display cursor-pointer"
            >
              <Download className="h-4 w-4" />
              Download Resume
            </a>
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-6 border-t border-slate-900">
            <div>
              <p className="text-slate-500 text-xs font-mono">COLLEGE</p>
              <p className="text-white text-sm font-semibold font-display">Siddharth Inst. of Eng. & Tech.</p>
            </div>
            <div>
              <p className="text-slate-500 text-xs font-mono">EDUCATION</p>
              <p className="text-white text-sm font-semibold font-display">B.Tech CSE (Grad 2028)</p>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <p className="text-slate-500 text-xs font-mono">SPECIALTY</p>
              <p className="text-white text-sm font-semibold font-display">React / Python / DevOps</p>
            </div>
          </div>
        </div>

        {/* Right Column: High-Fidelity Interactive IDE Mockup */}
        <div className="lg:col-span-5">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl relative">
            {/* Terminal Header */}
            <div className="flex items-center justify-between px-4 py-3 bg-slate-950/80 border-b border-slate-800">
              <div className="flex space-x-2">
                <span className="w-3 h-3 bg-rose-500 rounded-full inline-block" />
                <span className="w-3 h-3 bg-amber-500 rounded-full inline-block" />
                <span className="w-3 h-3 bg-emerald-500 rounded-full inline-block" />
              </div>
              <span className="text-[11px] font-mono text-slate-500 flex items-center gap-1.5">
                <Cpu className="h-3 w-3 text-slate-500" />
                mohana-bash-terminal (v1.0.0)
              </span>
              <Play className="h-3 w-3 text-emerald-400 opacity-60" />
            </div>

            {/* Terminal Content Area */}
            <div className="p-5 font-mono text-xs space-y-3 min-h-[16rem]">
              <div className="flex items-center space-x-1.5 text-slate-400">
                <span className="text-brand-400">user@mohana-dev</span>
                <span>:</span>
                <span className="text-emerald-400">~</span>
                <span className="text-slate-300">$</span>
                <span className="text-white font-medium">{typedMessage}</span>
                <span className="w-2 h-4 bg-white animate-pulse inline-block" />
              </div>

              {terminalLine.map((line, idx) => (
                <div
                  key={idx}
                  className={`transition-all duration-300 translate-y-0 opacity-100 ${
                    line.startsWith("🚀")
                      ? "text-brand-300 font-bold bg-brand-500/5 p-2 rounded border border-brand-500/10 mt-3"
                      : line.startsWith("✓ Initializing") || line.startsWith("✓ Bootstrapping")
                      ? "text-emerald-400 font-medium"
                      : "text-slate-400"
                  }`}
                >
                  {line}
                </div>
              ))}
            </div>

            {/* Micro footer detail */}
            <div className="px-4 py-2.5 bg-slate-950/40 border-t border-slate-800/80 flex items-center justify-between text-[10px] text-slate-500 font-mono">
              <span>UTF-8</span>
              <span>Port 3000 Active</span>
              <span className="flex items-center gap-1 text-emerald-400">
                <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping inline-block" />
                Node Server Online
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
