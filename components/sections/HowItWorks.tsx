"use client";

import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const CHECKLIST = ["朝6時起き", "腕立て伏せ30回", "英単語10個"];

export default function HowItWorks() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const keyRef = useRef<SVGSVGElement>(null);
  const checklistRef = useRef<HTMLUListElement>(null);
  const flashRef = useRef<HTMLDivElement>(null);
  const shakeCardRef = useRef<HTMLDivElement>(null);
  const chainRefs = useRef<Array<SVGPathElement | null>>([]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const items = checklistRef.current
        ? Array.from(checklistRef.current.querySelectorAll("[data-check-item]"))
        : [];

      gsap.set(items, { clipPath: "inset(0 100% 0 0)" });
      chainRefs.current.forEach((path) => {
        if (!path) return;
        const length = path.getTotalLength();
        gsap.set(path, { strokeDasharray: length, strokeDashoffset: length });
      });

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 60%",
          once: true,
        },
      });

      tl.fromTo(
        keyRef.current,
        { rotate: -180, scale: 0.4, opacity: 0 },
        { rotate: 0, scale: 1, opacity: 1, duration: 0.7, ease: "back.out(1.8)" }
      )
        .to(chainRefs.current[0], { strokeDashoffset: 0, duration: 0.5 }, "-=0.1")
        .to(items, { clipPath: "inset(0 0% 0 0)", duration: 0.35, stagger: 0.35, ease: "steps(1)" })
        .to(chainRefs.current[1], { strokeDashoffset: 0, duration: 0.5 }, "-=0.1")
        .to(flashRef.current, { opacity: 1, duration: 0.06 })
        .to(flashRef.current, { opacity: 0, duration: 0.35 })
        .to(chainRefs.current[2], { strokeDashoffset: 0, duration: 0.5 }, "-=0.1")
        .to(shakeCardRef.current, {
          keyframes: { x: [0, -8, 8, -6, 6, -3, 3, 0] },
          duration: 0.5,
          ease: "none",
        });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="how-it-works" ref={sectionRef} className="bg-cream py-24 text-primary dark:bg-charcoal dark:text-cream">
      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        <p className="mb-2 text-xs font-bold tracking-widest text-accent">HOW IT WORKS</p>
        <h2 className="font-heading text-2xl sm:text-3xl">仕組みは、拍子抜けするほど単純です。</h2>

        <div className="relative mt-16 grid grid-cols-1 gap-10 sm:grid-cols-4 sm:gap-4">
          {/* connecting chain lines (desktop only) */}
          <svg
            className="pointer-events-none absolute inset-x-0 top-10 hidden h-6 w-full sm:block"
            viewBox="0 0 100 4"
            preserveAspectRatio="none"
          >
            {[0, 1, 2].map((i) => (
              <path
                key={i}
                ref={(el) => {
                  chainRefs.current[i] = el;
                }}
                d={`M ${i * 33.33 + 20} 2 L ${(i + 1) * 33.33 + 5} 2`}
                stroke="currentColor"
                strokeWidth="0.6"
                strokeDasharray="2 2"
                className="text-accent"
                fill="none"
              />
            ))}
          </svg>

          <div className="relative">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/5 dark:bg-cream/10">
              <svg ref={keyRef} width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <circle cx="8" cy="8" r="4" />
                <path d="M11 11l9 9m-4-4l2-2m-6 6l2-2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="font-heading text-sm">01 グループを作る</p>
            <p className="mt-2 text-xs leading-relaxed opacity-70">
              招待コードやQRコードで、監視し合う相手を追加します。
            </p>
          </div>

          <div className="relative">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/5 dark:bg-cream/10">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M9 11l3 3L22 4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="font-heading text-sm">02 タスクを設定</p>
            <ul ref={checklistRef} className="mt-2 space-y-1 text-xs leading-relaxed opacity-80">
              {CHECKLIST.map((item) => (
                <li key={item} data-check-item className="whitespace-nowrap">
                  ・{item}
                </li>
              ))}
            </ul>
          </div>

          <div className="relative">
            <div className="relative mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-primary/5 dark:bg-cream/10">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M4 8h3l2-2h6l2 2h3v11H4z" strokeLinecap="round" strokeLinejoin="round" />
                <circle cx="12" cy="13" r="3.2" />
              </svg>
              <div ref={flashRef} className="pointer-events-none absolute inset-0 rounded-2xl bg-cream opacity-0" />
            </div>
            <p className="font-heading text-sm">03 証拠写真を提出</p>
            <p className="mt-2 text-xs leading-relaxed opacity-70">写真つきで報告。言い逃れはできません。</p>
          </div>

          <div ref={shakeCardRef} className="relative rounded-2xl">
            <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-danger/10">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className="text-danger">
                <path d="M12 9v4m0 4h.01" strokeLinecap="round" />
                <path d="M10.29 3.86L1.82 18a1 1 0 00.86 1.5h18.64a1 1 0 00.86-1.5L13.71 3.86a1 1 0 00-1.72 0z" strokeLinejoin="round" />
              </svg>
            </div>
            <p className="font-heading text-sm text-danger">04 サボったら罰ゲーム</p>
            <p className="mt-2 text-xs leading-relaxed opacity-70">未達成・未承認は即ペナルティ対象です。</p>
          </div>
        </div>
      </div>
    </section>
  );
}
