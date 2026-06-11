import { useState, useEffect } from "react";
import { MatrixRain } from "./components/MatrixRain";
import { GlitchHeader } from "./components/GlitchHeader";
import { HUDPanel } from "./components/HUDPanel";
import { SystemTerminal } from "./components/SystemTerminal";
import { CTAButton } from "./components/CTAButton";
import { StatBar } from "./components/StatBar";

const COUNTDOWN = { days: 12, hours: 7, minutes: 33, seconds: 0 };

function useCountdown() {
  const [time, setTime] = useState(COUNTDOWN);
  useEffect(() => {
    const interval = setInterval(() => {
      setTime((t) => {
        let { days, hours, minutes, seconds } = t;
        seconds--;
        if (seconds < 0) { seconds = 59; minutes--; }
        if (minutes < 0) { minutes = 59; hours--; }
        if (hours < 0) { hours = 23; days--; }
        if (days < 0) return t;
        return { days, hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  return time;
}

function CountdownUnit({ value, label }: { value: number; label: string }) {
  const display = String(value).padStart(2, "0");
  return (
    <div style={{ textAlign: "center", minWidth: "60px" }}>
      <div
        style={{
          fontFamily: "'Orbitron', monospace",
          fontSize: "clamp(1.6rem, 4vw, 2.8rem)",
          fontWeight: 700,
          color: "#00f3ff",
          textShadow: "0 0 12px #00f3ff, 0 0 30px rgba(0,243,255,0.5)",
          lineHeight: 1,
          letterSpacing: "0.05em",
        }}
      >
        {display}
      </div>
      <div
        style={{
          fontFamily: "'Share Tech Mono', monospace",
          fontSize: "0.6rem",
          color: "rgba(0,243,255,0.5)",
          letterSpacing: "0.2em",
          marginTop: "0.4rem",
          textTransform: "uppercase",
        }}
      >
        {label}
      </div>
    </div>
  );
}

function CountdownSeparator() {
  return (
    <span
      style={{
        fontFamily: "'Orbitron', monospace",
        fontSize: "clamp(1.2rem, 3vw, 2rem)",
        color: "#ff0055",
        textShadow: "0 0 10px #ff0055",
        alignSelf: "flex-start",
        marginTop: "0.1rem",
        animation: "blink-sep 1s step-end infinite",
      }}
    >
      :
    </span>
  );
}

function NavBar() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 100,
        fontFamily: "'Share Tech Mono', monospace",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0.75rem 2rem",
        background: "rgba(5,5,10,0.8)",
        backdropFilter: "blur(12px)",
        borderBottom: "1px solid rgba(0,243,255,0.12)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
        <div style={{ width: 8, height: 8, background: "#00f3ff", boxShadow: "0 0 8px #00f3ff", borderRadius: "1px" }} />
        <span style={{ color: "#00f3ff", fontSize: "0.75rem", letterSpacing: "0.15em" }}>TECHFEST_OS</span>
        <span style={{ color: "rgba(0,243,255,0.3)", fontSize: "0.65rem", marginLeft: "0.25rem" }}>v30.0.0</span>
      </div>
      <div style={{ display: "flex", gap: "2rem" }}>
        {["OVERVIEW", "EVENTS", "SPEAKERS", "REGISTER"].map((item) => (
          <a
            key={item}
            href="#"
            style={{
              color: "rgba(0,243,255,0.55)",
              textDecoration: "none",
              fontSize: "0.7rem",
              letterSpacing: "0.12em",
              transition: "color 0.2s, text-shadow 0.2s",
            }}
            onMouseEnter={(e) => {
              (e.target as HTMLAnchorElement).style.color = "#00f3ff";
              (e.target as HTMLAnchorElement).style.textShadow = "0 0 8px #00f3ff";
            }}
            onMouseLeave={(e) => {
              (e.target as HTMLAnchorElement).style.color = "rgba(0,243,255,0.55)";
              (e.target as HTMLAnchorElement).style.textShadow = "none";
            }}
          >
            {item}
          </a>
        ))}
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", fontSize: "0.65rem", color: "#00ff41" }}>
        <span style={{ width: 6, height: 6, background: "#00ff41", borderRadius: "50%", display: "inline-block", boxShadow: "0 0 6px #00ff41" }} />
        LIVE
      </div>
    </nav>
  );
}

export default function App() {
  const time = useCountdown();
  const [accessed, setAccessed] = useState(false);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#05050a",
        color: "#e0f7fa",
        position: "relative",
        overflowX: "hidden",
        fontFamily: "'Share Tech Mono', monospace",
      }}
    >
      <style>{`
        @keyframes blink-sep { 0%,100%{opacity:1} 50%{opacity:0.1} }
        @keyframes float-up {
          0%   { transform: translateY(20px); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        @keyframes subtlefloat {
          0%,100% { transform: translateY(0); }
          50%      { transform: translateY(-6px); }
        }
        @keyframes rotate-ring {
          from { transform: rotate(0deg); }
          to   { transform: rotate(360deg); }
        }
        @keyframes rotate-ring-rev {
          from { transform: rotate(0deg); }
          to   { transform: rotate(-360deg); }
        }
        @keyframes grid-pulse {
          0%,100% { opacity: 0.04; }
          50%      { opacity: 0.08; }
        }
        .fade-in-0 { animation: float-up 0.8s ease forwards; }
        .fade-in-1 { animation: float-up 0.8s 0.2s ease both; }
        .fade-in-2 { animation: float-up 0.8s 0.4s ease both; }
        .fade-in-3 { animation: float-up 0.8s 0.6s ease both; }
        .fade-in-4 { animation: float-up 0.8s 0.8s ease both; }
        .section-tag {
          font-family: 'Share Tech Mono', monospace;
          font-size: 0.65rem;
          letter-spacing: 0.25em;
          color: rgba(0,243,255,0.45);
          text-transform: uppercase;
          margin-bottom: 0.5rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        .section-tag::before {
          content: '';
          display: inline-block;
          width: 20px;
          height: 1px;
          background: rgba(0,243,255,0.45);
        }
        .divider-line {
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(0,243,255,0.3), rgba(255,0,85,0.2), transparent);
          margin: 0;
        }
        ::-webkit-scrollbar { width: 4px; }
        ::-webkit-scrollbar-track { background: transparent; }
        ::-webkit-scrollbar-thumb { background: rgba(0,243,255,0.2); border-radius: 2px; }
      `}</style>

      {/* Background */}
      <MatrixRain />

      {/* Grid overlay */}
      <div
        style={{
          position: "fixed",
          inset: 0,
          backgroundImage: `
            linear-gradient(rgba(0,243,255,0.06) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0,243,255,0.06) 1px, transparent 1px)
          `,
          backgroundSize: "60px 60px",
          pointerEvents: "none",
          animation: "grid-pulse 4s ease-in-out infinite",
          zIndex: 0,
        }}
      />

      {/* Radial spotlight */}
      <div
        style={{
          position: "fixed",
          top: "40%",
          left: "50%",
          transform: "translate(-50%,-50%)",
          width: "70vw",
          height: "70vw",
          borderRadius: "50%",
          background: "radial-gradient(ellipse, rgba(0,243,255,0.04) 0%, transparent 65%)",
          pointerEvents: "none",
          zIndex: 0,
        }}
      />

      <NavBar />

      {/* Main content */}
      <main
        style={{
          position: "relative",
          zIndex: 10,
          paddingTop: "6rem",
          paddingBottom: "4rem",
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
        }}
      >
        {/* Hero section */}
        <section
          style={{
            width: "100%",
            maxWidth: "900px",
            padding: "0 1.5rem",
            textAlign: "center",
            marginBottom: "3rem",
          }}
        >
          <div className="section-tag fade-in-0" style={{ justifyContent: "center" }}>
            ANNUAL TECHNOLOGY FESTIVAL // EDITION_30
          </div>

          <div className="fade-in-1" style={{ marginBottom: "0.75rem" }}>
            <GlitchHeader text="TECHFEST 30" />
          </div>

          <div
            className="fade-in-2"
            style={{
              fontFamily: "'Orbitron', monospace",
              fontSize: "clamp(0.7rem, 1.8vw, 0.95rem)",
              letterSpacing: "0.35em",
              color: "#ff0055",
              textShadow: "0 0 12px rgba(255,0,85,0.6)",
              marginBottom: "1rem",
              textTransform: "uppercase",
            }}
          >
            ◈ CYBORG CONVERGENCE — THE 30TH NEXUS ◈
          </div>

          <p
            className="fade-in-3"
            style={{
              color: "rgba(224,247,250,0.5)",
              fontSize: "clamp(0.8rem, 1.5vw, 0.9rem)",
              lineHeight: 1.8,
              maxWidth: "600px",
              margin: "0 auto 2rem",
              fontFamily: "'Share Tech Mono', monospace",
              letterSpacing: "0.04em",
            }}
          >
            IIT Bombay's flagship technology festival enters its 30th iteration.
            Three decades of engineering the future. This cycle: the machine meets the mind.
          </p>
        </section>

        {/* HUD Panel */}
        <section
          className="fade-in-4"
          style={{
            width: "100%",
            maxWidth: "900px",
            padding: "0 1.5rem",
          }}
        >
          <HUDPanel>
            {/* Countdown */}
            <div style={{ marginBottom: "2.5rem", textAlign: "center" }}>
              <div className="section-tag" style={{ justifyContent: "center", marginBottom: "1.25rem" }}>
                TIME TO INITIALIZATION
              </div>
              <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-start", gap: "1rem", flexWrap: "wrap" }}>
                <CountdownUnit value={time.days} label="DAYS" />
                <CountdownSeparator />
                <CountdownUnit value={time.hours} label="HRS" />
                <CountdownSeparator />
                <CountdownUnit value={time.minutes} label="MIN" />
                <CountdownSeparator />
                <CountdownUnit value={time.seconds} label="SEC" />
              </div>
            </div>

            <div className="divider-line" style={{ marginBottom: "2rem" }} />

            {/* Stats grid */}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
                gap: "1rem",
                marginBottom: "2rem",
              }}
            >
              <StatBar label="REGISTRATIONS" value="87,420 / 100K" percentage={87} color="#00f3ff" />
              <StatBar label="EVENTS LOADED" value="142 / 142" percentage={100} color="#00ff41" />
              <StatBar label="SPEAKERS SYNCED" value="60 / 80" percentage={75} color="#ff0055" />
              <StatBar label="SPONSORS LINKED" value="48 / 60" percentage={80} color="#ffd700" />
            </div>

            <div className="divider-line" style={{ marginBottom: "2rem" }} />

            {/* Terminal */}
            <div style={{ marginBottom: "2rem" }}>
              <div className="section-tag" style={{ marginBottom: "0.75rem" }}>
                LIVE SYSTEM TERMINAL
              </div>
              <SystemTerminal />
            </div>

            {/* CTA */}
            <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "1rem" }}>
              <CTAButton onClick={() => setAccessed(true)} />
              {accessed && (
                <p
                  style={{
                    fontFamily: "'Share Tech Mono', monospace",
                    fontSize: "0.72rem",
                    color: "#00ff41",
                    letterSpacing: "0.1em",
                    textShadow: "0 0 8px #00ff41",
                    animation: "float-up 0.4s ease forwards",
                  }}
                >
                  &gt; ACCESS GRANTED — WELCOME TO NEXUS_30
                </p>
              )}
              <p style={{ fontFamily: "'Share Tech Mono', monospace", fontSize: "0.65rem", color: "rgba(0,243,255,0.3)", letterSpacing: "0.1em" }}>
                SECURE CHANNEL // 256-BIT CYPHER ACTIVE
              </p>
            </div>
          </HUDPanel>
        </section>

        {/* Feature chips */}
        <section
          style={{
            width: "100%",
            maxWidth: "900px",
            padding: "2rem 1.5rem 0",
            display: "flex",
            flexWrap: "wrap",
            gap: "0.75rem",
            justifyContent: "center",
          }}
        >
          {[
            { label: "HACKATHON", value: "48H" },
            { label: "PRIZE POOL", value: "₹1CR+" },
            { label: "WORKSHOPS", value: "60+" },
            { label: "SPEAKERS", value: "80+" },
            { label: "COUNTRIES", value: "34" },
            { label: "EDITIONS", value: "30" },
          ].map((chip) => (
            <div
              key={chip.label}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "0.5rem",
                padding: "0.45rem 1rem",
                border: "1px solid rgba(0,243,255,0.18)",
                background: "rgba(0,243,255,0.04)",
                borderRadius: "2px",
                fontFamily: "'Share Tech Mono', monospace",
                fontSize: "0.7rem",
                letterSpacing: "0.1em",
                cursor: "default",
                transition: "border-color 0.2s, background 0.2s",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(0,243,255,0.5)";
                (e.currentTarget as HTMLDivElement).style.background = "rgba(0,243,255,0.08)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLDivElement).style.borderColor = "rgba(0,243,255,0.18)";
                (e.currentTarget as HTMLDivElement).style.background = "rgba(0,243,255,0.04)";
              }}
            >
              <span style={{ color: "rgba(0,243,255,0.45)" }}>{chip.label}</span>
              <span style={{ color: "#ff0055", textShadow: "0 0 8px rgba(255,0,85,0.5)" }}>{chip.value}</span>
            </div>
          ))}
        </section>

        {/* Footer */}
        <footer
          style={{
            marginTop: "3rem",
            fontFamily: "'Share Tech Mono', monospace",
            fontSize: "0.6rem",
            color: "rgba(0,243,255,0.2)",
            letterSpacing: "0.15em",
            textAlign: "center",
          }}
        >
          TECHFEST © 2025 // IIT BOMBAY // CYBERCORE_DIVISION // ALL SYSTEMS NOMINAL
        </footer>
      </main>
    </div>
  );
}
