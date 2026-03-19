import { useRef } from "react";
import { motion } from "framer-motion";
import { ShieldCheck, Palette, Thermometer, Settings } from "lucide-react";
import { useSequentialScroll } from "@/hooks/use-sequential-scroll";
import { useIsMobile } from "@/hooks/use-mobile";
import door1 from "@/assets/door-1.jpg";
import door2 from "@/assets/door-2.jpg";
import door3 from "@/assets/door-3.jpg";
import door4 from "@/assets/door-4.jpg";

const features = [
  {
    icon: ShieldCheck,
    title: "Höchste Sicherheit",
    description:
      "Mehrfachverriegelung und moderne Sicherheitsstandards für ein sicheres Zuhause.",
    image: door1,
  },
  {
    icon: Palette,
    title: "Individuelles Design",
    description:
      "Farben, Materialien und Glasvarianten passend zur Architektur Ihres Hauses.",
    image: door2,
  },
  {
    icon: Thermometer,
    title: "Energieeffizienz",
    description:
      "Moderne Dämmung für angenehmes Wohnklima und reduzierte Wärmeverluste.",
    image: door3,
  },
  {
    icon: Settings,
    title: "Präzise Fertigung",
    description:
      "Hochwertige Materialien und exakte Verarbeitung bis ins Detail.",
    image: door4,
  },
];

const WhyOurDoors = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();
  const activeIndex = useSequentialScroll(sectionRef, features.length, isMobile ? 220 : 150);

  return (
    <section
      ref={sectionRef}
      className="relative bg-background"
      style={{ height: `${isMobile ? 150 : 280}vh` }}
    >
      {/* Sticky inner container */}
      <div className="sticky top-0 h-screen flex items-start md:items-center overflow-hidden pt-6 md:pt-0">
        <div className="max-w-6xl mx-auto w-full px-6">
          {/* Header */}
          <motion.div
            className="mb-8 md:mb-16 text-center md:text-left"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-body text-[10px] md:text-xs tracking-[0.35em] uppercase text-muted-foreground mb-5">
              Unsere Philosophie
            </p>
            <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-medium text-foreground leading-[1.12] tracking-tight text-balance">
              Warum unsere Haustüren anders sind
            </h2>
          </motion.div>

          {/* Content grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 items-center">
            {/* Left: feature list */}
            <div className="space-y-6 md:space-y-8">
              {features.map((f, i) => {
                const isActive = i === activeIndex;
                return (
                  <div
                    key={f.title}
                    className={`flex gap-5 transition-all duration-500 ease-out ${
                      isActive
                        ? "opacity-100 translate-x-0"
                        : "opacity-30 -translate-x-1"
                    }`}
                  >
                    <div
                      className={`flex-shrink-0 w-12 h-12 rounded-full flex items-center justify-center transition-colors duration-500 ${
                        isActive ? "bg-accent/15" : "bg-secondary"
                      }`}
                    >
                      <f.icon
                        className={`w-5 h-5 transition-colors duration-500 ${
                          isActive ? "text-accent" : "text-muted-foreground"
                        }`}
                        strokeWidth={1.5}
                      />
                    </div>
                    <div>
                      <h3 className="font-display text-lg md:text-xl font-medium text-foreground mb-1.5">
                        {f.title}
                      </h3>
                      <p
                        className={`font-body text-sm md:text-base leading-relaxed transition-all duration-500 ${
                          isActive
                            ? "text-muted-foreground max-h-24 opacity-100"
                            : "text-muted-foreground/60 max-h-0 md:max-h-24 overflow-hidden md:overflow-visible opacity-0 md:opacity-100"
                        }`}
                      >
                        {f.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right: image */}
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden hidden md:block">
              {features.map((f, i) => (
                <motion.img
                  key={f.title}
                  src={f.image}
                  alt={f.title}
                  className="absolute inset-0 w-full h-full object-cover"
                  initial={false}
                  animate={{
                    opacity: i === activeIndex ? 1 : 0,
                    scale: i === activeIndex ? 1 : 1.05,
                  }}
                  transition={{ duration: 0.8, ease: "easeInOut" }}
                />
              ))}
              {/* Progress indicator */}
              <div className="absolute bottom-6 left-6 right-6 flex gap-2">
                {features.map((_, i) => (
                  <div
                    key={i}
                    className="h-[2px] flex-1 rounded-full overflow-hidden bg-white/20"
                  >
                    <div
                      className="h-full bg-white/70 transition-all duration-500 ease-out rounded-full"
                      style={{
                        width: i <= activeIndex ? "100%" : "0%",
                      }}
                    />
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyOurDoors;
