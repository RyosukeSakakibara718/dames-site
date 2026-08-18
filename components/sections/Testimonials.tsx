"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const VOICES = [
  { text: "彼女に毎朝6時起きを監視されてます……", who: "20代・恋人と1対1監視", offset: 50, rotate: -4 },
  { text: "筋トレ部の罰金、今月すでに3000円突破。", who: "30代・筋トレ仲間グループ", offset: -35, rotate: 3 },
  { text: "ダイエットグループ、全員ガチすぎて逃げられない。", who: "20代・友人グループ", offset: 45, rotate: -2 },
];

function VoiceCard({
  text,
  who,
  offset,
  rotate,
}: {
  text: string;
  who: string;
  offset: number;
  rotate: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [offset, -offset]);

  return (
    <motion.div ref={ref} style={{ y }} className="relative">
      <div
        style={{ rotate: `${rotate}deg` }}
        className="relative rounded-[1.6rem] border-2 border-dashed border-primary/25 bg-cream p-6 shadow-lg dark:border-cream/25 dark:bg-white/5"
      >
        <p className="text-sm leading-relaxed">「{text}」</p>
        <p className="mt-4 text-right text-xs opacity-50">{who}</p>
        <span
          aria-hidden
          className="absolute -bottom-3 left-10 h-6 w-6 rotate-45 border-b-2 border-r-2 border-dashed border-primary/25 bg-cream dark:border-cream/25 dark:bg-white/5"
          style={{ backgroundColor: "inherit" }}
        />
      </div>
    </motion.div>
  );
}

export default function Testimonials() {
  return (
    <section className="bg-cream py-28 text-primary dark:bg-charcoal dark:text-cream">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <p className="mb-2 text-xs font-bold tracking-widest text-accent">VOICE</p>
        <h2 className="font-heading text-2xl sm:text-3xl">監獄からの、声。</h2>

        <div className="mt-16 grid grid-cols-1 gap-12 sm:grid-cols-3">
          {VOICES.map((voice) => (
            <VoiceCard key={voice.text} {...voice} />
          ))}
        </div>
      </div>
    </section>
  );
}
