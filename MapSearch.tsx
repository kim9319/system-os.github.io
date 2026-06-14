import { LayoutDashboard, GitBranch, Briefcase, Map, Compass } from "lucide-react";

const NAV = [
  { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
  { id: "paths", label: "Career Paths", icon: GitBranch },
  { id: "jobs", label: "Jobs", icon: Briefcase },
  { id: "map", label: "Map Search", icon: Map, isNew: true },
  { id: "coach", label: "AI Coach", icon: Compass },
];

interface SidebarProps {
  active: string;
  onNav: (id: string) => void;
}

export function Sidebar({ active, onNav }: SidebarProps) {
  return (
    <aside
      style={{
        width: "230px",
        minWidth: "230px",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        background: "rgba(6,13,31,0.85)",
        borderRight: "1px solid rgba(255,255,255,0.07)",
        backdropFilter: "blur(24px)",
        padding: "24px 12px",
        gap: "6px",
        position: "relative",
        zIndex: 10,
      }}
    >
      {/* Logo */}
      <div style={{ padding: "0 10px 24px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <div style={{
            width: "34px", height: "34px", borderRadius: "10px",
            background: "linear-gradient(135deg, #3b82f6 0%, #6366f1 100%)",
            display: "flex", alignItems: "center", justifyContent: "center",
            boxShadow: "0 4px 16px rgba(59,130,246,0.35)",
          }}>
            <Compass size={16} color="#fff" />
          </div>
          <div>
            <div style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "15px", color: "#e2e8f0", letterSpacing: "-0.02em" }}>
              Career OS
            </div>
            <div style={{ fontFamily: "Inter, sans-serif", fontSize: "10.5px", color: "#64748b", fontWeight: 500 }}>
              v2.0
            </div>
          </div>
        </div>
      </div>

      {/* Nav label */}
      <div style={{ fontFamily: "Inter, sans-serif", fontSize: "10px", fontWeight: 600, letterSpacing: "0.08em", textTransform: "uppercase", color: "#334155", padding: "0 10px", marginBottom: "4px" }}>
        Navigation
      </div>

      {/* Nav items */}
      {NAV.map(({ id, label, icon: Icon, isNew }) => {
        const isActive = active === id;
        return (
          <button
            key={id}
            onClick={() => onNav(id)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "10px 12px",
              borderRadius: "12px",
              border: "none",
              background: isActive
                ? "rgba(59,130,246,0.12)"
                : "transparent",
              cursor: "pointer",
              width: "100%",
              textAlign: "left",
              transition: "all 0.15s",
              position: "relative",
            }}
            onMouseEnter={e => {
              if (!isActive) (e.currentTarget as HTMLElement).style.background = "rgba(255,255,255,0.04)";
            }}
            onMouseLeave={e => {
              if (!isActive) (e.currentTarget as HTMLElement).style.background = "transparent";
            }}
          >
            {isActive && (
              <span style={{
                position: "absolute", left: 0, top: "50%", transform: "translateY(-50%)",
                width: "3px", height: "18px", borderRadius: "0 3px 3px 0",
                background: "linear-gradient(180deg, #3b82f6 0%, #6366f1 100%)",
              }} />
            )}
            <Icon size={16} color={isActive ? "#3b82f6" : "#475569"} />
            <span style={{
              fontFamily: "Inter, sans-serif", fontSize: "13.5px", fontWeight: 500,
              color: isActive ? "#e2e8f0" : "#64748b", flex: 1,
            }}>
              {label}
            </span>
            {isNew && (
              <span style={{
                fontSize: "9px", fontFamily: "Inter, sans-serif", fontWeight: 700,
                padding: "2px 6px", borderRadius: "999px",
                background: "rgba(59,130,246,0.15)", color: "#3b82f6",
                border: "1px solid rgba(59,130,246,0.25)",
                letterSpacing: "0.04em",
              }}>
                NEW
              </span>
            )}
          </button>
        );
      })}

      <div style={{ flex: 1 }} />

      {/* User */}
      <div style={{
        borderTop: "1px solid rgba(255,255,255,0.06)",
        paddingTop: "16px",
        display: "flex",
        alignItems: "center",
        gap: "10px",
        padding: "12px 10px",
      }}>
        <div style={{
          width: "34px", height: "34px", borderRadius: "50%", flexShrink: 0,
          background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
          display: "flex", alignItems: "center", justifyContent: "center",
          fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "12px", color: "#fff",
        }}>
          AK
        </div>
        <div>
          <div style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", fontWeight: 600, color: "#cbd5e1" }}>Alex Kim</div>
          <div style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#475569" }}>Software Engineer</div>
        </div>
      </div>
    </aside>
  );
}
