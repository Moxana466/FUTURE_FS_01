import { useState } from "react";
import { portfolioData } from "../portfolioData";
import { 
  Code2, 
  Briefcase, 
  GraduationCap, 
  CheckCircle2, 
  Award, 
  Calendar, 
  ShieldCheck, 
  BookOpen, 
  Sparkles, 
  ExternalLink,
  Github
} from "lucide-react";

export default function AboutResume() {
  const [activeTab, setActiveTab] = useState<"skills" | "experience" | "education" | "certs">("skills");

  return (
    <section id="about" className="py-20 bg-slate-50 border-y border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-brand-600 uppercase">
            RESUME & CREDENTIALS
          </h2>
          <p className="text-3xl font-display font-bold text-slate-900 tracking-tight sm:text-4xl">
            Professional Story & Skills
          </p>
          <div className="h-1.5 w-12 bg-brand-500 mx-auto rounded-full" />
        </div>

        {/* Bio Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start mb-16">
          
          {/* Left Side: Profile Card & Achievements */}
          <div className="lg:col-span-4 space-y-8">
            {/* Main profile brief card */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
              <div className="flex items-center space-x-4">
                <div className="h-16 w-16 bg-brand-50 rounded-full flex items-center justify-center text-brand-600 font-display font-bold text-2xl border-2 border-brand-100">
                  MV
                </div>
                <div>
                  <h3 className="font-display font-bold text-lg text-slate-900">{portfolioData.name}</h3>
                  <p className="text-[11px] font-mono text-slate-500 leading-tight mt-1">Computer Science Engineering Student</p>
                </div>
              </div>
              
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-sans">
                {portfolioData.about}
              </p>

              <div className="space-y-3 pt-4 border-t border-slate-100 text-xs font-mono">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-[10px]">EMAIL</span>
                  <a href={`mailto:${portfolioData.email}`} className="text-brand-600 font-semibold hover:underline">
                    {portfolioData.email}
                  </a>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-[10px]">CONTACT</span>
                  <span className="text-slate-800 font-medium">{portfolioData.phone}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-[10px]">CURRENT YEAR</span>
                  <span className="text-slate-800 font-medium">Third Year (B.Tech)</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400 text-[10px]">AVAILABILITY</span>
                  <span className="text-emerald-600 font-bold bg-emerald-50 px-2 py-0.5 rounded border border-emerald-100">
                    OPEN FOR INTERNSHIP
                  </span>
                </div>
              </div>
            </div>

            {/* Achievements Sidebar Bento-Box */}
            <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-2">
                  <Sparkles className="h-4 w-4 text-brand-400" />
                  <h4 className="font-display font-bold text-sm tracking-wide">Key Achievements</h4>
                </div>
              </div>
              <div className="space-y-3.5">
                {portfolioData.achievements.map((ach, idx) => (
                  <div key={idx} className="flex gap-2.5 items-start text-xs">
                    <CheckCircle2 className="h-4.5 w-4.5 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-slate-300 leading-relaxed font-sans">{ach}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive GitHub Stats Segment */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-4">
              <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                <div className="flex items-center gap-2">
                  <Github className="h-4.5 w-4.5 text-slate-800" />
                  <h4 className="font-display font-bold text-slate-900 text-sm">GitHub Statistics</h4>
                </div>
                <a
                  href={portfolioData.github}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[10px] font-mono text-brand-600 flex items-center gap-0.5 hover:underline"
                >
                  moxana466 <ExternalLink className="h-3 w-3" />
                </a>
              </div>
              <div className="grid grid-cols-2 gap-3 font-mono text-center">
                <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                  <p className="text-slate-400 text-[9px] uppercase">Repositories</p>
                  <p className="text-xl font-bold text-slate-900 mt-1">10+</p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                  <p className="text-slate-400 text-[9px] uppercase">Commits (2025)</p>
                  <p className="text-xl font-bold text-slate-900 mt-1">240+</p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                  <p className="text-slate-400 text-[9px] uppercase">Pull Requests</p>
                  <p className="text-xl font-bold text-slate-900 mt-1">15+</p>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-100 rounded-xl">
                  <p className="text-slate-400 text-[9px] uppercase">Tech Explorer</p>
                  <p className="text-xs font-bold text-emerald-600 mt-2">Active Developer</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Side: Tabbed Panel Container */}
          <div className="lg:col-span-8 space-y-6">
            {/* Tabs control bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 border border-slate-200 bg-slate-100 rounded-xl p-1 gap-1">
              <button
                onClick={() => setActiveTab("skills")}
                className={`flex items-center justify-center py-2.5 rounded-lg text-[10px] sm:text-xs font-mono font-semibold transition-all cursor-pointer ${
                  activeTab === "skills"
                    ? "bg-white text-brand-900 shadow-sm border border-slate-200/80"
                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-200/55"
                }`}
              >
                <Code2 className="h-3.5 w-3.5 mr-1.5" />
                SKILLS
              </button>
              <button
                onClick={() => setActiveTab("experience")}
                className={`flex items-center justify-center py-2.5 rounded-lg text-[10px] sm:text-xs font-mono font-semibold transition-all cursor-pointer ${
                  activeTab === "experience"
                    ? "bg-white text-brand-900 shadow-sm border border-slate-200/80"
                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-200/55"
                }`}
              >
                <Briefcase className="h-3.5 w-3.5 mr-1.5" />
                PROJECT EXP
              </button>
              <button
                onClick={() => setActiveTab("education")}
                className={`flex items-center justify-center py-2.5 rounded-lg text-[10px] sm:text-xs font-mono font-semibold transition-all cursor-pointer ${
                  activeTab === "education"
                    ? "bg-white text-brand-900 shadow-sm border border-slate-200/80"
                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-200/55"
                }`}
              >
                <GraduationCap className="h-3.5 w-3.5 mr-1.5" />
                ACADEMICS
              </button>
              <button
                onClick={() => setActiveTab("certs")}
                className={`flex items-center justify-center py-2.5 rounded-lg text-[10px] sm:text-xs font-mono font-semibold transition-all cursor-pointer ${
                  activeTab === "certs"
                    ? "bg-white text-brand-900 shadow-sm border border-slate-200/80"
                    : "text-slate-500 hover:text-slate-900 hover:bg-slate-200/55"
                }`}
              >
                <Award className="h-3.5 w-3.5 mr-1.5" />
                CERTS
              </button>
            </div>

            {/* Display Container */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm min-h-[25rem]">
              
              {/* Tab 1: Skills Inventory */}
              {activeTab === "skills" && (
                <div className="space-y-8">
                  <div className="flex items-center space-x-2 text-slate-800 border-b border-slate-100 pb-3">
                    <Award className="h-5 w-5 text-brand-500" />
                    <h4 className="font-display font-semibold text-sm tracking-wide uppercase">Core Technologies & Proficiencies</h4>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {portfolioData.skills.map((category, idx) => (
                      <div key={idx} className="space-y-4">
                        <h5 className="text-[10px] font-mono font-bold text-brand-700 tracking-wider bg-brand-50 border border-brand-100 py-1 px-3 rounded-md inline-block">
                          {category.category.toUpperCase()}
                        </h5>
                        <div className="space-y-3">
                          {category.skills.map((skill, sIdx) => (
                            <div key={sIdx} className="space-y-1.5">
                              <div className="flex justify-between text-xs font-sans">
                                <span className="text-slate-700 font-medium flex items-center gap-1.5">
                                  <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500 inline-block" />
                                  {skill.name}
                                </span>
                                <span className="font-mono text-slate-400">{skill.level}%</span>
                              </div>
                              <div className="w-full bg-slate-100 rounded-full h-1.5 overflow-hidden">
                                <div
                                  className="bg-brand-500 h-1.5 rounded-full transition-all duration-1000 ease-out"
                                  style={{ width: `${skill.level}%` }}
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 2: Project Experience */}
              {activeTab === "experience" && (
                <div className="space-y-8">
                  <div className="flex items-center space-x-2 text-slate-800 border-b border-slate-100 pb-3">
                    <Briefcase className="h-5 w-5 text-brand-500" />
                    <h4 className="font-display font-semibold text-sm tracking-wide uppercase">Project Experience Timeline</h4>
                  </div>
                  <div className="space-y-6 relative border-l-2 border-slate-200 pl-4 sm:pl-6 ml-3">
                    {portfolioData.experiences.map((exp, idx) => (
                      <div key={idx} className="relative space-y-2">
                        {/* Timeline dot */}
                        <div className="absolute -left-[29px] sm:-left-[37px] top-1 w-4 h-4 rounded-full bg-brand-500 border-2 border-white flex items-center justify-center shadow-sm" />
                        
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                          <h5 className="font-display font-bold text-slate-950 text-base">{exp.role}</h5>
                          <span className="inline-flex items-center text-[10px] font-mono text-brand-600 font-semibold bg-brand-50 border border-brand-100 rounded-full py-0.5 px-2 w-fit">
                            <Calendar className="h-3 w-3 mr-1" />
                            {exp.period}
                          </span>
                        </div>
                        <p className="text-xs font-mono font-medium text-slate-500">{exp.company}</p>
                        
                        <ul className="list-disc pl-5 text-xs text-slate-600 space-y-1.5 font-sans pt-1">
                          {exp.description.map((bullet, bIdx) => (
                            <li key={bIdx}>{bullet}</li>
                          ))}
                        </ul>

                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {exp.skills.map((tag, tIdx) => (
                            <span key={tIdx} className="text-[10px] font-mono bg-slate-100 text-slate-600 px-2 py-0.5 rounded border border-slate-200/50">
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 3: Academic Foundations */}
              {activeTab === "education" && (
                <div className="space-y-8">
                  <div className="flex items-center space-x-2 text-slate-800 border-b border-slate-100 pb-3">
                    <GraduationCap className="h-5 w-5 text-brand-500" />
                    <h4 className="font-display font-semibold text-sm tracking-wide uppercase">Academic Foundations</h4>
                  </div>
                  <div className="space-y-6">
                    {portfolioData.education.map((edu, idx) => (
                      <div key={idx} className="space-y-2.5">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                          <h5 className="font-display font-bold text-slate-900 text-base">{edu.degree}</h5>
                          <span className="inline-flex items-center text-[10px] font-mono text-emerald-600 font-bold bg-emerald-50 border border-emerald-100 rounded-full py-0.5 px-2.5 w-fit">
                            {edu.period}
                          </span>
                        </div>
                        <p className="text-xs font-mono font-medium text-slate-500">{edu.school}</p>
                        <p className="text-xs text-slate-600 leading-relaxed font-sans">{edu.details}</p>
                        
                        <div className="pt-4">
                          <h6 className="text-[10px] font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5 mb-2">
                            <BookOpen className="h-3.5 w-3.5 text-brand-500" />
                            Relevant Coursework
                          </h6>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                            {edu.coursework.map((course, cIdx) => (
                              <div key={cIdx} className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 border border-slate-100 rounded-lg p-2 font-sans">
                                <span className="w-1.5 h-1.5 bg-brand-400 rounded-full" />
                                {course}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Tab 4: Certifications Portfolio */}
              {activeTab === "certs" && (
                <div className="space-y-6">
                  <div className="flex items-center space-x-2 text-slate-800 border-b border-slate-100 pb-3">
                    <Award className="h-5 w-5 text-brand-500" />
                    <h4 className="font-display font-semibold text-sm tracking-wide uppercase">Verified Certifications</h4>
                  </div>

                  {/* High Fidelity Featured Credential Card for Azure AI Fundamentals */}
                  <div className="border border-slate-200 bg-gradient-to-r from-slate-50 to-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow relative overflow-hidden group">
                    <div className="absolute top-0 right-0 w-24 h-24 bg-brand-500/5 rounded-full blur-2xl pointer-events-none group-hover:bg-brand-500/10 transition-colors" />
                    
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
                      <div className="space-y-2.5">
                        <div className="flex items-center gap-2">
                          <span className="text-[9px] font-mono text-brand-600 bg-brand-50 border border-brand-100 px-2 py-0.5 rounded font-bold uppercase tracking-wider">
                            FEATURED MICROSOFT CERTIFICATION
                          </span>
                          <span className="flex items-center gap-1 text-[9px] font-mono text-emerald-600">
                            <ShieldCheck className="h-3 w-3 text-emerald-500" /> VERIFIED
                          </span>
                        </div>
                        <h5 className="font-display font-bold text-slate-900 text-base">Microsoft Certified: Azure AI Fundamentals</h5>
                        <p className="text-xs text-slate-500">
                          Demonstrates foundational knowledge of machine learning, artificial intelligence concepts, and related Microsoft Azure services.
                        </p>
                        <div className="grid grid-cols-2 gap-x-6 gap-y-1.5 pt-1.5 font-mono text-[11px] text-slate-400">
                          <div>CREDENTIAL ID: <span className="text-slate-700 font-semibold">7C07DA0D8804D43A</span></div>
                          <div>CERT NUMBER: <span className="text-slate-700 font-semibold">3380A3-E5B23F</span></div>
                          <div>EARNED ON: <span className="text-slate-700 font-semibold">Dec 3, 2025</span></div>
                        </div>
                      </div>

                      <a
                        href="https://learn.microsoft.com/en-us/users/mohanavicharapu-5147/credentials/certification/azure-ai-fundamentals?tab=credentials-tab"
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-mono font-semibold text-brand-600 hover:text-brand-700 bg-white border border-slate-200 py-2 px-4 rounded-xl shadow-sm hover:shadow transition-all shrink-0 cursor-pointer self-start"
                      >
                        Verify Online
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    </div>
                  </div>

                  {/* Standard certifications list */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                    {portfolioData.certifications.slice(1).map((cert, idx) => (
                      <div key={idx} className="p-4 bg-slate-50/70 border border-slate-150 rounded-xl flex items-center justify-between gap-3">
                        <div className="space-y-1">
                          <h6 className="font-display font-semibold text-xs text-slate-900">{cert.name}</h6>
                          <p className="text-[10px] text-slate-400 font-mono uppercase">{cert.provider} • {cert.date}</p>
                        </div>
                        <CheckCircle2 className="h-4.5 w-4.5 text-slate-300 shrink-0" />
                      </div>
                    ))}
                  </div>

                </div>
              )}

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
