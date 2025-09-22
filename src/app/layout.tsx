import type { Metadata } from "next";
import { Inter, Noto_Sans_KR } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const notoSansKR = Noto_Sans_KR({
  subsets: ["latin"],
  variable: "--font-noto-sans-kr",
});

const siteUrl = "https://ai-five11.vercel.app"; // ← 배포 도메인으로 교체

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AI 바이브코딩 | 단 하루 만에 나만의 파이썬 프로그램 완성",
    template: "%s | AI 바이브코딩",
  },
  description:
    "코딩 초보자도 AI와 함께라면 가능합니다. 실제 매출 연결까지, 완벽한 자동화 시스템을 만들어보세요. 무료 비밀특강 신청하고 즉시 혜택을 받으세요!",
  alternates: {
    canonical: siteUrl,
    languages: { ko: `${siteUrl}/` },
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-snippet": -1,
      "max-image-preview": "large",
      "max-video-preview": -1,
    },
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    title: "AI 바이브코딩 | 단 하루 만에 나만의 파이썬 프로그램 완성",
    description:
      "코딩 초보자도 AI와 함께라면 가능합니다. 실제 매출 연결까지, 완벽한 자동화 시스템을 만들어보세요.",
    siteName: "AI 바이브코딩",
    images: [
      {
        url: `${siteUrl}/ai-vibe-coding-og.png`, // public/ai-vibe-coding-og.png
        width: 1200,
        height: 630,
        alt: "AI 바이브코딩 - 단 하루 만에 나만의 파이썬 프로그램 완성",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI 바이브코딩 | 단 하루 만에 나만의 파이썬 프로그램 완성",
    description: "코딩 초보자도 AI와 함께라면 가능합니다. 무료 비밀특강 신청하고 즉시 혜택을 받으세요!",
    images: [`${siteUrl}/ai-vibe-coding-og.png`], // public/ai-vibe-coding-og.png
  },
  keywords: ["AI 바이브코딩", "파이썬", "자동화", "프로그래밍", "온라인강의", "무료특강", "AI 교육"],
  icons: {
    icon: [
      { url: "/favicon-32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-192.png", sizes: "192x192", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: [{ url: "/apple-touch-icon.png", sizes: "180x180" }],
  },
  category: "education",
  verification: {
    // 필요한 경우: google: "구글서치콘솔코드"
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ko" className="dark">
      {/* viewport는 App Router에서는 자동 처리됨 */}
      <body className={`${inter.variable} ${notoSansKR.variable} font-sans antialiased`}>
        {children}
      </body>
    </html>
  );
}
