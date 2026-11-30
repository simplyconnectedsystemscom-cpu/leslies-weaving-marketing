import { Metadata } from "next";
import Link from "next/link";
import { permanentRedirect } from "next/navigation";
import Image from "next/image";
import {
  CITIES,
  getCoreCities,
  getCoreKeywords,
  getLocationPageBySlug,
  isCoreCity,
  isCorePage,
  resolveCanonicalKeywordSlug,
  toSlug,
} from "@/data/locations";
import ConsultationForm from "./ConsultationForm";
import seoOptimizations from "../../../../../seo_operations/seo-optimizations.json";

const IMG_HERO_LOOM =
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663032508805/VPKxLBejXfnETyfxXYi5Qj/loom-front_5f9c7f9f.jpg";

const TRADE_PILLAR_LINKS = [
  { href: "/fabric/custom-upholstery-for-designers", label: "Custom Upholstery Fabric for Designers" },
  { href: "/fabric/custom-drapery-fabric", label: "72-Inch Cotton Drapery Fabric" },
  { href: "/fabric/small-batch-american-weaving-mill", label: "Small-Batch American Weaving Mill" },
  { href: "/fabric/to-the-trade-program", label: "To-the-Trade Textile Program" },
  { href: "/fabric/24-shaft-dobby-loom-weaving", label: "24-Shaft Dobby Loom Capabilities" },
];

function SemanticParagraphs({ paragraphs }: { paragraphs: string[] }) {
  if (!paragraphs || paragraphs.length === 0) return null;
  return (
    <section
      className="py-16"
      style={{
        background: "oklch(0.95 0.008 75)",
        borderTop: "1px solid oklch(0.87 0.015 65)",
      }}
    >
      <div className="container max-w-[1600px] mx-auto px-6">
        <div className="max-w-3xl mx-auto">
          <h2
            className="font-display text-2xl font-bold mb-6"
            style={{ color: "oklch(0.22 0.025 55)" }}
          >
            Additional Specifications &amp; Trade Notes
          </h2>
          {paragraphs.map((para: string, idx: number) => {
            if (para.startsWith("*") || para.startsWith("-")) {
              return (
                <ul
                  key={idx}
                  className="list-disc pl-6 space-y-2 mb-6"
                  style={{ color: "oklch(0.35 0.02 58)" }}
                >
                  {para.split("\n").map((line: string, lIdx: number) => {
                    const cleanLine = line.replace(/^[\s*-]+/, "").trim();
                    if (!cleanLine) return null;
                    return <li key={lIdx}>{cleanLine}</li>;
                  })}
                </ul>
              );
            }
            return (
              <p
                key={idx}
                className="text-lg leading-relaxed mb-6 last:mb-0"
                style={{ color: "oklch(0.35 0.02 58)" }}
              >
                {para.split("**").map((part: string, pIdx: number) =>
                  pIdx % 2 === 1 ? (
                    <strong
                      key={pIdx}
                      className="font-semibold"
                      style={{ color: "oklch(0.22 0.025 55)" }}
                    >
                      {part}
                    </strong>
                  ) : (
                    part
                  )
                )}
              </p>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export const dynamicParams = true;

export async function generateStaticParams() {
  const params: Array<{ city: string; keyword: string }> = [];
  for (const cityDef of getCoreCities()) {
    const citySlug = toSlug(cityDef.city);
    for (const kw of getCoreKeywords()) {
      params.push({
        city: citySlug,
        keyword: kw.slug,
      });
    }
  }
  return params;
}

function getShortTitle(keyword: string, city: string): string {
  const full = `${keyword} in ${city} | Leslie's Weaving Studio`;
  if (full.length <= 60) return full;

  const shortBrand = `${keyword} in ${city} | Leslie's Weaving`;
  if (shortBrand.length <= 60) return shortBrand;

  const cleanKw = keyword.startsWith("Custom ") ? keyword.substring(7) : keyword;
  const noCustomBrand = `${cleanKw} in ${city} | Leslie's Weaving`;
  if (noCustomBrand.length <= 60) return noCustomBrand;

  const minimalBrand = `${cleanKw} in ${city} | Leslie's`;
  if (minimalBrand.length <= 60) return minimalBrand;

  return minimalBrand.slice(0, 60);
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string; keyword: string }>;
}): Promise<Metadata> {
  const { city, keyword } = await params;

  if (!isCoreCity(city)) {
    permanentRedirect("/locations");
  }
  if (!isCorePage(city, keyword)) {
    permanentRedirect(`/fabric/${city}/${resolveCanonicalKeywordSlug(keyword)}`);
  }

  const fullSlug = `${city}-${keyword}`;
  const pageData = getLocationPageBySlug(fullSlug);

  if (!pageData) {
    permanentRedirect("/locations");
  }

  const path = `/fabric/${city}/${keyword}`;
  const optimization = (seoOptimizations as any)[path];

  const title = optimization?.title || getShortTitle(pageData.keyword, pageData.city);
  const description =
    optimization?.metaDescription ||
    `${pageData.keyword} in ${pageData.city} handwoven 72" wide on a 24-shaft Dobby loom. 100% North American cotton in 77 colorways. Request trade swatches.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.lesliesweavingstudio.com${path}`,
    },
    openGraph: {
      title,
      description,
      url: `https://www.lesliesweavingstudio.com${path}`,
      type: "website",
      images: [{ url: IMG_HERO_LOOM }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [IMG_HERO_LOOM],
    },
  };
}

export default async function FabricLandingPage({
  params,
}: {
  params: Promise<{ city: string; keyword: string }>;
}) {
  const { city, keyword } = await params;

  if (!isCoreCity(city)) {
    permanentRedirect("/locations");
  }
  if (!isCorePage(city, keyword)) {
    permanentRedirect(`/fabric/${city}/${resolveCanonicalKeywordSlug(keyword)}`);
  }

  const fullSlug = `${city}-${keyword}`;
  const pageData = getLocationPageBySlug(fullSlug);

  if (!pageData) {
    permanentRedirect("/locations");
  }

  const path = `/fabric/${city}/${keyword}`;
  const canonicalUrl = `https://www.lesliesweavingstudio.com${path}`;
  const optimization = (seoOptimizations as any)[path];

  const displayCity = pageData.city;
  const displayKeyword = pageData.keyword;
  const displayState = pageData.state || "FL";
  const isSouthFlorida = displayState === "FL";

  const visualizerUrl = "https://www.lesliesweavingstudio.com/studio";

  const pageDef = CITIES.find((c) => c.city.toLowerCase() === pageData.city.toLowerCase());
  if (!pageDef) {
    permanentRedirect("/locations");
  }

  const neighborCities = pageDef.neighbors
    .map((name) => CITIES.find((c) => c.city.toLowerCase() === name.toLowerCase()))
    .filter((c): c is NonNullable<typeof c> => !!c && isCoreCity(toSlug(c.city)));

  const displayH1 = optimization?.h1 || `${displayKeyword} in ${displayCity}`;

  const faqs = [
    {
      q: `How wide can Leslie's Weaving Studio weave ${pageData.keywordShort} for ${displayCity} projects?`,
      a: `We weave up to 72 inches wide on our computerized 24-shaft Dobby loom in Coral Springs, Florida. Compared to standard 54-inch trade goods, 72-inch width eliminates visible vertical seams on wide upholstery pieces, headboards, and floor-to-ceiling drapery.`,
    },
    {
      q: `What fiber and color options are available for ${pageData.keywordShort}?`,
      a: `Every yard is woven from 100% North American cotton sourced from Maurice Brassard & Fils across 77 curated colorways—with zero synthetic blends. Designers can select from 76+ 24-shaft weave drafts or commission a custom colorway.`,
    },
    {
      q: `How do interior designers in ${displayCity} receive swatches and custom strike-offs?`,
      a: isSouthFlorida
        ? `Because our weaving studio is located in South Florida, we offer direct swatch book visits to studios in ${displayCity} as well as express courier delivery for custom loom strike-offs.`
        : `We ship curated cotton swatch books and custom woven strike-offs directly to interior design studios in ${displayCity}, backed by live 3D Visualizer previews before the loom is warped.`,
    },
    {
      q: `What are typical lead times compared to overseas mills?`,
      a: `Because we weave in-house in South Florida rather than importing from overseas mills, custom yardage and strike-offs are delivered in days to a few weeks instead of 3 to 6 months—with no overseas container minimums.`,
    },
    {
      q: `Is custom woven fabric from Leslie's Weaving Studio reversible?`,
      a: `Yes. Our 24-shaft Dobby weave structures produce genuine double-sided, woven-in-the-thread patterns—meaning both faces of the fabric are finished and usable for unlined drapery, throws, and tailored upholstery accents.`,
    },
  ];

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "LocalBusiness",
        "@id": "https://www.lesliesweavingstudio.com/#organization",
        name: "Leslie's Weaving Studio",
        url: "https://www.lesliesweavingstudio.com/",
        telephone: "+1-954-253-7870",
        priceRange: "$$$",
        image: IMG_HERO_LOOM,
        address: {
          "@type": "PostalAddress",
          addressLocality: "Coral Springs",
          addressRegion: "FL",
          addressCountry: "US",
        },
        areaServed: displayCity,
      },
      {
        "@type": "Service",
        name: `${displayKeyword} in ${displayCity}`,
        serviceType: displayKeyword,
        provider: {
          "@id": "https://www.lesliesweavingstudio.com/#organization",
        },
        areaServed: {
          "@type": "City",
          name: displayCity,
        },
        url: canonicalUrl,
        description: `Bespoke 100% cotton ${pageData.keywordShort} handwoven 72 inches wide on a 24-shaft computerized Dobby loom for interior designers in ${displayCity}.`,
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Home",
            item: "https://www.lesliesweavingstudio.com/",
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Locations",
            item: "https://www.lesliesweavingstudio.com/locations",
          },
          {
            "@type": "ListItem",
            position: 3,
            name: displayCity,
            item: `https://www.lesliesweavingstudio.com/locations/by-city/${city}`,
          },
          {
            "@type": "ListItem",
            position: 4,
            name: displayKeyword,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: faqs.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: item.a,
          },
        })),
      },
    ],
  };

  return (
    <div className="w-full flex flex-col">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* ── 1. Hero ─────────────────────────────────────────────────────────── */}
      <section
        className="relative overflow-hidden flex flex-col justify-center"
        style={{ height: "92dvh", minHeight: "620px" }}
      >
        <div className="absolute inset-0">
          <Image
            src={IMG_HERO_LOOM}
            alt={`${displayKeyword} woven on Leslie's 72-inch 24-shaft Dobby loom for ${displayCity} designers`}
            fill
            sizes="100vw"
            priority
            className="object-cover object-top"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, oklch(0.12 0.02 55 / 0.45) 0%, oklch(0.12 0.02 55 / 0.25) 55%, oklch(0.12 0.02 55 / 0.88) 100%)",
            }}
          />
        </div>

        <div className="relative container max-w-[1600px] mx-auto px-6 pt-16">
          {/* Visible Breadcrumb */}
          <nav
            aria-label="Breadcrumb"
            className="mb-6 text-xs font-medium flex flex-wrap items-center gap-2"
            style={{ color: "oklch(0.92 0.01 75 / 0.85)" }}
          >
            <a href="/" className="hover:underline">
              Home
            </a>
            <span>/</span>
            <Link href="/locations" className="hover:underline">
              Locations
            </Link>
            <span>/</span>
            <Link href={`/locations/by-city/${city}`} className="hover:underline">
              {displayCity}
            </Link>
            <span>/</span>
            <span style={{ color: "oklch(0.78 0.1 35)" }}>{displayKeyword}</span>
          </nav>

          <div
            className="max-w-3xl p-8 md:p-10 rounded-2xl backdrop-blur-xl shadow-2xl"
            style={{
              background: "oklch(0.12 0.02 55 / 0.50)",
              border: "1px solid oklch(0.95 0.01 75 / 0.18)",
            }}
          >
            <p
              className="text-xs font-semibold tracking-widest uppercase mb-5"
              style={{ color: "oklch(0.75 0.1 35)" }}
            >
              {displayCity} &middot; Est. 2012 &middot; American Made &middot; 100% Cotton
            </p>
            <h1
              className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold italic leading-tight mb-6 drop-shadow-lg"
              style={{ color: "white", textShadow: "0 4px 32px rgba(0,0,0,0.5)" }}
            >
              {displayH1}
            </h1>
            <p
              className="text-lg md:text-xl leading-relaxed drop-shadow-md"
              style={{ color: "oklch(0.95 0.01 75)" }}
            >
              Bespoke 100% cotton {pageData.keywordShort} woven to order in {displayCity} on our 72-inch, 24-shaft computerized Dobby loom—available nowhere else in the Southeast.
            </p>
          </div>
        </div>

        {/* Stats Bar */}
        <div
          className="absolute bottom-0 left-0 right-0"
          style={{
            background: "oklch(0.10 0.02 55 / 0.88)",
            backdropFilter: "blur(4px)",
            borderTop: "1px solid oklch(0.92 0.01 75 / 0.15)",
          }}
        >
          <div className="container max-w-[1600px] mx-auto px-6 py-3">
            <div className="grid grid-cols-6 gap-1">
              {[
                { num: '72"', label: "Max Width" },
                { num: "24", label: "Shafts" },
                { num: "76", label: "Drafts" },
                { num: "77", label: "Colors" },
                { num: "14,000+", label: "Possibilities" },
                { num: "100%", label: "US Cotton" },
              ].map(({ num, label }) => (
                <div key={label} className="text-center">
                  <div
                    className="text-lg sm:text-2xl font-bold font-display"
                    style={{ color: "oklch(0.72 0.1 35)" }}
                  >
                    {num}
                  </div>
                  <div
                    className="text-[8px] sm:text-[10px] tracking-widest uppercase font-medium mt-0.5"
                    style={{ color: "oklch(0.72 0.01 75)" }}
                  >
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. Specifications & Local Trade Copy ───────────────────────────── */}
      <section
        className="flex flex-col justify-center"
        style={{ background: "oklch(0.975 0.008 75)", paddingTop: "88px", paddingBottom: "64px" }}
      >
        <div className="container max-w-[1600px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-4"
                style={{ color: "oklch(0.52 0.13 35)" }}
              >
                To-the-Trade Weaving Capabilities
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold leading-tight mb-6"
                style={{ color: "oklch(0.22 0.025 55)" }}
              >
                72-Inch 24-Shaft {displayKeyword} for {displayCity} Designers
              </h2>
              <div
                className="w-12 h-0.5 mb-8"
                style={{ background: "oklch(0.52 0.13 35)" }}
              />

              <p
                className="text-lg leading-relaxed mb-6"
                style={{ color: "oklch(0.35 0.02 58)" }}
              >
                {pageData.bodyParagraph1}
              </p>
              <p
                className="text-lg leading-relaxed mb-8"
                style={{ color: "oklch(0.35 0.02 58)" }}
              >
                {pageData.bodyParagraph2}
              </p>
              <p
                className="text-base leading-relaxed italic"
                style={{ color: "oklch(0.52 0.13 35)" }}
              >
                {pageData.closingSignal}
              </p>

              {/* Related Service Areas */}
              {neighborCities.length > 0 && (
                <div
                  className="mt-10 pt-8 border-t"
                  style={{ borderColor: "oklch(0.87 0.015 65)" }}
                >
                  <span
                    className="text-xs font-semibold tracking-widest uppercase block mb-4"
                    style={{ color: "oklch(0.52 0.13 35)" }}
                  >
                    Nearby Core Markets
                  </span>
                  <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold">
                    {neighborCities.map((neighbor) => {
                      const neighborSlug = toSlug(neighbor.city);
                      return (
                        <Link
                          key={neighbor.city}
                          href={`/fabric/${neighborSlug}/${keyword}`}
                          className="transition-colors hover:opacity-80 flex items-center gap-1"
                          style={{ color: "oklch(0.52 0.13 35)" }}
                        >
                          <span>
                            {displayKeyword} in {neighbor.city}
                          </span>
                          <span className="text-xs">&rarr;</span>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Hub-and-Spoke Trade Pillar Links */}
              <div
                className="mt-8 pt-8 border-t"
                style={{ borderColor: "oklch(0.87 0.015 65)" }}
              >
                <span
                  className="text-xs font-semibold tracking-widest uppercase block mb-4"
                  style={{ color: "oklch(0.52 0.13 35)" }}
                >
                  Trade Specification Guides
                </span>
                <div className="flex flex-wrap gap-x-5 gap-y-2.5 text-sm font-medium">
                  {TRADE_PILLAR_LINKS.map((pillar) => (
                    <Link
                      key={pillar.href}
                      href={pillar.href}
                      className="underline decoration-dotted underline-offset-4 hover:opacity-80"
                      style={{ color: "oklch(0.28 0.025 55)" }}
                    >
                      {pillar.label}
                    </Link>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div
                className="p-8 rounded-sm shadow-md"
                style={{ background: "white", border: "1px solid oklch(0.87 0.015 65)" }}
              >
                <h3
                  className="text-2xl font-display font-bold mb-3"
                  style={{ color: "oklch(0.52 0.13 35)" }}
                >
                  72-Inch Seamless Width
                </h3>
                <p className="text-base" style={{ color: "oklch(0.35 0.02 58)" }}>
                  The only 72&quot; computerized Dobby loom in the Southeast—33% wider than standard 54&quot; goods for full-width drapery and upholstery with no seams.
                </p>
              </div>
              <div
                className="p-8 rounded-sm shadow-md"
                style={{ background: "white", border: "1px solid oklch(0.87 0.015 65)" }}
              >
                <h3
                  className="text-2xl font-display font-bold mb-3"
                  style={{ color: "oklch(0.52 0.13 35)" }}
                >
                  24-Shaft Structural Complexity
                </h3>
                <p className="text-base" style={{ color: "oklch(0.35 0.02 58)" }}>
                  Over 8,000 distinct weave structures. Most commercial looms top out at 8 shafts—24 shafts produce intricate architectural patterns woven directly into the cloth.
                </p>
              </div>
              <div
                className="p-8 rounded-sm shadow-md"
                style={{ background: "white", border: "1px solid oklch(0.87 0.015 65)" }}
              >
                <h3
                  className="text-2xl font-display font-bold mb-3"
                  style={{ color: "oklch(0.52 0.13 35)" }}
                >
                  100% North American Cotton
                </h3>
                <p className="text-base" style={{ color: "oklch(0.35 0.02 58)" }}>
                  Maurice Brassard &amp; Fils yarns in 77 colorways, zero synthetic blends. Woven in South Florida and delivered in days, not months.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 3. Interactive 3D Studio ───────────────────────────────────────── */}
      <section
        className="flex flex-col justify-center"
        style={{ background: "oklch(0.975 0.008 75)", paddingBottom: "80px" }}
      >
        <div className="container max-w-[1600px] mx-auto px-6">
          <div className="text-center mb-8">
            <p
              className="text-xs font-semibold tracking-widest uppercase mb-3"
              style={{ color: "oklch(0.52 0.13 35)" }}
            >
              Interactive Sandbox
            </p>
            <h2
              className="text-3xl md:text-4xl font-display font-bold mb-4"
              style={{ color: "oklch(0.22 0.025 55)" }}
            >
              Design Your {displayKeyword} in 3D
            </h2>
            <p
              className="text-base leading-relaxed max-w-2xl mx-auto"
              style={{ color: "oklch(0.35 0.02 58)" }}
            >
              Preview weave drafts and custom Maurice Brassard cotton colorways on furniture and drapery before we warp the loom.
            </p>
          </div>

          <div
            className="w-full h-[750px] md:h-[850px] rounded-xl overflow-hidden border shadow-xl"
            style={{ borderColor: "oklch(0.87 0.015 65)", background: "white" }}
          >
            <iframe
              src={visualizerUrl}
              className="w-full h-full border-none bg-white"
              title={`Leslie's Weaving 3D Configurator for ${displayKeyword}`}
            />
          </div>
        </div>
      </section>

      {optimization?.semanticParagraphs && (
        <SemanticParagraphs paragraphs={optimization.semanticParagraphs} />
      )}

      {/* ── 4. Trade FAQs ──────────────────────────────────────────────────── */}
      <section
        className="py-20"
        style={{
          background: "white",
          borderTop: "1px solid oklch(0.87 0.015 65)",
        }}
      >
        <div className="container max-w-4xl mx-auto px-6">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3 text-center"
            style={{ color: "oklch(0.52 0.13 35)" }}
          >
            Designer &amp; Trade Questions
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold text-center mb-12"
            style={{ color: "oklch(0.22 0.025 55)" }}
          >
            Frequently Asked Questions About {displayKeyword} in {displayCity}
          </h2>

          <div className="space-y-6">
            {faqs.map((item, idx) => (
              <div
                key={idx}
                className="p-6 rounded-sm"
                style={{
                  background: "oklch(0.975 0.008 75)",
                  border: "1px solid oklch(0.87 0.015 65)",
                }}
              >
                <h3
                  className="text-lg font-display font-bold mb-2"
                  style={{ color: "oklch(0.22 0.025 55)" }}
                >
                  {item.q}
                </h3>
                <p className="text-base leading-relaxed" style={{ color: "oklch(0.35 0.02 58)" }}>
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. Call to Action (Dedicated Form) ─────────────────────────────── */}
      <section
        className="py-24"
        style={{
          background: "oklch(0.16 0.02 55)",
          borderTop: "1px solid oklch(0.87 0.015 65)",
        }}
      >
        <div className="container max-w-[1600px] mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-left">
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-4"
                style={{ color: "oklch(0.72 0.1 35)" }}
              >
                Next Steps for {displayCity} Projects
              </p>
              <h2
                className="text-4xl sm:text-5xl lg:text-6xl font-bold italic font-display leading-tight mb-6"
                style={{ color: "white" }}
              >
                Request {displayKeyword} Swatches in {displayCity}
              </h2>
              <ol
                className="text-lg mb-8 leading-relaxed list-decimal list-inside space-y-2"
                style={{ color: "oklch(0.88 0.01 75)" }}
              >
                <li>Select a weave draft and colorway in the 3D Studio</li>
                <li>Submit your project details and yardage estimate</li>
                <li>We call within 1 business day to arrange swatches or a custom strike-off</li>
              </ol>

              <p
                className="text-base mt-8 font-semibold"
                style={{ color: "oklch(0.72 0.1 35)" }}
              >
                Direct Trade Line:{" "}
                <a href="tel:+19542537870" className="text-white underline">
                  (954) 253-7870
                </a>
              </p>
            </div>

            <div className="w-full max-w-lg mx-auto lg:mx-0">
              <ConsultationForm />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
