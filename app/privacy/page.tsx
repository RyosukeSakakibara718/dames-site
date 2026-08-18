import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "プライバシーポリシー ― ダメ人間監視",
  description: "「ダメ人間監視」アプリのプライバシーポリシーです。",
};

const SECTIONS = [
  {
    heading: "1. 収集する情報",
    body: (
      <>
        <p>「ダメ人間監視」（以下「本アプリ」）は、以下の情報を収集します。</p>
        <ul className="mt-3 list-disc space-y-1 pl-5">
          <li>Sign in with Appleによる認証情報（メールアドレスを含む）</li>
          <li>ニックネーム・プロフィール画像</li>
          <li>タスクの証拠として提出される写真</li>
          <li>プッシュ通知の送信に必要なデバイストークン</li>
        </ul>
      </>
    ),
  },
  {
    heading: "2. 利用目的",
    body: (
      <p>
        収集した情報は、グループ／1対1の相互監視、タスクの提出・承認、ペナルティの判定、
        アプリ内通知・プッシュ通知の送信など、本アプリの機能提供のためにのみ利用します。
      </p>
    ),
  },
  {
    heading: "3. 第三者提供",
    body: (
      <p>
        法令に基づく場合を除き、収集した情報を本人の同意なく第三者へ提供することはありません。
        本アプリはバックエンドインフラとしてSupabase, Inc.を利用していますが、これは本アプリの
        運営のための業務委託先（データ処理の委託先）であり、独立した第三者への提供にはあたりません。
      </p>
    ),
  },
  {
    heading: "4. トラッキングについて",
    body: (
      <p>
        本アプリは広告目的のトラッキングSDKを利用しておらず、広告識別子（IDFA）を用いた
        ユーザーの追跡は一切行いません。
      </p>
    ),
  },
  {
    heading: "5. データの保管",
    body: <p>収集した情報は、Supabase上のデータベース・ストレージに安全に保管されます。</p>,
  },
  {
    heading: "6. データの削除",
    body: (
      <p>
        利用者はアプリ内の設定画面からいつでもアカウントおよび関連データの削除を申請できます。
        削除方法についてご不明な点があれば、下記のお問い合わせ先までご連絡ください。
      </p>
    ),
  },
  {
    heading: "7. 本ポリシーの変更",
    body: <p>本ポリシーは、法令の変更や本アプリの機能追加に応じて予告なく変更される場合があります。</p>,
  },
];

export default function PrivacyPage() {
  return (
    <div className="pt-24">
      <section className="bg-charcoal py-16 text-cream sm:py-20">
        <div className="mx-auto max-w-4xl px-6 sm:px-8">
          <span className="inline-block rounded-full border border-accent/50 px-4 py-1 text-xs font-bold tracking-widest text-accent">
            PRIVACY POLICY
          </span>
          <h1 className="mt-5 font-heading text-3xl sm:text-4xl">プライバシーポリシー</h1>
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
            <p className="mt-3 text-sm opacity-70">本ポリシーに関するお問い合わせは、下記メールアドレスまでご連絡ください。</p>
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
