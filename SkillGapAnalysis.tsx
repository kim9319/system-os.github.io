import { useState } from "react";
import { ChevronDown, ChevronRight, ArrowRight, Clock, DollarSign, Zap, Shield, TrendingUp, Code, Users } from "lucide-react";
import { GlassCard, Badge, SectionLabel } from "./GlassCard";

export interface CareerPath {
  id: string;
  from: string;
  to: string;
  emoji: string;
  tagline: string;
  timeRange: string;
  salaryRange: string;
  difficulty: "Moderate" | "Hard" | "Very Hard";
  color: string;
  steps: { role: string; duration: string; skills: string[] }[];
  tradeoffs: { label: string; left: string; right: string; value: number }[];
  missingSkills: string[];
  recommendedSkills: string[];
  nextStep: string;
}

export const CAREER_PATHS: CareerPath[] = [
  {
    id: "pm",
    from: "Software Engineer",
    to: "Product Manager",
    emoji: "🗺️",
    tagline: "Lead products, not just code",
    timeRange: "2–4 years",
    salaryRange: "RM 8,000–18,000/mo",
    difficulty: "Moderate",
    color: "#3b82f6",
    steps: [
      { role: "Software Engineer", duration: "Now", skills: ["JavaScript", "React", "System Design"] },
      { role: "Associate PM / PM Rotational", duration: "6–12 months", skills: ["Product Thinking", "Stakeholder Mgmt", "PRDs"] },
      { role: "Product Manager", duration: "12–24 months", skills: ["Roadmapping", "OKRs", "Go-to-Market"] },
      { role: "Senior Product Manager", duration: "24–36 months", skills: ["Strategy", "P&L", "Leadership"] },
    ],
    tradeoffs: [
      { label: "Stability vs Risk", left: "Stable", right: "Risky", value: 40 },
      { label: "Salary vs Flexibility", left: "Lower start", right: "High ceiling", value: 65 },
      { label: "Technical vs Leadership", left: "Less technical", right: "High leadership", value: 75 },
    ],
    missingSkills: ["Product Strategy", "Data Analysis", "Stakeholder Communication", "SQL"],
    recommendedSkills: ["Product Analytics", "Customer Interviews", "A/B Testing"],
    nextStep: "Take on a PM rotation or shadow a PM for 3 months in your current company.",
  },
  {
    id: "techlead",
    from: "Software Engineer",
    to: "Tech Lead",
    emoji: "⚙️",
    tagline: "Own the architecture and the team",
    timeRange: "3–5 years",
    salaryRange: "RM 12,000–22,000/mo",
    difficulty: "Hard",
    color: "#6366f1",
    steps: [
      { role: "Software Engineer", duration: "Now", skills: ["JavaScript", "React", "Git"] },
      { role: "Senior Software Engineer", duration: "12–24 months", skills: ["System Design", "Code Review", "Mentoring"] },
      { role: "Staff Engineer", duration: "24–36 months", skills: ["Architecture", "Cross-team Influence", "RFC writing"] },
      { role: "Tech Lead / Principal Engineer", duration: "36–60 months", skills: ["Engineering Vision", "Hiring", "OKRs"] },
    ],
    tradeoffs: [
      { label: "Stability vs Risk", left: "Very Stable", right: "Lower risk", value: 20 },
      { label: "Salary vs Flexibility", left: "High salary", right: "Less flexible", value: 75 },
      { label: "Technical vs Leadership", left: "Deep technical", right: "Some leadership", value: 35 },
    ],
    missingSkills: ["System Architecture", "Technical Writing", "Cross-team Influence"],
    recommendedSkills: ["System Design Patterns", "Distributed Systems", "Engineering Leadership"],
    nextStep: "Lead your next sprint planning, author an RFC, and start mentoring 1 junior engineer.",
  },
  {
    id: "founder",
    from: "Software Engineer",
    to: "Startup Founder",
    emoji: "🚀",
    tagline: "Build something that matters",
    timeRange: "3–7 years",
    salaryRange: "RM 0–∞ (equity-driven)",
    difficulty: "Very Hard",
    color: "#f59e0b",
    steps: [
      { role: "Software Engineer", duration: "Now", skills: ["Full-stack", "APIs", "Cloud"] },
      { role: "Senior Engineer / Side Projects", duration: "12–24 months", skills: ["Customer Discovery", "MVP building", "Marketing basics"] },
      { role: "Co-founder / Solo Founder", duration: "Year 1–2", skills: ["Fundraising", "Hiring", "Sales"] },
      { role: "CEO / CTO", duration: "Year 3+", skills: ["Strategy", "Team building", "Investor relations"] },
    ],
    tradeoffs: [
      { label: "Stability vs Risk", left: "No stability", right: "Extreme risk", value: 95 },
      { label: "Salary vs Flexibility", left: "Low/no salary", right: "Max flexibility", value: 90 },
      { label: "Technical vs Leadership", left: "Both required", right: "Both required", value: 50 },
    ],
    missingSkills: ["Business Development", "Fundraising", "Marketing & GTM", "Financial Modeling"],
    recommendedSkills: ["Customer Interviews", "Startup Finance", "Pitch Deck Creation"],
    nextStep: "Validate 1 problem with 10 real users before writing any code.",
  },
];

interface Props {
  selectedPath: CareerPath | null;
  onSelect: (path: CareerPath) => void;
}

function TradeoffBar({ label, left, right, value }: { label: string; left: string; right: string; value: number }) {
  return (
    <div style={{ marginBottom: "10px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "5px" }}>
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#64748b" }}>{left}</span>
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11.5px", fontWeight: 600, color: "#94a3b8" }}>{label}</span>
        <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#64748b" }}>{right}</span>
      </div>
      <div style={{ height: "4px", borderRadius: "999px", background: "rgba(255,255,255,0.07)", position: "relative" }}>
        <div style={{
          position: "absolute", left: "0", top: "0", height: "100%", width: `${value}%`,
          borderRadius: "999px",
          background: value > 70 ? "linear-gradient(90deg, #f59e0b, #ef4444)" : value > 40 ? "linear-gradient(90deg, #3b82f6, #6366f1)" : "linear-gradient(90deg, #10b981, #06b6d4)",
        }} />
        <div style={{
          position: "absolute", top: "50%", left: `${value}%`, transform: "translate(-50%, -50%)",
          width: "10px", height: "10px", borderRadius: "50%",
          background: "#fff", border: "2px solid rgba(255,255,255,0.3)",
          boxShadow: "0 0 6px rgba(0,0,0,0.5)",
        }} />
      </div>
    </div>
  );
}

export function CareerPathNavigator({ selectedPath, onSelect }: Props) {
  const [expanded, setExpanded] = useState<string | null>(null);

  const handleClick = (path: CareerPath) => {
    const newExpanded = expanded === path.id ? null : path.id;
    setExpanded(newExpanded);
    if (newExpanded) onSelect(path);
  };

  const diffColor = (d: string) => d === "Moderate" ? "#10b981" : d === "Hard" ? "#f59e0b" : "#ef4444";

  return (
    <div>
      <SectionLabel>Career Path Navigator</SectionLabel>
      <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
        {CAREER_PATHS.map(path => {
          const isExpanded = expanded === path.id;
          const isSelected = selectedPath?.id === path.id;

          return (
            <div key={path.id}>
              <GlassCard
                hover
                glow={path.color}
                onClick={() => handleClick(path)}
                padding=""
                style={{
                  border: isSelected ? `1px solid ${path.color}45` : "1px solid rgba(255,255,255,0.09)",
                  background: isSelected ? `rgba(${path.color === "#3b82f6" ? "59,130,246" : path.color === "#6366f1" ? "99,102,241" : "245,158,11"},0.07)` : "rgba(255,255,255,0.05)",
                  overflow: "hidden",
                }}
              >
                {/* Header row */}
                <div
                  style={{ padding: "16px 20px", display: "flex", alignItems: "center", gap: "14px" }}
                >
                  <div style={{
                    width: "44px", height: "44px", borderRadius: "12px", flexShrink: 0,
                    background: `${path.color}18`, border: `1px solid ${path.color}30`,
                    display: "flex", alignItems: "center", justifyContent: "center",
                    fontSize: "20px",
                  }}>
                    {path.emoji}
                  </div>
                  <div style={{ flex: 1, minWidth: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                      <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "14px", color: "#e2e8f0" }}>
                        {path.from}
                      </span>
                      <ArrowRight size={13} color={path.color} />
                      <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "14px", color: path.color }}>
                        {path.to}
                      </span>
                      <Badge color={diffColor(path.difficulty)}>{path.difficulty}</Badge>
                    </div>
                    <div style={{ fontFamily: "Inter, sans-serif", fontSize: "12.5px", color: "#64748b", marginTop: "2px" }}>
                      {path.tagline}
                    </div>
                  </div>
                  <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "4px", flexShrink: 0 }}>
                    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <Clock size={11} color="#64748b" />
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#94a3b8" }}>{path.timeRange}</span>
                    </div>
                    <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
                      <DollarSign size={11} color="#64748b" />
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#94a3b8" }}>{path.salaryRange}</span>
                    </div>
                    {isExpanded
                      ? <ChevronDown size={16} color={path.color} />
                      : <ChevronRight size={16} color="#475569" />
                    }
                  </div>
                </div>

                {/* Expanded detail */}
                {isExpanded && (
                  <div style={{
                    borderTop: `1px solid ${path.color}20`,
                    padding: "20px",
                    background: "rgba(0,0,0,0.15)",
                  }}>
                    {/* Steps */}
                    <div style={{ marginBottom: "20px" }}>
                      <div style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", color: "#475569", marginBottom: "12px" }}>
                        Step-by-step progression
                      </div>
                      <div style={{ display: "flex", gap: "0", overflowX: "auto", paddingBottom: "4px" }}>
                        {path.steps.map((step, i) => (
                          <div key={i} style={{ display: "flex", alignItems: "flex-start", flexShrink: 0 }}>
                            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", maxWidth: "160px" }}>
                              <div style={{
                                width: "32px", height: "32px", borderRadius: "50%", flexShrink: 0,
                                background: i === 0 ? `${path.color}25` : "rgba(255,255,255,0.06)",
                                border: i === 0 ? `2px solid ${path.color}` : "2px solid rgba(255,255,255,0.1)",
                                display: "flex", alignItems: "center", justifyContent: "center",
                                fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "12px",
                                color: i === 0 ? path.color : "#475569",
                              }}>
                                {i + 1}
                              </div>
                              <div style={{ marginTop: "8px", textAlign: "center", padding: "0 8px" }}>
                                <div style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600, color: "#cbd5e1", marginBottom: "3px" }}>{step.role}</div>
                                <div style={{ fontFamily: "Inter, sans-serif", fontSize: "10.5px", color: "#475569", marginBottom: "5px" }}>{step.duration}</div>
                                {step.skills.slice(0, 2).map(sk => (
                                  <span key={sk} style={{
                                    display: "inline-block", margin: "2px",
                                    fontFamily: "Inter, sans-serif", fontSize: "10px",
                                    padding: "2px 7px", borderRadius: "999px",
                                    background: "rgba(255,255,255,0.05)", color: "#64748b",
                                    border: "1px solid rgba(255,255,255,0.08)",
                                  }}>{sk}</span>
                                ))}
                              </div>
                            </div>
                            {i < path.steps.length - 1 && (
                              <div style={{ display: "flex", alignItems: "center", paddingTop: "14px", margin: "0 4px" }}>
                                <div style={{ width: "24px", height: "2px", background: `linear-gradient(90deg, ${path.color}50, rgba(255,255,255,0.1))` }} />
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Trade-offs */}
                    <div>
                      <div style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, letterSpacing: "0.07em", textTransform: "uppercase", color: "#475569", marginBottom: "12px" }}>
                        Trade-offs
                      </div>
                      {path.tradeoffs.map((t, i) => <TradeoffBar key={i} {...t} />)}
                    </div>
                  </div>
                )}
              </GlassCard>
            </div>
          );
        })}
      </div>
    </div>
  );
}
