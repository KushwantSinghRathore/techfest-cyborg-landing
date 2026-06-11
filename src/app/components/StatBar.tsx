interface StatBarProps {
  label: string;
  value: string;
  percentage: number;
  color?: string;
}

export function StatBar({ label, value, percentage, color = "#00f3ff" }: StatBarProps) {
  return (
    <div style={{ fontFamily: "'Share Tech Mono', monospace" }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.35rem" }}>
        <span style={{ color: "rgba(0,243,255,0.6)", fontSize: "0.72rem", letterSpacing: "0.1em" }}>{label}</span>
        <span style={{ color, fontSize: "0.72rem", letterSpacing: "0.1em" }}>{value}</span>
      </div>
      <div style={{ height: "4px", background: "rgba(0,243,255,0.08)", borderRadius: "2px", overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            width: `${percentage}%`,
            background: `linear-gradient(90deg, ${color}, ${color}aa)`,
            boxShadow: `0 0 8px ${color}`,
            borderRadius: "2px",
            transition: "width 1s ease",
          }}
        />
      </div>
    </div>
  );
}
