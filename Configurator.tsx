import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const Configurator = () => (
  <section className="bg-primary py-24 md:py-36">
    <div className="max-w-3xl mx-auto px-6 text-center">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
      >
        <p className="font-body text-[10px] md:text-xs tracking-[0.35em] uppercase text-primary-foreground/40 mb-5">
          Konfigurator
        </p>
        <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-medium text-primary-foreground leading-[1.12] tracking-tight mb-6 text-balance">
          Gestalten Sie Ihre Haustür selbst
        </h2>
        <p className="font-body text-sm md:text-base text-primary-foreground/60 leading-relaxed max-w-xl mx-auto mb-10">
          Wählen Sie Materialien, Farben und Details und gestalten Sie Ihre
          Haustür ganz nach Ihren Vorstellungen.
        </p>
        <Button
          size="lg"
          className="bg-accent text-accent-foreground hover:bg-accent/90 font-body text-sm tracking-wide px-8 py-6 rounded-sm"
        >
          Haustür konfigurieren
          <ArrowRight className="ml-2 w-4 h-4" />
        </Button>
      </motion.div>
    </div>
  </section>
);

export default Configurator;
