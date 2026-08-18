"use client";

import dynamic from "next/dynamic";

const FloatingPhone = dynamic(() => import("@/components/three/FloatingPhone"), { ssr: false });

// ダミーQRコード。実際のApp Store URLが決まり次第、本物のQRに差し替える。
function DummyQr() {
  const cells = Array.from({ length: 49 }, (_, i) => (i * 37) % 5 === 0 || (i * 13) % 7 === 0);
  return (
    <div className="grid h-24 w-24 grid-cols-7 gap-[2px] rounded-lg bg-cream p-2">
      {cells.map((filled, i) => (
        <span key={i} className={filled ? "bg-charcoal" : "bg-transparent"} />
      ))}
    </div>
  );
}

export default function Download() {
  return (
    <section id="download" className="relative overflow-hidden bg-primary py-28 text-cream">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 sm:px-8 lg:grid-cols-2">
        <div>
          <p className="mb-2 text-xs font-bold tracking-widest text-accent">GET STARTED</p>
          <h2 className="font-heading text-3xl sm:text-4xl">さぁ、監獄へ。</h2>
          <p className="mt-5 max-w-md text-sm leading-relaxed text-cream/70">
            準備はいいですか。あとは仲間を招待して、最初のタスクを登録するだけです。
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-6">
            <div
              aria-disabled
              className="flex items-center gap-3 rounded-xl border border-cream/30 px-5 py-3 opacity-60"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M16.365 1.43c0 1.14-.462 2.216-1.187 3.008-.79.855-2.06 1.52-3.11 1.44-.13-1.1.44-2.26 1.15-2.98.79-.81 2.17-1.42 3.147-1.468zM20.5 17.34c-.5 1.16-.74 1.68-1.39 2.7-.9 1.42-2.18 3.2-3.76 3.21-1.4.01-1.76-.92-3.66-.91-1.9.01-2.3.93-3.7.92-1.58-.02-2.79-1.61-3.7-3.03C1.99 17.6.9 13.44 2.5 10.57c.79-1.43 2.2-2.34 3.73-2.36 1.42-.02 2.76.96 3.63.96.87 0 2.5-1.19 4.22-1.02.72.03 2.73.29 4.03 2.19-.1.07-2.4 1.4-2.38 4.18.02 3.32 2.92 4.42 2.96 4.44-.03.08-.46 1.6-1.19 3.34z" />
              </svg>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-wide text-cream/50">近日公開</p>
                <p className="text-sm font-bold">App Store</p>
              </div>
            </div>

            <div
              aria-disabled
              className="flex items-center gap-3 rounded-xl border border-cream/30 px-5 py-3 opacity-40"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                <path d="M3 3.6v16.8c0 .4.2.7.5.9l9.9-9.3L3.5 2.7c-.3.2-.5.5-.5.9zm14.4 6.6l-2.9-1.7-2.2 2.1 2.2 2.1 2.9-1.7c.7-.4.7-1.4 0-1.8zM4 21.3l9.4-8.8-9.4-8.8c-.2.2-.4.5-.4.9v15.8c0 .4.2.7.4.9z" />
              </svg>
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-wide text-cream/40">未定</p>
                <p className="text-sm font-bold">Google Play</p>
              </div>
            </div>

            <DummyQr />
          </div>
        </div>

        <div className="relative h-72 sm:h-96">
          <FloatingPhone />
        </div>
      </div>
    </section>
  );
}
