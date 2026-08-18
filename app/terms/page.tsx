import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "利用規約 ― ダメ人間監視",
  description: "「ダメ人間監視」アプリの利用規約です。",
};

const SECTIONS = [
  {
    heading: "第1条（本規約について）",
    body: (
      <p>
        本規約は、「ダメ人間監視」（以下「本アプリ」）の利用条件を定めるものです。本アプリを利用した時点で、本規約に同意したものとみなします。
      </p>
    ),
  },
  {
    heading: "第2条（利用登録）",
    body: <p>本アプリの利用にはApple ID（Sign in with Apple）によるサインインが必要です。</p>,
  },
  {
    heading: "第3条（禁止事項）",
    body: (
      <>
        <p>利用者は、本アプリの利用にあたり、以下の行為を行ってはなりません。</p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>他の利用者への嫌がらせ、誹謗中傷、名誉毀損</li>
          <li>法令または公共の秩序・善良の風俗に違反する行為</li>
          <li>本アプリの運営を妨害する行為</li>
        </ul>
      </>
    ),
  },
  {
    heading: "第4条（罰ゲーム・ペナルティについて）",
    body: (
      <p>
        本アプリで設定・発動される「罰ゲーム」「ペナルティ」は、利用者間の自主的な取り決めと同意に
        基づくものであり、金銭のやり取りを含みません。運営者は、罰ゲームの内容や実行、それによって
        生じたいかなる結果についても責任を負いません。
      </p>
    ),
  },
  {
    heading: "第5条（免責事項）",
    body: (
      <p>
        本アプリは、明示的または暗示的にいかなる保証もなく提供されます。運営者は、本アプリの利用によって
        利用者に生じた損害について、故意または重大な過失による場合を除き、責任を負いません。
      </p>
    ),
  },
  {
    heading: "第6条（利用停止・アカウント削除）",
    body: (
      <p>
        運営者は、利用者が本規約に違反した場合、事前の通知なく当該利用者の利用を停止できるものとします。
        利用者はアプリ内の設定画面からいつでもアカウントの削除を申請できます。
      </p>
    ),
  },
  {
    heading: "第7条（規約の変更）",
    body: (
      <p>
        運営者は、必要と判断した場合、利用者への通知なく本規約を変更できるものとします。変更後の規約は本ページに掲載した時点から効力を持ちます。
      </p>
    ),
  },
  {
    heading: "第8条（準拠法・管轄）",
    body: (
      <p>
        本規約の解釈にあたっては日本法を準拠法とし、本アプリに関して紛争が生じた場合には、運営者の所在地を管轄する裁判所を第一審の専属的合意管轄とします。
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <div className="pt-24">
      <section className="bg-charcoal py-16 text-cream sm:py-20">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <span className="inline-block rounded-full border border-accent/50 px-4 py-1 text-xs font-bold tracking-widest text-accent">
            TERMS OF SERVICE
          </span>
          <h1 className="mt-5 font-heading text-3xl sm:text-4xl">利用規約</h1>
          <p className="mt-4 text-sm text-cream/60">最終更新日: 2026年8月18日</p>
        </div>
      </section>

      <section className="bg-cream py-16 text-primary dark:bg-charcoal dark:text-cream sm:py-20">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <div className="divide-y divide-primary/10 dark:divide-cream/10">
            {SECTIONS.map((section) => (
              <div key={section.heading} className="py-6 text-sm leading-relaxed opacity-90 first:pt-0">
                <h2 className="mb-2 font-bold">{section.heading}</h2>
                {section.body}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-cream pb-24 text-primary dark:bg-charcoal dark:text-cream">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <div className="rounded-2xl border border-primary/10 bg-white/60 p-10 text-center dark:border-cream/10 dark:bg-white/5">
            <h3 className="font-heading text-lg">お問い合わせ</h3>
            <p className="mt-3 text-sm opacity-70">本規約に関するお問い合わせは、下記メールアドレスまでご連絡ください。</p>
            <a
              href="mailto:sakakibara.rs.0715@gmail.com"
              className="mt-4 inline-block text-base font-bold text-accent underline underline-offset-4"
            >
              sakakibara.rs.0715@gmail.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
}
