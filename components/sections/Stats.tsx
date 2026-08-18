"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const METRICS = [
  { label: "累計ペナルティ発動回数" },
  { label: "最長連続達成記録" },
  { label: "監視グループ数" },
];

function SlotMetric({ label, active, delay }: { label: string; active: boolean; delay: number }) {
  const [display, setDisplay] = useState("0");
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    if (!active) return;
    const startTimeout = setTimeout(() => {
      const interval = setInterval(() => {
        setDisplay(String(Math.floor(Math.random() * 10000)).padStart(4, "0"));
      }, 55);

      const stopTimeout = setTimeout(() => {
        clearInterval(interval);
        setSettled(true);
      }, 900);

      return () => {
        clearInterval(interval);
        clearTimeout(stopTimeout);
      };
    }, delay);

    return () => clearTimeout(startTimeout);
  }, [active, delay]);

  return (
    <div className="rounded-2xl border border-cream/10 bg-white/5 p-8 text-center">
      <p className="font-mono text-4xl tabular-nums text-accent sm:text-5xl">
        {settled ? "Coming Soon" : display}
      </p>
      <p className="mt-4 text-sm font-bold text-cream/70">{label}</p>
    </div>
  );
}

export default function Stats() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20% 0px -20% 0px" });

  return (
    <section ref={ref} className="bg-charcoal py-24 text-cream">
      <div className="mx-auto max-w-5xl px-6 sm:px-8">
        <p className="mb-2 text-xs font-bold tracking-widest text-accent">BY THE NUMBERS</p>
        <h2 className="font-heading text-2xl sm:text-3xl">数字で見る、ダメーズ。</h2>

        <div className="mt-14 grid grid-cols-1 gap-6 sm:grid-cols-3">
          {METRICS.map((metric, i) => (
            <SlotMetric key={metric.label} label={metric.label} active={inView} delay={i * 250} />
          ))}
        </div>

        <p className="mt-8 text-center text-xs text-cream/40">
          ※本アプリはリリース準備中のため、実績データはまだありません。公開後、集計が進み次第この数字を更新します。
        </p>
      </div>
    </section>
  );
}
