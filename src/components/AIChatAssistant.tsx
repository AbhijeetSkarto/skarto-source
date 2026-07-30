import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, Zap, Bot, ArrowUpRight, HelpCircle, User, Loader2 } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
}

export default function AIChatAssistant() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Welcome to SKARTO Advisors. I am your strategic AI liaison. Specify your current growth bottleneck or select an advisory prompt below to construct your roadmap.",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const preseededPrompts = [
    { label: "Analyze GTM Runway", text: "Help me evaluate my current GTM Strategy. What are the key phases for market penetration?" },
    { label: "Accelerate EBITDA", text: "How does SKARTO's Business Consultancy optimize our EBITDA margins and resolve core bottlenecks?" },
    { label: "AI & Tech Roadmap", text: "What AI Solutions and technology frameworks does SKARTO recommend for high-growth SaaS startups?" },
    { label: "Book Principal Advisory", text: "How do I book a 1-on-1 strategy session with the SKARTO principal partners?" },
  ];

  // Auto scroll to bottom
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMessage: Message = { role: "user", content: textToSend };
    setMessages((prev) => [...prev, userMessage]);
    setInputValue("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/gemini/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: textToSend,
          history: messages.slice(-8), // Send recent message history for context
        }),
      });

      const data = await response.json();
      if (response.ok && data.text) {
        setMessages((prev) => [...prev, { role: "assistant", content: data.text }]);
      } else {
        throw new Error(data.error || "Advisory API connection failed.");
      }
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content: `Advisory Link offline: ${err.message || "Please configure your GEMINI_API_KEY in Settings."}. Feel free to book a direct strategy session above.`,
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Trigger Button */}
      <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end">
        <AnimatePresence>
          {!isOpen && (
            <motion.button
              layoutId="chatButton"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => setIsOpen(true)}
              className="flex items-center gap-2 px-4 py-3 bg-[#2563EB] text-white font-mono font-bold text-xs uppercase tracking-widest rounded-full shadow-2xl shadow-[#2563EB]/20 cursor-pointer border border-[#2563EB]/40 group hover:bg-[#1D4ED8] transition-all"
            >
              <Bot className="w-4 h-4 animate-pulse" />
              <span>SKARTO AI Advisory</span>
            </motion.button>
          )}
        </AnimatePresence>

        {/* Chat Window */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 50, scale: 0.95 }}
              className="w-full max-w-[420px] h-[580px] bg-stone-950 border border-stone-900 rounded shadow-2xl overflow-hidden flex flex-col justify-between"
            >
              {/* Header */}
              <div className="p-4 bg-stone-950 border-b border-stone-900 flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded bg-[#2563EB]/10 border border-[#2563EB]/30 flex items-center justify-center">
                    <Zap className="w-4 h-4 text-[#2563EB] animate-pulse" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                      SKARTO Advisory AI
                    </h4>
                    <span className="text-[10px] text-stone-500 font-mono flex items-center gap-1.5 uppercase">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                      Senior Consultant Online
                    </span>
                  </div>
                </div>
                <button
                  onClick={() => setIsOpen(false)}
                  className="p-1.5 rounded text-stone-500 hover:text-stone-300 hover:bg-stone-900 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Message Feed */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-[#050505] scrollbar-thin scrollbar-thumb-stone-900 scrollbar-track-transparent">
                {messages.map((msg, idx) => (
                  <div
                    key={idx}
                    className={`flex gap-3 max-w-[85%] ${
                      msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                    }`}
                  >
                    <div
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border ${
                        msg.role === "user"
                          ? "bg-stone-900 border-stone-800 text-stone-400"
                          : "bg-[#2563EB]/10 border-[#2563EB]/25 text-[#2563EB]"
                      }`}
                    >
                      {msg.role === "user" ? <User className="w-3.5 h-3.5" /> : <Bot className="w-3.5 h-3.5" />}
                    </div>

                    <div
                      className={`p-3.5 rounded text-xs leading-relaxed ${
                        msg.role === "user"
                          ? "bg-stone-900 border border-stone-800 text-stone-200"
                          : "bg-stone-950 border border-stone-900 text-stone-300"
                      }`}
                    >
                      {msg.content.split("\n").map((line, i) => (
                        <p key={i} className={i > 0 ? "mt-2" : ""}>
                          {line}
                        </p>
                      ))}
                    </div>
                  </div>
                ))}

                {isLoading && (
                  <div className="flex gap-3 max-w-[80%] mr-auto">
                    <div className="w-7 h-7 rounded-full flex items-center justify-center bg-[#2563EB]/10 border border-[#2563EB]/25 text-[#2563EB]">
                      <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    </div>
                    <div className="p-3.5 rounded bg-stone-950 border border-stone-900 flex items-center gap-1.5">
                      <span className="w-1.5 h-1.5 bg-stone-500 rounded-full animate-bounce [animation-delay:-0.3s]" />
                      <span className="w-1.5 h-1.5 bg-stone-500 rounded-full animate-bounce [animation-delay:-0.15s]" />
                      <span className="w-1.5 h-1.5 bg-stone-500 rounded-full animate-bounce" />
                    </div>
                  </div>
                )}
                <div ref={messagesEndRef} />
              </div>

              {/* Preseeded Advisory Prompts */}
              {messages.length === 1 && (
                <div className="px-4 py-2 border-t border-stone-900 bg-[#050505] space-y-1.5">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-stone-500 block mb-1">
                    Select Strategic Advisory Domain:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {preseededPrompts.map((p, i) => (
                      <button
                        key={i}
                        onClick={() => handleSendMessage(p.text)}
                        className="text-[10px] font-mono font-bold uppercase border border-stone-900 hover:border-[#2563EB]/35 px-2.5 py-1 rounded bg-stone-950 text-stone-400 hover:text-[#2563EB] transition-colors cursor-pointer text-left flex items-center gap-1"
                      >
                        {p.label}
                        <ArrowUpRight className="w-2.5 h-2.5" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Input Area */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(inputValue);
                }}
                className="p-3 bg-stone-950 border-t border-stone-900 flex gap-2"
              >
                <input
                  type="text"
                  placeholder="Inquire about GTM strategy, technology core..."
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  disabled={isLoading}
                  className="flex-1 bg-stone-900 border border-stone-850 focus:border-[#2563EB] focus:outline-none rounded text-xs px-3.5 py-2.5 text-stone-100 disabled:opacity-55 placeholder:text-stone-600 font-sans"
                />
                <button
                  type="submit"
                  disabled={isLoading || !inputValue.trim()}
                  className="p-2.5 bg-[#2563EB] text-white rounded hover:bg-[#1D4ED8] transition-all cursor-pointer flex items-center justify-center disabled:opacity-40"
                >
                  <Send className="w-3.5 h-3.5" />
                </button>
              </form>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
}
