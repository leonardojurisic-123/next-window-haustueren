import { useRef } from "react";
import { motion } from "framer-motion";
import { MessageSquare, Ruler, Wrench } from "lucide-react";
import { useSequentialScroll } from "@/hooks/use-sequential-scroll";
import { useIsMobile } from "@/hooks/use-mobile";

const steps = [
  { icon: MessageSquare, label: "Beratung vor Ort", num: "01" },
  { icon: Ruler, label: "Aufmaß durch uns", num: "02" },
  { icon: Wrench, label: "Passgenaue und saubere Montage", num: "03" },
];

const Process = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  // stepCount = steps.length + 1 so progress maps to 0..3 visible steps
  const visibleCount = useSequentialScroll(sectionRef, steps.length + 1, isMobile ? 220 : 150);

  return (
    <div ref={sectionRef} className="relative" style={{ height: `${isMobile ? 140 : 200}vh` }}>
      <div className="sticky top-0 h-screen flex items-start md:items-center">
        <section className="w-full pt-2 md:pt-0">
          <div className="max-w-5xl mx-auto px-6">
            <div className="text-center mb-6 md:mb-24">
              <p className="font-body text-[10px] md:text-xs tracking-[0.35em] uppercase text-muted-foreground mb-5">
                Wie ist der Ablauf?
              </p>
              <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-medium text-foreground leading-[1.12] tracking-tight text-balance">
                In drei Schritten zur neuen Haustür
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 md:gap-6">
              {steps.map((step, i) => (
                <motion.div
                  key={step.label}
                  className="text-center"
                  initial={{ opacity: 0, y: 20 }}
                  animate={
                    i < visibleCount
                      ? { opacity: 1, y: 0 }
                      : { opacity: 0, y: 20 }
                  }
                  transition={{ duration: 0.6, ease: "easeOut" }}
                >
                  <span className="font-body text-[10px] tracking-[0.3em] uppercase text-muted-foreground/50 mb-4 block">
                    {step.num}
                  </span>
                  <div className="w-16 h-16 rounded-full bg-background flex items-center justify-center mx-auto mb-5 shadow-sm">
                    <step.icon className="w-6 h-6 text-accent" strokeWidth={1.5} />
                  </div>
                  <h3 className="font-display text-base md:text-lg font-medium text-foreground">
                    {step.label}
                  </h3>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default Process;
