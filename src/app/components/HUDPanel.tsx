import { ReactNode } from "react";

interface HUDPanelProps {
  children: ReactNode;
}

export function HUDPanel({ children }: HUDPanelProps) {
  return (
    <>
      <style>{`
        @keyframes border-pulse-cyan {
          0%,100% { box-shadow: 0 0 0 1px rgba(0,243,255,0.6), 0 0 20px rgba(0,243,255,0.2), 0 0 60px rgba(0,243,255,0.08), inset 0 0 40px rgba(0,243,255,0.03); }
          50%      { box-shadow: 0 0 0 1px rgba(0,243,255,0.9), 0 0 35px rgba(0,243,255,0.4), 0 0 100px rgba(0,243,255,0.15), inset 0 0 60px rgba(0,243,255,0.06); }
        }
        @keyframes corner-blink {
          0%,100%{ opacity:1 } 50%{ opacity:0.4 }
        }
        @keyframes scan-line {
          0%   { top: -4px; }
          100% { top: 100%; }
        }
        .hud-panel {
          position: relative;
          background: rgba(5, 5, 20, 0.72);
          backdrop-filter: blur(24px) saturate(120%);
          -webkit-backdrop-filter: blur(24px) saturate(120%);
          border: 1px solid rgba(0,243,255,0.4);
          border-radius: 2px;
          animation: border-pulse-cyan 3s ease-in-out infinite;
          overflow: hidden;
        }
        .hud-scan {
          position: absolute;
          left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, rgba(0,243,255,0.4), transparent);
          animation: scan-line 4s linear infinite;
          pointer-events: none;
        }
        .hud-corner {
          position: absolute;
          width: 18px; height: 18px;
          border-color: #00f3ff;
          animation: corner-blink 2s ease-in-out infinite;
        }
        .hud-corner.tl { top: 8px; left: 8px; border-top: 2px solid; border-left: 2px solid; }
        .hud-corner.tr { top: 8px; right: 8px; border-top: 2px solid; border-right: 2px solid; }
        .hud-corner.bl { bottom: 8px; left: 8px; border-bottom: 2px solid; border-left: 2px solid; }
        .hud-corner.br { bottom: 8px; right: 8px; border-bottom: 2px solid; border-right: 2px solid; }
        .hud-corner.tl { animation-delay: 0s; }
        .hud-corner.tr { animation-delay: 0.5s; }
        .hud-corner.bl { animation-delay: 1s; }
        .hud-corner.br { animation-delay: 1.5s; }
        .hud-top-bar {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 0.6rem 1.5rem;
          border-bottom: 1px solid rgba(0,243,255,0.15);
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.7rem;
          color: rgba(0,243,255,0.6);
          letter-spacing: 0.12em;
        }
        .hud-status-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #00ff41;
          display: inline-block;
          margin-right: 6px;
          animation: corner-blink 1.2s step-end infinite;
        }
        .hud-magenta-line {
          position: absolute;
          bottom: 0; left: 0; right: 0;
          height: 2px;
          background: linear-gradient(90deg, transparent, #ff0055, transparent);
          opacity: 0.7;
        }
      `}</style>
      <div className="hud-panel">
        <div className="hud-scan" />
        <div className="hud-corner tl" />
        <div className="hud-corner tr" />
        <div className="hud-corner bl" />
        <div className="hud-corner br" />
        <div className="hud-top-bar">
          <span>
            <span className="hud-status-dot" />
            SYS:ACTIVE // HUD_v30.0
          </span>
          <span>AUTH_LEVEL: UNRESTRICTED</span>
          <span style={{ color: "#ff0055" }}>◈ TECHFEST_30</span>
        </div>
        <div style={{ padding: "2rem 2rem 2.5rem" }}>{children}</div>
        <div className="hud-magenta-line" />
      </div>
    </>
  );
}
