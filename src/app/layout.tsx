import type { Metadata } from "next";
import Link from "next/link";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import AnalyticsWrapper from "@/components/AnalyticsWrapper";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
});

const GA_ID = "G-NXQMKPQ3JT";
const AHREFS_KEY = process.env.NEXT_PUBLIC_AHREFS_ANALYTICS_KEY;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.lesliesweavingstudio.com"),
  title: "Bespoke Handwoven Cotton Fabric | Leslie's Weaving Studio",
  description:
    "Bespoke 100% cotton upholstery and drapery fabric handwoven 72 inches wide on a 24-shaft Dobby loom in South Florida for interior designers nationwide.",
  openGraph: {
    title: "Bespoke Handwoven Cotton Fabric | Leslie's Weaving Studio",
    description:
      "Bespoke 100% cotton upholstery and drapery fabric handwoven 72 inches wide on a 24-shaft Dobby loom in South Florida for interior designers nationwide.",
    url: "https://www.lesliesweavingstudio.com",
    siteName: "Leslie's Weaving Studio",
    type: "website",
    images: [
      {
        url: "https://www.lesliesweavingstudio.com/images/loom-front.jpg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bespoke Handwoven Cotton Fabric | Leslie's Weaving Studio",
    description:
      "Bespoke 100% cotton upholstery and drapery fabric handwoven 72 inches wide on a 24-shaft Dobby loom in South Florida.",
    images: ["https://www.lesliesweavingstudio.com/images/loom-front.jpg"],
  },
};

export default function LesliesWeavingLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        {/* Native HTML Analytics Scripts (Baked into Static HTML) */}
        <script async src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} />
        <script
          dangerouslySetInnerHTML={{
            __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}');`,
          }}
        />
        {AHREFS_KEY && (
          <script
            async
            src="https://analytics.ahrefs.com/analytics.js"
            data-key={AHREFS_KEY}
          />
        )}
      </head>
      <body
        className={`min-h-screen ${playfair.variable} ${dmSans.variable} font-[family-name:var(--font-dm-sans)] flex flex-col`}
        style={{ background: "oklch(0.975 0.008 75)", color: "oklch(0.22 0.025 55)" }}
      >
        <AnalyticsWrapper />
        <style>{`
          .font-display { font-family: var(--font-playfair), Georgia, serif; }
          .nav-link {
            position: relative;
            transition: color 0.2s;
          }
          .nav-link::after {
            content: '';
            position: absolute;
            bottom: -2px;
            left: 0;
            width: 0;
            height: 1px;
            background: oklch(0.52 0.13 35);
            transition: width 0.25s ease;
          }
          .nav-link:hover::after { width: 100%; }
        `}</style>

        {/* ── Brand Header ────────────────────────────────────────────────── */}
        <header
          className="w-full sticky top-0 z-50 transition-all duration-300"
          style={{
            background: "oklch(0.975 0.008 75 / 0.97)",
            backdropFilter: "blur(12px)",
            borderBottom: "1px solid oklch(0.87 0.015 65)",
            padding: "0.875rem 0",
          }}
        >
          <div className="container max-w-[1600px] mx-auto px-6 flex items-center justify-between gap-6">
            {/* Logo */}
            <a href="/" className="flex items-baseline gap-2 shrink-0">
              <span
                className="text-xl font-bold font-display tracking-tight"
                style={{ color: "oklch(0.22 0.025 55)", letterSpacing: "-0.01em" }}
              >
                Leslie&apos;s Weaving
              </span>
              <span
                className="hidden sm:inline text-xs tracking-widest uppercase font-semibold"
                style={{ color: "oklch(0.52 0.13 35)" }}
              >
                Studio
              </span>
            </a>

            {/* Primary Navigation */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-7 text-sm font-medium"
              style={{ color: "oklch(0.28 0.025 55)" }}
            >
              <Link href="/fabric/to-the-trade-program" className="nav-link">
                Trade Program
              </Link>
              <Link href="/fabric/custom-upholstery-for-designers" className="nav-link">
                Upholstery
              </Link>
              <Link href="/fabric/custom-drapery-fabric" className="nav-link">
                72&quot; Drapery
              </Link>
              <a href="/drafts" className="nav-link">
                Drafts
              </a>
              <a href="/visualizer" className="nav-link">
                3D Visualizer
              </a>
              <Link href="/locations" className="nav-link">
                Locations
              </Link>
            </nav>

            {/* Direct Phone CTA */}
            <a
              href="tel:+19542537870"
              className="text-xs sm:text-sm font-semibold px-4 py-2 rounded-sm transition-opacity hover:opacity-90 shrink-0"
              style={{
                background: "oklch(0.52 0.13 35)",
                color: "oklch(0.975 0.008 75)",
              }}
            >
              (954) 253-7870
            </a>
          </div>
        </header>

        {/* ── Page Content ────────────────────────────────────────────────── */}
        <main className="flex-1 flex flex-col">{children}</main>

        {/* ── Brand Footer ────────────────────────────────────────────────── */}
        <footer
          className="w-full py-16 mt-auto"
          style={{
            background: "oklch(0.12 0.02 55)",
            color: "oklch(0.88 0.01 75)",
            borderTop: "1px solid oklch(0.25 0.02 55)",
          }}
        >
          <div className="container max-w-[1600px] mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-10">
            {/* Col 1: About */}
            <div className="space-y-4">
              <span className="font-display text-lg font-bold text-white">
                Leslie&apos;s Weaving Studio
              </span>
              <p className="text-sm leading-relaxed text-white/60 max-w-sm">
                Bespoke 100% cotton fabric handwoven 72 inches wide on a 24-shaft computerized Dobby loom in Coral Springs, Florida for interior designers nationwide.
              </p>
            </div>

            {/* Col 2: Trade Resources */}
            <div className="space-y-4">
              <span className="text-xs font-semibold tracking-widest uppercase text-white/40">
                Trade Guides
              </span>
              <ul className="space-y-2 text-sm text-white/75">
                <li>
                  <Link href="/fabric/custom-upholstery-for-designers" className="hover:text-white transition-colors">
                    Custom Upholstery Fabric
                  </Link>
                </li>
                <li>
                  <Link href="/fabric/custom-drapery-fabric" className="hover:text-white transition-colors">
                    72&quot; Cotton Drapery Fabric
                  </Link>
                </li>
                <li>
                  <Link href="/fabric/small-batch-american-weaving-mill" className="hover:text-white transition-colors">
                    American Weaving Mill
                  </Link>
                </li>
                <li>
                  <Link href="/fabric/to-the-trade-program" className="hover:text-white transition-colors">
                    To-the-Trade Program
                  </Link>
                </li>
                <li>
                  <Link href="/fabric/24-shaft-dobby-loom-weaving" className="hover:text-white transition-colors">
                    24-Shaft Dobby Loom Specs
                  </Link>
                </li>
              </ul>
            </div>

            {/* Col 3: Studio Links */}
            <div className="space-y-4">
              <span className="text-xs font-semibold tracking-widest uppercase text-white/40">
                Studio Links
              </span>
              <ul className="space-y-2 text-sm text-white/75">
                <li>
                  <a href="/" className="hover:text-white transition-colors">
                    Studio Home
                  </a>
                </li>
                <li>
                  <a href="/visualizer" className="hover:text-white transition-colors">
                    3D Fabric Visualizer
                  </a>
                </li>
                <li>
                  <a href="/drafts" className="hover:text-white transition-colors">
                    Weave Drafts Gallery
                  </a>
                </li>
                <li>
                  <Link href="/locations" className="hover:text-white transition-colors">
                    Service Locations
                  </Link>
                </li>
                <li>
                  <a href="/brochure" className="hover:text-white transition-colors">
                    Digital Brochure
                  </a>
                </li>
              </ul>
            </div>

            {/* Col 4: Contact Info */}
            <div className="space-y-4">
              <span className="text-xs font-semibold tracking-widest uppercase text-white/40">
                Contact Info
              </span>
              <ul className="space-y-2 text-sm text-white/60">
                <li>
                  Direct Line:{" "}
                  <a href="tel:+19542537870" className="text-white hover:underline">
                    (954) 253-7870
                  </a>
                </li>
                <li>Studio: Coral Springs, South Florida</li>
                <li className="pt-2 text-xs text-white/40">
                  &copy; {new Date().getFullYear()} Leslie&apos;s Weaving Studio. All rights reserved.
                </li>
              </ul>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
