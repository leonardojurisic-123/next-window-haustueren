import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const BackToTop = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > window.innerHeight * 1.2);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollToTop = () => {
    // Smooth scroll to top, then reload to fully reset all animation states
    window.scrollTo({ top: 0, behavior: "smooth" });

    // Wait for the smooth scroll to finish, then reload for a true fresh state
    const checkArrival = () => {
      if (window.scrollY <= 2) {
        // Small delay so the user sees the top before reload
        setTimeout(() => {
          window.location.reload();
        }, 100);
      } else {
        requestAnimationFrame(checkArrival);
      }
    };
    requestAnimationFrame(checkArrival);
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          onClick={scrollToTop}
          initial={{ opacity: 0, y: 12, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.9 }}
          transition={{ duration: 0.4, ease: "easeOut" }}
          className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full bg-foreground text-background flex items-center justify-center shadow-lg hover:shadow-xl transition-shadow duration-300 cursor-pointer"
          aria-label="Back to top"
        >
          <ArrowUp size={20} strokeWidth={1.5} />
        </motion.button>
      )}
    </AnimatePresence>
  );
};

export default BackToTop;
