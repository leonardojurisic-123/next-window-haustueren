import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageCircle } from "lucide-react";
import { Footer } from "@/components/ui/footer-section";
import ContactCard from "@/components/sections/ContactCard";

const FinalCTA = () => {
  const [showContact, setShowContact] = useState(false);
  const contactRef = useRef<HTMLDivElement>(null);

  const handleBeratungClick = useCallback(() => {
    if (showContact) {
      contactRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
      return;
    }
    setShowContact(true);
    // Wait for animation to start, then scroll
    setTimeout(() => {
      contactRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 100);
  }, [showContact]);

  return (
    <>
      <section className="bg-background py-14 md:py-36">
        <div className="max-w-3xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <p className="font-body text-[10px] md:text-xs tracking-[0.35em] uppercase text-muted-foreground mb-5">
              Jetzt starten
            </p>
            <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-medium text-foreground leading-[1.12] tracking-tight mb-6 text-balance">
              Finden Sie Ihre perfekte Haustür
            </h2>
            <p className="font-body text-sm md:text-base text-muted-foreground leading-relaxed max-w-lg mx-auto mb-10">
              Starten Sie jetzt mit der Gestaltung oder lassen Sie sich persönlich beraten – wir begleiten Sie auf dem Weg zu Ihrer neuen Haustür.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 font-body text-sm tracking-wide px-8 py-6 rounded-sm"
              >
                Konfigurator starten
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-border text-foreground hover:bg-secondary font-body text-sm tracking-wide px-8 py-6 rounded-sm"
                onClick={handleBeratungClick}
              >
                Beratung anfragen
                <MessageCircle className="ml-2 w-4 h-4" />
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Inline contact card */}
      <div ref={contactRef}>
        <AnimatePresence>
          {showContact && (
            <section className="bg-background">
              <ContactCard />
            </section>
          )}
        </AnimatePresence>
      </div>

      <Footer />
    </>
  );
};

export default FinalCTA;
