import { useState } from "react";
import { MapPin, Clock, ExternalLink, Bookmark, Zap, Filter } from "lucide-react";

interface Job {
  id: string;
  company: string;
  role: string;
  location: string;
  type: string;
  match: number;
  salary: string;
  posted: string;
  tags: string[];
  logo: string;
  status: "new" | "saved" | "applied";
}

const JOBS: Job[] = [
  {
    id: "1", company: "Figma", role: "Senior Product Designer", location: "San Francisco, CA",
    type: "Hybrid", match: 94, salary: "$160K–$220K", posted: "2 days ago",
    tags: ["Design Systems", "B2B SaaS", "0→1"], logo: "Fi", status: "new",
  },
  {
    id: "2", company: "Linear", role: "Product Designer – Core", location: "Remote",
    type: "Remote", match: 91, salary: "$140K–$190K", posted: "4 days ago",
    tags: ["Developer Tools", "Dark UI", "Interaction Design"], logo: "Li", status: "saved",
  },
  {
    id: "3", company: "Notion", role: "Senior Designer, Growth", location: "New York, NY",
    type: "Hybrid", match: 87, salary: "$155K–$210K", posted: "1 week ago",
    tags: ["Growth", "Consumer", "Systems"], logo: "No", status: "applied",
  },
  {
    id: "4", company: "Vercel", role: "Product Designer – DX", location: "Remote",
    type: "Remote", match: 82, salary: "$130K–$175K", posted: "3 days ago",
    tags: ["Developer Experience", "Infrastructure", "B2B"], logo: "Ve", status: "new",
  },
  {
    id: "5", company: "Stripe", role: "Senior Product Designer", location: "Seattle, WA",
    type: "On-site", match: 79, salary: "$170K–$240K", posted: "5 days ago",
    tags: ["Fintech", "Enterprise", "Complex Flows"], logo: "St", status: "new",
  },
];

const matchColor = (m: number) => m >= 90 ? "#10b981" : m >= 80 ? "#6366f1" : "#f59e0b";

const statusLabel: Record<string, { label: string; color: string; bg: string }> = {
  new: { label: "New", color: "#6366f1", bg: "rgba(99,102,241,0.1)" },
  saved: { label: "Saved", color: "#8b5cf6", bg: "rgba(139,92,246,0.1)" },
  applied: { label: "Applied", color: "#10b981", bg: "rgba(16,185,129,0.1)" },
};

export function Opportunities() {
  const [filter, setFilter] = useState("all");
  const filters = ["all", "new", "saved", "applied"];

  const filtered = filter === "all" ? JOBS : JOBS.filter(j => j.status === filter);

  return (
    <div className="flex flex-col h-full overflow-hidden">
      {/* Header */}
      <div className="px-6 py-4 flex items-center justify-between flex-shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        <div>
          <h2 style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "15px", color: "#e8eaf0" }}>Opportunities</h2>
          <p style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#7b7f96", marginTop: "2px" }}>AI-matched roles based on your profile</p>
        </div>
        <button
          className="flex items-center gap-2 px-3 py-1.5 rounded-lg transition-all"
          style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "#7b7f96" }}
          onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#c4c6d4"}
          onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "#7b7f96"}
        >
          <Filter size={13} />
          <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12.5px", fontWeight: 500 }}>Filter</span>
        </button>
      </div>

      {/* Filters */}
      <div className="px-6 py-3 flex gap-2 flex-shrink-0" style={{ borderBottom: "1px solid rgba(255,255,255,0.05)" }}>
        {filters.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className="px-3 py-1 rounded-lg capitalize transition-all duration-150"
            style={{
              fontFamily: "Inter, sans-serif",
              fontSize: "12.5px",
              fontWeight: 500,
              color: filter === f ? "#6366f1" : "#7b7f96",
              background: filter === f ? "rgba(99,102,241,0.12)" : "rgba(255,255,255,0.04)",
              border: `1px solid ${filter === f ? "rgba(99,102,241,0.25)" : "rgba(255,255,255,0.07)"}`,
            }}
          >
            {f}
          </button>
        ))}
      </div>

      {/* Job list */}
      <div className="flex-1 overflow-y-auto px-6 py-4 flex flex-col gap-3" style={{ scrollbarWidth: "none" }}>
        {filtered.map(job => {
          const mc = matchColor(job.match);
          const sl = statusLabel[job.status];
          return (
            <div
              key={job.id}
              className="rounded-xl p-4 transition-all duration-150 cursor-pointer"
              style={{
                background: "rgba(255,255,255,0.04)",
                border: "1px solid rgba(255,255,255,0.07)",
                backdropFilter: "blur(20px)",
              }}
              onMouseEnter={e => (e.currentTarget as HTMLElement).style.borderColor = "rgba(99,102,241,0.2)"}
              onMouseLeave={e => (e.currentTarget as HTMLElement).style.borderColor = "rgba(255,255,255,0.07)"}
            >
              <div className="flex items-start gap-3">
                {/* Logo */}
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)" }}
                >
                  <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 700, fontSize: "12px", color: "#e8eaf0" }}>{job.logo}</span>
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex items-center gap-2">
                        <span style={{ fontFamily: "Inter, sans-serif", fontWeight: 600, fontSize: "14px", color: "#e8eaf0" }}>{job.role}</span>
                        <span
                          className="px-1.5 py-0.5 rounded-md"
                          style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "9.5px", color: sl.color, background: sl.bg }}
                        >
                          {sl.label}
                        </span>
                      </div>
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "13px", color: "#7b7f96" }}>{job.company}</span>
                    </div>

                    {/* Match score */}
                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                      <div
                        className="flex items-center gap-1 px-2 py-0.5 rounded-lg"
                        style={{ background: `${mc}15`, border: `1px solid ${mc}30` }}
                      >
                        <Zap size={10} style={{ color: mc }} />
                        <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "11px", fontWeight: 600, color: mc }}>{job.match}%</span>
                      </div>
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "11px", color: "#7b7f96" }}>match</span>
                    </div>
                  </div>

                  {/* Meta */}
                  <div className="flex items-center gap-3 mt-2">
                    <div className="flex items-center gap-1">
                      <MapPin size={11} style={{ color: "#7b7f96" }} />
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#7b7f96" }}>{job.location}</span>
                    </div>
                    <div className="flex items-center gap-1">
                      <Clock size={11} style={{ color: "#7b7f96" }} />
                      <span style={{ fontFamily: "Inter, sans-serif", fontSize: "12px", color: "#7b7f96" }}>{job.posted}</span>
                    </div>
                    <span style={{ fontFamily: "JetBrains Mono, monospace", fontSize: "11px", color: "#c4c6d4" }}>{job.salary}</span>
                  </div>

                  {/* Tags */}
                  <div className="flex items-center gap-2 mt-2.5 flex-wrap">
                    {job.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-2 py-0.5 rounded-md"
                        style={{ fontFamily: "Inter, sans-serif", fontSize: "11.5px", color: "#7b7f96", background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.07)" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2 mt-3 pt-3" style={{ borderTop: "1px solid rgba(255,255,255,0.05)" }}>
                <button
                  className="flex-1 py-2 rounded-lg transition-all duration-150"
                  style={{
                    background: "linear-gradient(135deg, rgba(99,102,241,0.15) 0%, rgba(139,92,246,0.15) 100%)",
                    border: "1px solid rgba(99,102,241,0.25)",
                    fontFamily: "Inter, sans-serif",
                    fontSize: "12.5px",
                    fontWeight: 500,
                    color: "#6366f1",
                  }}
                >
                  View Role
                </button>
                <button
                  className="py-2 px-3 rounded-lg transition-all duration-150"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "#7b7f96" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#c4c6d4"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "#7b7f96"}
                >
                  <Bookmark size={13} />
                </button>
                <button
                  className="py-2 px-3 rounded-lg transition-all duration-150"
                  style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)", color: "#7b7f96" }}
                  onMouseEnter={e => (e.currentTarget as HTMLElement).style.color = "#c4c6d4"}
                  onMouseLeave={e => (e.currentTarget as HTMLElement).style.color = "#7b7f96"}
                >
                  <ExternalLink size={13} />
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
