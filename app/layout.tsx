import type { Metadata } from "next";
import { Dela_Gothic_One, Noto_Sans_JP } from "next/font/google";
import "./globals.css";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import LoadingGate from "@/components/LoadingGate";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

const delaGothicOne = Dela_Gothic_One({
  variable: "--font-dela-gothic-one",
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

const notoSansJP = Noto_Sans_JP({
  variable: "--font-noto-sans-jp",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "ダメ人間監視 ― ダメーズ、逃げ場なし。",
  description:
    "「あとでやる」はもう卒業。家族・恋人・友人とタスクを見張り合い、サボればペナルティ。三日坊主のダメーズのための習慣化アプリ「ダメ人間監視」。",
};

const themeInitScript = `
(function () {
  try {
    var stored = localStorage.getItem("dames-theme");
    var theme = stored === "dark" || stored === "light"
      ? stored
      : "dark";
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {
    document.documentElement.setAttribute("data-theme", "dark");
  }
})();
`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="ja"
      data-theme="dark"
      className={`${delaGothicOne.variable} ${notoSansJP.variable} h-full`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-full flex flex-col font-body" suppressHydrationWarning>
        <SmoothScrollProvider>
          <LoadingGate>
            <Header />
            <main className="flex-1">{children}</main>
            <Footer />
          </LoadingGate>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
