import Link from "next/link";
import { getCoreCities, getCoreKeywords, toSlug } from "@/data/locations";

export const dynamic = "force-static";

export const metadata = {
  title: "Bespoke Fabric Locations & Markets | Leslie's Weaving Studio",
  description:
    "Explore our core South Florida and national interior design markets for bespoke 100% cotton handwoven upholstery and drapery fabric.",
  alternates: {
    canonical: "https://www.lesliesweavingstudio.com/locations",
  },
  openGraph: {
    title: "Bespoke Fabric Locations & Markets | Leslie's Weaving Studio",
    description:
      "Explore our core South Florida and national interior design markets for bespoke 100% cotton handwoven upholstery and drapery fabric.",
    url: "https://www.lesliesweavingstudio.com/locations",
    siteName: "Leslie's Weaving Studio",
    type: "website",
    images: [
      {
        url: "https://d2xsxph8kpxj0f.cloudfront.net/310419663032508805/VPKxLBejXfnETyfxXYi5Qj/loom-front_5f9c7f9f.jpg",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bespoke Fabric Locations & Markets | Leslie's Weaving Studio",
    description:
      "Explore our core South Florida and national interior design markets for bespoke 100% cotton handwoven upholstery and drapery fabric.",
    images: [
      "https://d2xsxph8kpxj0f.cloudfront.net/310419663032508805/VPKxLBejXfnETyfxXYi5Qj/loom-front_5f9c7f9f.jpg",
    ],
  },
};

export default function LocationsDirectoryPage() {
  const coreCities = getCoreCities();
  const coreKeywords = getCoreKeywords();

  const southFlorida = coreCities.filter((c) => !c.state || c.state === "FL");
  const nationalHubs = coreCities.filter((c) => c.state && c.state !== "FL");

  const groups = [
    { label: "South Florida Markets", cities: southFlorida },
    { label: "National Interior Design Hubs", cities: nationalHubs },
  ];

  return (
    <div className="min-h-screen bg-[#111111] text-white font-sans py-16 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <header className="mb-16 text-center">
          <p className="text-xs font-semibold tracking-widest uppercase mb-4 text-[#d4af37]">
            Leslie&apos;s Weaving Studio
          </p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold italic mb-6">
            Our Service Locations
          </h1>
          <p className="text-lg text-white/70 max-w-2xl mx-auto">
            Handwoven 100% cotton fabric with 24-shaft complexity and 72-inch seamless width, serving interior designers across South Florida and major U.S. design hubs.
          </p>
        </header>

        <div className="space-y-16">
          {groups.map((group) => (
            <section key={group.label} className="space-y-8">
              <div className="border-b border-white/10 pb-4">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#d4af37]">
                  {group.label}
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {group.cities.map((city) => {
                  const citySlug = toSlug(city.city);

                  return (
                    <div
                      key={city.city}
                      className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 hover:border-[#d4af37]/30 hover:bg-white/[0.04] transition-all duration-300 flex flex-col justify-between"
                    >
                      <div>
                        <h3 className="text-xl font-bold mb-1 font-display text-white">
                          {city.city}
                        </h3>
                        <p className="text-xs text-white/40 mb-4">
                          {city.county}
                          {city.state ? `, ${city.state}` : ", FL"}
                        </p>

                        <ul className="space-y-2.5">
                          {coreKeywords.map((kw) => (
                            <li
                              key={kw.slug}
                              className="text-sm border-l-2 border-[#d4af37]/30 pl-3"
                            >
                              <Link
                                href={`/fabric/${citySlug}/${kw.slug}`}
                                className="font-medium text-white/85 hover:text-[#d4af37] transition-colors"
                              >
                                {kw.keyword} in {city.city}
                              </Link>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="mt-6 pt-4 border-t border-white/5">
                        <Link
                          href={`/locations/by-city/${citySlug}`}
                          className="text-sm font-semibold text-[#d4af37] hover:underline flex items-center gap-1"
                        >
                          <span>View {city.city} fabric overview</span>
                          <span>&rarr;</span>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}
