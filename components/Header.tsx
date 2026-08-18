import Link from "next/link";
import ThemeToggle from "@/components/ThemeToggle";

export default function Header() {
  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-primary/10 bg-cream/80 backdrop-blur-md dark:border-cream/10 dark:bg-charcoal/80">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 sm:px-8 sm:py-4">
        <Link href="/" className="font-heading text-base tracking-wide sm:text-lg">
          ダメ<span className="text-accent">ーズ</span>
        </Link>

        <nav className="hidden items-center gap-8 text-sm font-bold sm:flex">
          <Link href="/#how-it-works" className="opacity-80 transition-opacity hover:opacity-100">
            仕組み
          </Link>
          <Link href="/#features" className="opacity-80 transition-opacity hover:opacity-100">
            機能
          </Link>
          <Link href="/support" className="opacity-80 transition-opacity hover:opacity-100">
            サポート
          </Link>
        </nav>

        <div className="flex items-center gap-3 sm:gap-4">
          <ThemeToggle />
          <Link
            href="/#download"
            className="animate-pulse-cta rounded-full bg-accent px-3 py-2 text-[11px] font-bold text-charcoal sm:px-4 sm:text-xs"
          >
            監獄に入る
          </Link>
        </div>
      </div>
    </header>
  );
}
