"use client";

import { ReactNode, useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function LoadingGate({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const timer = setTimeout(() => setOpen(true), reduce ? 0 : 1500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {!open && (
          <motion.div
            className="fixed inset-0 z-[100] flex overflow-hidden"
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, delay: 0.9 }}
          >
            <motion.div
              className="prison-bars-bg h-full w-1/2 border-r border-cream/10 bg-charcoal"
              initial={{ x: 0 }}
              animate={{ x: "-100%" }}
              transition={{ duration: 1, delay: 0.55, ease: [0.76, 0, 0.24, 1] as const }}
            />
            <motion.div
              className="prison-bars-bg h-full w-1/2 border-l border-cream/10 bg-charcoal"
              initial={{ x: 0 }}
              animate={{ x: "100%" }}
              transition={{ duration: 1, delay: 0.55, ease: [0.76, 0, 0.24, 1] as const }}
            />
            <motion.p
              className="pointer-events-none absolute inset-0 flex items-center justify-center px-6 text-center font-heading text-lg tracking-[0.2em] text-cream sm:text-2xl"
              initial={{ opacity: 1 }}
              animate={{ opacity: 0 }}
              transition={{ duration: 0.4, delay: 0.45 }}
            >
              入所手続き中……
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </>
  );
}
