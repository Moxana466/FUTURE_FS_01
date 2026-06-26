import { useState } from "react";
import { portfolioData, Project } from "../portfolioData";
import { 
  Cpu, 
  CheckSquare, 
  Layout, 
  Activity, 
  ArrowUpRight, 
  Github, 
  X, 
  Layers, 
  Bookmark, 
  HelpCircle,
  Lightbulb
} from "lucide-react";

// Map string icon names from portfolioData to imported Lucide components safely
const iconMap: { [key: string]: any } = {
  Cpu: Cpu,
  CheckSquare: CheckSquare,
  Layout: Layout,
  Activity: Activity
};

export default function ProjectsShowcase() {
  const [filter, setFilter] = useState<'All' | 'Full-Stack' | 'Frontend' | 'Data & AI'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [modalTab, setModalTab] = useState<'overview' | 'features' | 'architecture'>('overview');

  const filteredProjects = filter === 'All' 
    ? portfolioData.projects 
    : portfolioData.projects.filter(p => p.category === filter);

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-12">
          <h2 className="text-xs font-mono font-bold tracking-widest text-brand-600 uppercase">
            REPRESENTATIVE WORKS
          </h2>
          <p className="text-3xl font-display font-bold text-slate-900 tracking-tight sm:text-4xl">
            My Built Projects
          </p>
          <div className="h-1.5 w-12 bg-brand-500 mx-auto rounded-full" />
        </div>

        {/* Filter Navigation buttons */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-12">
          {['All', 'Full-Stack', 'Frontend', 'Data & AI'].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat as any)}
              className={`px-4 py-2 rounded-full text-xs font-mono font-medium border transition-all cursor-pointer ${
                filter === cat
                  ? "bg-slate-950 text-white border-slate-950 shadow-md"
                  : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100 hover:text-slate-900"
              }`}
            >
              {cat.toUpperCase()}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {filteredProjects.map((project) => {
            const IconComponent = iconMap[project.iconName] || Cpu;
            return (
              <div
                key={project.id}
                onClick={() => {
                  setSelectedProject(project);
                  setModalTab('overview');
                }}
                className="group relative bg-slate-50 border border-slate-200 rounded-2xl p-6 hover:bg-white hover:border-brand-300 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="p-3 bg-brand-50 text-brand-600 rounded-xl group-hover:bg-brand-500 group-hover:text-white transition-colors">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <span className="inline-flex items-center text-[10px] font-mono font-semibold text-slate-400 border border-slate-200 rounded-full px-2.5 py-0.5 bg-white">
                      {project.category.toUpperCase()}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <h3 className="font-display font-bold text-lg text-slate-950 group-hover:text-brand-600 transition-colors flex items-center">
                      {project.title}
                      <ArrowUpRight className="h-4 w-4 ml-1.5 opacity-0 group-hover:opacity-100 transition-all text-brand-500 translate-y-1 group-hover:translate-y-0" />
                    </h3>
                    <p className="text-xs text-slate-500 font-sans line-clamp-2 leading-relaxed">
                      {project.description}
                    </p>
                  </div>
                </div>

                <div className="space-y-4 mt-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.tags.map((tag, tIdx) => (
                      <span key={tIdx} className="text-[10px] font-mono bg-white text-slate-600 px-2 py-0.5 rounded border border-slate-200/60">
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="text-xs font-mono font-semibold text-brand-600 group-hover:text-brand-700 flex items-center pt-2 border-t border-slate-200/50">
                    Explore Technical Details
                    <span className="text-xs ml-1 transition-all group-hover:translate-x-1">→</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Portfolio Showcase Bottom Banner */}
        <div className="mt-16 bg-slate-900 border border-slate-800 rounded-2xl p-6 sm:p-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h4 className="font-display font-bold text-white text-lg flex items-center justify-center md:justify-start gap-2">
              <Lightbulb className="h-5 w-5 text-amber-400" />
              Need a Custom Solution Built?
            </h4>
            <p className="text-slate-400 text-xs font-sans max-w-xl">
              I love tackling complex integration puzzles, writing pristine APIs, and engineering clean modular responsive panels. Let's build together.
            </p>
          </div>
          <a
            href="#contact"
            className="inline-flex items-center bg-white hover:bg-slate-100 text-slate-950 font-medium text-xs font-mono py-3 px-5 rounded-lg transition-all shrink-0 border border-transparent shadow"
          >
            DISPATCH BUSINESS INQUIRY
          </a>
        </div>

        {/* Detailed Case-Study Modal */}
        {selectedProject && (
          <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="relative bg-white rounded-2xl border border-slate-200 w-full max-w-2xl max-h-[90vh] overflow-hidden shadow-2xl flex flex-col">
              
              {/* Modal Header */}
              <div className="flex items-center justify-between px-6 py-4 bg-slate-50 border-b border-slate-100 shrink-0">
                <div className="flex items-center space-x-3">
                  <span className="p-1.5 bg-brand-100 rounded-lg text-brand-600">
                    {(() => {
                      const Icon = iconMap[selectedProject.iconName] || Cpu;
                      return <Icon className="h-5 w-5" />;
                    })()}
                  </span>
                  <div>
                    <h3 className="font-display font-bold text-slate-950 text-base">{selectedProject.title}</h3>
                    <p className="text-[10px] font-mono text-slate-400 uppercase">{selectedProject.category}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  className="p-1.5 rounded-lg hover:bg-slate-200 text-slate-400 hover:text-slate-700 transition-colors"
                  aria-label="Close modal"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Tabs Selector */}
              <div className="flex border-b border-slate-100 bg-white px-6 py-2 gap-4 shrink-0 text-xs font-mono">
                <button
                  onClick={() => setModalTab('overview')}
                  className={`py-2 border-b-2 font-semibold transition-all cursor-pointer ${
                    modalTab === 'overview'
                      ? "border-brand-500 text-brand-600"
                      : "border-transparent text-slate-400 hover:text-slate-800"
                  }`}
                >
                  OVERVIEW
                </button>
                <button
                  onClick={() => setModalTab('features')}
                  className={`py-2 border-b-2 font-semibold transition-all cursor-pointer ${
                    modalTab === 'features'
                      ? "border-brand-500 text-brand-600"
                      : "border-transparent text-slate-400 hover:text-slate-800"
                  }`}
                >
                  KEY FEATURES
                </button>
                <button
                  onClick={() => setModalTab('architecture')}
                  className={`py-2 border-b-2 font-semibold transition-all cursor-pointer ${
                    modalTab === 'architecture'
                      ? "border-brand-500 text-brand-600"
                      : "border-transparent text-slate-400 hover:text-slate-800"
                  }`}
                >
                  TECH MOCKS
                </button>
              </div>

              {/* Modal Content Scrollable Container */}
              <div className="p-6 overflow-y-auto space-y-6">
                
                {modalTab === 'overview' && (
                  <div className="space-y-4">
                    <p className="text-sm text-slate-600 leading-relaxed font-sans">
                      {selectedProject.longDescription}
                    </p>
                    
                    <div className="space-y-2">
                      <h4 className="text-xs font-mono font-bold text-slate-400">TECHNOLOGY STACK</h4>
                      <div className="flex flex-wrap gap-2">
                        {selectedProject.tags.map((tag, tIdx) => (
                          <span key={tIdx} className="text-[11px] font-mono bg-slate-50 border border-slate-200 text-slate-700 px-2.5 py-1 rounded-md">
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {modalTab === 'features' && (
                  <div className="space-y-4">
                    <h4 className="text-xs font-mono font-bold text-slate-400">IMPLEMETATION CORE</h4>
                    <ul className="space-y-3">
                      {selectedProject.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-3">
                          <Bookmark className="h-4 w-4 text-brand-500 shrink-0 mt-0.5" />
                          <span className="text-xs text-slate-700 font-sans leading-relaxed">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {modalTab === 'architecture' && (
                  <div className="space-y-4">
                    <div className="p-4 bg-slate-950 text-emerald-400 rounded-xl font-mono text-xs space-y-1.5 border border-slate-800 overflow-x-auto">
                      <p className="text-slate-500 flex items-center gap-1">
                        <Layers className="h-3 w-3" />
                        SYSTEM_TOPOLOGY_MOCK // {selectedProject.id.toUpperCase()}
                      </p>
                      <p className="text-white mt-2">┌──────────────────────────────────────────────────┐</p>
                      <p className="text-white">│  Vite/React Client  ──[REST API/JSON Payload]──&gt; │</p>
                      <p className="text-white">│                         │                        │</p>
                      <p className="text-white">│                         ▼                        │</p>
                      <p className="text-white">│               Express API Controller             │</p>
                      <p className="text-white">│                         │                        │</p>
                      <p className="text-white">│             ┌───────────┴───────────┐            │</p>
                      <p className="text-white">│             ▼                       ▼            │</p>
                      <p className="text-white">│    File/Local SQLite       Google GenAI Server   │</p>
                      <p className="text-white">│      (Persistence)         (gemini-3.5-flash)    │</p>
                      <p className="text-white">└──────────────────────────────────────────────────┘</p>
                    </div>
                    <p className="text-[11px] text-slate-500 font-sans leading-relaxed flex items-start gap-1">
                      <HelpCircle className="h-3.5 w-3.5 text-slate-400 shrink-0 mt-0.5" />
                      Every system is designed adhering strictly to modular RESTful principles with structured request validation schemas, ensuring complete testability in isolation.
                    </p>
                  </div>
                )}

              </div>

              {/* Modal Footer */}
              <div className="px-6 py-4 bg-slate-50 border-t border-slate-100 flex flex-col sm:flex-row justify-between items-center gap-3 shrink-0">
                <span className="text-[10px] font-mono text-slate-400">
                  DEVELOPER LICENSE: APACHE-2.0
                </span>
                <div className="flex space-x-2 w-full sm:w-auto">
                  <a
                    href="https://github.com"
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 sm:flex-none inline-flex items-center justify-center bg-slate-900 hover:bg-slate-800 text-white font-mono text-xs py-2 px-4 rounded-lg transition-colors gap-1.5 cursor-pointer"
                  >
                    <Github className="h-3.5 w-3.5" />
                    REPOSITORY
                  </a>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="flex-1 sm:flex-none inline-flex items-center justify-center bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 font-mono text-xs py-2 px-4 rounded-lg transition-colors cursor-pointer"
                  >
                    CLOSE WINDOW
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}

      </div>
    </section>
  );
}
