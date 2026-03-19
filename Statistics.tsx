import { useRef, useState, useEffect } from "react";
import { motion } from "framer-motion";
import CountUp from "@/components/ui/CountUp";

const stats = [
  { to: 400, label: "Über 400 Türmodelle", suffix: "+", separator: false },
  { to: 6, label: "Nur 6 Wochen Lieferzeit", suffix: "", separator: false },
  { to: 500000, label: "Über 500.000 verbaute Inotherm Haustüren in Europa", suffix: "+", separator: true },
  { to: 5, label: "5 Jahre Garantie auf jede Haustür", suffix: " Jahre", separator: false },
];

const Statistics = () => {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="bg-background">
      <div ref={ref} className="max-w-5xl mx-auto px-6 pt-16 md:pt-24 pb-0">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14 md:mb-20"
        >
          <p className="font-body text-[10px] md:text-xs tracking-[0.35em] uppercase text-muted-foreground mb-4">
            Zahlen & Fakten
          </p>
          <h2 className="font-display text-xl md:text-3xl lg:text-4xl font-medium text-foreground leading-[1.12] tracking-tight text-balance">
            Qualität in Zahlen
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-8 md:gap-x-12 lg:gap-x-16 items-start">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center"
            >
              <div className="font-body text-3xl md:text-4xl lg:text-5xl font-semibold text-foreground tracking-tight mb-2.5 whitespace-nowrap">
                <CountUp
                  from={0}
                  to={stat.to}
                  separator={stat.separator ? "." : ""}
                  direction="up"
                  duration={2.8}
                  startCounting={inView}
                />
                {stat.suffix && (
                  <span className="text-accent">{stat.suffix}</span>
                )}
              </div>
              <p className="font-body text-[11px] md:text-xs text-muted-foreground/70 leading-relaxed max-w-[180px] mx-auto">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Statistics;
