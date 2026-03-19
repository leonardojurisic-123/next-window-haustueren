import { useRef, useEffect, useState } from "react";

const DOOR = "https://res.cloudinary.com/daubg41l9/image/upload/v1772796972/door_ruyx8u.png";

const phases = [
  { scale: 0.82, ry: -18, rx: 3, pos: "50% 50%", label: "", sub: "", cta: false },
  {
    scale: 1.0,
    ry: 0,
    rx: 0,
    pos: "50% 50%",
    label: "Massivholz aus österreichischer Eiche",
    sub: "Handverlesenes Naturmaterial · Zeitlos & robust",
    cta: false,
  },
  {
    scale: 1.9,
    ry: 10,
    rx: -4,
    pos: "28% 35%",
    label: "Präzisions-Griff aus Edelstahl",
    sub: "Mattgebürstet · Ergonomisch · Korrosionsbeständig",
    cta: false,
  },
  {
    scale: 2.1,
    ry: -6,
    rx: 2,
    pos: "55% 48%",
    label: "Natürliche Maserung, handgeschliffen",
    sub: "Jede Tür ein Unikat · Lebendige Holzstruktur",
    cta: false,
  },
  {
    scale: 1.7,
    ry: 12,
    rx: -2,
    pos: "50% 92%",
    label: "Präzisionsgefertigter Stahlrahmen",
    sub: "Anthrazit pulverbeschichtet · Wärmegedämmt",
    cta: false,
  },
  { scale: 1.0, ry: 0, rx: 0, pos: "50% 50%", label: "Ihre Tür. Ihr Charakter.", sub: "", cta: true },
];

function lerp(a, b, t) {
  return a + (b - a) * Math.max(0, Math.min(1, t));
}
function ease(t) {
  return t < 0.5 ? 2 * t * t : -1 + (4 - 2 * t) * t;
}
const STEP = 1 / phases.length;

export default function DoorScrollReveal() {
  const ref = useRef(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const fn = () => {
      const el = ref.current;
      if (!el) return;
      const top = el.getBoundingClientRect().top;
      const total = el.offsetHeight - window.innerHeight;
      setP(Math.max(0, Math.min(1, -top / total)));
    };
    window.addEventListener("scroll", fn, { passive: true });
    fn();
    return () => window.removeEventListener("scroll", fn);
  }, []);
  const idx = Math.min(phases.length - 2, Math.floor(p / STEP));
  const t = ease((p - idx * STEP) / STEP);
  const a = phases[idx],
    b = phases[idx + 1];
  const sc = lerp(a.scale, b.scale, t);
  const ry = lerp(a.ry, b.ry, t);
  const rx = lerp(a.rx, b.rx, t);
  const phaseIdx = Math.min(phases.length - 1, Math.round(p / STEP));
  const phase = phases[phaseIdx];
  const showLabel = phaseIdx >= 1 && !phase.cta;
  const showCTA = phase.cta;
  return (
    <div ref={ref} style={{ height: "520vh", background: "#0a0a0a", position: "relative" }}>
      <div
        style={{
          position: "sticky",
          top: 0,
          height: "100vh",
          overflow: "hidden",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: "radial-gradient(ellipse at 20% 50%,rgba(139,90,43,.08),transparent 60%)",
            pointerEvents: "none",
          }}
        />
        <div
          style={{
            position: "absolute",
            right: "2rem",
            top: "50%",
            transform: "translateY(-50%)",
            display: "flex",
            flexDirection: "column",
            gap: 10,
            zIndex: 10,
          }}
        >
          {phases.slice(1).map((_, i) => {
            const active = phaseIdx === i + 1;
            return (
              <div
                key={i}
                style={{
                  width: active ? 10 : 5,
                  height: active ? 10 : 5,
                  borderRadius: "50%",
                  background: active ? "#d4a96a" : "rgba(255,255,255,.25)",
                  transition: "all .3s ease",
                  boxShadow: active ? "0 0 8px rgba(212,169,106,.6)" : "none",
                }}
              />
            );
          })}
        </div>
        <div
          style={{
            width: "min(340px,36vw)",
            height: "min(640px,74vh)",
            borderRadius: 4,
            overflow: "hidden",
            boxShadow: "0 30px 100px rgba(0,0,0,.85)",
            flexShrink: 0,
          }}
        >
          <img
            src={DOOR}
            alt="Tür"
            draggable={false}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "cover",
              objectPosition: a.pos,
              transform: "perspective(1200px) rotateY(" + ry + "deg) rotateX(" + rx + "deg) scale(" + sc + ")",
              transition: "transform .7s cubic-bezier(.25,.46,.45,.94)",
              display: "block",
            }}
          />
        </div>
        <div
          style={{
            position: "absolute",
            left: "max(2rem,5vw)",
            top: "50%",
            transform: "translateY(-50%)",
            maxWidth: 260,
            opacity: showLabel ? 1 : 0,
            transition: "opacity .5s ease",
            pointerEvents: "none",
          }}
        >
          <div style={{ width: 32, height: 1, background: "rgba(212,169,106,.7)", marginBottom: 12 }} />
          <p
            style={{
              fontSize: "clamp(.9rem,1.4vw,1.15rem)",
              fontWeight: 500,
              color: "#f5f0e8",
              lineHeight: 1.3,
              marginBottom: 8,
              fontFamily: "Georgia,serif",
            }}
          >
            {phase.label}
          </p>
          <p
            style={{
              fontSize: "clamp(.6rem,.85vw,.78rem)",
              color: "rgba(200,185,165,.7)",
              lineHeight: 1.6,
              letterSpacing: ".04em",
              textTransform: "uppercase",
            }}
          >
            {phase.sub}
          </p>
        </div>
        <div
          style={{
            position: "absolute",
            left: "max(2rem,5vw)",
            top: "50%",
            transform: "translateY(-50%)",
            maxWidth: 300,
            opacity: showCTA ? 1 : 0,
            transition: "opacity .7s ease",
            pointerEvents: showCTA ? "auto" : "none",
          }}
        >
          <h2
            style={{
              fontSize: "clamp(1.6rem,2.8vw,2.5rem)",
              fontWeight: 400,
              color: "#f5f0e8",
              lineHeight: 1.2,
              marginBottom: 16,
              fontFamily: "Georgia,serif",
            }}
          >
            Ihre Tür.
            <br />
            <span style={{ color: "#d4a96a" }}>Ihr Charakter.</span>
          </h2>
          <p style={{ fontSize: ".85rem", color: "rgba(200,185,165,.7)", marginBottom: 24, lineHeight: 1.7 }}>
            Jede Tür ist ein Unikat — gefertigt nach Ihren Wünschen.
          </p>
          <a
            href="#configurator"
            style={{
              display: "inline-block",
              padding: "12px 28px",
              border: "1px solid rgba(212,169,106,.6)",
              color: "#d4a96a",
              fontSize: ".72rem",
              letterSpacing: ".14em",
              textTransform: "uppercase",
              textDecoration: "none",
            }}
          >
            Jetzt konfigurieren
          </a>
        </div>
        <div
          style={{
            position: "absolute",
            bottom: "1.5rem",
            left: "50%",
            transform: "translateX(-50%)",
            opacity: p < 0.04 ? 1 : 0,
            transition: "opacity .4s ease",
            textAlign: "center",
          }}
        >
          <span
            style={{
              fontSize: ".58rem",
              letterSpacing: ".2em",
              textTransform: "uppercase",
              color: "rgba(255,255,255,.3)",
            }}
          >
            Scrollen zum Entdecken
          </span>
          <div
            style={{
              width: 1,
              height: 32,
              background: "linear-gradient(to bottom,rgba(212,169,106,.5),transparent)",
              margin: "8px auto 0",
            }}
          />
        </div>
      </div>
    </div>
  );
}
