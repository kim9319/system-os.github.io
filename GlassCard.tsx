import { useState } from "react";
import { TrendingUp, Target, Briefcase, Star, ArrowUpRight, Clock, CheckCircle2, Circle } from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer
} from "recharts";

const progressData = [
  { month: "Jan", score: 42 },
  { month: "Feb", score: 51 },
  { month: "Mar", score: 48 },
  { month: "Apr", score: 63 },
  { month: "May", score: 71 },
  { month: "Jun", score: 68 },
  { month: "Jul", score: 79 },
];

const recentActivity = [
  { action: "Applied to Figma – Senior Product Designer", time: "2h ago", status: "pending" },
  { action: "Completed UX Research Certification", time: "Yesterday", status: "done" },
  { action: "Updated portfolio with 3 new case studies", time: "3 days ago", status: "done" },
  { action: "Interview scheduled with Notion", time: "Friday, 2pm", status: "upcoming" },
];

const milestones = [
  { label: "Update LinkedIn headline", done: true },
  { label: "Reach out to 3 connections at target companies", done: true },
  { label: "Finish Systems Design course", done: false },
  { label: "Complete take-home for Notion", done: false },
  { label: "Get 2 portfolio peer reviews", done: false },
];

function GlassCard({ children, className = "", style = {} }: { children: React.ReactNode; className?: string; style?: React.CSSProperties }) {
  return (
    <div
      className={`rounded-xl p-5 ${className}`}
      style={{
        background: "rgba(255,255,255,0.04)",
        border: "1px solid rgba(255,255,255,0.08)",
        backdropFilter: "blur(20px)",
        ...style,
      }}
    >
      {children}
    </div>
  );
}

const statusColor: Record<string, string> = {
  pending: "#f59e0b",
  done: "#10b981",
  upcoming: "#6366f1",
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: "#0f1120", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "8px 12px" }}>
        <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "11px", color: "#7b7f96", marginBottom: 2 }}>{label}</div>
        <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "15px", color: "#e8eaf0" }}>{payload[0].value}</div>
      </div>
    );
  }
  return null;
};

export function Dashboard() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null);

  const stats = [
    { id: "score", icon: TrendingUp, label: "Career Score", value: "79", delta: "+8 this month", color: "#6366f1" },
    { id: "apps", icon: Briefcase, label: "Applications", value: "12", delta: "3 active", color: "#8b5cf6" },
    { id: "match", icon: Target, label: "Role Match", value: "87%", delta: "vs. target role", color: "#06b6d4" },
    { id: "skills", icon: Star, label: "Skills Verified", value: "14", delta: "2 in progress", color: "#10b981" },
  ];

  return (
    <div className="flex flex-col gap-6 p-6 overflow-y-auto h-full">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "22px", color: "#e8eaf0", letterSpacing: "-0.025em" }}>
            Good morning, Alex
          </h1>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#7b7f96", marginTop: "2px" }}>
            You're 79% toward your Senior Product Designer goal. Keep going.
          </p>
        </div>
        <div
          className="px-3 py-1.5 rounded-lg flex items-center gap-2 cursor-pointer transition-all"
          style={{ background: "rgba(99,102,241,0.12)", border: "1px solid rgba(99,102,241,0.2)" }}
        >
          <div className="w-1.5 h-1.5 rounded-full" style={{ background: "#6366f1" }} />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12.5px", fontWeight: 500, color: "#6366f1" }}>
            AI Suggestions Active
          </span>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(({ id, icon: Icon, label, value, delta, color }) => (
          <GlassCard
            key={id}
            style={{
              cursor: "pointer",
              transition: "border-color 0.15s, background 0.15s",
              border: hoveredCard === id ? `1px solid ${color}40` : "1px solid rgba(255,255,255,0.08)",
              background: hoveredCard === id ? `rgba(${color === "#6366f1" ? "99,102,241" : color === "#8b5cf6" ? "139,92,246" : color === "#06b6d4" ? "6,182,212" : "16,185,129"},0.07)` : "rgba(255,255,255,0.04)",
            }}
            onMouseEnter={() => setHoveredCard(id)}
            onMouseLeave={() => setHoveredCard(null)}
          >
            <div className="flex items-start justify-between mb-3">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ background: `${color}18`, border: `1px solid ${color}28` }}
              >
                <Icon size={15} style={{ color }} />
              </div>
              <ArrowUpRight size={13} style={{ color: "#7b7f96" }} />
            </div>
            <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "24px", color: "#e8eaf0", letterSpacing: "-0.03em" }}>
              {value}
            </div>
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: "12.5px", fontWeight: 500, color: "#7b7f96", marginTop: "1px" }}>
              {label}
            </div>
            <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "11px", color, marginTop: "6px" }}>
              {delta}
            </div>
          </GlassCard>
        ))}
      </div>

      {/* Chart + Activity */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        {/* Chart */}
        <GlassCard className="lg:col-span-3">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h3 style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "15px", color: "#e8eaf0" }}>Career Score</h3>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12.5px", color: "#7b7f96", marginTop: "1px" }}>7-month progress</p>
            </div>
            <span
              className="px-2.5 py-1 rounded-md"
              style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "11px", color: "#10b981", background: "rgba(16,185,129,0.1)", border: "1px solid rgba(16,185,129,0.15)" }}
            >
              +37 pts
            </span>
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <AreaChart data={progressData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="scoreGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#6366f1" stopOpacity={0.3} />
                  <stop offset="100%" stopColor="#6366f1" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis dataKey="month" tick={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, fill: "#7b7f96" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, fill: "#7b7f96" }} axisLine={false} tickLine={false} />
              <Tooltip content={<CustomTooltip />} />
              <Area type="monotone" dataKey="score" stroke="#6366f1" strokeWidth={2} fill="url(#scoreGrad)" dot={false} activeDot={{ r: 4, fill: "#6366f1", stroke: "#07080f", strokeWidth: 2 }} />
            </AreaChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Activity */}
        <GlassCard className="lg:col-span-2">
          <h3 className="mb-4" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "15px", color: "#e8eaf0" }}>
            Recent Activity
          </h3>
          <div className="flex flex-col gap-3">
            {recentActivity.map((item, i) => (
              <div key={i} className="flex items-start gap-3">
                <div
                  className="w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0"
                  style={{ background: statusColor[item.status] }}
                />
                <div className="flex-1 min-w-0">
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "12.5px", color: "#c4c6d4", lineHeight: "1.4" }}>{item.action}</p>
                  <div className="flex items-center gap-1 mt-1">
                    <Clock size={10} style={{ color: "#7b7f96" }} />
                    <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "10.5px", color: "#7b7f96" }}>{item.time}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      {/* Milestones */}
      <GlassCard>
        <div className="flex items-center justify-between mb-4">
          <h3 style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "15px", color: "#e8eaf0" }}>This Week's Focus</h3>
          <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "11px", color: "#7b7f96" }}>
            {milestones.filter(m => m.done).length}/{milestones.length} done
          </span>
        </div>
        <div className="flex flex-col gap-2.5">
          {milestones.map((m, i) => (
            <div key={i} className="flex items-center gap-3">
              {m.done ? (
                <CheckCircle2 size={15} style={{ color: "#10b981", flexShrink: 0 }} />
              ) : (
                <Circle size={15} style={{ color: "#7b7f96", flexShrink: 0 }} />
              )}
              <span style={{
                fontFamily: "Inter, sans-serif",
                fontSize: "13.5px",
                color: m.done ? "#7b7f96" : "#c4c6d4",
                textDecoration: m.done ? "line-through" : "none",
              }}>
                {m.label}
              </span>
            </div>
          ))}
        </div>
        {/* Progress bar */}
        <div className="mt-4 h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: `${(milestones.filter(m => m.done).length / milestones.length) * 100}%`,
              background: "linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%)",
            }}
          />
        </div>
      </GlassCard>
    </div>
  );
}
