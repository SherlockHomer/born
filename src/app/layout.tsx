import type { Metadata } from "next";
import { Noto_Sans_SC } from "next/font/google";
import "./globals.css";
import { Header, Footer } from "@/components/layout";

const notoSansSC = Noto_Sans_SC({
  subsets: ["latin"],
  weight: ["300", "400", "500", "700"],
  variable: "--font-sans",
});

export const metadata: Metadata = {
  title: "新手爸妈指南 - 怀孕育儿经验分享",
  description: "分享怀孕、产后月子和育儿经验，帮助新手爸妈轻松应对育儿挑战。",
  keywords: ["怀孕", "月子", "育儿", "新生儿", "孕期", "产后恢复"],
  authors: [{ name: "新手爸妈指南" }],
  openGraph: {
    title: "新手爸妈指南",
    description: "分享怀孕、产后月子和育儿经验",
    type: "website",
    locale: "zh_CN",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="zh-CN">
      <body
        className={`${notoSansSC.variable} font-sans antialiased bg-cream-50 text-gray-800 min-h-screen flex flex-col`}
      >
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
