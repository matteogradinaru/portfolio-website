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

export const metadata: Metadata = {
  title: "Matteo's Portfolio",
  description: "Applied Computer Science Student Portfolio",
  icons: {
    icon: "/icon.svg",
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
              <p
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "6px",
                }}
              >
                <span>
                  &copy; {new Date().getFullYear()} Personal portfolio. All
                  rights reserved.
                </span>
              </p>
            </footer>
          </div>
        </ThemeProvider>
      </body>
    </html>
  );
}
