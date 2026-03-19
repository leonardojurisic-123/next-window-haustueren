import { useSmoothScroll } from "@/hooks/use-smooth-scroll";
import DoorScrollReveal from "@/components/sections/DoorScrollReveal";
import HeroDoors from "@/components/sections/HeroDoors";
import WhyOurDoors from "@/components/sections/WhyOurDoors";
import Inspiration from "@/components/sections/Inspiration";
import Configurator from "@/components/sections/Configurator";
import Technology from "@/components/sections/Technology";
import Statistics from "@/components/sections/Statistics";
import Process from "@/components/sections/Process";
import DoorCarousel from "@/components/sections/DoorCarousel";
import FinalCTA from "@/components/sections/FinalCTA";
import BackToTop from "@/components/ui/back-to-top";

const Index = () => {
  useSmoothScroll();

  return (
    <>
      <BackToTop />
      <HeroDoors />

      {/* Intro */}
      <section className="bg-background">
        <div className="max-w-3xl mx-auto px-6 py-14 md:py-36 text-center">
          <p className="font-body text-[10px] md:text-xs tracking-[0.35em] uppercase text-muted-foreground mb-6">
            Qualität & Design
          </p>
          <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-medium text-foreground leading-[1.12] tracking-tight mb-6 text-balance">
            Der erste Eindruck Ihres Hauses
          </h2>
          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
            Die Haustür ist mehr als nur ein Eingang. Sie prägt den Charakter Ihres Hauses, verbindet Architektur mit
            Sicherheit und schafft bereits beim Betreten ein Gefühl von Qualität und Stil.
          </p>
        </div>
      </section>

      <WhyOurDoors />
      <Inspiration />
      <Configurator />
      <DoorScrollReveal />
      <Technology />
      <Statistics />
      <Process />
      <DoorCarousel />
      <FinalCTA />
    </>
  );
};

export default Index;
