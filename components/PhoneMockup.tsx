"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

type Screen = {
  key: string;
  label: string;
  render: () => React.ReactNode;
};

const SCREENS: Screen[] = [
  {
    key: "tasks",
    label: "今日のタスク",
    render: () => (
      <div className="flex h-full flex-col gap-3 p-4">
        <p className="text-[11px] font-bold text-cream/50">今日のタスク</p>
        {["朝6時起き", "腕立て伏せ30回", "英単語10個"].map((task, i) => (
          <div
            key={task}
            className="flex items-center justify-between rounded-xl bg-white/5 px-3 py-2 text-xs text-cream"
          >
            <span>{task}</span>
            <span
              className={`h-4 w-4 rounded-full border ${
                i === 0 ? "border-success bg-success" : "border-cream/30"
              }`}
            />
          </div>
        ))}
      </div>
    ),
  },
  {
    key: "proof",
    label: "証拠提出",
    render: () => (
      <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center">
        <div className="flex h-28 w-full items-center justify-center rounded-xl border border-dashed border-cream/30 text-[11px] text-cream/50">
          証拠写真
        </div>
        <p className="text-[11px] font-bold text-cream">「朝6時起き」を提出しました</p>
        <span className="rounded-full bg-accent px-3 py-1 text-[10px] font-bold text-charcoal">
          承認待ち
        </span>
      </div>
    ),
  },
  {
    key: "approve",
    label: "承認/却下",
    render: () => (
      <div className="flex h-full flex-col justify-center gap-3 p-4">
        <p className="text-[11px] font-bold text-cream/50">監視者ジャッジ</p>
        <div className="rounded-xl bg-white/5 p-3 text-xs text-cream">
          <p>「英単語10個」の提出</p>
          <div className="mt-3 flex gap-2">
            <span className="flex-1 rounded-lg bg-success/80 py-1.5 text-center text-[10px] font-bold text-charcoal">
              承認
            </span>
            <span className="flex-1 rounded-lg bg-danger/80 py-1.5 text-center text-[10px] font-bold text-charcoal">
              却下
            </span>
          </div>
        </div>
      </div>
    ),
  },
  {
    key: "penalty",
    label: "罰ゲーム発動",
    render: () => (
      <div className="flex h-full flex-col items-center justify-center gap-2 p-4 text-center">
        <p className="font-heading text-sm text-danger">罰ゲーム発動</p>
        <p className="text-[11px] text-cream/70">「腕立て伏せ30回」未達成</p>
        <span className="mt-2 rounded-full bg-danger/90 px-3 py-1 text-[10px] font-bold text-cream">
          腕立て伏せ50回
        </span>
      </div>
    ),
  },
];

export default function PhoneMockup() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setIndex((prev) => (prev + 1) % SCREENS.length);
    }, 2600);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="relative mx-auto h-[420px] w-[210px] rounded-[2.2rem] border-[6px] border-primary bg-charcoal shadow-2xl sm:h-[480px] sm:w-[240px]">
      <div className="absolute left-1/2 top-2 h-4 w-20 -translate-x-1/2 rounded-full bg-primary" />
      <div className="relative h-full w-full overflow-hidden rounded-[1.6rem]">
        <AnimatePresence mode="wait">
          <motion.div
            key={SCREENS[index].key}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.45 }}
            className="h-full w-full"
          >
            {SCREENS[index].render()}
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
