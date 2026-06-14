import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, RotateCcw, Copy, ThumbsUp, Zap } from "lucide-react";

interface Message {
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

const INITIAL_MESSAGES: Message[] = [
  {
    role: "assistant",
    content: "Hi Alex! I'm your AI career navigator. I've analyzed your profile and I'm ready to help you accelerate toward your Senior Product Designer goal.\n\nYour Career Score jumped 8 points this month — great momentum. Want to dig into what's driving it, or should we tackle your Notion take-home?",
    timestamp: "Just now",
  },
];

const QUICK_PROMPTS = [
  "What skills should I prioritize next?",
  "Review my Notion take-home strategy",
  "Which companies should I target?",
  "How do I negotiate a senior-level salary?",
];

const mockResponses: Record<string, string> = {
  skills: "Based on your profile, the highest-leverage skills to develop next are:\n\n**1. Systems Design thinking** — You're strong on interaction design but your portfolio lacks end-to-end system articulation. Companies like Notion and Figma explicitly test this.\n\n**2. Design tokens & component APIs** — With design systems roles trending, knowing how to architect token structures gives you a tier-up edge.\n\n**3. Prototyping fidelity** — Your current case studies show Figma mocks. One high-fidelity prototype in code (Framer or similar) would differentiate you significantly.\n\nWant me to build you a 4-week learning plan around these?",
  notion: "Here's a strategic approach for your Notion take-home:\n\n**Frame the problem first** — Notion's design team cares deeply about the 'why.' Open with a clear problem statement and user insight before jumping to solutions.\n\n**Show your process, not just the polish** — Include a rough ideation phase. They want to see how you think, not just what you ship.\n\n**Anchor to Notion's principles** — Their design ethos values 'calm and focused.' Make sure your solution doesn't add cognitive load.\n\n**The 20% rule** — Leave one 'bold idea' slide that you explicitly didn't include in the final design and explain why. It signals mature judgment.\n\nDeadline approaching? I can do a live review of your draft if you share it.",
  default: "That's a great question. Based on what I know about your profile and current market conditions, here's my take:\n\nThe Senior Product Designer market is competitive but not saturated — companies like Figma, Linear, Notion, and Vercel are all actively hiring at that level. Your current score of 79 puts you in the competitive range, but there are specific gaps to close.\n\nWould you like me to do a full profile audit against one of these target roles? I can pull the job description apart and map it directly to your experience.",
};

function getResponse(input: string): string {
  const lower = input.toLowerCase();
  if (lower.includes("skill")) return mockResponses.skills;
  if (lower.includes("notion") || lower.includes("take-home")) return mockResponses.notion;
  return mockResponses.default;
}

function formatContent(text: string) {
  return text.split("\n").map((line, i) => {
    if (line.startsWith("**") && line.endsWith("**")) {
      return (
        <p key={i} style={{ fontWeight: 600, color: "#e8eaf0", marginTop: i > 0 ? "10px" : 0, fontFamily: "Inter, sans-serif", fontSize: "13.5px" }}>
          {line.replace(/\*\*/g, "")}
        </p>
      );
    }
    if (line.startsWith("**") && line.includes("**")) {
      const parts = line.split("**");
      return (
        <p key={i} style={{ fontFamily: "Inter, sans-serif", fontSize: "13.5px", lineHeight: "1.6", color: "#c4c6d4", marginTop: "4px" }}>
          {parts.map((part, j) => j % 2 === 1 ? <strong key={j} style={{ color: "#e8eaf0", fontWeight: 600 }}>{part}</strong> : part)}
        </p>
      );
    }
    if (line === "") return <div key={i} style={{ height: "6px" }} />;
    return (
      <p key={i} style={{ fontFamily: "Inter, sans-serif", fontSize: "13.5px", lineHeight: "1.65", color: "#c4c6d4", marginTop: "2px" }}>
        {line}
      </p>
    );
  });
}

export function AIAssistant() {
  const [messages, setMessages] = useState<Message[]>(INITIAL_MESSAGES);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const send = async (text: string) => {
    if (!text.trim() || loading) return;
    const userMsg: Message = { role: "user", content: text.trim(), timestamp: "Just now" };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setLoading(true);
    await new Promise(r => setTimeout(r, 1200));
    const reply: Message = { role: "assistant", content: getResponse(text), timestamp: "Just now" };
    setMessages(prev => [...prev, reply]);
    setLoading(false);
  };

  const handleKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      send(input);
    }
  };

  return (
    <div className="flex flex-col h-full">
      {/* Header */}
      <div
        className="px-6 py-4 flex items-center justify-between flex-shrink-0"
        style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)" }}
          >
            <Sparkles size={14} className="text-white" />
          </div>
          <div>
            <h2 style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "15px", color: "#e8eaf0" }}>AI Career Navigator</h2>
            <div className="flex items-center gap-1.5">
              <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#10b981" }} />
              <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "10.5px", color: "#10b981" }}>Active · GPT-4o</span>
            </div>
          </div>
        </div>
        <button
          style={{ color: "#7b7f96" }}
          onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#c4c6d4"}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "#7b7f96"}
        >
          <RotateCcw size={16} />
        </button>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-6 py-5 flex flex-col gap-5" style={{ scrollbarWidth: "none" }}>
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
            {msg.role === "assistant" && (
              <div
                className="w-7 h-7 rounded-lg flex-shrink-0 mt-0.5 flex items-center justify-center"
                style={{ background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)" }}
              >
                <Zap size={12} className="text-white" />
              </div>
            )}
            <div
              className={`flex-1 max-w-lg rounded-xl px-4 py-3 ${msg.role === "user" ? "ml-auto" : ""}`}
              style={{
                background: msg.role === "user"
                  ? "linear-gradient(135deg, rgba(99,102,241,0.2) 0%, rgba(139,92,246,0.2) 100%)"
                  : "rgba(255,255,255,0.04)",
                border: msg.role === "user"
                  ? "1px solid rgba(99,102,241,0.25)"
                  : "1px solid rgba(255,255,255,0.07)",
                backdropFilter: "blur(20px)",
              }}
            >
              {msg.role === "user" ? (
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13.5px", color: "#e8eaf0", lineHeight: "1.6" }}>
                  {msg.content}
                </p>
              ) : (
                <div>{formatContent(msg.content)}</div>
              )}
              {msg.role === "assistant" && (
                <div className="flex items-center gap-2 mt-3 pt-2" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                  <button style={{ color: "#7b7f96" }} className="transition-colors hover:text-[#c4c6d4]">
                    <ThumbsUp size={12} />
                  </button>
                  <button style={{ color: "#7b7f96" }} className="transition-colors hover:text-[#c4c6d4]">
                    <Copy size={12} />
                  </button>
                  <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "10px", color: "#7b7f96", marginLeft: "auto" }}>
                    {msg.timestamp}
                  </span>
                </div>
              )}
            </div>
          </div>
        ))}

        {loading && (
          <div className="flex gap-3">
            <div
              className="w-7 h-7 rounded-lg flex-shrink-0 flex items-center justify-center"
              style={{ background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)" }}
            >
              <Zap size={12} className="text-white" />
            </div>
            <div
              className="px-4 py-3 rounded-xl flex items-center gap-1.5"
              style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.07)" }}
            >
              {[0, 1, 2].map(i => (
                <div
                  key={i}
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    background: "#6366f1",
                    animation: `pulse 1.2s ease-in-out ${i * 0.2}s infinite`,
                  }}
                />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick prompts */}
      <div className="px-6 pb-3 flex gap-2 flex-wrap">
        {QUICK_PROMPTS.map((p, i) => (
          <button
            key={i}
            onClick={() => send(p)}
            className="px-3 py-1.5 rounded-lg text-left transition-all duration-150"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "12px",
              fontWeight: 500,
              color: "#7b7f96",
              background: "rgba(255,255,255,0.04)",
              border: "1px solid rgba(255,255,255,0.07)",
            }}
            onMouseEnter={e => {
              (e.currentTarget as HTMLElement).style.color = "#c4c6d4";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(99,102,241,0.3)";
            }}
            onMouseLeave={e => {
              (e.currentTarget as HTMLElement).style.color = "#7b7f96";
              (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)";
            }}
          >
            {p}
          </button>
        ))}
      </div>

      {/* Input */}
      <div className="px-6 pb-5 flex-shrink-0">
        <div
          className="flex items-end gap-3 rounded-xl px-4 py-3"
          style={{
            background: "rgba(255,255,255,0.05)",
            border: "1px solid rgba(255,255,255,0.1)",
            backdropFilter: "blur(20px)",
          }}
        >
          <textarea
            ref={inputRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask anything about your career..."
            rows={1}
            className="flex-1 bg-transparent resize-none outline-none"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "13.5px",
              color: "#e8eaf0",
              lineHeight: "1.5",
              scrollbarWidth: "none",
              maxHeight: "120px",
            }}
          />
          <button
            onClick={() => send(input)}
            disabled={!input.trim() || loading}
            className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-all duration-150"
            style={{
              background: input.trim() ? "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)" : "rgba(255,255,255,0.06)",
              cursor: input.trim() ? "pointer" : "default",
            }}
          >
            <Send size={13} style={{ color: input.trim() ? "#fff" : "#7b7f96" }} />
          </button>
        </div>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#7b7f96", marginTop: "6px", textAlign: "center" }}>
          Press Enter to send · Shift+Enter for new line
        </p>
      </div>
    </div>
  );
}
