import type { Metadata } from "next";
import Link from "next/link";
import { Inter, JetBrains_Mono } from "next/font/google";
import "../styles/globals.css";
import "../styles/background.css";

import Background from "@/components/layout/Background";
import { NavLinks } from "@/components/layout/NavLinks";
import { ThemeProvider } from "@/components/ThemeProvider";
import { ThemeToggle } from "@/components/ThemeToggle";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Matteo Gradinaru — Portfolio",
    template: "%s | Matteo Gradinaru",
  },
  description:
    "Applied Computer Science student specializing in IT-Infrastructure, networking, security, cloud, and full-stack development.",
  icons: {
    icon: "/icon.svg",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    siteName: "Matteo Gradinaru — Portfolio",
  },
  twitter: {
    card: "summary",
  },
  robots: {
    index: true,
    follow: true,
    nocache: true,
    googleBot: {
      index: true,
      follow: true,
      noimageindex: true,
    },
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider attribute="data-theme" defaultTheme="light" enableSystem>
          <Background />
          <div className="container">
            <header className="header">
              <div className="logo">
                <Link
                  href="/"
                  className="inline-flex items-center gap-2"
                >
                  <span
                    style={{
                      fontFamily: "var(--font-mono), monospace",
                      fontWeight: 700,
                      color: "var(--heading-color)",
                    }}
                  >
                    &gt;_
                  </span>
                  <strong>Matteo&apos;s Portfolio</strong>
                </Link>
              </div>
              <nav
                aria-label="Primary"
                className="header-nav"
              >
                <NavLinks />
                <ThemeToggle />
              </nav>
            </header>

            <main>{children}</main>

            <footer className="footer">
              <div className="footer-inner">
                <span>
                  &copy; {new Date().getFullYear()} Matteo Gradinaru. All rights
                  reserved.
                </span>
                <nav aria-label="Footer" className="footer-links">
                  <a
                    href="https://github.com/matteogradinaru"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                  >
                    GitHub
                  </a>
                  <span aria-hidden="true">&middot;</span>
                  <a
                    href="https://www.linkedin.com/in/gradinaru-matteo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="footer-link"
                  >
                    LinkedIn
                  </a>
                  <span aria-hidden="true">&middot;</span>
                  <Link href="/privacy" className="footer-link">
                    Privacy
                  </Link>
                </nav>
              </div>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
