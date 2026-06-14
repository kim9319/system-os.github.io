import { AlertCircle, Lightbulb, ArrowRight, CheckCircle2 } from "lucide-react";
import { GlassCard, SectionLabel } from "./GlassCard";
import type { CareerPath } from "./CareerPathNavigator";

interface Props {
  path: CareerPath;
}

export function SkillGapAnalysis({ path }: Props) {
  return (
    <div>
      <SectionLabel>Skill Gap Analysis — {path.to}</SectionLabel>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px" }}>
        {/* Missing skills */}
        <GlassCard style={{ background: "rgba(239,68,68,0.05)", border: "1px solid rgba(239,68,68,0.15)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "12px" }}>
            <AlertCircle size={14} color="#ef4444" />
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600, color: "#ef4444" }}>
              Skills You're Missing
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {path.missingSkills.map(skill => (
              <div key={skill} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <div style={{ width: "6px", height: "6px", borderRadius: "50%", background: "rgba(239,68,68,0.6)", flexShrink: 0 }} />
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#94a3b8" }}>{skill}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Recommended */}
        <GlassCard style={{ background: "rgba(16,185,129,0.05)", border: "1px solid rgba(16,185,129,0.15)" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "7px", marginBottom: "12px" }}>
            <Lightbulb size={14} color="#10b981" />
            <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600, color: "#10b981" }}>
              Recommended to Learn
            </span>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
            {path.recommendedSkills.map(skill => (
              <div key={skill} style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                <CheckCircle2 size={13} color="rgba(16,185,129,0.6)" />
                <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#94a3b8" }}>{skill}</span>
              </div>
            ))}
          </div>
        </GlassCard>

        {/* Next step */}
        <GlassCard
          style={{
            gridColumn: "1 / -1",
            background: `rgba(${path.color === "#3b82f6" ? "59,130,246" : path.color === "#6366f1" ? "99,102,241" : "245,158,11"},0.06)`,
            border: `1px solid ${path.color}25`,
          }}
          padding="p-4"
        >
          <div style={{ display: "flex", alignItems: "flex-start", gap: "10px" }}>
            <div style={{
              width: "32px", height: "32px", borderRadius: "10px", flexShrink: 0,
              background: `${path.color}20`,
              display: "flex", alignItems: "center", justifyContent: "center",
            }}>
              <ArrowRight size={14} color={path.color} />
            </div>
            <div>
              <div style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 600, color: "#64748b", marginBottom: "4px", letterSpacing: "0.06em", textTransform: "uppercase" }}>
                Your Recommended Next Step
              </div>
              <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13.5px", color: "#cbd5e1", lineHeight: "1.55", margin: 0 }}>
                {path.nextStep}
              </p>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
