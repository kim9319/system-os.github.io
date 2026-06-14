import { useState } from "react";
import { Sidebar } from "./components/Sidebar";
import { DashboardView } from "./components/DashboardView";
import { CareerPathNavigator, CAREER_PATHS, type CareerPath } from "./components/CareerPathNavigator";
import { SkillGapAnalysis } from "./components/SkillGapAnalysis";
import { JobMatching } from "./components/JobMatching";
import { MapSearch } from "./components/MapSearch";
import { AICoach } from "./components/AICoach";

type View = "dashboard" | "paths" | "jobs" | "map" | "coach";

function PageHeader({ title, subtitle }: { title: string; subtitle: string }) {
  return (
    <div style={{ padding: "32px 32px 0", marginBottom: "24px" }}>
      <h1 style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: "26px", color: "#e2e8f0", letterSpacing: "-0.03em", margin: 0 }}>
        {title}
      </h1>
      <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#64748b", margin: "5px 0 0" }}>
        {subtitle}
      </p>
    </div>
  );
}

export default function App() {
  const [view, setView] = useState<View>("dashboard");
  const [selectedPath, setSelectedPath] = useState<CareerPath | null>(CAREER_PATHS[0]);

  const handleSelectPath = (p: CareerPath) => setSelectedPath(p);

  const renderView = () => {
    switch (view) {
      case "dashboard":
        return (
          <DashboardView
            selectedPath={selectedPath}
            onSelectPath={handleSelectPath}
            onNavigate={setView}
          />
        );

      case "paths":
        return (
          <div style={{ height: "100%", overflowY: "auto", scrollbarWidth: "none" }}>
            <div style={{ maxWidth: "820px", margin: "0 auto", padding: "32px 32px 64px" }}>
              <PageHeader title="Career Paths" subtitle="Explore realistic paths from your current role" />
              <CareerPathNavigator selectedPath={selectedPath} onSelect={handleSelectPath} />
              {selectedPath && (
                <div style={{ marginTop: "24px" }}>
                  <SkillGapAnalysis path={selectedPath} />
                </div>
              )}
            </div>
          </div>
        );

      case "jobs":
        return (
          <div style={{ height: "100%", overflowY: "auto", scrollbarWidth: "none" }}>
            <div style={{ maxWidth: "820px", margin: "0 auto", padding: "32px 32px 64px" }}>
              <PageHeader
                title="Job Matches"
                subtitle={selectedPath ? `Roles aligned with your ${selectedPath.to} path · Kuala Lumpur` : "All matched roles near Kuala Lumpur"}
              />
              {/* Path selector */}
              <div style={{ display: "flex", gap: "8px", flexWrap: "wrap", marginBottom: "20px" }}>
                <button
                  onClick={() => setSelectedPath(null)}
                  style={{
                    padding: "7px 14px", borderRadius: "10px", border: "none", cursor: "pointer",
                    fontFamily: "Inter, sans-serif", fontSize: "12.5px", fontWeight: 500,
                    background: !selectedPath ? "rgba(59,130,246,0.15)" : "rgba(255,255,255,0.05)",
                    color: !selectedPath ? "#3b82f6" : "#64748b",
                    border: !selectedPath ? "1px solid rgba(59,130,246,0.3)" : "1px solid rgba(255,255,255,0.09)",
                  }}
                >All Paths</button>
                {CAREER_PATHS.map(p => (
                  <button key={p.id} onClick={() => setSelectedPath(p)} style={{
                    padding: "7px 14px", borderRadius: "10px", border: "none", cursor: "pointer",
                    fontFamily: "Inter, sans-serif", fontSize: "12.5px", fontWeight: 500,
                    background: selectedPath?.id === p.id ? `${p.color}20` : "rgba(255,255,255,0.05)",
                    color: selectedPath?.id === p.id ? p.color : "#64748b",
                    border: selectedPath?.id === p.id ? `1px solid ${p.color}40` : "1px solid rgba(255,255,255,0.09)",
                    transition: "all 0.15s",
                  }}>{p.emoji} {p.to}</button>
                ))}
              </div>
              <JobMatching selectedPath={selectedPath} />
            </div>
          </div>
        );

      case "map":
        return (
          <div style={{ height: "100%", display: "flex", flexDirection: "column" }}>
            <div style={{ padding: "24px 24px 0", flexShrink: 0 }}>
              <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: "12px" }}>
                <div>
                  <h1 style={{ fontFamily: "Inter, sans-serif", fontWeight: 800, fontSize: "24px", color: "#e2e8f0", letterSpacing: "-0.03em", margin: 0 }}>
                    Map Search
                  </h1>
                  <p style={{ fontFamily: "Inter, sans-serif", fontSize: "14px", color: "#64748b", margin: "4px 0 0" }}>
                    Explore job locations visually across Kuala Lumpur
                  </p>
                </div>
                {/* Path filter */}
                <div style={{ display: "flex", gap: "6px" }}>
                  {CAREER_PATHS.map(p => (
                    <button key={p.id} onClick={() => setSelectedPath(selectedPath?.id === p.id ? null : p)} style={{
                      padding: "7px 12px", borderRadius: "10px", border: "none", cursor: "pointer",
                      fontFamily: "Inter, sans-serif", fontSize: "12px", fontWeight: 500,
                      background: selectedPath?.id === p.id ? `${p.color}20` : "rgba(255,255,255,0.05)",
                      color: selectedPath?.id === p.id ? p.color : "#64748b",
                      border: selectedPath?.id === p.id ? `1px solid ${p.color}40` : "1px solid rgba(255,255,255,0.09)",
                      transition: "all 0.15s",
                    }}>{p.emoji} {p.to}</button>
                  ))}
                </div>
              </div>
            </div>
            <div style={{ flex: 1, minHeight: 0 }}>
              <MapSearch selectedPath={selectedPath} />
            </div>
          </div>
        );

      case "coach":
        return (
          <div style={{ height: "100%", display: "flex", flexDirection: "column", overflow: "hidden" }}>
            <AICoach selectedPath={selectedPath} />
          </div>
        );
    }
  };

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      overflow: "hidden",
      background: "linear-gradient(135deg, #060d1f 0%, #0a1628 40%, #0d1f3c 100%)",
      fontFamily: "Inter, sans-serif",
    }}>
      {/* Ambient glows */}
      <div style={{ position: "fixed", inset: 0, pointerEvents: "none", zIndex: 0 }}>
        <div style={{
          position: "absolute", top: "-5%", left: "20%",
          width: "600px", height: "600px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(59,130,246,0.07) 0%, transparent 70%)",
        }} />
        <div style={{
          position: "absolute", bottom: "-10%", right: "5%",
          width: "500px", height: "500px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(99,102,241,0.06) 0%, transparent 70%)",
        }} />
        <div style={{
          position: "absolute", top: "40%", right: "25%",
          width: "300px", height: "300px", borderRadius: "50%",
          background: "radial-gradient(circle, rgba(6,182,212,0.04) 0%, transparent 70%)",
        }} />
      </div>

      {/* Sidebar */}
      <Sidebar active={view} onNav={(v) => setView(v as View)} />

      {/* Main */}
      <main style={{ flex: 1, minWidth: 0, position: "relative", zIndex: 1, overflow: "hidden" }}>
        {renderView()}
      </main>

      <style>{`
        * { box-sizing: border-box; }
        ::-webkit-scrollbar { width: 0; height: 0; }
        ::placeholder { color: #475569; }
        textarea { color-scheme: dark; }
      `}</style>
    </div>
  );
}
