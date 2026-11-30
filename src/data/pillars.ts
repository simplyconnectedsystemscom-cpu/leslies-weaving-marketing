export interface PillarSpec {
  label: string;
  value: string;
  note: string;
}

export interface PillarSection {
  id: string;
  heading: string;
  paragraphs: string[];
  bullets?: string[];
}

export interface PillarFaq {
  q: string;
  a: string;
}

export interface PillarPageData {
  slug: string;
  title: string;
  metaDescription: string;
  eyebrow: string;
  h1: string;
  intro: string;
  specs: PillarSpec[];
  sections: PillarSection[];
  faqs: PillarFaq[];
  ctaHeadline: string;
  ctaSubtext: string;
}

export const PILLAR_PAGES: PillarPageData[] = [
  {
    slug: "custom-upholstery-for-designers",
    title: "Custom Upholstery Fabric for Designers | Leslie's Weaving",
    metaDescription:
      "Bespoke 100% cotton upholstery fabric handwoven 72\" wide on a 24-shaft Dobby loom in South Florida. No seams, 77 colorways, fast U.S. trade lead times.",
    eyebrow: "To-the-Trade Upholstery Mill · Coral Springs, FL",
    h1: "Custom Woven Upholstery Fabric for Interior Designers",
    intro:
      "When a signature sofa, dining banquette, or king headboard demands a textile no showroom carries, Leslie's Weaving Studio weaves bespoke 100% North American cotton upholstery yardage up to 72 inches wide on our 24-shaft computerized Dobby loom in South Florida.",
    specs: [
      { label: "Maximum Width", value: "72 inches", note: "33% wider than standard 54\" trade goods—eliminates center seams on wide sofas and headboards" },
      { label: "Loom Architecture", value: "24-Shaft Computerized Dobby", note: "Over 8,000 geometric, herringbone, twill, and architectural weave structures" },
      { label: "Fiber Content", value: "100% North American Cotton", note: "Maurice Brassard & Fils yarns—zero polyester, zero acrylic blends" },
      { label: "Color Library", value: "77 Curated Colorways", note: "Custom warp-and-weft pairings engineered to match your room palette" },
      { label: "Face Construction", value: "Double-Sided / Reversible", note: "Pattern is woven directly into the cloth rather than surface-printed" },
      { label: "Production Turnaround", value: "Days to Weeks", note: "Woven in Coral Springs, Florida—no overseas mill delays or container minimums" },
    ],
    sections: [
      {
        id: "why-72-inch-width-matters",
        heading: "Why 72-Inch Width Changes Upholstery Specification",
        paragraphs: [
          "Standard commercial upholstery rolls are woven at 54 inches wide. On contemporary 96-inch sofas, deep sectionals, and oversized architectural headboards, 54-inch yardage forces workrooms to either railroad the pattern—turning directional weaves sideways—or introduce vertical seams across the seat deck and back cushion.",
          "Our 72-inch computerized Dobby loom is the only loom of its kind operating in the Southeast. That extra 18 inches of usable width allows upholsterers to cut full-width seat decks, unbroken headboard panels, and matched bolster runs with dramatically less waste and zero visual interruption.",
        ],
        bullets: [
          "Cut single-panel king and California-king headboards without vertical joinery.",
          "Maintain true warp direction on deep lounge chairs, daybeds, and built-in banquettes.",
          "Reduce workroom cutting waste and pattern-matching labor on complex geometric repeats.",
        ],
      },
      {
        id: "24-shaft-structure-and-hand",
        heading: "24-Shaft Weave Structure: Architectural Depth You Can Feel",
        paragraphs: [
          "Most commercial textile mills run 4-shaft or 8-shaft looms designed for speed rather than depth. With 24 independent shafts controlled electronically via WIF weave drafts, Leslie's Weaving Studio engineers multi-layered twills, shadow weaves, broken herringbones, and dimensional diamond repeats that shift subtly as natural daylight moves across a room.",
          "Because every motif is built from the interlacement of warp and weft yarns—never printed on top of a flat base cloth—the fabric ages with authentic character and never suffers from surface print wear. Both sides of the cloth are finished, giving designers the option to pair the face and reverse on contrasting welts, throw pillows, or ottoman skirts.",
        ],
      },
      {
        id: "cotton-colorways-and-exclusivity",
        heading: "100% Cotton Colorways Exclusive to Your Project",
        paragraphs: [
          "We weave exclusively with Maurice Brassard & Fils 100% cotton yarns in 77 rich colorways spanning warm ivories, coastal neutrals, terracotta, deep teals, forest greens, and classic navies. By crossing any of our 76+ 24-shaft drafts with your chosen warp and weft yarns, we produce over 14,000 distinct combinations.",
          "For interior designers working on flagship residences in Miami, Coral Gables, Palm Beach, New York, or Los Angeles, exclusivity matters. Your client will never walk into a neighbor's home or a hotel lobby and see the same showroom SKU on another sofa.",
        ],
      },
      {
        id: "how-designers-order",
        heading: "From 3D Visualizer to Custom Upholstery Yardage",
        paragraphs: [
          "Specifying custom woven upholstery does not require months of back-and-forth with an overseas agent. Start inside our interactive 3D Studio to preview weave drafts and colorways directly on sofas and armchairs, then request a curated swatch book or a custom loom strike-off.",
          "Once you approve the physical sample, Leslie weaves your exact yardage in our Coral Springs studio, inspects every yard by hand, and ships directly to your workroom anywhere in the United States.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can Leslie's Weaving Studio weave small runs for a single statement sofa or set of chairs?",
        a: "Yes. Unlike overseas mills that demand 500-yard minimums, we weave bespoke small-batch and full-room yardage tailored to your exact residential or boutique hospitality cut sheet.",
      },
      {
        q: "How do I match a specific paint chip or stone veining in my client's room?",
        a: "Send us your palette references or select from our 77 Maurice Brassard cotton yarns. Because warp and weft yarns optically blend on the loom, we can dial in subtle tonal matches and weave a physical strike-off for client sign-off.",
      },
      {
        q: "Do you ship upholstery yardage directly to trade workrooms outside Florida?",
        a: "Yes. While we offer in-person swatch consultations across Miami-Dade, Broward, and Palm Beach counties, we ship swatches, strike-offs, and finished bolts directly to upholstery workrooms nationwide.",
      },
      {
        q: "Are your upholstery fabrics 100% natural fiber?",
        a: "Yes. Every yard is woven from 100% North American cotton with zero polyester, nylon, or synthetic coatings—ideal for clients prioritizing breathable, natural luxury interiors.",
      },
    ],
    ctaHeadline: "Specify Bespoke Upholstery Fabric for Your Next Room",
    ctaSubtext: "Tell us your yardage estimate and colorway direction. We will reply within one business day with swatches and strike-off options.",
  },
  {
    slug: "custom-drapery-fabric",
    title: "Custom 72-Inch Cotton Drapery Fabric | Leslie's Weaving",
    metaDescription:
      "Handwoven 72-inch wide 100% cotton drapery fabric eliminates vertical seams on tall luxury windows. 24-shaft reversible weaves made in South Florida.",
    eyebrow: "Extra-Wide Architectural Drapery · 72\" Loom",
    h1: "Bespoke 72-Inch Cotton Drapery Fabric for Luxury Interiors",
    intro:
      "Floor-to-ceiling oceanfront glass in South Florida and double-height living rooms nationwide demand drapery panels with natural drape, genuine weight, and zero distracting seam lines. Leslie's Weaving Studio handweaves 100% cotton drapery yardage up to 72 inches wide on a 24-shaft computerized Dobby loom.",
    specs: [
      { label: "Loom Width", value: "Up to 72 inches", note: "Eliminates vertical panel seams on wide window spans and tall drapery drops" },
      { label: "Drape & Fiber", value: "100% North American Cotton", note: "Breathable natural hand that hangs cleanly without synthetic stiffness" },
      { label: "Reversibility", value: "Two Finished Faces", note: "Clean architectural presentation from both inside the room and exterior glass" },
      { label: "Weave Complexity", value: "24-Shaft Dobby Structures", note: "Subtle geometric texture, light-filtering twills, and custom repeats" },
      { label: "Color Palette", value: "77 Yarn Colorways", note: "From Blanchi and Crème coastal neutrals to saturated architectural hues" },
      { label: "Origin", value: "Coral Springs, Florida", note: "Woven in the USA—delivered to your drapery workroom in days, not months" },
    ],
    sections: [
      {
        id: "eliminating-drapery-seams",
        heading: "Fewer Seams, Cleaner Pleats on Oversized Windows",
        paragraphs: [
          "Most drapery workrooms are forced to join multiple widths of 54-inch fabric to achieve proper 2.5× to 3× fullness on modern floor-to-ceiling windows. Every vertical seam adds labor cost, bulk at the header, and visible shadowing when bright Florida sunlight backlights the panel.",
          "Woven at 72 inches wide, our bespoke cotton yardage covers 33% more horizontal span per drop. Workrooms build fuller Ripplefold, French pleat, and tailored pinch-pleat panels with fewer joins, cleaner light diffusion, and noticeably straighter hems.",
        ],
        bullets: [
          "Ideal for 10-foot to 20-foot coastal glass walls in Miami Beach, Brickell, and Palm Beach.",
          "Consistent selvedge tension hand-checked by a master weaver across every yard.",
          "Custom weave density tuned for airy light-filtering drapery or substantial room-anchoring panels.",
        ],
      },
      {
        id: "reversible-presentation",
        heading: "Reversible Beauty From Both Sides of the Glass",
        paragraphs: [
          "High-rise condominiums and waterfront estates often look as carefully at exterior street-side or terrace views as interior rooms. Because our 24-shaft Dobby drafts weave the design structurally through the cloth, both faces of the drapery carry a crisp, finished pattern—making unlined or sheer-lined installations look intentional from every angle.",
        ],
      },
      {
        id: "natural-cotton-coastal-climate",
        heading: "Why Designers Choose 100% Cotton Over Synthetic Blends",
        paragraphs: [
          "Polyester drapery imitations trap static and flatten out under bright natural light. Maurice Brassard & Fils 100% cotton yarns absorb and soften daylight with a matte, tactile warmth that pairs effortlessly with travertine, white oak, plaster walls, and bespoke millwork.",
          "With 77 cotton colorways on hand in our Coral Springs studio, you can specify whisper-quiet tone-on-tone neutrals (Blanchi, Crème, Naturel, Ivoire, Beige) or subtle two-tone architectural weaves tailored to a single residence.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can drapery workrooms order exact yardage for a multi-room window schedule?",
        a: "Yes. Share your window widths, finished drop heights, and fullness ratio, and we will calculate and weave your exact bolt yardage with consistent dye-lot continuity across every panel.",
      },
      {
        q: "How does 72-inch width affect drapery fabrication pricing?",
        a: "Because 72-inch cloth provides 33% more width than standard 54-inch rolls, workrooms require fewer vertical seams and fewer total linear yards to hit target fullness—often reducing fabrication labor.",
      },
      {
        q: "Can we see how a drapery weave looks before committing to full yardage?",
        a: "Yes. Preview patterns in our 3D Visualizer, then request physical cotton swatches or a custom loom strike-off delivered directly to your design office.",
      },
    ],
    ctaHeadline: "Commission 72-Inch Custom Drapery Yardage",
    ctaSubtext: "Share your window schedule or palette goals to request cotton drapery swatches and lead-time availability.",
  },
  {
    slug: "small-batch-american-weaving-mill",
    title: "Small-Batch American Weaving Mill | Leslie's Weaving Studio",
    metaDescription:
      "American small-batch weaving mill in Coral Springs, Florida. 72\" 24-shaft Dobby loom weaving 100% cotton trade fabric in days instead of months.",
    eyebrow: "American Textile Manufacturing · Est. 2012",
    h1: "Small-Batch American Weaving Mill in South Florida",
    intro:
      "Most bespoke interior textiles require 16-to-24-week overseas mill lead times, steep minimum yardages, and unpredictable customs delays. Leslie's Weaving Studio brings custom textile manufacturing back to America—weaving small-batch 100% cotton yardage on a 72-inch, 24-shaft Dobby loom in Coral Springs, Florida.",
    specs: [
      { label: "Location", value: "Coral Springs, South Florida", note: "Minutes from DCOTA, Fort Lauderdale, Boca Raton, and Miami Design District" },
      { label: "Lead Time", value: "Days to Weeks", note: "Zero ocean freight, zero customs holds, direct domestic shipping" },
      { label: "Batch Size", value: "Small-Batch to Full-Room", note: "Built for residential commissions, boutique hotels, and fashion capsules" },
      { label: "Equipment", value: "72\" 24-Shaft Computerized Dobby", note: "Architectural pattern precision paired with master hand-weaving control" },
      { label: "Material Sourcing", value: "100% North American Cotton", note: "Maurice Brassard & Fils yarns stocked in 77 colorways" },
      { label: "Craftsmanship", value: "Neurodiverse Master Weaver", note: "12+ years of loom mastery funding fair-wage American artisan employment" },
    ],
    sections: [
      {
        id: "american-mill-vs-overseas",
        heading: "American Small-Batch Weaving vs. Overseas Mills",
        paragraphs: [
          "Interior designers and fashion houses know the frustration of specifying a custom textile abroad: minimum orders of 300 to 1,000 yards, months waiting on lab dips, and zero visibility once a bolt enters international shipping. When an installation deadline moves up, overseas mills cannot pivot.",
          "At Leslie's Weaving Studio, your textile is warped, woven, and hand-inspected in South Florida. Because our 77 Maurice Brassard cotton yarns are stocked domestically and our 24-shaft computerized Dobby loom reads digital WIF drafts directly, we move from design approval to finished cloth in a fraction of traditional mill timelines.",
        ],
        bullets: [
          "Direct communication with the studio weaving your cloth—no middleman brokers.",
          "Rapid custom strike-offs for client presentations and board approvals.",
          "Consistent domestic shipping to any U.S. design studio or workroom.",
        ],
      },
      {
        id: "neurodiverse-mastery-and-mission",
        heading: "12 Years of Loom Mastery & Fair-Wage American Craft",
        paragraphs: [
          "Leslie spent 12 years mastering the mechanics, tension, and mathematical precision of multi-shaft weaving. Her autism gives her extraordinary sensory focus on the loom—catching subtle tension shifts and thread alignment details that automated industrial factories overlook.",
          "Every yard commissioned from Leslie's Weaving Studio supports American textile manufacturing and funds fair-wage, dignified artisan employment right here in South Florida.",
        ],
      },
      {
        id: "who-we-weave-for",
        heading: "Built for Interior Designers, Hospitality & Fashion Houses",
        paragraphs: [
          "Whether you are specifying 18 yards for a Palm Beach library sofa, 80 yards of 72-inch drapery for a Coral Gables residence, or a signature woven capsule for a New York runway collection, our small-batch mill scales cleanly without forcing you into mass-production minimums.",
        ],
      },
    ],
    faqs: [
      {
        q: "Where is Leslie's Weaving Studio located?",
        a: "Our weaving studio is located in Coral Springs, Florida—serving South Florida design hubs (Miami, Coral Gables, DCOTA, Fort Lauderdale, Boca Raton, Palm Beach) in person and shipping nationwide.",
      },
      {
        q: "Can we visit the studio or schedule a live loom consultation?",
        a: "Yes. Trade professionals can schedule an in-person studio or showroom-district swatch meeting in South Florida, or a live video consultation from anywhere in the U.S.",
      },
      {
        q: "Why does domestic small-batch weaving matter for luxury interior timelines?",
        a: "Domestic weaving eliminates overseas freight bottlenecks, tariff surprises, and 500-yard factory minimums—allowing designers to deliver truly one-of-a-kind textiles on real project schedules.",
      },
    ],
    ctaHeadline: "Partner With an American Small-Batch Weaving Mill",
    ctaSubtext: "Schedule a trade consultation to review our 72-inch loom capabilities, cotton yarn library, and current weaving calendar.",
  },
  {
    slug: "to-the-trade-program",
    title: "To-the-Trade Custom Textile Program | Leslie's Weaving",
    metaDescription:
      "Exclusive to-the-trade custom fabric program for interior designers at DCOTA, Miami Design District & nationwide. 3D Visualizer, swatches & 72\" cotton yardage.",
    eyebrow: "Exclusive Designer Trade Program · DCOTA & Nationwide",
    h1: "To-the-Trade Custom Textile Program for Interior Designers",
    intro:
      "Leslie's Weaving Studio partners directly with interior design firms, architectural studios, and hospitality specifiers at DCOTA, the Miami Design District, Palm Beach, and nationwide—giving your firm exclusive access to 72-inch, 24-shaft bespoke cotton yardage your clients cannot buy retail.",
    specs: [
      { label: "Trade Access", value: "Designers, Architects & Workrooms", note: "Direct studio-to-trade pricing and project support" },
      { label: "Digital Preview", value: "Interactive 3D Fabric Visualizer", note: "Test 76+ drafts and 77 cotton colors on furniture before weaving" },
      { label: "Swatch Service", value: "In-Person (FL) & Express Mail (US)", note: "We bring the sample book to South Florida firms or ship overnight nationwide" },
      { label: "Exclusivity", value: "Custom Colorway Protection", note: "Bespoke warp/weft combinations woven exclusively for your client's project" },
      { label: "Loom Capacity", value: "72\" Width · 24 Shafts", note: "Full-width upholstery, drapery, pillows, and architectural wall textiles" },
      { label: "Direct Contact", value: "(954) 253-7870", note: "Speak directly with our South Florida studio—1-business-day response" },
    ],
    sections: [
      {
        id: "four-step-trade-workflow",
        heading: "How Our To-the-Trade Process Works",
        paragraphs: [
          "We designed our trade workflow to fit directly into how busy interior design studios present to clients and coordinate with upholstery and drapery workrooms:",
        ],
        bullets: [
          "1. Explore & Visualize: Browse our Weave Drafts Gallery and apply your room's palette in our 3D Visualizer to narrow down texture and scale.",
          "2. Physical Swatches: Request our curated cotton swatch book—delivered in person across Miami-Dade, Broward, and Palm Beach, or shipped directly to your studio anywhere in the U.S.",
          "3. Custom Strike-Off: Approve a woven sample of your exact draft and colorway before full yardage goes on the loom.",
          "4. Loom Production & Direct Workroom Delivery: We weave your yardage in Coral Springs, hand-inspect every yard, and ship straight to your designated workroom.",
        ],
      },
      {
        id: "dcota-and-south-florida-service",
        heading: "Local White-Glove Service for DCOTA, Miami & Palm Beach",
        paragraphs: [
          "Located in Coral Springs right between Fort Lauderdale and Boca Raton, our studio is a short drive from DCOTA (Design Center of the Americas), the Miami Design District, Coral Gables, and Palm Beach. We regularly bring physical fabric books and woven samples straight to design offices so your team can evaluate texture and color under your project's actual lighting.",
        ],
      },
      {
        id: "nationwide-trade-shipping",
        heading: "Serving Flagship Design Firms Nationwide",
        paragraphs: [
          "Design studios in New York, Los Angeles, Dallas, Atlanta, Chicago, and Boston use our online 3D Visualizer paired with shipped cotton swatch kits to specify custom American-woven yardage without leaving their studio. Every bolt is packaged carefully for direct intake by your receiving warehouse or workroom.",
        ],
      },
    ],
    faqs: [
      {
        q: "How do I open a trade relationship with Leslie's Weaving Studio?",
        a: "Simply submit the consultation form below or call (954) 253-7870 with your firm name and current project scope. There are no annual membership fees to work with our studio.",
      },
      {
        q: "Can you send finished yardage directly to our receiving warehouse or workroom?",
        a: "Yes. We label every bolt with your sidemark, room designation, and cut notes and ship directly to your workroom or receiving warehouse.",
      },
      {
        q: "Can we reserve a custom colorway exclusively for our residential client?",
        a: "Yes. With over 14,000 draft-and-colorway combinations available, we can document your exact weave formula for reorders while keeping it bespoke to your project.",
      },
    ],
    ctaHeadline: "Join Our To-the-Trade Textile Program",
    ctaSubtext: "Request a studio consultation or South Florida swatch book visit for your upcoming residential or hospitality project.",
  },
  {
    slug: "24-shaft-dobby-loom-weaving",
    title: "24-Shaft Computerized Dobby Loom Specs | Leslie's Weaving",
    metaDescription:
      "Technical guide to our 72-inch, 24-shaft computerized Dobby loom in South Florida. Compare 24-shaft vs. 8-shaft weaves, WIF drafts & 100% cotton specs.",
    eyebrow: "Technical Capabilities · 72\" × 24-Shaft Engineering",
    h1: "24-Shaft Computerized Dobby Loom Capabilities & Specifications",
    intro:
      "Understanding the difference between a standard 8-shaft commercial loom and a 72-inch, 24-shaft computerized Dobby loom explains why textiles woven at Leslie's Weaving Studio carry architectural depth and structural complexity unavailable anywhere else in the Southeast.",
    specs: [
      { label: "Shaft Count", value: "24 Independent Shafts", note: "3× the structural patterning power of standard 8-shaft looms" },
      { label: "Weaving Width", value: "72 Inches Full Width", note: "Produces extra-wide unbroken bolts for drapery and upholstery" },
      { label: "Pattern Engine", value: "Digital WIF Draft Control", note: "Computerized shaft lifting paired with human shuttle throw and beat" },
      { label: "Draft Library", value: "76+ Active 24-Shaft Drafts", note: "Twills, broken herringbones, shadow weaves, undulating micro-twills, and diamonds" },
      { label: "Yarn System", value: "Maurice Brassard 100% Cotton", note: "77 consistent, colorfast North American cotton yarns" },
      { label: "Combination Space", value: "14,000+ Unique Textiles", note: "Cross any draft with any warp/weft colorway and face/reverse pairing" },
    ],
    sections: [
      {
        id: "24-shaft-vs-8-shaft",
        heading: "24 Shafts vs. 8 Shafts: What Changes in the Cloth",
        paragraphs: [
          "Every shaft on a loom controls a distinct group of warp threads that can be lifted independently on each pass of the shuttle. A 4-shaft loom can weave basic plain weave and simple twills; an 8-shaft loom adds modest geometric motifs. At 24 shafts, the mathematical design space expands exponentially—enabling long-repeat undulating curves, nested architectural diamonds, complex double-weave structures, and optical shadow weaves that look almost sculptural in person.",
          "Crucially, computerized Dobby control handles the complex 24-shaft lift sequence without error while the master weaver controls every physical throw, selvedge tension, and beat by hand—combining engineering repeatability with authentic handwoven hand.",
        ],
      },
      {
        id: "wif-draft-engineering",
        heading: "WIF Draft Engineering & Custom Repeat Scaling",
        paragraphs: [
          "Our studio works natively with industry-standard Weaving Information Files (WIF). Each draft defines exact threading, tie-up, and treadling sequences across all 24 shafts. Designers can inspect our live Weave Drafts Gallery to compare physical repeat sizes, structural density, and both front and back cloth faces before selecting a weave.",
        ],
        bullets: [
          "Micro-scale architectural twills for quiet, tailored upholstery depth.",
          "Bold geometric diamonds and broken herringbones for statement chairs and pillows.",
          "Optical shadow weaves that create subtle color movement without harsh contrast.",
        ],
      },
      {
        id: "why-hand-tension-matters",
        heading: "Why Human Shuttle Control Beats Mass-Factory Looms",
        paragraphs: [
          "High-speed industrial rapier and air-jet looms prioritize raw yards per hour, often stressing natural cotton yarns or forcing mills to blend in polyester for tensile strength. By weaving on a 72-inch hand-operated computerized Dobby loom, Leslie maintains gentle, even tension across 100% pure cotton warps—producing supple, heirloom-grade cloth with clean selvedges and zero synthetic compromise.",
        ],
      },
    ],
    faqs: [
      {
        q: "Can you weave a custom WIF draft supplied by a textile designer?",
        a: "Yes. If your firm or textile designer works with WIF files designed for up to 24 shafts, we can review the threading and density specs and weave custom yardage directly on our loom.",
      },
      {
        q: "What is the widest finished fabric you can weave on the 24-shaft loom?",
        a: "Our loom weaves up to 72 inches wide, allowing full-width drapery and seamless upholstery panels far wider than standard 54-inch trade textiles.",
      },
      {
        q: "How many weave drafts are ready to preview today?",
        a: "Over 76 verified 24-shaft weave drafts are available in our Drafts Gallery and 3D Visualizer right now, each combinable with 77 Maurice Brassard cotton colorways.",
      },
    ],
    ctaHeadline: "Put 24-Shaft Loom Engineering to Work on Your Project",
    ctaSubtext: "Schedule a technical consultation to discuss weave structure, repeat scale, and custom cotton yardage.",
  },
];

export const PILLAR_SLUG_SET = new Set(PILLAR_PAGES.map((p) => p.slug));

export function getPillarBySlug(slug: string): PillarPageData | undefined {
  return PILLAR_PAGES.find((p) => p.slug === slug);
}
