"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { useRegistration } from "@/components/registration-provider";

export function StickyMobileCTA() {
  const { open } = useRegistration();
  const [formVisible, setFormVisible] = useState(false);

  useEffect(() => {
    const el = document.getElementById("register");
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setFormVisible(entry.isIntersecting),
      { threshold: 0.15 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const show = open && !formVisible;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          className="fixed inset-x-0 bottom-0 z-50 border-t border-forest/10 bg-ivory/95 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] backdrop-blur md:hidden"
        >
          <a
            href="#register"
            className="flex min-h-13 w-full items-center justify-center gap-3 rounded-full bg-forest px-6 py-3.5 text-sm font-semibold uppercase tracking-[0.08em] text-ivory shadow-[0_10px_28px_-12px_rgba(23,61,43,0.8)] active:scale-[0.99]"
          >
            Reserve my free seat
            <ArrowRight className="h-4 w-4 text-gold" aria-hidden />
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}