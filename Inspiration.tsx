import React from "react";
import { motion } from "framer-motion";
import { ZoomParallax } from "@/components/ui/zoom-parallax";

const images = [
  {
    src: "https://res.cloudinary.com/daubg41l9/image/upload/v1773315218/Autumn_2_pu5oi3.jpg",
    alt: "Front door entrance",
  },
  {
    src: "https://res.cloudinary.com/daubg41l9/image/upload/v1773315498/Skrita_Kljuka_Dan_Druga_Zaprta_qnguhk.jpg",
    alt: "Door detail",
  },
  {
    src: "https://res.cloudinary.com/daubg41l9/image/upload/v1773315699/Project-9_2_tdxbme.jpg",
    alt: "Modern entrance architecture",
  },
  {
    src: "https://res.cloudinary.com/daubg41l9/image/upload/v1773316304/mulda_4_yg1w9r.jpg",
    alt: "Front door detail",
  },
  {
    src: "https://res.cloudinary.com/daubg41l9/image/upload/v1773316380/Vhod-Stopnice_obdelana-2_e51smx.jpg",
    alt: "Entrance stairs",
  },
  {
    src: "https://res.cloudinary.com/daubg41l9/image/upload/v1773316309/mulda_2_rfu78l.jpg",
    alt: "Door material detail",
  },
];

const Inspiration = () => {
  return (
    <section className="bg-background">
      <div className="max-w-3xl mx-auto px-6 pt-24 md:pt-36 pb-10 md:pb-14 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8 }}
        >
          <p className="font-body text-[10px] md:text-xs tracking-[0.35em] uppercase text-muted-foreground mb-5">
            Galerie
          </p>
          <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-medium text-foreground leading-[1.12] tracking-tight mb-5 text-balance">
            Inspiration für Ihren Eingangsbereich
          </h2>
          <p className="font-body text-base md:text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
            Ausgewählte Eingänge, Materialien und architektonische Details für
            moderne Haustüren mit Charakter.
          </p>
        </motion.div>
      </div>
      <ZoomParallax images={images} />
    </section>
  );
};

export default Inspiration;
