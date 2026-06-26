import { useState, useRef, useEffect } from "react";
import { portfolioData } from "../portfolioData";
import { 
  Send, 
  Sparkles, 
  Cpu, 
  Trash2, 
  MessageSquare, 
  ChevronRight, 
  AlertCircle,
  HelpCircle
} from "lucide-react";

interface Message {
  role: "user" | "assistant";
  text: string;
}

export default function AICareerChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      text: "Hello! I am Mohana Vicharapu's Virtual Career Assistant, powered by Gemini 3.5 Flash. I am trained on Mohana's technical skills, academic accomplishments, and portfolio projects. Go ahead and ask me anything about her credentials, or select one of the quick questions below!"
    }
  ]);
  const [userInput, setUserInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [apiError, setApiError] = useState<{ message: string; details?: string } | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    // Add user message to log
    const updatedMessages = [...messages, { role: "user" as const, text: textToSend }];
    setMessages(updatedMessages);
    setUserInput("");
    setIsLoading(true);
    setApiError(null);

    try {
      // Map conversation history into expected API format (excluding introductory system assistant message)
      const chatHistory = updatedMessages
        .slice(1, -1) // skip introduction and current prompt
        .map((msg) => ({
          role: msg.role === "user" ? ("user" as const) : ("model" as const),
          text: msg.text,
        }));

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: chatHistory,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setApiError({
          message: data.error || "Failed to contact Career AI.",
          details: data.details,
        });
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            text: "🚨 I encountered an authorization anomaly regarding the server API. See below for details.",
          },
        ]);
      } else {
        setMessages((prev) => [...prev, { role: "assistant", text: data.text }]);
      }
    } catch (err: any) {
      console.error("Chat fetch error:", err);
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          text: "🚨 Unable to establish communication with the full-stack portfolio backend. Please verify that the development server is active.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleClearChat = () => {
    setMessages([
      {
        role: "assistant",
        text: "Chat ledger wiped clean! Ask me another question about Mohana's qualifications, or select a preset prompt below."
      }
    ]);
    setApiError(null);
  };

  return (
    <section id="ai-chat" className="py-20 bg-slate-900 border-t border-slate-800 text-white relative">
      <div className="absolute top-1/3 right-1/4 -translate-y-1/2 w-[25rem] h-[25rem] bg-brand-500/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center space-y-3 max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center space-x-1 bg-slate-800 border border-slate-700 py-1 px-3 rounded-full text-xs font-mono text-brand-300">
            <Sparkles className="h-3.5 w-3.5" />
            <span>GEMINI INTELLIGENT ROUTER</span>
          </div>
          <p className="text-3xl font-display font-bold tracking-tight text-white sm:text-4xl">
            Meet the Virtual Career Agent
          </p>
          <div className="h-1.5 w-12 bg-brand-500 mx-auto rounded-full" />
          <p className="text-sm text-slate-400 font-sans max-w-lg mx-auto">
            Interact with a live AI model trained specifically on Mohana's technical profile, portfolio works, and internship targets.
          </p>
        </div>

        {/* Chat Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-start">
          
          {/* Left Column: Preset buttons & status */}
          <div className="lg:col-span-4 space-y-6">
            <div className="bg-slate-950/80 border border-slate-800 rounded-2xl p-5 space-y-4">
              <h4 className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest flex items-center gap-1.5">
                <Cpu className="h-4 w-4 text-brand-400 animate-pulse" />
                Prompt Presets
              </h4>
              <p className="text-[11px] text-slate-500 font-sans">
                Select a pre-designed query to instantly fetch structured summaries regarding Mohana's credentials:
              </p>

              <div className="space-y-2 pt-2">
                {portfolioData.quickPrompts.map((prompt, idx) => (
                  <button
                    key={idx}
                    onClick={() => !isLoading && handleSendMessage(prompt)}
                    disabled={isLoading}
                    className="w-full text-left text-xs bg-slate-900/60 border border-slate-800/80 hover:bg-slate-800 hover:border-slate-700 hover:text-white transition-all p-3 rounded-xl flex items-start gap-2 text-slate-300 group cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <ChevronRight className="h-3.5 w-3.5 text-brand-400 mt-0.5 shrink-0 transition-transform group-hover:translate-x-0.5" />
                    <span className="font-sans font-medium">{prompt}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="p-4 bg-slate-950/30 border border-slate-800/50 rounded-2xl flex items-start gap-3">
              <HelpCircle className="h-5 w-5 text-slate-500 shrink-0 mt-0.5" />
              <div>
                <h5 className="text-xs font-mono font-bold text-slate-400 uppercase">RESTful stateless layer</h5>
                <p className="text-[11px] text-slate-500 leading-relaxed font-sans mt-1">
                  Conversations are tracked using a lightweight array log stored in React client state, which gets synchronized securely over REST requests to avoid storing heavy server sessions.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Chat Console Box */}
          <div className="lg:col-span-8">
            <div className="bg-slate-950 border border-slate-800 rounded-2xl overflow-hidden shadow-2xl flex flex-col h-[32rem]">
              
              {/* Box Header */}
              <div className="px-5 py-4 bg-slate-950 border-b border-slate-800 flex items-center justify-between">
                <div className="flex items-center space-x-2.5">
                  <span className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping" />
                  <span className="text-xs font-mono font-bold text-white uppercase tracking-wider">
                    Gemini Career Agent
                  </span>
                </div>
                <button
                  onClick={handleClearChat}
                  className="p-1.5 rounded-lg text-slate-500 hover:text-rose-400 hover:bg-slate-900 transition-colors flex items-center gap-1.5 text-xs font-mono cursor-pointer"
                  title="Wipe conversation ledger"
                >
                  <Trash2 className="h-4 w-4" />
                  CLEAR
                </button>
              </div>

              {/* Chat Messages Log */}
              <div className="flex-1 p-5 overflow-y-auto space-y-4 min-h-0 bg-slate-950/50">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                  >
                    <div
                      className={`max-w-[85%] rounded-2xl p-4 text-xs sm:text-sm leading-relaxed ${
                        msg.role === "user"
                          ? "bg-brand-600 text-white rounded-tr-none"
                          : "bg-slate-900 border border-slate-800 text-slate-300 rounded-tl-none space-y-2 font-sans"
                      }`}
                    >
                      {/* Render line breaks/markdown lists correctly with simple rendering block */}
                      {msg.text.split("\n").map((paragraph, pIdx) => {
                        if (paragraph.trim().startsWith("- ") || paragraph.trim().startsWith("* ")) {
                          return (
                            <li key={pIdx} className="ml-4 list-disc font-sans pl-1 py-0.5">
                              {paragraph.replace(/^[-*]\s+/, "")}
                            </li>
                          );
                        }
                        return (
                          <p key={pIdx} className={pIdx > 0 ? "mt-2" : ""}>
                            {paragraph}
                          </p>
                        );
                      })}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex justify-start">
                    <div className="bg-slate-900 border border-slate-800 rounded-2xl rounded-tl-none p-4 text-xs text-slate-400 flex items-center gap-2">
                      <span className="flex space-x-1">
                        <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                        <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                        <span className="w-1.5 h-1.5 bg-slate-500 rounded-full animate-bounce" />
                      </span>
                      <span>Virtual Agent is consulting resume data ledger...</span>
                    </div>
                  </div>
                )}

                {/* API Unconfigured Warn Alert Box */}
                {apiError && (
                  <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl space-y-2 text-xs text-amber-300">
                    <div className="flex items-center gap-2 font-bold font-mono">
                      <AlertCircle className="h-4 w-4 shrink-0 text-amber-400" />
                      <span>{apiError.message}</span>
                    </div>
                    {apiError.details && (
                      <p className="text-[11px] leading-relaxed text-slate-400 font-sans">
                        {apiError.details}
                      </p>
                    )}
                    <div className="pt-2 border-t border-slate-800 text-[10px] text-slate-500 font-mono">
                      🔑 CONFIG TIP: Add GEMINI_API_KEY in "Settings &gt; Secrets" at the top-right of your AI Studio environment!
                    </div>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Chat Input form area */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (!userInput.trim() || isLoading) return;
                  handleSendMessage(userInput);
                }}
                className="p-4 bg-slate-950 border-t border-slate-800 flex gap-2 shrink-0"
              >
                <input
                  type="text"
                  value={userInput}
                  onChange={(e) => setUserInput(e.target.value)}
                  placeholder="Ask about skills, work history, relocations..."
                  disabled={isLoading}
                  className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-4 py-3 text-xs sm:text-sm font-sans placeholder-slate-500 text-white focus:outline-none focus:border-brand-500 focus:ring-1 focus:ring-brand-500 transition-all disabled:opacity-50"
                />
                <button
                  type="submit"
                  disabled={isLoading || !userInput.trim()}
                  className="bg-brand-500 hover:bg-brand-600 disabled:bg-slate-800 disabled:text-slate-600 text-white p-3 rounded-xl transition-all cursor-pointer flex items-center justify-center shrink-0"
                  aria-label="Send message"
                >
                  <Send className="h-4 w-4" />
                </button>
              </form>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
