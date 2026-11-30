import { Metadata } from "next";
import { permanentRedirect } from "next/navigation";
import Link from "next/link";
import {
  getCoreCities,
  getCoreKeywords,
  isCoreCity,
  toSlug,
} from "@/data/locations";

export const dynamic = "force-static";

export async function generateStaticParams() {
  return getCoreCities().map((c) => ({
    city: toSlug(c.city),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ city: string }>;
}): Promise<Metadata> {
  const { city } = await params;
  if (!isCoreCity(city)) {
    permanentRedirect("/locations");
  }

  const cityDef = getCoreCities().find((c) => toSlug(c.city) === city);
  if (!cityDef) {
    permanentRedirect("/locations");
  }

  const state = cityDef.state || "FL";
  const title = `Bespoke Handwoven Fabric in ${cityDef.city} | Leslie's Weaving`;
  const description = `Browse bespoke 100% cotton upholstery and drapery fabrics woven on our 72" 24-shaft Dobby loom for interior designers in ${cityDef.city}, ${state === "FL" ? "Florida" : state}.`;

  return {
    title,
    description,
    alternates: {
      canonical: `https://www.lesliesweavingstudio.com/locations/by-city/${city}`,
    },
    openGraph: {
      title,
      description,
      url: `https://www.lesliesweavingstudio.com/locations/by-city/${city}`,
      type: "website",
      images: [
        {
          url: "https://d2xsxph8kpxj0f.cloudfront.net/310419663032508805/VPKxLBejXfnETyfxXYi5Qj/loom-front_5f9c7f9f.jpg",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        "https://d2xsxph8kpxj0f.cloudfront.net/310419663032508805/VPKxLBejXfnETyfxXYi5Qj/loom-front_5f9c7f9f.jpg",
      ],
    },
  };
}

export default async function CityDirectoryPage({
  params,
}: {
  params: Promise<{ city: string }>;
}) {
  const { city } = await params;
  if (!isCoreCity(city)) {
    permanentRedirect("/locations");
  }

  const cityDef = getCoreCities().find((c) => toSlug(c.city) === city);
  if (!cityDef) {
    permanentRedirect("/locations");
  }

  const cityName = cityDef.city;
  const citySlug = toSlug(cityName);
  const coreKeywords = getCoreKeywords();

  return (
    <div className="min-h-screen bg-[#111111] text-white font-sans py-16 px-4 md:px-8">
      <div className="max-w-5xl mx-auto">
        {/* Breadcrumb */}
        <nav className="mb-8 text-sm text-white/40">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span className="mx-2">&gt;</span>
          <Link href="/locations" className="hover:text-white transition-colors">
            Locations
          </Link>
          <span className="mx-2">&gt;</span>
          <span className="text-[#d4af37]">{cityName}</span>
        </nav>

        <header className="mb-14 text-center">
          <p className="text-xs font-semibold tracking-widest uppercase mb-4 text-[#d4af37]">
            Leslie&apos;s Weaving Studio
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold italic mb-6">
            Bespoke Handwoven Fabric in {cityName}
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Custom 72-inch wide, 24-shaft 100% cotton textiles woven to order for interior designers in {cityName} ({cityDef.character}).
          </p>
          {cityDef.neighbors.length > 0 && (
            <div className="mt-4 text-sm text-white/40 italic">
              Serving {cityName} and surrounding areas: {cityDef.neighbors.join(", ")}
            </div>
          )}
        </header>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {coreKeywords.map((kw) => (
            <Link
              key={kw.slug}
              href={`/fabric/${citySlug}/${kw.slug}`}
              className="p-6 rounded-xl bg-white/[0.03] border border-white/10 hover:border-[#d4af37]/50 hover:bg-white/[0.06] transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                <h2 className="text-xl font-bold font-display text-white mb-2">
                  {kw.keyword}
                </h2>
                <p className="text-sm text-white/60 leading-relaxed mb-4">
                  Bespoke 100% cotton {kw.keywordShort} woven to order in {cityName} on our 72-inch computerized Dobby loom.
                </p>
              </div>
              <span className="text-sm font-semibold text-[#d4af37]">
                View specifications &rarr;
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
