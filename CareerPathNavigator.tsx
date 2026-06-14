import {
  RadarChart, Radar, PolarGrid, PolarAngleAxis, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, Cell
} from "recharts";

const skillData = [
  { skill: "Visual Design", value: 88 },
  { skill: "User Research", value: 72 },
  { skill: "Prototyping", value: 85 },
  { skill: "Systems Design", value: 61 },
  { skill: "Leadership", value: 55 },
  { skill: "Strategy", value: 67 },
];

const radarData = [
  { subject: "Visual", A: 88, fullMark: 100 },
  { subject: "Research", A: 72, fullMark: 100 },
  { subject: "Prototype", A: 85, fullMark: 100 },
  { subject: "Systems", A: 61, fullMark: 100 },
  { subject: "Leadership", A: 55, fullMark: 100 },
  { subject: "Strategy", A: 67, fullMark: 100 },
];

const applicationFunnel = [
  { stage: "Applied", count: 12 },
  { stage: "Screened", count: 8 },
  { stage: "Interview", count: 5 },
  { stage: "Final Round", count: 2 },
  { stage: "Offer", count: 0 },
];

function GlassCard({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      className={`rounded-xl p-5 ${className}`}
      style={{ background: "rgba(255,255,255,0.04)", border: "1px solid rgba(255,255,255,0.08)", backdropFilter: "blur(20px)" }}
    >
      {children}
    </div>
  );
}

const CustomBarTooltip = ({ active, payload, label }: any) => {
  if (active && payload?.length) {
    return (
      <div style={{ background: "#0f1120", border: "1px solid rgba(255,255,255,0.1)", borderRadius: "8px", padding: "8px 12px" }}>
        <div style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "10px", color: "#7b7f96" }}>{label}</div>
        <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "15px", color: "#e8eaf0" }}>{payload[0].value}</div>
      </div>
    );
  }
  return null;
};

export function Analytics() {
  return (
    <div className="flex flex-col gap-6 p-6 overflow-y-auto h-full" style={{ scrollbarWidth: "none" }}>
      <div>
        <h2 style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "22px", color: "#e8eaf0", letterSpacing: "-0.025em" }}>Analytics</h2>
        <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#7b7f96", marginTop: "2px" }}>A full picture of your career momentum</p>
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Skill radar */}
        <GlassCard>
          <h3 className="mb-4" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "15px", color: "#e8eaf0" }}>Skill Radar</h3>
          <ResponsiveContainer width="100%" height={220}>
            <RadarChart data={radarData}>
              <PolarGrid stroke="rgba(255,255,255,0.07)" />
              <PolarAngleAxis dataKey="subject" tick={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, fill: "#7b7f96" }} />
              <Radar name="Skills" dataKey="A" stroke="#6366f1" fill="#6366f1" fillOpacity={0.18} strokeWidth={2} dot={{ r: 3, fill: "#6366f1" }} />
            </RadarChart>
          </ResponsiveContainer>
        </GlassCard>

        {/* Application funnel */}
        <GlassCard>
          <h3 className="mb-4" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "15px", color: "#e8eaf0" }}>Application Funnel</h3>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={applicationFunnel} layout="vertical" margin={{ left: 0, right: 20, top: 0, bottom: 0 }}>
              <XAxis type="number" tick={{ fontFamily: "JetBrains Mono, monospace", fontSize: 10, fill: "#7b7f96" }} axisLine={false} tickLine={false} />
              <YAxis type="category" dataKey="stage" tick={{ fontFamily: "Inter, sans-serif", fontSize: 12, fill: "#7b7f96" }} axisLine={false} tickLine={false} width={70} />
              <Tooltip content={<CustomBarTooltip />} cursor={{ fill: "rgba(255,255,255,0.03)" }} />
              <Bar dataKey="count" radius={[0, 4, 4, 0]} maxBarSize={20}>
                {applicationFunnel.map((entry, i) => (
                  <Cell key={i} fill={entry.count === 0 ? "rgba(255,255,255,0.06)" : `rgba(99,102,241,${0.3 + (i / applicationFunnel.length) * 0.7})`} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </GlassCard>
      </div>

      {/* Skill bars */}
      <GlassCard>
        <h3 className="mb-5" style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "15px", color: "#e8eaf0" }}>Skill Breakdown vs. Senior Role Benchmark</h3>
        <div className="flex flex-col gap-4">
          {skillData.map((skill, i) => {
            const gap = 85 - skill.value;
            return (
              <div key={i}>
                <div className="flex items-center justify-between mb-1.5">
                  <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13.5px", color: "#c4c6d4" }}>{skill.skill}</span>
                  <div className="flex items-center gap-3">
                    {gap > 0 && (
                      <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "10.5px", color: "#f59e0b" }}>-{gap} gap</span>
                    )}
                    <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "11px", color: "#e8eaf0" }}>{skill.value}</span>
                  </div>
                </div>
                <div className="relative h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                  {/* Benchmark line */}
                  <div
                    className="absolute top-0 bottom-0 w-px"
                    style={{ left: "85%", background: "rgba(255,255,255,0.2)", zIndex: 2 }}
                  />
                  <div
                    className="h-full rounded-full transition-all duration-700"
                    style={{
                      width: `${skill.value}%`,
                      background: skill.value >= 85
                        ? "linear-gradient(90deg, #10b981 0%, #06b6d4 100%)"
                        : skill.value >= 70
                        ? "linear-gradient(90deg, #6366f1 0%, #8b5cf6 100%)"
                        : "linear-gradient(90deg, #f59e0b 0%, #ef4444 100%)",
                    }}
                  />
                </div>
              </div>
            );
          })}
          <div className="flex items-center gap-3 pt-1">
            <div className="flex items-center gap-1.5">
              <div className="w-px h-3" style={{ background: "rgba(255,255,255,0.3)" }} />
              <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#7b7f96" }}>Benchmark (85) — Senior Product Designer avg.</span>
            </div>
          </div>
        </div>
      </GlassCard>
    </div>
  );
}
