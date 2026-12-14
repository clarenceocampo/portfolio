import type { Metadata } from "next";
import { DM_Sans, Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { CursorGlow } from "@/components/CursorGlow";
import { THEME_INIT_SCRIPT } from "@/components/theme/use-portfolio-theme";
import "./globals.css";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["600", "700"],
});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  weight: ["500"],
});

export const metadata: Metadata = {
  title: "Clarence Ocampo — Full-Stack Development Portfolio",
  description:
    "Personal full-stack web development portfolio documenting software designed, shipped, and maintained by Clarence Ocampo.",
  icons: {
    icon: "/brand/clarence-icon.svg",
    shortcut: "/brand/clarence-icon.svg",
    apple: "/brand/clarence-icon.svg",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`dark scroll-smooth ${dmSans.variable} ${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="bg-surface text-on-surface font-body antialiased transition-colors duration-150 ease-state-change motion-reduce:transition-none">
        <CursorGlow />
        <div className="relative z-10 min-h-screen flex flex-col">
          <SiteHeader />
          <main id="top" className="scroll-mt-16 flex-1 flex flex-col">
            {children}
          </main>
          <SiteFooter />
        </div>
      </body>
    </html>
  );
}
