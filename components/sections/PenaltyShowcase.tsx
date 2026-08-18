"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import { useRef } from "react";

const PENALTIES = ["腕立て伏せ50回", "500円貯金", "全員にコーヒーおごり"];

type Ember = { id: number; left: number; delay: number; duration: number; size: number };

function EmberParticles() {
  // Generated client-side only (post-mount) so Math.random() never runs
  // during the server render and causes a hydration mismatch.
  const [embers, setEmbers] = useState<Ember[] | null>(null);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setEmbers(
      Array.from({ length: 26 }, (_, i) => ({
        id: i,
        left: Math.random() * 100,
        delay: Math.random() * 6,
        duration: 4 + Math.random() * 4,
        size: 2 + Math.random() * 4,
      }))
    );
  }, []);

  if (!embers) return null;

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {embers.map((e) => (
        <span
          key={e.id}
          className="absolute rounded-full bg-accent/70"
          style={{
            left: `${e.left}%`,
            bottom: "-10px",
            width: e.size,
            height: e.size,
            animation: `ember-rise ${e.duration}s ease-in ${e.delay}s infinite`,
          }}
        />
      ))}
      <style>{`
        @keyframes ember-rise {
          0% { transform: translateY(0) translateX(0); opacity: 0; }
          10% { opacity: 0.8; }
          100% { transform: translateY(-420px) translateX(20px); opacity: 0; }
        }
      `}</style>
    </div>
  );
}

function PenaltyCardCarousel() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setIndex((prev) => (prev + 1) % PENALTIES.length), 2200);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="[perspective:1000px]">
      <AnimatePresence mode="wait">
        <motion.div
          key={PENALTIES[index]}
          initial={{ rotateY: 90, opacity: 0 }}
          animate={{ rotateY: 0, opacity: 1 }}
          exit={{ rotateY: -90, opacity: 0 }}
          transition={{ duration: 0.5, ease: "easeInOut" }}
          className="flex h-40 w-72 items-center justify-center rounded-2xl border border-cream/15 bg-charcoal/60 text-center shadow-2xl backdrop-blur"
        >
          <p className="px-6 font-heading text-xl text-cream">{PENALTIES[index]}</p>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

export default function PenaltyShowcase() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px -20% 0px" });

  return (
    <section
      ref={ref}
      className="relative flex min-h-[80vh] flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-[#2a0d0d] via-[#1a0808] to-charcoal py-24 text-cream"
    >
      <EmberParticles />

      <div className="relative z-10 text-center">
        {inView && (
          <h2 className="text-glitch font-heading text-4xl sm:text-6xl">罰ゲーム、発動。</h2>
        )}
        <p className="mx-auto mt-6 max-w-md px-6 text-sm text-cream/60">
          サボりが確定した瞬間、逃げ道はなくなります。何が待っているかは、その日の運次第。
        </p>

        <div className="mt-12 flex justify-center">
          <PenaltyCardCarousel />
        </div>
      </div>
    </section>
  );
}
