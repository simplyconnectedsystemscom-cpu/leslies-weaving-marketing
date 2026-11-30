import { Metadata } from "next";
import Link from "next/link";
import { permanentRedirect } from "next/navigation";
import Image from "next/image";
import { PILLAR_PAGES, getPillarBySlug } from "@/data/pillars";
import { getCoreCities, isCoreCity, toSlug } from "@/data/locations";
import ConsultationForm from "./[keyword]/ConsultationForm";

const IMG_HERO_LOOM =
  "https://d2xsxph8kpxj0f.cloudfront.net/310419663032508805/VPKxLBejXfnETyfxXYi5Qj/loom-front_5f9c7f9f.jpg";

export const dynamicParams = true;

export async function generateStaticParams() {
  return PILLAR_PAGES.map((p) => ({ city: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city: slug } = await params;
  const pillar = getPillarBySlug(slug);

  if (!pillar) {
    if (isCoreCity(slug)) {
      permanentRedirect(`/locations/by-city/${slug}`);
    }
    permanentRedirect("/locations");
  }

  const canonical = `https://www.lesliesweavingstudio.com/fabric/${pillar.slug}`;

  return {
    title: pillar.title,
    description: pillar.metaDescription,
    alternates: {
      canonical,
    },
    openGraph: {
      title: pillar.title,
      description: pillar.metaDescription,
      url: canonical,
      siteName: "Leslie's Weaving Studio",
      type: "article",
      images: [{ url: IMG_HERO_LOOM }],
    },
    twitter: {
      card: "summary_large_image",
      title: pillar.title,
      description: pillar.metaDescription,
      images: [IMG_HERO_LOOM],
    },
  };
}

export default async function FabricPillarPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city: slug } = await params;
  const pillar = getPillarBySlug(slug);

  if (!pillar) {
    if (isCoreCity(slug)) {
      permanentRedirect(`/locations/by-city/${slug}`);
    }
    permanentRedirect("/locations");
  }

  const canonicalUrl = `https://www.lesliesweavingstudio.com/fabric/${pillar.slug}`;
  const otherPillars = PILLAR_PAGES.filter((p) => p.slug !== pillar.slug);
  const coreCities = getCoreCities();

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
        areaServed: "United States",
      },
      {
        "@type": "Service",
        name: pillar.h1,
        description: pillar.metaDescription,
        provider: {
          "@id": "https://www.lesliesweavingstudio.com/#organization",
        },
        url: canonicalUrl,
        areaServed: "United States",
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
            name: pillar.h1,
            item: canonicalUrl,
          },
        ],
      },
      {
        "@type": "FAQPage",
        mainEntity: pillar.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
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
        className="relative overflow-hidden py-24 md:py-32"
        style={{ background: "oklch(0.14 0.02 55)" }}
      >
        <div className="absolute inset-0 opacity-35">
          <Image
            src={IMG_HERO_LOOM}
            alt={pillar.h1}
            fill
            sizes="100vw"
            priority
            className="object-cover object-top"
          />
        </div>
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to bottom, oklch(0.12 0.02 55 / 0.72), oklch(0.12 0.02 55 / 0.92))",
          }}
        />

        <div className="relative container max-w-5xl mx-auto px-6">
          <nav
            aria-label="Breadcrumb"
            className="mb-6 text-xs font-medium flex items-center gap-2"
            style={{ color: "oklch(0.88 0.01 75 / 0.75)" }}
          >
            <a href="/" className="hover:underline">
              Home
            </a>
            <span>/</span>
            <Link href="/locations" className="hover:underline">
              Trade Fabrics
            </Link>
            <span>/</span>
            <span style={{ color: "oklch(0.78 0.1 35)" }}>{pillar.h1}</span>
          </nav>

          <p
            className="text-xs font-semibold tracking-widest uppercase mb-4"
            style={{ color: "oklch(0.75 0.1 35)" }}
          >
            {pillar.eyebrow}
          </p>
          <h1
            className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold italic leading-tight mb-6"
            style={{ color: "white" }}
          >
            {pillar.h1}
          </h1>
          <p
            className="text-lg md:text-xl leading-relaxed max-w-3xl mb-8"
            style={{ color: "oklch(0.92 0.01 75)" }}
          >
            {pillar.intro}
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="#trade-consultation"
              className="px-6 py-3 text-sm font-semibold rounded-sm transition-opacity hover:opacity-90"
              style={{
                background: "oklch(0.52 0.13 35)",
                color: "oklch(0.975 0.008 75)",
              }}
            >
              Request Trade Swatches
            </a>
            <a
              href="/visualizer"
              className="px-6 py-3 text-sm font-semibold rounded-sm border transition-colors hover:bg-white/10"
              style={{
                borderColor: "oklch(0.92 0.01 75 / 0.35)",
                color: "white",
              }}
            >
              Launch 3D Fabric Visualizer
            </a>
          </div>
        </div>
      </section>

      {/* ── 2. Technical Specifications Table ──────────────────────────────── */}
      <section
        className="py-16"
        style={{
          background: "white",
          borderBottom: "1px solid oklch(0.87 0.015 65)",
        }}
      >
        <div className="container max-w-5xl mx-auto px-6">
          <p
            className="text-xs font-semibold tracking-widest uppercase mb-3"
            style={{ color: "oklch(0.52 0.13 35)" }}
          >
            At-a-Glance Mill Specifications
          </p>
          <h2
            className="font-display text-3xl font-bold mb-8"
            style={{ color: "oklch(0.22 0.025 55)" }}
          >
            Technical Specifications
          </h2>

          <div
            className="overflow-x-auto rounded-sm border"
            style={{ borderColor: "oklch(0.87 0.015 65)" }}
          >
            <table className="w-full text-left border-collapse">
              <thead>
                <tr style={{ background: "oklch(0.96 0.008 75)" }}>
                  <th
                    className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "oklch(0.35 0.02 58)" }}
                  >
                    Specification
                  </th>
                  <th
                    className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "oklch(0.35 0.02 58)" }}
                  >
                    Studio Standard
                  </th>
                  <th
                    className="py-3.5 px-5 text-xs font-semibold uppercase tracking-wider"
                    style={{ color: "oklch(0.35 0.02 58)" }}
                  >
                    Benefit to Designers
                  </th>
                </tr>
              </thead>
              <tbody>
                {pillar.specs.map((row) => (
                  <tr
                    key={row.label}
                    className="border-t"
                    style={{ borderColor: "oklch(0.90 0.01 65)" }}
                  >
                    <td
                      className="py-4 px-5 font-semibold text-sm whitespace-nowrap"
                      style={{ color: "oklch(0.22 0.025 55)" }}
                    >
                      {row.label}
                    </td>
                    <td
                      className="py-4 px-5 font-bold text-sm whitespace-nowrap"
                      style={{ color: "oklch(0.52 0.13 35)" }}
                    >
                      {row.value}
                    </td>
                    <td
                      className="py-4 px-5 text-sm leading-relaxed"
                      style={{ color: "oklch(0.35 0.02 58)" }}
                    >
                      {row.note}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ── 3. Table of Contents + Deep Editorial Sections ─────────────────── */}
      <section className="py-20" style={{ background: "oklch(0.975 0.008 75)" }}>
        <div className="container max-w-5xl mx-auto px-6">
          {/* Quick TOC */}
          <div
            className="p-6 rounded-sm mb-14"
            style={{
              background: "white",
              border: "1px solid oklch(0.87 0.015 65)",
            }}
          >
            <span
              className="text-xs font-semibold tracking-widest uppercase block mb-3"
              style={{ color: "oklch(0.52 0.13 35)" }}
            >
              In This Guide
            </span>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-medium">
              {pillar.sections.map((sec) => (
                <li key={sec.id}>
                  <a
                    href={`#${sec.id}`}
                    className="underline decoration-dotted underline-offset-4 hover:opacity-80"
                    style={{ color: "oklch(0.22 0.025 55)" }}
                  >
                    {sec.heading}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#faq"
                  className="underline decoration-dotted underline-offset-4 hover:opacity-80"
                  style={{ color: "oklch(0.22 0.025 55)" }}
                >
                  Frequently Asked Questions
                </a>
              </li>
            </ul>
          </div>

          <div className="space-y-16 max-w-3xl">
            {pillar.sections.map((sec) => (
              <article key={sec.id} id={sec.id} className="scroll-mt-24">
                <h2
                  className="font-display text-3xl font-bold mb-5 leading-snug"
                  style={{ color: "oklch(0.22 0.025 55)" }}
                >
                  {sec.heading}
                </h2>
                {sec.paragraphs.map((p, idx) => (
                  <p
                    key={idx}
                    className="text-lg leading-relaxed mb-5"
                    style={{ color: "oklch(0.32 0.02 58)" }}
                  >
                    {p}
                  </p>
                ))}
                {sec.bullets && sec.bullets.length > 0 && (
                  <ul
                    className="list-disc pl-6 space-y-2.5 text-base leading-relaxed mt-4"
                    style={{ color: "oklch(0.30 0.02 58)" }}
                  >
                    {sec.bullets.map((b, idx) => (
                      <li key={idx}>{b}</li>
                    ))}
                  </ul>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── 4. Frequently Asked Questions ──────────────────────────────────── */}
      <section
        id="faq"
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
            Trade FAQ
          </p>
          <h2
            className="font-display text-3xl sm:text-4xl font-bold text-center mb-12"
            style={{ color: "oklch(0.22 0.025 55)" }}
          >
            Frequently Asked Questions
          </h2>

          <div className="space-y-5">
            {pillar.faqs.map((faq, idx) => (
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
                  {faq.q}
                </h3>
                <p
                  className="text-base leading-relaxed"
                  style={{ color: "oklch(0.35 0.02 58)" }}
                >
                  {faq.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── 5. Related Trade Guides & Core Markets ─────────────────────────── */}
      <section
        className="py-16"
        style={{
          background: "oklch(0.955 0.008 75)",
          borderTop: "1px solid oklch(0.87 0.015 65)",
        }}
      >
        <div className="container max-w-5xl mx-auto px-6 grid md:grid-cols-2 gap-12">
          <div>
            <h2
              className="font-display text-2xl font-bold mb-4"
              style={{ color: "oklch(0.22 0.025 55)" }}
            >
              More Trade Specification Guides
            </h2>
            <ul className="space-y-3 text-sm font-semibold">
              {otherPillars.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/fabric/${p.slug}`}
                    className="hover:underline"
                    style={{ color: "oklch(0.52 0.13 35)" }}
                  >
                    {p.h1} &rarr;
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2
              className="font-display text-2xl font-bold mb-4"
              style={{ color: "oklch(0.22 0.025 55)" }}
            >
              Core Markets We Serve
            </h2>
            <div className="flex flex-wrap gap-x-4 gap-y-2 text-sm font-medium">
              {coreCities.map((c) => (
                <Link
                  key={c.city}
                  href={`/locations/by-city/${toSlug(c.city)}`}
                  className="underline decoration-dotted underline-offset-4 hover:opacity-80"
                  style={{ color: "oklch(0.28 0.025 55)" }}
                >
                  {c.city}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. Inline Trade Consultation CTA ───────────────────────────────── */}
      <section
        id="trade-consultation"
        className="py-24"
        style={{
          background: "oklch(0.16 0.02 55)",
          borderTop: "1px solid oklch(0.87 0.015 65)",
        }}
      >
        <div className="container max-w-6xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="text-left">
              <p
                className="text-xs font-semibold tracking-widest uppercase mb-4"
                style={{ color: "oklch(0.72 0.1 35)" }}
              >
                Direct Mill Consultation
              </p>
              <h2
                className="text-4xl sm:text-5xl font-bold italic font-display leading-tight mb-6"
                style={{ color: "white" }}
              >
                {pillar.ctaHeadline}
              </h2>
              <p
                className="text-lg mb-8 leading-relaxed"
                style={{ color: "oklch(0.88 0.01 75)" }}
              >
                {pillar.ctaSubtext}
              </p>
              <p
                className="text-base font-semibold"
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
