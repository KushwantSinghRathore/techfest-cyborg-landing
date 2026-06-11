import { useEffect, useRef, useState } from "react";

const BOOT_LINES = [
  "> TECHFEST_OS v30.0.0 — BOOT SEQUENCE INITIATED",
  "> Loading kernel modules................ [OK]",
  "> Mounting neural filesystem........... [OK]",
  "> Initializing quantum entropy pool.... [OK]",
  "> Calibrating biometric sensors........ [OK]",
  "> Handshake with CYBERCORE grid........ [ESTABLISHED]",
  "> Decrypting attendee manifests......... [OK]",
  "> Spawning event daemon processes...... [OK]",
  "> Patching firmware: edition_30.patch.. [APPLIED]",
  "> Scanning threat matrix............... [CLEAN]",
  "> Activating holographic HUD layer..... [ONLINE]",
  "> EVENT STATUS: IMMINENT — T-MINUS 30 CYCLES",
  "> SYSTEM READY. AWAITING ACCESS AUTHORIZATION...",
  "> _",
];

export function SystemTerminal() {
  const [visibleLines, setVisibleLines] = useState<string[]>([]);
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [partialLine, setPartialLine] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (currentLine >= BOOT_LINES.length) return;

    const line = BOOT_LINES[currentLine];
    if (currentChar < line.length) {
      const delay = line[currentChar] === "." ? 30 : Math.random() > 0.95 ? 80 : 22;
      const t = setTimeout(() => {
        const next = line.slice(0, currentChar + 1);
        setPartialLine(next);
        setCurrentChar((c) => c + 1);
      }, delay);
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setVisibleLines((prev) => [...prev, line]);
        setPartialLine("");
        setCurrentChar(0);
        setCurrentLine((l) => l + 1);
      }, 180);
      return () => clearTimeout(t);
    }
  }, [currentLine, currentChar]);

  useEffect(() => {
    if (containerRef.current) {
      containerRef.current.scrollTop = containerRef.current.scrollHeight;
    }
  }, [visibleLines, partialLine]);

  const getLineColor = (line: string) => {
    if (line.includes("[OK]")) return "#00ff41";
    if (line.includes("[ESTABLISHED]") || line.includes("[APPLIED]") || line.includes("[ONLINE]")) return "#00ff41";
    if (line.includes("[CLEAN]")) return "#00ff41";
    if (line.includes("IMMINENT") || line.includes("AWAITING")) return "#ff0055";
    if (line.includes("BOOT") || line.includes("TECHFEST")) return "#00f3ff";
    return "#00ff41";
  };

  return (
    <div
      style={{
        background: "rgba(0,255,65,0.03)",
        border: "1px solid rgba(0,255,65,0.25)",
        borderRadius: "4px",
        padding: "1.25rem 1.5rem",
        fontFamily: "'Share Tech Mono', monospace",
        fontSize: "clamp(0.7rem, 1.5vw, 0.82rem)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* scanline overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,255,65,0.015) 2px, rgba(0,255,65,0.015) 4px)",
          pointerEvents: "none",
        }}
      />
      {/* header bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: "0.5rem",
          marginBottom: "1rem",
          paddingBottom: "0.75rem",
          borderBottom: "1px solid rgba(0,255,65,0.2)",
        }}
      >
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ff0055", display: "inline-block" }} />
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#ffd700", display: "inline-block" }} />
        <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#00ff41", display: "inline-block" }} />
        <span style={{ color: "rgba(0,255,65,0.5)", marginLeft: "0.5rem", fontSize: "0.75rem" }}>
          TECHFEST_OS — terminal@cybercore:~
        </span>
      </div>
      {/* lines */}
      <div
        ref={containerRef}
        style={{ maxHeight: "260px", overflowY: "auto", scrollbarWidth: "none" }}
      >
        {visibleLines.map((line, i) => (
          <div key={i} style={{ color: getLineColor(line), marginBottom: "0.25rem", lineHeight: 1.6 }}>
            {line}
          </div>
        ))}
        {partialLine && (
          <div style={{ color: getLineColor(BOOT_LINES[currentLine] || ""), lineHeight: 1.6 }}>
            {partialLine}
            <span
              style={{
                display: "inline-block",
                width: "0.55em",
                height: "1.1em",
                background: "#00ff41",
                marginLeft: "1px",
                verticalAlign: "text-bottom",
                animation: "blink 0.7s step-end infinite",
              }}
            />
          </div>
        )}
      </div>
      <style>{`
        @keyframes blink { 0%,100%{opacity:1} 50%{opacity:0} }
      `}</style>
    </div>
  );
}
