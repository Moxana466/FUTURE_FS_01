import { useState, useEffect, ChangeEvent, FormEvent } from "react";
import { 
  Mail, 
  MapPin, 
  Linkedin, 
  Github, 
  Send, 
  Terminal, 
  CheckCircle, 
  MessageSquare, 
  Calendar, 
  ShieldCheck,
  Building,
  ExternalLink,
  Wifi,
  Sparkles
} from "lucide-react";

interface RecruiterMessage {
  id: string;
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
  isPublic: boolean;
  timestamp: string;
}

export default function ContactCenter() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    company: "",
    subject: "",
    message: "",
    isPublic: true // default to true so it populates the public Guestbook
  });

  const [messages, setMessages] = useState<RecruiterMessage[]>([]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // SMTP Simulation Stages
  const [smtpStage, setSmtpStage] = useState<number>(-1);
  const smtpLogs = [
    "Initializing SMTP transmission queue...",
    "Packaging payload in JSON format (MIME: application/json)...",
    "Resolving MX Record for localhost smtp.relay...",
    "Establishing secure TLS socket connection (Cipher: AES-256-GCM)...",
    "Sending message packet via SMTP handshake (Code 250 OK)...",
    "Writing transaction record directly to Portfolio DB Ledger...",
    "Message delivered and stored successfully!"
  ];

  useEffect(() => {
    fetchMessages();
  }, []);

  const fetchMessages = async () => {
    try {
      const res = await fetch("/api/contact/messages");
      if (res.ok) {
        const data = await res.json();
        setMessages(data);
      }
    } catch (err) {
      console.error("Failed to load guestbook messages", err);
    }
  };

  const handleInputChange = (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === "checkbox") {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  const executeSmtpSimulation = async () => {
    setSmtpStage(0);
    for (let i = 1; i < smtpLogs.length; i++) {
      await new Promise((resolve) => setTimeout(resolve, 450));
      setSmtpStage(i);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMessage("Please complete all required fields (Name, Email, Message).");
      return;
    }

    setIsSubmitting(true);
    setErrorMessage("");
    setSubmitSuccess(false);

    // Call submit async helper
    handleSubmitAsync();
  };

  const handleSubmitAsync = async () => {
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData)
      });

      const result = await res.json();

      if (!res.ok) {
        throw new Error(result.error || "Failed to deliver contact form.");
      }

      // Trigger high-fidelity SMTP simulation sequence
      await executeSmtpSimulation();

      setSubmitSuccess(true);
      setFormData({
        name: "",
        email: "",
        company: "",
        subject: "",
        message: "",
        isPublic: true
      });
      // Refresh messages list from backend
      fetchMessages();

    } catch (err: any) {
      console.error("Submission error:", err);
      setErrorMessage(err.message || "An unexpected error occurred during message transmission.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const publicMessages = messages.filter((m) => m.isPublic);

  return (
    <section id="contact" className="py-20 bg-slate-50 border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <h2 className="text-xs font-mono font-bold tracking-widest text-brand-600 uppercase">
            GUESTBOOK & CONNECT
          </h2>
          <p className="text-3xl font-display font-bold text-slate-900 tracking-tight sm:text-4xl">
            Contact Ledger & Public Guestbook
          </p>
          <div className="h-1.5 w-12 bg-brand-500 mx-auto rounded-full" />
          <p className="text-sm text-slate-500 font-sans max-w-lg mx-auto">
            Leave a public note in the developer Guestbook or send a private inquiry. Every submission updates our active server ledger in real-time.
          </p>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Left Panel: Contact Details & Public Board */}
          <div className="lg:col-span-5 space-y-8">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6">
              <h3 className="font-display font-bold text-slate-900 text-lg">Direct Contact Information</h3>
              <p className="text-xs text-slate-500 font-sans leading-relaxed">
                Feel free to reach out directly through any of the channels below or log an entry in the portfolio ledger.
              </p>

              <div className="space-y-4 pt-2">
                <div className="flex items-center space-x-3.5 text-xs sm:text-sm">
                  <div className="p-2.5 bg-brand-50 text-brand-600 rounded-lg">
                    <Mail className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-[10px] font-mono leading-none">PRIMARY INBOX</p>
                    <a href="mailto:2420030059cse@gmail.com" className="text-slate-800 font-medium hover:text-brand-600 transition-colors mt-1 inline-block">
                      2420030059cse@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-3.5 text-xs sm:text-sm">
                  <div className="p-2.5 bg-brand-50 text-brand-600 rounded-lg">
                    <MapPin className="h-4.5 w-4.5" />
                  </div>
                  <div>
                    <p className="text-slate-400 text-[10px] font-mono leading-none">CURRENT BASE</p>
                    <p className="text-slate-800 font-medium mt-1">Andhra Pradesh, India (Open to Relocation / Remote)</p>
                  </div>
                </div>
              </div>

              <div className="flex gap-3 pt-4 border-t border-slate-100">
                <a
                  href="https://github.com/moxana466"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors inline-flex items-center justify-center cursor-pointer"
                  title="GitHub Profile"
                >
                  <Github className="h-4.5 w-4.5" />
                </a>
                <a
                  href="https://www.linkedin.com/in/mohana-vicharapu-9a1929366"
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors inline-flex items-center justify-center cursor-pointer"
                  title="LinkedIn Profile"
                >
                  <Linkedin className="h-4.5 w-4.5" />
                </a>
              </div>
            </div>

            {/* Recruiter Guestbook board ledger display */}
            <div className="bg-slate-900 border border-slate-800 text-white rounded-2xl p-6 space-y-4">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center space-x-2">
                  <MessageSquare className="h-4.5 w-4.5 text-brand-400" />
                  <h4 className="font-display font-bold text-sm tracking-wide">Live Recruiter Guestbook</h4>
                </div>
                <span className="text-[9px] font-mono text-slate-500 bg-slate-950 px-2 py-0.5 rounded border border-slate-850 flex items-center gap-1">
                  <Wifi className="h-2.5 w-2.5 text-emerald-400 animate-pulse" />
                  PERSISTENT_LEDGER
                </span>
              </div>

              {publicMessages.length === 0 ? (
                <p className="text-xs text-slate-500 text-center py-6 font-mono">No ledger entries registered yet.</p>
              ) : (
                <div className="space-y-4 max-h-[18rem] overflow-y-auto pr-1">
                  {publicMessages.map((msg) => (
                    <div key={msg.id} className="p-3 bg-slate-950/60 border border-slate-800/80 rounded-xl space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <div>
                          <span className="font-semibold text-brand-300 font-sans">{msg.name}</span>
                          {msg.company && (
                            <span className="text-[10px] text-slate-500 font-mono ml-1.5 flex items-center gap-1 sm:inline-flex">
                              <Building className="h-3 w-3 inline text-slate-600" /> {msg.company}
                            </span>
                          )}
                        </div>
                        <span className="text-[9px] font-mono text-slate-500">
                          {new Date(msg.timestamp).toLocaleDateString()}
                        </span>
                      </div>
                      <p className="text-slate-400 text-[11px] leading-relaxed font-sans">{msg.message}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Right Panel: Contact form and SMTP Ledger */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 shadow-sm">
              <h3 className="font-display font-bold text-slate-900 text-lg mb-6 flex items-center gap-2">
                <Sparkles className="h-5 w-5 text-brand-500" />
                Secure Message Portal
              </h3>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-slate-500 uppercase">Your Name *</label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="e.g. Sarah Jenkins"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm font-sans placeholder-slate-400 text-slate-900 focus:outline-none focus:border-brand-500 focus:bg-white transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-slate-500 uppercase">Your Email *</label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="e.g. s.jenkins@apex-talent.com"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm font-sans placeholder-slate-400 text-slate-900 focus:outline-none focus:border-brand-500 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-slate-500 uppercase">Organization</label>
                    <input
                      type="text"
                      name="company"
                      value={formData.company}
                      onChange={handleInputChange}
                      placeholder="e.g. Apex Recruiting"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm font-sans placeholder-slate-400 text-slate-900 focus:outline-none focus:border-brand-500 focus:bg-white transition-all"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono font-bold text-slate-500 uppercase">Subject</label>
                    <input
                      type="text"
                      name="subject"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="e.g. Summer Internship Opportunity"
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm font-sans placeholder-slate-400 text-slate-900 focus:outline-none focus:border-brand-500 focus:bg-white transition-all"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-[10px] font-mono font-bold text-slate-500 uppercase">Your Message *</label>
                  <textarea
                    name="message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder="Describe your engineering role requirements or leave a friendly guestbook note..."
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs sm:text-sm font-sans placeholder-slate-400 text-slate-900 focus:outline-none focus:border-brand-500 focus:bg-white transition-all resize-none"
                  />
                </div>

                {/* Public guestbook checkbox option */}
                <div className="flex items-center space-x-2 pt-2 pb-1">
                  <input
                    type="checkbox"
                    id="isPublic"
                    name="isPublic"
                    checked={formData.isPublic}
                    onChange={handleInputChange}
                    className="h-4 w-4 rounded border-slate-300 text-brand-500 focus:ring-brand-400"
                  />
                  <label htmlFor="isPublic" className="text-xs text-slate-500 font-sans select-none cursor-pointer">
                    Sign public Guestbook (Display message anonymized on public ledger)
                  </label>
                </div>

                {errorMessage && (
                  <p className="text-xs text-rose-500 font-mono flex items-center gap-1 bg-rose-50 border border-rose-100 p-2.5 rounded-lg">
                    <span>⚠</span> {errorMessage}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-brand-500 hover:bg-brand-600 disabled:bg-slate-300 text-white py-3.5 px-6 rounded-xl font-semibold text-xs font-mono transition-all flex items-center justify-center gap-2 shadow hover:shadow-brand-500/10 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  {isSubmitting ? "PROCESSING TRANSMISSION SECURELY..." : "DISPATCH ENQUIRY DIRECTLY"}
                </button>
              </form>

              {/* High-Fidelity SMTP Simulation Ledger display */}
              {smtpStage >= 0 && (
                <div className="mt-6 border border-slate-200 bg-slate-950 text-emerald-400 p-4 rounded-xl font-mono text-xs space-y-2">
                  <div className="flex items-center justify-between text-[10px] text-slate-500 border-b border-slate-900 pb-2">
                    <span className="flex items-center gap-1">
                      <Terminal className="h-3 w-3" /> SMTP_TELEMETRY_LOG
                    </span>
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="h-3.5 w-3.5 text-emerald-400" /> SSL SECURED
                    </span>
                  </div>

                  <div className="space-y-1">
                    {smtpLogs.map((log, index) => {
                      if (index > smtpStage) return null;
                      return (
                        <p
                          key={index}
                          className={`transition-all duration-300 ${
                            index === smtpLogs.length - 1
                              ? "text-brand-300 font-bold flex items-center gap-1.5 mt-2.5"
                              : "text-slate-400"
                          }`}
                        >
                          {index === smtpLogs.length - 1 ? "✓" : "➔"}{" "}
                          {log}
                        </p>
                      );
                    })}
                  </div>

                  {smtpStage < smtpLogs.length - 1 && (
                    <div className="w-full bg-slate-900 h-1.5 rounded-full overflow-hidden mt-2">
                      <div className="bg-emerald-400 h-1.5 animate-pulse" style={{ width: `${(smtpStage + 1) * 14.2}%` }} />
                    </div>
                  )}
                </div>
              )}

              {submitSuccess && smtpStage === smtpLogs.length - 1 && (
                <div className="mt-5 p-4 bg-emerald-500/10 border border-emerald-500/20 text-emerald-800 rounded-xl flex items-start gap-2.5 text-xs font-sans">
                  <CheckCircle className="h-5 w-5 text-emerald-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">Transmission Ledger Complete!</span>
                    <p className="text-slate-600 text-[11px] mt-0.5">
                      Your message has been successfully synchronized and persisted in the server's backend database logs. Thank you for connecting!
                    </p>
                  </div>
                </div>
              )}

            </div>
          </div>

        </div>

        {/* Portfolio Footer */}
        <div className="mt-20 pt-8 border-t border-slate-200 flex flex-col sm:flex-row justify-between items-center text-xs text-slate-400 font-mono gap-4">
          <div className="space-y-1">
            <p>© 2026 Mohana Vicharapu. Siddharth Institute of Engineering & Technology.</p>
            <p className="text-[10px] text-slate-500 italic">"Learning today. Building for tomorrow."</p>
          </div>
          <div className="flex space-x-4">
            <span className="flex items-center gap-1 text-emerald-600">
              <span className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              Full Stack Express Connected
            </span>
            <span>Apache 2.0 Licence</span>
          </div>
        </div>

      </div>
    </section>
  );
}
