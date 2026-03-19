import { useRef, useEffect, useState, useCallback } from "react";
import { useIsMobile } from "@/hooks/use-mobile";
import { motion } from "framer-motion";

const images = [
{
  src: "https://res.cloudinary.com/daubg41l9/image/upload/v1773315218/Autumn_2_pu5oi3.jpg",
  alt: "Eleganter Eingangsbereich im Herbst"
},
{
  src: "https://res.cloudinary.com/daubg41l9/image/upload/v1773315498/Skrita_Kljuka_Dan_Druga_Zaprta_qnguhk.jpg",
  alt: "Verdeckte Grifflösung"
},
{
  src: "https://res.cloudinary.com/daubg41l9/image/upload/v1773315699/Project-9_2_tdxbme.jpg",
  alt: "Moderne Eingangsarchitektur"
},
{
  src: "https://res.cloudinary.com/daubg41l9/image/upload/v1773316304/mulda_4_yg1w9r.jpg",
  alt: "Haustür mit Holzoptik"
},
{
  src: "https://res.cloudinary.com/daubg41l9/image/upload/v1773316380/Vhod-Stopnice_obdelana-2_e51smx.jpg",
  alt: "Eingangsbereich mit Treppe"
},
{
  src: "https://res.cloudinary.com/daubg41l9/image/upload/v1773316309/mulda_2_rfu78l.jpg",
  alt: "Materialdetail Haustür"
},
{
  src: "https://res.cloudinary.com/daubg41l9/image/upload/v1773315218/Autumn_2_pu5oi3.jpg",
  alt: "Architektonischer Eingang"
},
{
  src: "https://res.cloudinary.com/daubg41l9/image/upload/v1773316304/mulda_4_yg1w9r.jpg",
  alt: "Premium Haustür Detail"
}];


const TOTAL_IMAGES = images.length;
const DoorCarousel = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const displayedRef = useRef(0);
  const targetRef = useRef(0);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isMobile = useIsMobile();
  const sectionHeightVh = isMobile ? 200 : 380;
  const stepDuration = isMobile ? 260 : 200;

  const tick = useCallback(() => {
    const current = displayedRef.current;
    const target = targetRef.current;
    if (current === target) return;

    const next = current < target ? current + 1 : current - 1;
    displayedRef.current = next;
    setActiveIndex(next);

    if (next !== target) {
      timerRef.current = setTimeout(tick, stepDuration);
    }
  }, [stepDuration]);

  useEffect(() => {
    let frameId: number | null = null;

    const calculate = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const totalScroll = Math.max(el.offsetHeight - window.innerHeight, 1);
      const scrolled = -rect.top;
      const progress = Math.min(Math.max(scrolled / totalScroll, 0), 1);

      const rawTarget = Math.min(
        Math.floor(progress * TOTAL_IMAGES),
        TOTAL_IMAGES - 1
      );

      if (rawTarget !== targetRef.current) {
        targetRef.current = rawTarget;
        if (timerRef.current) clearTimeout(timerRef.current);
        tick();
      }
    };

    const handleScroll = () => {
      if (frameId !== null) return;
      frameId = requestAnimationFrame(() => {
        frameId = null;
        calculate();
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    calculate();

    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (timerRef.current) clearTimeout(timerRef.current);
      if (frameId !== null) cancelAnimationFrame(frameId);
    };
  }, [tick]);


  const getCardStyle = (index: number) => {
    const offset = index - activeIndex;
    const absOffset = Math.abs(offset);

    const rotateY = offset * (isMobile ? 25 : 35);
    const translateX = offset * (isMobile ? 160 : 280);
    const translateZ = -absOffset * (isMobile ? 120 : 180);
    const scale = absOffset === 0 ? 1 : Math.max(0.7 - absOffset * 0.08, 0.5);
    const opacity = absOffset <= 2 ? 1 - absOffset * 0.25 : 0;
    const zIndex = TOTAL_IMAGES - absOffset;

    return {
      transform: `translateX(${translateX}px) translateZ(${translateZ}px) rotateY(${rotateY}deg) scale(${scale})`,
      opacity,
      zIndex
    };
  };

  return (
    <div
      ref={sectionRef}
      className="relative"
      style={{ height: `${sectionHeightVh}vh` }}>
      
      <div className="sticky top-0 h-screen flex flex-col items-center justify-start md:justify-center pt-3 md:pt-0 overflow-hidden">
        {/* Header */}
        <div className="text-center mb-5 md:mb-16 px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}>
            
            <p className="font-body text-[10px] md:text-xs tracking-[0.35em] uppercase text-muted-foreground mb-5">
              Unsere Projekte
            </p>
            <h2 className="font-display text-2xl md:text-4xl lg:text-5xl font-medium text-foreground leading-[1.12] tracking-tight text-balance">
              Ein Einblick in unsere Projekte      
            </h2>
          </motion.div>
        </div>

        {/* 3D Carousel */}
        <div
          className="relative w-full flex items-center justify-center"
          style={{ perspective: "1200px", perspectiveOrigin: "50% 50%" }}>
          
          <div
            className="relative flex items-center justify-center"
            style={{
              transformStyle: "preserve-3d",
              width: isMobile ? "260px" : "340px",
              height: isMobile ? "360px" : "460px"
            }}>
            
            {images.map((image, index) => {
              const style = getCardStyle(index);
              return (
                <motion.div
                  key={index}
                  className="absolute inset-0 rounded-2xl overflow-hidden shadow-2xl"
                  animate={{
                    transform: style.transform,
                    opacity: style.opacity,
                    zIndex: style.zIndex
                  }}
                  transition={{
                    duration: 0.6,
                    ease: [0.32, 0.72, 0, 1]
                  }}
                  style={{
                    transformStyle: "preserve-3d",
                    backfaceVisibility: "hidden",
                    zIndex: style.zIndex
                  }}>
                  
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                    loading="lazy" />
                  
                  {/* Subtle overlay for depth */}
                  <div
                    className="absolute inset-0 bg-foreground/5 pointer-events-none"
                    style={{
                      opacity: Math.abs(index - activeIndex) > 0 ? 0.15 : 0
                    }} />
                  
                </motion.div>);

            })}
          </div>
        </div>

        {/* Progress indicator */}
        <div className="flex gap-2 mt-10">
          {images.map((_, i) =>
          <div
            key={i}
            className={`h-1 rounded-full transition-all duration-500 ${
            i === activeIndex ?
            "w-8 bg-accent" :
            "w-2 bg-border"}`
            } />

          )}
        </div>
      </div>
    </div>);

};

export default DoorCarousel;