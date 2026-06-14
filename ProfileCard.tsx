import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Zap, Navigation, Bot } from "lucide-react";
import type { CareerPath } from "./CareerPathNavigator";

interface Message {
  role: "user" | "ai";
  text: string;
  ts: string;
}

const PROMPTS = [
  "Are there PM jobs near me?",
  "Should I relocate for better opportunities?",
  "Which path fits my skills best?",
  "How do I negotiate a senior salary in KL?",
  "What's the risk of becoming a founder?",
];

function getAIResponse(input: string, path: CareerPath | null): string {
  const lower = input.toLowerCase();
  const pathName = path?.to || "your target role";

  if (lower.includes("relocat")) {
    return `Great question. Based on your profile in Kuala Lumpur, the trade-off looks like this:\n\n📍 **Staying in KL**: You have access to ~${Math.floor(Math.random() * 4) + 5} relevant ${pathName} roles within 20km. Salaries average RM 10,000–15,000/mo for senior roles.\n\n🌏 **Relocating to Singapore**: Salary jumps ~2.5× but cost of living also rises. You'd gain exposure to global tech companies.\n\n🇬🇧 **London / Europe**: Strong demand for product/engineering talent, equity-heavy comp, but competitive visa landscape.\n\n**My recommendation**: Stay in KL for 12–18 more months to build seniority, then reassess. The KL tech scene (Grab, Shopee, AirAsia Digital) is growing fast.`;
  }
  if (lower.includes("near") && (lower.includes("pm") || lower.includes("product"))) {
    return `Within **5km** of your Kuala Lumpur location, there are currently **2 Product Manager** roles (Grab at KLCC, Revenue Monster at Mont Kiara).\n\nExpanding to **15km** adds Shopee (Bangsar South) and StoreHub (Bangsar) — bringing your total to **4 strong matches**.\n\nAt **20km** radius, you unlock significantly more options including GoTo Group in Petaling Jaya.\n\n💡 **Tip**: The 10–20km radius offers the best opportunity density for ${pathName} roles in KL without requiring relocation.`;
  }
  if (lower.includes("salary") || lower.includes("negotiate")) {
    return `Salary negotiation in KL for ${pathName} roles:\n\n💰 **Market range**: RM 8,000–18,000/mo depending on company stage and your experience.\n\n**Negotiation playbook**:\n1. Always anchor high — start 20% above your target\n2. Grab, Shopee, Axiata pay top-of-market; startups compensate with equity\n3. Ask for RSUs or ESOP at Series A+ companies\n4. Total comp includes: base + bonus + equity + benefits\n\n📊 **Based on your current score (4.2/5)**, you're in the top 30% of candidates for mid-level roles. Negotiate confidently.`;
  }
  if (lower.includes("risk") || lower.includes("founder")) {
    return `The **Startup Founder** path is genuinely high-risk but here's a clear breakdown:\n\n🔴 **Risks**: No salary for 12–18 months, high failure rate (~90% of startups), visa/immigration complications.\n\n🟢 **Upside**: Unlimited earning potential, full autonomy, massive learning acceleration.\n\n📍 **KL advantage**: Malaysia has strong startup support — Cradle Fund, MDEC, and MaGIC provide grants of RM 150K–3M for tech founders.\n\n**My recommendation**: Don't quit your job. Validate your idea on weekends for 3 months first. If you get 10 paying customers, then consider going full-time.`;
  }
  if (lower.includes("fit") || lower.includes("which path") || lower.includes("best")) {
    return `Based on your profile (**Alex Kim, KL, SE background**):\n\n🗺️ **Product Manager**: 87% fit — you have the technical depth that most PMs lack. Your gap is product strategy and stakeholder management.\n\n⚙️ **Tech Lead**: 91% fit — most natural path given your engineering background. Lower risk, strong KL market demand.\n\n🚀 **Startup Founder**: 72% fit — possible but requires significant business skill development first.\n\n**Verdict**: Tech Lead is your highest-probability win in 12–18 months. PM is a close second and offers higher upside.`;
  }

  return `Based on your profile in **Kuala Lumpur** and your interest in **${pathName}**:\n\nThe KL tech market is competitive but growing fast. Companies like Grab, Shopee, GoTo, and AirAsia Digital are all actively hiring for this type of role.\n\n📍 **Location insight**: Your current position gives you access to 6–7 relevant opportunities within 20km without relocation.\n\n💡 **What I'd recommend**: Focus on closing your top 2 skill gaps first (${path?.missingSkills?.slice(0, 2).join(" and ") || "key skills for your target role"}), then start applying in 4–6 weeks when your profile is stronger.\n\nWould you like me to create a personalised 30-day action plan?`;
}

interface Props {
  selectedPath: CareerPath | null;
}

export function AICoach({ selectedPath }: Props) {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "ai",
      text: `Hi Alex! 👋 I'm your AI Career Coach. I know your profile, location in **Kuala Lumpur**, and your career goals.\n\nI can help you understand job markets, compare career paths, think through relocation decisions, and create action plans.\n\nWhat's on your mind?`,
      ts: "now",
    },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  const send = async (text: string) => {
    if (!text.trim() || typing) return;
    const userMsg: Message = { role: "user", text: text.trim(), ts: "now" };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    setTyping(true);
    await new Promise(r => setTimeout(r, 1400));
    const reply = getAIResponse(text, selectedPath);
    setMessages(prev => [...prev, { role: "ai", text: reply, ts: "now" }]);
    setTyping(false);
  };

  const handleKey = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(input); }
  };

  function renderText(text: string) {
    return text.split("\n").map((line, i) => {
      const parts = line.split(/\*\*(.*?)\*\*/g);
      return (
        <p key={i} style={{ margin: "2px 0", fontFamily: "Inter, sans-serif", fontSize: "13.5px", lineHeight: "1.6", color: "#cbd5e1" }}>
          {parts.map((p, j) =>
            j % 2 === 1
              ? <strong key={j} style={{ color: "#e2e8f0", fontWeight: 600 }}>{p}</strong>
              : p
          )}
        </p>
      );
    });
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", maxWidth: "760px", margin: "0 auto", width: "100%" }}>
      {/* Header */}
      <div style={{
        padding: "24px 24px 0",
        display: "flex", alignItems: "center", gap: "12px",
        marginBottom: "20px",
      }}>
        <div style={{
          width: "40px", height: "40px", borderRadius: "12px",
          background: "linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)",
          display: "flex", alignItems: "center", justifyContent: "center",
          boxShadow: "0 4px 16px rgba(59,130,246,0.35)",
        }}>
          <Bot size={18} color="#fff" />
        </div>
        <div>
          <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "16px", color: "#e2e8f0", letterSpacing: "-0.02em" }}>
            AI Career Coach
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
            <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "#10b981" }} />
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#10b981" }}>Online</span>
            <span style={{ color: "#334155" }}>·</span>
            <Navigation size={11} color="#64748b" />
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#64748b" }}>Kuala Lumpur</span>
            {selectedPath && (
              <>
                <span style={{ color: "#334155" }}>·</span>
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#3b82f6" }}>Path: {selectedPath.to}</span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Messages */}
      <div style={{ flex: 1, overflowY: "auto", padding: "0 24px", scrollbarWidth: "none", display: "flex", flexDirection: "column", gap: "16px" }}>
        {messages.map((msg, i) => (
          <div key={i} style={{ display: "flex", gap: "10px", justifyContent: msg.role === "user" ? "flex-end" : "flex-start" }}>
            {msg.role === "ai" && (
              <div style={{
                width: "30px", height: "30px", borderRadius: "10px", flexShrink: 0, marginTop: "2px",
                background: "linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)",
                display: "flex", alignItems: "center", justifyContent: "center",
              }}>
                <Zap size={13} color="#fff" />
              </div>
            )}
            <div style={{
              maxWidth: "580px",
              padding: "12px 16px", borderRadius: msg.role === "user" ? "18px 18px 4px 18px" : "18px 18px 18px 4px",
              background: msg.role === "user"
                ? "linear-gradient(135deg, rgba(59,130,246,0.18) 0%, rgba(99,102,241,0.18) 100%)"
                : "rgba(255,255,255,0.05)",
              border: msg.role === "user"
                ? "1px solid rgba(59,130,246,0.3)"
                : "1px solid rgba(255,255,255,0.08)",
              backdropFilter: "blur(20px)",
            }}>
              {msg.role === "user" ? (
                <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13.5px", color: "#e2e8f0", margin: 0, lineHeight: "1.55" }}>{msg.text}</p>
              ) : (
                <div>{renderText(msg.text)}</div>
              )}
            </div>
          </div>
        ))}

        {typing && (
          <div style={{ display: "flex", gap: "10px" }}>
            <div style={{
              width: "30px", height: "30px", borderRadius: "10px", flexShrink: 0,
              background: "linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)",
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <Zap size={13} color="#fff" />
            </div>
            <div style={{
              padding: "14px 18px", borderRadius: "18px 18px 18px 4px",
              background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)",
              display: "flex", alignItems: "center", gap: "5px",
            }}>
              {[0, 1, 2].map(d => (
                <div key={d} style={{
                  width: "6px", height: "6px", borderRadius: "50%", background: "#3b82f6",
                  animation: `bounce 1.2s ease-in-out ${d * 0.2}s infinite`,
                }} />
              ))}
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      {/* Quick prompts */}
      <div style={{ padding: "16px 24px 0", display: "flex", gap: "8px", flexWrap: "wrap" }}>
        {PROMPTS.map((p, i) => (
          <button key={i} onClick={() => send(p)} style={{
            padding: "7px 12px", borderRadius: "10px", border: "1px solid rgba(255,255,255,0.09)",
            background: "rgba(255,255,255,0.04)", cursor: "pointer", transition: "all 0.15s",
            fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500, color: "#64748b",
          }}
          onMouseEnter={e => {
            (e.currentTarget as HTMLElement).style.borderColor = "rgba(59,130,246,0.3)";
            (e.currentTarget as HTMLElement).style.color = "#3b82f6";
          }}
          onMouseLeave={e => {
            (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.09)";
            (e.currentTarget as HTMLElement).style.color = "#64748b";
          }}>
            {p}
          </button>
        ))}
      </div>

      {/* Input */}
      <div style={{ padding: "16px 24px 24px" }}>
        <div style={{
          display: "flex", alignItems: "flex-end", gap: "10px",
          background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.1)",
          borderRadius: "16px", padding: "12px 16px", backdropFilter: "blur(20px)",
        }}>
          <Sparkles size={16} color="#475569" style={{ flexShrink: 0, marginBottom: "2px" }} />
          <textarea
            ref={textareaRef}
            value={input}
            onChange={e => setInput(e.target.value)}
            onKeyDown={handleKey}
            placeholder="Ask me anything about your career, jobs, location, salary..."
            rows={1}
            style={{
              flex: 1, background: "none", border: "none", outline: "none", resize: "none",
              fontFamily: "Inter, sans-serif", fontSize: "13.5px", color: "#e2e8f0",
              lineHeight: "1.5", scrollbarWidth: "none", maxHeight: "120px",
            }}
          />
          <button
            onClick={() => send(input)}
            disabled={!input.trim() || typing}
            style={{
              width: "34px", height: "34px", borderRadius: "10px", border: "none", cursor: input.trim() ? "pointer" : "default",
              background: input.trim() ? "linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)" : "rgba(255,255,255,0.07)",
              display: "flex", alignItems: "center", justifyContent: "center",
              flexShrink: 0, transition: "all 0.15s",
              boxShadow: input.trim() ? "0 4px 16px rgba(59,130,246,0.35)" : "none",
            }}
          >
            <Send size={13} color={input.trim() ? "#fff" : "#475569"} />
          </button>
        </div>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#334155", marginTop: "6px", textAlign: "center" }}>
          Enter to send · Shift+Enter for new line · Context-aware of your KL location and career path
        </p>
      </div>

      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: scale(0.7); opacity: 0.5; }
          40% { transform: scale(1); opacity: 1; }
        }
      `}</style>
    </div>
  );
}
