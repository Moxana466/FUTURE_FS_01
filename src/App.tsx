/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import AboutResume from "./components/AboutResume";
import ProjectsShowcase from "./components/ProjectsShowcase";
import AICareerChat from "./components/AICareerChat";
import ContactCenter from "./components/ContactCenter";

export default function App() {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      const sections = ["home", "about", "projects", "ai-chat", "contact"];
      const scrollPosition = window.scrollY + 200; // Offset for navbar height and padding

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className="smooth-scroll relative bg-slate-50 min-h-screen text-slate-900 selection:bg-brand-500/10 selection:text-brand-700">
      {/* Dynamic Navigation */}
      <Navbar activeSection={activeSection} />

      {/* Hero Welcome Segment */}
      <Hero />

      {/* Credentials Dashboard */}
      <AboutResume />

      {/* Projects Showcase & Modal Cases */}
      <ProjectsShowcase />

      {/* AI Career Assistant Terminal */}
      <AICareerChat />

      {/* Contact & Persistent Guestbook */}
      <ContactCenter />
    </div>
  );
}

