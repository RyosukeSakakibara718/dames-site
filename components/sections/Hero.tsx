"use client";

import dynamic from "next/dynamic";
import { motion } from "framer-motion";
import PhoneMockup from "@/components/PhoneMockup";

const PrisonBarsScene = dynamic(() => import("@/components/three/PrisonBarsScene"), {
  ssr: false,
});

const HEADLINE = "ダメ人間、逃げ場なし。";

const container = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.06, delayChildren: 1.6 },
  },
};

const charVariant = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] as const } },
};

export default function Hero() {
  return (
    <section className="relative flex min-h-screen items-center overflow-hidden bg-charcoal pt-24 text-cream">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        <PrisonBarsScene />
      </div>
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-charcoal/10 via-charcoal/60 to-charcoal" />

      <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-2">
        <div>
          <motion.span
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 1.3 }}
            className="mb-6 inline-block rounded-full border border-accent/50 px-4 py-1 text-xs font-bold tracking-widest text-accent"
          >
            FOR ダメーズ
          </motion.span>

          <motion.h1
            variants={container}
            initial="hidden"
            animate="show"
            className="font-heading text-4xl leading-[1.3] sm:text-5xl sm:leading-[1.3]"
            aria-label={HEADLINE}
          >
            {HEADLINE.split("").map((char, i) => (
              <motion.span key={i} variants={charVariant} className="inline-block">
                {char}
              </motion.span>
            ))}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.6 }}
            className="mt-6 max-w-md text-sm leading-relaxed text-cream/70 sm:text-base"
          >
            家族、恋人、友人があなたのタスクを見張り、サボればペナルティ。
            <br />
            逃げ場なし、言い訳無用。三日坊主の「ダメーズ」、その称号そろそろ返上しませんか。
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 2.8 }}
            className="mt-9 flex flex-wrap items-center gap-4"
          >
            <a
              href="#download"
              className="animate-pulse-cta rounded-full bg-accent px-7 py-3.5 text-sm font-bold text-charcoal"
            >
              監獄に入る
            </a>
            <a
              href="#how-it-works"
              className="text-sm font-bold text-cream/70 underline decoration-cream/30 underline-offset-4 hover:text-cream"
            >
              仕組みを見る
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 80 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1.8, ease: [0.16, 1, 0.3, 1] as const }}
        >
          <PhoneMockup />
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3.2, duration: 0.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="animate-bounce-slow text-cream/50">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M12 4v16m0 0l-6-6m6 6l6-6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </div>
      </motion.div>
    </section>
  );
}
