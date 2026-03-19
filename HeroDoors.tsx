import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useSpring, useInView } from "framer-motion";
import door1 from "@/assets/door-1.jpg";
import door2 from "@/assets/door-2.jpg";
import door3 from "@/assets/door-3.jpg";
import door4 from "@/assets/door-4.jpg";

const DOORS = [door1, door2, door3, door4];

const DOOR_CONFIGS = [
  { x: "-8%", y: "8%", rotate: -3, scale: 1.05, delay: 0.2 },
  { x: "6%", y: "-4%", rotate: 2, scale: 1.0, delay: 0.4 },
  { x: "-3%", y: "12%", rotate: -1.5, scale: 1.08, delay: 0.6 },
  { x: "10%", y: "2%", rotate: 3, scale: 1.02, delay: 0.8 },
];

function TextReveal({ children, delay = 0, className = "" }: { children: React.ReactNode; delay?: number; className?: string }) {
  return (
    <div className="overflow-hidden">
      <motion.div
        initial={{ y: "110%" }}
        animate={{ y: 0 }}
        transition={{ duration: 1.2, delay, ease: [0.16, 1, 0.3, 1] }}
        className={className}
      >
        {children}
      </motion.div>
    </div>
  );
}

export default function HeroDoors() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001,
  });

  // Parallax values for different layers
  const bgY = useTransform(smoothProgress, [0, 1], [0, 200]);
  const overlayOpacity = useTransform(smoothProgress, [0, 0.5], [0, 0.6]);
  const titleY = useTransform(smoothProgress, [0, 1], [0, -120]);
  const subtitleY = useTransform(smoothProgress, [0, 1], [0, -60]);

  // Door parallax — each moves at a different speed
  const doorY0 = useTransform(smoothProgress, [0, 1], [0, -80]);
  const doorY1 = useTransform(smoothProgress, [0, 1], [0, -140]);
  const doorY2 = useTransform(smoothProgress, [0, 1], [0, -50]);
  const doorY3 = useTransform(smoothProgress, [0, 1], [0, -110]);
  const doorYValues = [doorY0, doorY1, doorY2, doorY3];

  return (
    <section ref={containerRef} className="relative min-h-[110vh] overflow-hidden bg-[hsl(220,20%,6%)]">
      {/* Ambient glow layers */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[600px] h-[600px] rounded-full bg-[hsl(32,30%,50%)] opacity-[0.04] blur-[120px]" />
        <div className="absolute bottom-0 right-1/4 w-[500px] h-[500px] rounded-full bg-[hsl(220,20%,40%)] opacity-[0.03] blur-[100px]" />
      </div>

      {/* Grain texture overlay */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03] z-[5]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Scroll-driven darkening overlay */}
      <motion.div
        className="absolute inset-0 bg-black z-[3] pointer-events-none"
        style={{ opacity: overlayOpacity }}
      />

      {/* Door grid — asymmetric mosaic */}
      <div className="absolute inset-0 z-[2]">
        <div
          className={`
            grid h-full w-full gap-3 md:gap-4 p-4 md:p-8
            ${isMobile
              ? "grid-cols-2 grid-rows-2"
              : "grid-cols-12 grid-rows-6"
            }
          `}
        >
          {DOORS.map((src, i) => {
            const config = DOOR_CONFIGS[i];
            // Desktop: asymmetric spanning
            const gridClasses = isMobile
              ? ""
              : i === 0
                ? "col-span-5 row-span-4"
                : i === 1
                  ? "col-span-4 row-span-3 col-start-6"
                  : i === 2
                    ? "col-span-3 row-span-3 col-start-10 row-start-1"
                    : "col-span-7 row-span-3 col-start-6 row-start-4";

            return (
              <motion.div
                key={i}
                className={`relative overflow-hidden rounded-sm ${gridClasses}`}
                initial={{ opacity: 0, scale: 1.15, y: 60 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{
                  duration: 1.4,
                  delay: config.delay,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{ y: doorYValues[i] }}
              >
                {/* Image with hover zoom */}
                <motion.img
                  src={src}
                  alt={`Haustür Design ${i + 1}`}
                  className="absolute inset-0 w-full h-full object-cover"
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                  loading={i < 2 ? "eager" : "lazy"}
                />

                {/* Per-image gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 pointer-events-none" />

                {/* Subtle border */}
                <div className="absolute inset-0 ring-1 ring-white/[0.06] rounded-sm pointer-events-none" />
              </motion.div>
            );
          })}
        </div>
      </div>

      {/* Dark scrim for text readability */}
      <div className="absolute inset-0 z-[4] bg-gradient-to-b from-black/40 via-black/60 to-black/80 pointer-events-none" />

      {/* Hero text content */}
      <div className="relative z-10 flex flex-col justify-end min-h-[110vh] px-6 md:px-12 lg:px-20 pb-16 md:pb-24">
        {/* Top label */}
        <motion.div
          className="absolute top-8 md:top-12 left-6 md:left-12 lg:left-20"
          style={{ y: titleY }}
        >
          <TextReveal delay={1.0}>
            <span className="font-body text-[10px] md:text-xs tracking-[0.4em] uppercase text-white/40">
              Handgefertigt in Österreich
            </span>
          </TextReveal>
        </motion.div>

        {/* Main heading */}
        <motion.div style={{ y: titleY }} className="max-w-4xl">
          <TextReveal delay={1.2}>
            <h1 className="font-display text-[clamp(2.4rem,7vw,5.5rem)] font-medium text-white leading-[0.95] tracking-tight">
              Moderne
            </h1>
          </TextReveal>
          <TextReveal delay={1.35}>
            <h1 className="font-display text-[clamp(2.4rem,7vw,5.5rem)] font-medium leading-[0.95] tracking-tight">
              <span className="text-white">Haus</span>
              <span className="text-accent">türen</span>
            </h1>
          </TextReveal>
          <TextReveal delay={1.5}>
            <h1 className="font-display text-[clamp(2.4rem,7vw,5.5rem)] font-medium text-white leading-[0.95] tracking-tight italic">
              mit Charakter
            </h1>
          </TextReveal>
        </motion.div>

        {/* Subtitle + CTA row */}
        <motion.div
          className="mt-8 md:mt-12 flex flex-col md:flex-row md:items-end md:justify-between gap-8"
          style={{ y: subtitleY }}
        >
          <TextReveal delay={1.7}>
            <p className="font-body text-sm md:text-base text-white/45 leading-relaxed max-w-md">
              Design, Sicherheit und Materialität in perfekter Balance –
              für Eingänge, die Architektur und Persönlichkeit verbinden.
            </p>
          </TextReveal>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 2.0, ease: [0.16, 1, 0.3, 1] }}
          >
            <a
              href="#configurator"
              className="group inline-flex items-center gap-4 font-body text-xs md:text-sm tracking-[0.15em] uppercase text-accent hover:text-white transition-colors duration-500"
            >
              <span>Jetzt konfigurieren</span>
              <span className="block w-12 h-px bg-accent group-hover:w-20 transition-all duration-500" />
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2.4 }}
        >
          <span className="font-body text-[9px] md:text-[10px] tracking-[0.3em] uppercase text-white/25">
            Scrollen
          </span>
          <motion.div
            className="w-px h-8 bg-white/15 origin-top"
            animate={{ scaleY: [1, 0.3, 1] }}
            transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </motion.div>
      </div>
    </section>
  );
}
