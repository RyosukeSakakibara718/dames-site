import Link from "next/link";

export default function Footer() {
  return (
    <footer className="prison-bars-bg relative overflow-hidden bg-charcoal py-14 text-cream">
      <div className="relative mx-auto max-w-6xl px-6 sm:px-8">
        <div className="flex flex-col gap-10 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <p className="font-heading text-xl">
              ダメ<span className="text-accent">ーズ</span>
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-cream/70">
              「ダメ人間監視」は、身内の目という一番効く薬でサボり癖に引導を渡す習慣化アプリです。
            </p>
            <p className="mt-2 text-xs text-cream/40">
              ※サイト内のユーザーの声・利用シナリオは演出用のイメージであり、実在の人物・団体とは関係ありません。
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 text-sm sm:flex sm:gap-16">
            <div>
              <p className="mb-3 font-bold text-cream/90">アプリについて</p>
              <ul className="space-y-2 text-cream/70">
                <li>
                  <Link href="/#how-it-works" className="hover:text-accent">
                    仕組み
                  </Link>
                </li>
                <li>
                  <Link href="/#features" className="hover:text-accent">
                    機能
                  </Link>
                </li>
                <li>
                  <Link href="/#download" className="hover:text-accent">
                    ダウンロード
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-3 font-bold text-cream/90">サポート・規約</p>
              <ul className="space-y-2 text-cream/70">
                <li>
                  <Link href="/support" className="hover:text-accent">
                    サポート
                  </Link>
                </li>
                {/* /terms, /privacy は未実装。今回は導線のみ用意し、後日ページを追加する。 */}
                <li>
                  <Link href="/terms" className="hover:text-accent">
                    利用規約
                  </Link>
                </li>
                <li>
                  <Link href="/privacy" className="hover:text-accent">
                    プライバシーポリシー
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          <div>
            <p className="mb-3 text-sm font-bold text-cream/90">SNS</p>
            <div className="flex gap-3">
              {/* リンク先アカウントは開設前のためプレースホルダー */}
              {["X", "IG", "TT"].map((label) => (
                <span
                  key={label}
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-cream/20 text-[11px] font-bold text-cream/60"
                >
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-cream/10 pt-6 text-xs text-cream/40 sm:flex-row sm:items-center sm:justify-between">
          <p>&copy; 2026 ダメ人間監視</p>
          <p>ペナルティに金銭のやり取りは一切含まれません。</p>
        </div>
      </div>
    </footer>
  );
}
