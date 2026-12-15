import type { Metadata } from "next";
import { DM_Sans, Geist, Geist_Mono } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { BackToTopButton } from "@/components/layout/back-to-top-button";
import { SiteHeader } from "@/components/layout/site-header";
import { HomeScrollRestoration } from "@/components/layout/home-scroll-restoration";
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
  title: "Clarence Ocampo â€” Full-Stack Development Portfolio",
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
      className={[
        "dark",
        "scroll-smooth",
        dmSans.variable,
        geistSans.variable,
        geistMono.variable,
      ].join(" ")}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
      </head>
      <body className="bg-surface text-on-surface font-body antialiased transition-colors duration-150 ease-state-change motion-reduce:transition-none">
        <a
          href="#top"
          className="sr-only rounded bg-primary px-gutter-md py-gutter-sm font-body text-label-lg text-on-primary shadow-lg focus:fixed focus:left-2 focus:top-2 focus:z-[60] focus:not-sr-only focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-surface"
        >
          Skip to main content
        </a>
        <CursorGlow />
        <HomeScrollRestoration />
        <div className="relative z-10 min-h-screen flex flex-col">
          <SiteHeader />
          <main
            id="top"
            tabIndex={-1}
            className="scroll-mt-16 flex-1 flex flex-col"
          >
            {children}
          </main>
          <SiteFooter />
          <BackToTopButton />
        </div>
      </body>
    </html>
  );
}
