"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView } from "framer-motion";
import TiltCard from "@/components/TiltCard";

const FEATURES = [
  { icon: "📋", title: "監視ハブ", desc: "グループ全員のタスク進捗を一目で確認できます。" },
  { icon: "📸", title: "証拠写真", desc: "完了報告は写真つき。言い逃れは通用しません。" },
  { icon: "⚖️", title: "承認/却下", desc: "監視者が提出を確認し、承認・却下をジャッジします。" },
  { icon: "🔥", title: "ペナルティ", desc: "未達成・未承認のまま期限を過ぎると罰ゲームが発動します。" },
  { icon: "📊", title: "サボりランキング", desc: "達成率や失敗回数がランキングで可視化されます。" },
  { icon: "👥", title: "グループ監視", desc: "複数人のグループでも、1対1のガチ監視でも。" },
];

function FeatureRow({
  feature,
  index,
  onActive,
}: {
  feature: (typeof FEATURES)[number];
  index: number;
  onActive: (index: number) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-40% 0px -40% 0px" });

  useEffect(() => {
    if (inView) onActive(index);
  }, [inView, index, onActive]);

  return (
    <div ref={ref}>
      <TiltCard>
        <span className="text-2xl">{feature.icon}</span>
        <h3 className="mt-3 font-heading text-base">{feature.title}</h3>
        <p className="mt-2 text-sm leading-relaxed opacity-70">{feature.desc}</p>
      </TiltCard>
    </div>
  );
}

export default function Features() {
  const [active, setActive] = useState(0);
  const current = FEATURES[active];

  return (
    <section id="features" className="bg-primary/[0.03] py-24 dark:bg-cream/[0.02]">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <p className="mb-2 text-xs font-bold tracking-widest text-accent">FEATURES</p>
        <h2 className="font-heading text-2xl sm:text-3xl">見逃さない、逃げられない。</h2>

        <div className="mt-14 grid grid-cols-1 gap-14 lg:grid-cols-[300px_1fr]">
          <div className="hidden h-fit lg:sticky lg:top-28 lg:block">
            <div className="relative mx-auto h-[380px] w-[200px] rounded-[2rem] border-[6px] border-primary bg-charcoal shadow-xl">
              <div className="absolute left-1/2 top-2 h-3.5 w-16 -translate-x-1/2 rounded-full bg-primary" />
              <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-[1.4rem] px-4 text-center">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={current.title}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.35 }}
                  >
                    <span className="text-3xl">{current.icon}</span>
                    <p className="mt-3 font-heading text-sm text-cream">{current.title}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {FEATURES.map((feature, i) => (
              <FeatureRow key={feature.title} feature={feature} index={i} onActive={setActive} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
