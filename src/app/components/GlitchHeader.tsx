import { useEffect, useState } from "react";

interface GlitchHeaderProps {
  text: string;
}

export function GlitchHeader({ text }: GlitchHeaderProps) {
  const [glitching, setGlitching] = useState(false);

  useEffect(() => {
    const trigger = () => {
      setGlitching(true);
      setTimeout(() => setGlitching(false), 300 + Math.random() * 400);
    };

    const loop = () => {
      const delay = 2000 + Math.random() * 3000;
      setTimeout(() => {
        trigger();
        loop();
      }, delay);
    };
    loop();
  }, []);

  return (
    <div className="glitch-wrapper" style={{ position: "relative", display: "inline-block" }}>
      <style>{`
        @keyframes glitch-clip-1 {
          0%   { clip-path: inset(20% 0 60% 0); transform: translate(-3px, 0); }
          20%  { clip-path: inset(60% 0 10% 0); transform: translate(3px, 0); }
          40%  { clip-path: inset(40% 0 40% 0); transform: translate(-2px, 1px); }
          60%  { clip-path: inset(10% 0 75% 0); transform: translate(4px, 0); }
          80%  { clip-path: inset(70% 0 5%  0); transform: translate(-3px, -1px); }
          100% { clip-path: inset(30% 0 50% 0); transform: translate(0, 0); }
        }
        @keyframes glitch-clip-2 {
          0%   { clip-path: inset(55% 0 25% 0); transform: translate(3px, 0); }
          25%  { clip-path: inset(15% 0 65% 0); transform: translate(-4px, 1px); }
          50%  { clip-path: inset(75% 0 10% 0); transform: translate(2px, -1px); }
          75%  { clip-path: inset(35% 0 45% 0); transform: translate(-3px, 0); }
          100% { clip-path: inset(5%  0 80% 0); transform: translate(4px, 1px); }
        }
        @keyframes pulse-glow {
          0%, 100% { text-shadow: 0 0 20px #00f3ff, 0 0 40px #00f3ff, 0 0 80px rgba(0,243,255,0.4); }
          50%       { text-shadow: 0 0 30px #00f3ff, 0 0 60px #00f3ff, 0 0 120px rgba(0,243,255,0.6); }
        }
        .glitch-base {
          font-family: 'Orbitron', monospace;
          font-weight: 900;
          letter-spacing: 0.05em;
          color: #00f3ff;
          animation: pulse-glow 3s ease-in-out infinite;
          position: relative;
          display: inline-block;
        }
        .glitch-layer {
          position: absolute;
          inset: 0;
          font-family: 'Orbitron', monospace;
          font-weight: 900;
          letter-spacing: 0.05em;
          pointer-events: none;
        }
        .glitch-active .glitch-layer-1 {
          color: #ff0055;
          animation: glitch-clip-1 0.15s steps(1) infinite;
        }
        .glitch-active .glitch-layer-2 {
          color: #00f3ff;
          animation: glitch-clip-2 0.12s steps(1) infinite;
          filter: blur(0.5px);
        }
      `}</style>
      <span className={`glitch-base ${glitching ? "glitch-active" : ""}`} style={{ fontSize: "clamp(2.5rem, 8vw, 6rem)" }}>
        {text}
        {glitching && (
          <>
            <span className="glitch-layer glitch-layer-1" aria-hidden="true">{text}</span>
            <span className="glitch-layer glitch-layer-2" aria-hidden="true">{text}</span>
          </>
        )}
      </span>
    </div>
  );
}
