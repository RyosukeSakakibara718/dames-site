import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "サポート ― ダメ人間監視",
  description: "「ダメ人間監視」アプリのサポートページ。よくある質問と、お問い合わせ先はこちらです。",
};

const FAQS = [
  {
    q: "ペナルティで実際にお金を払わされますか？",
    a: "いいえ。「ダメ人間監視」のペナルティに金銭のやり取りは一切含まれません。罰ゲームなど、身内の間で完結するユーモアの範囲で設計されています。",
  },
  {
    q: "「見張る側」と「見張られる側」はどう決まりますか？",
    a: "1人が複数のグループ・関係で両方の役割を兼ねられます。あるグループでは見張る側、別の相手には見張られる側、という使い方も可能です。",
  },
  {
    q: "グループや1対1の相手はどうやって追加しますか？",
    a: "アプリ内で発行される招待コードまたはQRコードを共有することで、監視し合う相手を追加できます。",
  },
  {
    q: "通知が届きません。",
    a: "端末の「設定」アプリからダメ人間監視の通知が許可されているかご確認ください。改善しない場合は、お使いの端末・OSバージョンを添えてお問い合わせください。",
  },
  {
    q: "アカウントやデータを削除したいです。",
    a: "下記のお問い合わせ先までご連絡ください。本人確認の上、対応いたします。",
  },
  {
    q: "不具合を見つけました／こんな機能が欲しいです。",
    a: "大歓迎です。発生状況（端末・OSバージョン・再現手順）を添えて、下記のお問い合わせ先までご連絡ください。",
  },
];

export default function SupportPage() {
  return (
    <div className="pt-24">
      <section className="bg-charcoal py-16 text-cream sm:py-20">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <span className="inline-block rounded-full border border-accent/50 px-4 py-1 text-xs font-bold tracking-widest text-accent">
            SUPPORT
          </span>
          <h1 className="mt-5 font-heading text-3xl sm:text-4xl">サポート</h1>
          <p className="mt-5 max-w-xl text-sm leading-relaxed text-cream/70">
            不具合の報告、ご意見・ご要望、使い方のご不明点など、なんでもお気軽にご連絡ください。
            <br />
            言い訳のチェックは厳しいアプリですが、お問い合わせへの対応はやさしくいたします。
          </p>
        </div>
      </section>

      <section className="bg-cream py-16 text-primary dark:bg-charcoal dark:text-cream sm:py-20">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <h2 className="font-heading text-xl sm:text-2xl">よくある質問</h2>
          <p className="mt-2 text-sm opacity-60">申請いただく前に、まずはこちらをご確認ください。</p>

          <dl className="mt-10 divide-y divide-primary/10 dark:divide-cream/10">
            {FAQS.map((faq) => (
              <div key={faq.q} className="py-6 first:pt-0">
                <dt className="font-bold">Q. {faq.q}</dt>
                <dd className="mt-2 text-sm leading-relaxed opacity-70">A. {faq.a}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="bg-cream pb-24 text-primary dark:bg-charcoal dark:text-cream">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <div className="rounded-2xl border border-primary/10 bg-white/60 p-10 text-center dark:border-cream/10 dark:bg-white/5">
            <h3 className="font-heading text-lg">お問い合わせ</h3>
            <p className="mt-3 text-sm opacity-70">上記で解決しない場合は、メールにてお気軽にご連絡ください。</p>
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
