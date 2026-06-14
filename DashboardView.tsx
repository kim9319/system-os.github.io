import { useState } from "react";
import { CheckCircle2, Lock, ChevronRight, Star, Zap, BookOpen, Users, Award } from "lucide-react";

interface Node {
  id: string;
  title: string;
  subtitle: string;
  status: "current" | "completed" | "available" | "locked";
  icon: React.ElementType;
  x: number;
  y: number;
  connections: string[];
  skills: string[];
  timeEst: string;
}

const NODES: Node[] = [
  {
    id: "jr",
    title: "Junior Designer",
    subtitle: "Foundation",
    status: "completed",
    icon: Star,
    x: 10,
    y: 70,
    connections: ["mid"],
    skills: ["Figma basics", "UI principles", "Typography"],
    timeEst: "Completed",
  },
  {
    id: "mid",
    title: "Mid-level Designer",
    subtitle: "Growth",
    status: "completed",
    icon: BookOpen,
    x: 30,
    y: 40,
    connections: ["senior"],
    skills: ["Systems thinking", "User research", "Prototyping"],
    timeEst: "Completed",
  },
  {
    id: "senior",
    title: "Senior Product Designer",
    subtitle: "Target Role",
    status: "current",
    icon: Zap,
    x: 55,
    y: 60,
    connections: ["staff", "lead"],
    skills: ["Design strategy", "Cross-functional leadership", "Systems design"],
    timeEst: "~6 months",
  },
  {
    id: "lead",
    title: "Design Lead",
    subtitle: "Leadership path",
    status: "available",
    icon: Users,
    x: 75,
    y: 30,
    connections: ["principal"],
    skills: ["Team management", "Design vision", "Hiring"],
    timeEst: "~18 months",
  },
  {
    id: "staff",
    title: "Staff Designer",
    subtitle: "IC path",
    status: "available",
    icon: Award,
    x: 75,
    y: 75,
    connections: ["principal"],
    skills: ["Org-level impact", "Design systems", "Mentorship"],
    timeEst: "~24 months",
  },
  {
    id: "principal",
    title: "Principal / Head of Design",
    subtitle: "Peak IC / Exec",
    status: "locked",
    icon: Star,
    x: 92,
    y: 52,
    connections: [],
    skills: ["Company strategy", "Design culture", "Executive presence"],
    timeEst: "~4-6 years",
  },
];

const statusConfig = {
  completed: { border: "rgba(16,185,129,0.4)", bg: "rgba(16,185,129,0.1)", glow: "rgba(16,185,129,0.2)", color: "#10b981" },
  current: { border: "rgba(99,102,241,0.6)", bg: "rgba(99,102,241,0.15)", glow: "rgba(99,102,241,0.3)", color: "#6366f1" },
  available: { border: "rgba(139,92,246,0.35)", bg: "rgba(139,92,246,0.08)", glow: "rgba(139,92,246,0.15)", color: "#8b5cf6" },
  locked: { border: "rgba(255,255,255,0.08)", bg: "rgba(255,255,255,0.03)", glow: "transparent", color: "#7b7f96" },
};

export function CareerMap() {
  const [selected, setSelected] = useState<Node>(NODES[2]);

  const getNodeById = (id: string) => NODES.find(n => n.id === id);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 flex-shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <h2 style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "15px", color: "#e8eaf0" }}>Career Map</h2>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#7b7f96", marginTop: "2px" }}>
          Your trajectory from where you are to where you want to be
        </p>
      </div>

      <div className="flex flex-1 overflow-hidden">
        {/* Map canvas */}
        <div className="flex-1 relative overflow-hidden">
          {/* Background grid */}
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `radial-gradient(circle, rgba(255,255,255,0.04) 1px, transparent 1px)`,
              backgroundSize: "32px 32px",
            }}
          />
          {/* Ambient glow behind current node */}
          <div
            className="absolute pointer-events-none"
            style={{
              left: `${NODES[2].x}%`,
              top: `${NODES[2].y}%`,
              width: "200px",
              height: "200px",
              transform: "translate(-50%, -50%)",
              background: "radial-gradient(circle, rgba(99,102,241,0.12) 0%, transparent 70%)",
              borderRadius: "50%",
            }}
          />

          {/* Connection lines */}
          <svg className="absolute inset-0 w-full h-full pointer-events-none">
            {NODES.map(node =>
              node.connections.map(toId => {
                const to = getNodeById(toId);
                if (!to) return null;
                const fromCompleted = node.status === "completed";
                return (
                  <line
                    key={`${node.id}-${toId}`}
                    x1={`${node.x}%`}
                    y1={`${node.y}%`}
                    x2={`${to.x}%`}
                    y2={`${to.y}%`}
                    stroke={fromCompleted ? "rgba(16,185,129,0.25)" : "rgba(255,255,255,0.07)"}
                    strokeWidth="1.5"
                    strokeDasharray={to.status === "locked" ? "4 4" : "none"}
                  />
                );
              })
            )}
          </svg>

          {/* Nodes */}
          {NODES.map(node => {
            const cfg = statusConfig[node.status];
            const Icon = node.icon;
            const isSelected = selected.id === node.id;

            return (
              <button
                key={node.id}
                onClick={() => setSelected(node)}
                className="absolute flex flex-col items-center gap-1.5 group transition-all duration-150"
                style={{
                  left: `${node.x}%`,
                  top: `${node.y}%`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center transition-all duration-200"
                  style={{
                    background: cfg.bg,
                    border: `1.5px solid ${isSelected ? cfg.color : cfg.border}`,
                    boxShadow: isSelected ? `0 0 20px ${cfg.glow}, 0 0 40px ${cfg.glow}` : "none",
                    backdropFilter: "blur(20px)",
                    transform: isSelected ? "scale(1.1)" : "scale(1)",
                  }}
                >
                  {node.status === "locked" ? (
                    <Lock size={16} style={{ color: "#7b7f96" }} />
                  ) : node.status === "completed" ? (
                    <CheckCircle2 size={16} style={{ color: cfg.color }} />
                  ) : (
                    <Icon size={16} style={{ color: cfg.color }} />
                  )}
                </div>
                <div style={{ textAlign: "center" }}>
                  <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "11px", color: node.status === "locked" ? "#7b7f96" : "#e8eaf0", whiteSpace: "nowrap" }}>
                    {node.title}
                  </div>
                  <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "9.5px", color: cfg.color }}>
                    {node.subtitle}
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Detail panel */}
        <div
          className="w-64 flex-shrink-0 flex flex-col overflow-y-auto"
          style={{
            borderLeft: "1px solid rgba(255,255,255,0.06)",
            background: "rgba(255,255,255,0.02)",
            scrollbarWidth: "none",
          }}
        >
          {selected && (() => {
            const cfg = statusConfig[selected.status];
            const Icon = selected.icon;
            return (
              <div className="p-5 flex flex-col gap-4">
                {/* Role header */}
                <div>
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center mb-3"
                    style={{ background: cfg.bg, border: `1.5px solid ${cfg.border}` }}
                  >
                    <Icon size={18} style={{ color: cfg.color }} />
                  </div>
                  <h3 style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "15px", color: "#e8eaf0", letterSpacing: "-0.02em" }}>
                    {selected.title}
                  </h3>
                  <div className="flex items-center gap-1.5 mt-1">
                    <span
                      className="px-2 py-0.5 rounded-md"
                      style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "10px", color: cfg.color, background: cfg.bg, border: `1px solid ${cfg.border}` }}
                    >
                      {selected.status === "current" ? "● Current target" : selected.status === "completed" ? "✓ Achieved" : selected.status === "available" ? "Next path" : "Locked"}
                    </span>
                  </div>
                </div>

                {/* Timeline */}
                <div>
                  <div style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, color: "#7b7f96", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "6px" }}>
                    Timeline
                  </div>
                  <div style={{ fontFamily: "Inter, sans-serif", fontSize: "13.5px", color: "#c4c6d4" }}>
                    {selected.timeEst}
                  </div>
                </div>

                {/* Skills */}
                <div>
                  <div style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, color: "#7b7f96", letterSpacing: "0.06em", textTransform: "uppercase", marginBottom: "8px" }}>
                    Key Skills
                  </div>
                  <div className="flex flex-col gap-2">
                    {selected.skills.map((skill, i) => (
                      <div key={i} className="flex items-center gap-2">
                        <ChevronRight size={12} style={{ color: cfg.color, flexShrink: 0 }} />
                        <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#c4c6d4" }}>{skill}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Progress indicator for current */}
                {selected.status === "current" && (
                  <div>
                    <div className="flex justify-between mb-1.5">
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", fontWeight: 600, color: "#7b7f96", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                        Progress
                      </span>
                      <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "11px", color: "#6366f1" }}>79%</span>
                    </div>
                    <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                      <div
                        className="h-full rounded-full"
                        style={{ width: "79%", background: "linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%)" }}
                      />
                    </div>
                  </div>
                )}

                {/* Action button */}
                {selected.status !== "locked" && selected.status !== "completed" && (
                  <button
                    className="w-full py-2.5 rounded-xl transition-all duration-150"
                    style={{
                      background: "linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)",
                      fontFamily: "Inter, sans-serif",
                      fontSize: "13px",
                      fontWeight: 600,
                      color: "#fff",
                    }}
                    onMouseEnter={e => (e.currentTarget as HTMLElement).style.opacity = "0.85"}
                    onMouseLeave={e => (e.currentTarget as HTMLElement).style.opacity = "1"}
                  >
                    {selected.status === "current" ? "View Action Plan" : "Explore Path"}
                  </button>
                )}
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
}
