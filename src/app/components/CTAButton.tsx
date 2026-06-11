import { useState } from "react";

interface CTAButtonProps {
  onClick?: () => void;
}

export function CTAButton({ onClick }: CTAButtonProps) {
  const [hovered, setHovered] = useState(false);
  const [pressed, setPressed] = useState(false);

  return (
    <>
      <style>{`
        @keyframes sweep {
          0%   { left: -120%; }
          100% { left: 120%; }
        }
        @keyframes btn-pulse-border {
          0%,100% { box-shadow: 0 0 12px #00f3ff, 0 0 40px rgba(0,243,255,0.4), 0 0 80px rgba(0,243,255,0.15), inset 0 0 20px rgba(0,243,255,0.05); }
          50%      { box-shadow: 0 0 20px #00f3ff, 0 0 60px rgba(0,243,255,0.6), 0 0 120px rgba(0,243,255,0.3), inset 0 0 30px rgba(0,243,255,0.1); }
        }
        @keyframes btn-hover-glow {
          0%,100% { box-shadow: 0 0 20px #00f3ff, 0 0 60px rgba(0,243,255,0.7), 0 0 120px rgba(0,243,255,0.4), 0 8px 40px rgba(0,243,255,0.5), inset 0 0 30px rgba(0,243,255,0.1); }
          50%      { box-shadow: 0 0 30px #00f3ff, 0 0 80px rgba(0,243,255,0.9), 0 0 160px rgba(0,243,255,0.5), 0 12px 60px rgba(0,243,255,0.6), inset 0 0 40px rgba(0,243,255,0.15); }
        }
        .cta-btn {
          position: relative;
          overflow: hidden;
          font-family: 'Orbitron', monospace;
          font-weight: 700;
          letter-spacing: 0.15em;
          font-size: clamp(0.8rem, 2vw, 1rem);
          padding: 1rem 2.5rem;
          background: transparent;
          border: 2px solid #00f3ff;
          color: #00f3ff;
          cursor: pointer;
          text-transform: uppercase;
          clip-path: polygon(12px 0%, 100% 0%, calc(100% - 12px) 100%, 0% 100%);
          transition: color 0.2s, background 0.2s, transform 0.1s;
          animation: btn-pulse-border 2.5s ease-in-out infinite;
        }
        .cta-btn:hover {
          color: #05050a;
          background: rgba(0,243,255,0.08);
          animation: btn-hover-glow 1.5s ease-in-out infinite;
        }
        .cta-btn:active {
          transform: scale(0.97);
        }
        .cta-btn .sweep-ray {
          position: absolute;
          top: -20%;
          width: 60%;
          height: 140%;
          background: linear-gradient(105deg, transparent 20%, rgba(255,255,255,0.35) 50%, rgba(0,243,255,0.2) 60%, transparent 80%);
          transform: skewX(-15deg);
          pointer-events: none;
          animation: none;
        }
        .cta-btn:hover .sweep-ray {
          animation: sweep 0.65s ease-in-out forwards;
        }
        .cta-btn .btn-label {
          position: relative;
          z-index: 1;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        .cta-btn .corner-tl,
        .cta-btn .corner-br {
          position: absolute;
          width: 8px;
          height: 8px;
          border-color: #ff0055;
        }
        .cta-btn .corner-tl {
          top: 3px; left: 14px;
          border-top: 2px solid; border-left: 2px solid;
        }
        .cta-btn .corner-br {
          bottom: 3px; right: 14px;
          border-bottom: 2px solid; border-right: 2px solid;
        }
        .access-indicator {
          width: 8px; height: 8px;
          border-radius: 50%;
          background: #00f3ff;
          animation: blink-indicator 1s step-end infinite;
        }
        .cta-btn:hover .access-indicator {
          background: #05050a;
        }
        @keyframes blink-indicator { 0%,100%{opacity:1} 50%{opacity:0.2} }
      `}</style>
      <button
        className="cta-btn"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onMouseDown={() => setPressed(true)}
        onMouseUp={() => setPressed(false)}
        onClick={onClick}
      >
        <span className="sweep-ray" />
        <span className="corner-tl" />
        <span className="corner-br" />
        <span className="btn-label">
          <span className="access-indicator" />
          INITIALIZE ACCESS
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" style={{ opacity: hovered ? 1 : 0.6, transition: "opacity 0.2s" }}>
            <path d="M8 1L15 8L8 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            <path d="M1 8H15" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
          </svg>
        </span>
      </button>
    </>
  );
}
