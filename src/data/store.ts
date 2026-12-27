import type { SiteContent } from "../lib/cms-types.ts";

export const DEFAULT_SITE_CONTENT: SiteContent = {
  business: {
    brandName: "HEMANT INTERIOR",
    brandSub: "Mumbai • Navi Mumbai • Thane • Pune • Goa",
    phoneDisplay: "+91 93211 49639",
    whatsappNumber: "919321149639",
    serviceAreasShort: "Mumbai • Navi Mumbai • Thane • Pune • Maharashtra • Goa",
    serviceAreasFull:
      "Mumbai • Navi Mumbai • Mira Road • Bhayandar • Thane • Pune • Maharashtra • Goa",
    workingHours: "Mon – Sun: 10:00 AM – 8:00 PM",
    footerDescription:
      "Complete residential and commercial turnkey interior contracting across Mumbai, Navi Mumbai, Mira Road, Bhayandar, Thane, Pune, Maharashtra, and Goa.",
  },
  hero: {
    eyebrowDesktop:
      "Mumbai • Navi Mumbai • Mira Road • Bhayandar • Thane • Pune • Maharashtra • Goa",
    eyebrowMobile: "Mumbai • Navi Mumbai • Thane • Pune • Goa",
    headline: "Transforming Spaces Into <em>Timeless Luxury.</em>",
    leadDesktop:
      "Complete turnkey interior design and contracting solutions for <strong>1BHK, 2BHK &amp; 3BHK homes</strong>, modular kitchens, corporate offices, and commercial showrooms&mdash;managed under one roof with certified <strong>BWR &amp; BWP marine plywood</strong> and transparent pricing.",
    leadMobile:
      "End-to-end turnkey interiors for <strong>homes, kitchens &amp; offices</strong>&mdash;crafted with certified <strong>BWR &amp; BWP marine plywood</strong>.",
    ctaPrimary: "Book Free Site Visit →",
    trustItems: [
      { value: "100%", label: "Turnkey Execution" },
      { value: "BWR & BWP", label: "Certified Plywood" },
      { value: "On-Time", label: "Luxury Handover" },
    ],
    slides: [
      {
        image: "images/imgi_224_2.jpg",
        alt: "Double-height luxury residence interior with marble feature wall and bespoke lighting by Hemant Interior",
        title: "Double-Height Residence — Marble Cladding & Turnkey Civil",
      },
      {
        image:
          "images/imgi_87_AL4_8WjN7sZjOK2VSwCvDwMBeCk5nUQ8ZmDwR5uvSzdQOYnWRm6py0tkQJIkskb2bKCCnOUXOk2VfvasYPNhm9hIDki5Sb_RNV4jXcGC9AO0HFgFH_anyYU4Yt-NQc7PGVaJ-LINOxWsyuLm1P92=s1360-w1360-h1020-.webp",
        alt: "Modern luxury living room with architectural cove false ceiling and custom wood cabinetry by Hemant Interior",
        title: "Minimalist Residence — Ceiling, Woodwork & Lighting",
      },
    ],
  },
  spaces: [
    {
      num: "01",
      title: "1BHK, 2BHK & 3BHK Homes",
      desktopDesc:
        "Full-home turnkey interiors, living room paneling, master wardrobes & space-saving storage",
      mobileDesc: "Full-home turnkey interiors & smart storage",
    },
    {
      num: "02",
      title: "Acrylic & Laminate Kitchens",
      desktopDesc:
        "L-shaped, U-shaped & parallel kitchens with soft-close tandem drawers & quartz tops",
      mobileDesc: "Soft-close tandem kitchens & quartz tops",
    },
    {
      num: "03",
      title: "Offices & Commercial Spaces",
      desktopDesc:
        "Glass partitions, executive cabins, staff workstations, clinics & retail showrooms",
      mobileDesc: "Executive cabins, workstations & showrooms",
    },
  ],
  about: {
    eyebrow: "About Hemant Interior",
    heading: "Precision Craftsmanship & Honest Execution",
    lead: "At <strong>Hemant Interior</strong>, we deliver end-to-end turnkey interior solutions for 1BHK, 2BHK, 3BHK residences, villas, offices, and commercial spaces across Mumbai, Navi Mumbai, Mira Bhayandar, Thane, Pune, Maharashtra, and Goa.",
    secondaryText:
      "Instead of dealing with separate contractors for carpentry, civil work, electricals, and painting, our experienced team manages everything under strict quality supervision and clear timelines.",
    quote:
      "Certified BWR & BWP marine plywood, branded hardware, transparent item-wise pricing, and clean finishing—built to last for years.",
    primaryImage: "images/imgi_224_2.jpg",
    secondaryImage:
      "images/imgi_85_AL4_8WiCrjVWR1ewVAaijkJdt61XjZrquh43xc2Nb5JZgfb0hP4bemGO9LHGaq25a8uMfRfKvCsl6r7PJVU_3cGQnAlpUVyfU_7YJB-n8XT9wsQKQcB1W59ncyekKf1emrgHcfqukjv4lWPJPYo=s1360-w1360-h1020-r.webp",
    highlights: [
      {
        title: "Single-Point Responsibility",
        description:
          "From concept layout to final luxury handover under one dedicated team.",
      },
      {
        title: "Certified BWR & BWP Materials & BOQ",
        description:
          "Branded ISI, BWR (Boiling Water Resistant) & BWP (Boiling Water Proof) marine plywood with upfront item-wise pricing.",
      },
    ],
  },
  servicesSection: {
    eyebrow: "Our Turnkey Services",
    heading: "Complete Residential & Commercial Contracting Under One Roof",
    subtitle:
      "Six specialized execution verticals delivered with clean finishing and strict quality supervision.",
    items: [
      {
        num: "01",
        title: "Modular Kitchen & Carpentry",
        description:
          "Custom tandem modular kitchens, sliding wardrobes, hydraulic beds, and TV units crafted with BWR & BWP marine plywood and branded soft-close hardware.",
      },
      {
        num: "02",
        title: "False Ceiling & Lighting",
        description:
          "Modern POP & gypsum false ceilings paired with warm cove lights, COB spotlights, profile lights, and architectural magnetic tracks.",
      },
      {
        num: "03",
        title: "Civil & Flooring Work",
        description:
          "Vitrified tiling, granite & quartz kitchen platforms, bathroom renovation, waterproofing, and structural wall modifications.",
      },
      {
        num: "04",
        title: "Electrical & Wiring",
        description:
          "Safe concealed copper wiring, branded modular switchboards, DB box setup, inverter connections, and smart lighting integration.",
      },
      {
        num: "05",
        title: "Painting & Wall Finishes",
        description:
          "Gypsum/putty punning, Royale luxury emulsions, designer texture walls, PU polish, and sleek duco paint finishes.",
      },
      {
        num: "06",
        title: "Office & Commercial Interiors",
        description:
          "Modern staff workstations, executive & boss cabins, glass partitions, conference rooms, reception lobbies, clinics, and retail showrooms.",
      },
    ],
  },
  portfolioSection: {
    eyebrow: "Signature Projects & Products",
    heading:
      "Executed Across Mumbai, Navi Mumbai, Thane, Pune, Maharashtra & Goa",
    projects: [
      {
        id: "proj-turnkey-1",
        category: "turnkey",
        badge: "Turnkey Project",
        title: "Complete 3BHK Turnkey Residence",
        summary: "Full Turnkey • Civil • BWR & BWP Carpentry",
        scope:
          "Full 3BHK Turnkey Execution: Civil, False Ceiling, Marble Flooring, BWR & BWP Carpentry & Lighting",
        image: "images/turnkey-3bhk-home.jpg",
        featured: true,
      },
      {
        id: "proj-turnkey-2",
        category: "turnkey",
        badge: "Turnkey Project",
        title: "Double-Height Luxury Turnkey",
        summary: "Turnkey Civil • Marble Cladding • Profile Lighting",
        scope:
          "Full Turnkey Civil, Marble Cladding, Staircase, BWR & BWP Woodwork & Architectural Lighting",
        image: "images/imgi_224_2.jpg",
        featured: true,
      },
      {
        id: "proj-living-1",
        category: "living",
        badge: "Living Room",
        title: "Minimalist Living & Cove Ceiling",
        summary: "False Ceiling • Custom Woodwork • COB Lighting",
        scope:
          "POP/Gypsum False Ceiling, Warm Cove & COB Spotlights, Custom Wood Cabinetry",
        image:
          "images/imgi_87_AL4_8WjN7sZjOK2VSwCvDwMBeCk5nUQ8ZmDwR5uvSzdQOYnWRm6py0tkQJIkskb2bKCCnOUXOk2VfvasYPNhm9hIDki5Sb_RNV4jXcGC9AO0HFgFH_anyYU4Yt-NQc7PGVaJ-LINOxWsyuLm1P92=s1360-w1360-h1020-.webp",
      },
      {
        id: "proj-living-2",
        category: "living",
        badge: "Living Room",
        title: "Contemporary Living & Dining",
        summary: "Wall Molding • Cove Lighting • Brass Partition",
        scope:
          "Wall Molding, Brass Mirror Partition, Cove Ceiling & Royale Painting",
        image:
          "images/imgi_85_AL4_8WiCrjVWR1ewVAaijkJdt61XjZrquh43xc2Nb5JZgfb0hP4bemGO9LHGaq25a8uMfRfKvCsl6r7PJVU_3cGQnAlpUVyfU_7YJB-n8XT9wsQKQcB1W59ncyekKf1emrgHcfqukjv4lWPJPYo=s1360-w1360-h1020-r.webp",
      },
      {
        id: "proj-wardrobe-1",
        category: "wardrobe",
        badge: "Wardrobe",
        title: "Walnut & Cashmere Sliding Wardrobe",
        summary: "BWR & BWP Ply • Soft-Close • Cove Lighting",
        scope:
          "BWR & BWP Marine Plywood, Soft-Close Sliding Channels & Warm Cove Lighting",
        image: "images/wardrobe-walnut-sliding.jpg",
      },
      {
        id: "proj-wardrobe-2",
        category: "wardrobe",
        badge: "Wardrobe",
        title: "Bespoke Sliding Wardrobe",
        summary: "BWR & BWP Ply • Loft Storage • COB Spot",
        scope: "BWR & BWP Marine Plywood, Fluted Laminate Finish & Loft Storage",
        image:
          "images/imgi_10_AL4_8Wia5oshW-Vwv3_HoUN3iDLjITzHmbqUsKQ-OldL78coK4N7iwzA-fSRyIV1BAqP1llHxTUdlqPgAAv5M778QXpd8_Qr0tDyzKheX02dwroyTuou2CJs7wlOkU2tZjcrd4QJajcNamf15sCU=s294-w294-h220-n-k-.jpg",
      },
      {
        id: "proj-workstation-1",
        category: "workstation",
        badge: "Workstation",
        title: "Executive Cabin & Workstation",
        summary: "Glass Partition • Fluted Wall • Custom Desk",
        scope:
          "Fluted Walnut Backdrop, Toughened Glass Partition, Executive Desk & Acoustic Ceiling",
        image: "images/workstation-executive-cabin.jpg",
      },
      {
        id: "proj-workstation-2",
        category: "workstation",
        badge: "Workstation",
        title: "Corporate Office Workstations",
        summary: "Workstations • Glass Partitions • Grid Ceiling",
        scope:
          "Staff Workstations, Toughened Glass Partitions, Acoustic Ceiling & Electrical",
        image:
          "images/imgi_75_ALf8eb7Nj5aIFVXdVFvnkXhUdzaf9Vl2qVU-5TuThYRILEdgiqTtjp8mygUe5zeVoB7pckFegerg9z4IqP7s0SVVyIaehVONbEV2-DvsvU3z4ifEOanfeImbITve9W20VcHZVSzKVAmiqCVAdjV1=w200-h200-n-k-no.jpg",
      },
      {
        id: "proj-kitchen-1",
        category: "kitchen",
        badge: "Modular Kitchen",
        title: "Slate & White Modular Kitchen",
        summary: "BWR & BWP Ply • Civil Flooring • Electrical",
        scope:
          "BWR & BWP Marine Ply, Soft-Close Tandem Drawers, Quartz Platform & Vitrified Tiling",
        image:
          "images/imgi_88_AL4_8WgLwutbEZKkTorzyY3sSmlcHirgEV6QhnKn7wpkex1FVrKf4VkM26h_T5TgmvFDm0DrYWZN7jz5Kj_bzaLaxy_5Y3HTrx-Mq4Ra0U7CbPp2dld_jjrHeBGsh-boaiYDKUPr4Q3Oeb3lxPZ1=s1360-w1360-h1020-.webp",
      },
      {
        id: "proj-kitchen-2",
        category: "kitchen",
        badge: "Modular Kitchen",
        title: "Mocha Acrylic Kitchen",
        summary: "Acrylic Finishes • Strip Lighting • Plumbing",
        scope:
          "BWR & BWP Marine Ply, Acrylic Finish Overhead Units, Under-Cabinet LED & Quartz Countertop",
        image:
          "images/imgi_12_AL4_8WhzN9km5VUcPRSsyI5PYyMtro7VjfrpqMFSG87Z6mfay4ZOgWaHLswoOXAIvS2jGr7qCC6hFmW3F3CT6O36UQ3ORELL4OZC0PwOQaxc7MYxudcFrE5EnuhiD4CrXeuG54SaZVQPDcK3QVs8=s294-w294-h220-n-k-.jpg",
      },
      {
        id: "proj-kitchen-3",
        category: "kitchen",
        badge: "Modular Kitchen",
        title: "Greige G-Profile Kitchen",
        summary: "Breakfast Counter • G-Profile • Quartz",
        scope:
          "BWR & BWP Marine Ply, G-Profile Channels, Soft-Close Tandem Drawers & Quartz Countertop",
        image:
          "images/imgi_16_AL4_8WjB_0Eby4gMOA0aU6N0QOPkHjYkHJi2IOU-xzVQDLD81AWzYwh5y71mQ87H5DCJeEQ69wxAd6vNNu7Pn08HY7E8ZfY5AynZh0r7S7t7aesvD4Ntcgphe6XNI2M3moDxc5SrKHKSOBIdluuB=s294-w294-h220-n-k-.jpg",
      },
      {
        id: "proj-kitchen-4",
        category: "kitchen",
        badge: "Modular Kitchen",
        title: "Monochrome Hex-Tile Kitchen",
        summary: "Two-Tone Units • Hex Backsplash • Cove Ceiling",
        scope:
          "Two-Tone Cabinetry, Wooden Flooring, Cove Ceiling & Civil Tiling",
        image:
          "images/imgi_20_AL4_8WjBNtEZbezVR9JT-IV1X9eRVAS6_P0mogr9T4vnUkYGN0E2JqnIdfzfCpkORlVR-sN9b_ZknK0bI221oI4sq79UEnDvo2YQ-91xBiE3JRSphTiUrOCxPhwVpyG2NJM4rFSZVTXP5P7-20Sd=s294-w294-h220-n-k-.jpg",
      },
      {
        id: "proj-kitchen-5",
        category: "kitchen",
        badge: "Modular Kitchen",
        title: "Walnut Island Kitchen",
        summary: "Island Counter • Tall Unit • Custom Carpentry",
        scope:
          "BWR & BWP Marine Ply, Custom Island Counter, Tall Appliance Unit & Wine Rack Carpentry",
        image:
          "images/imgi_19_AL4_8WjmDZdKIW1_UWYYEQaB80SnVlAOa4AZlQSptyEUqtuxhmxBS1nw7g_YpLXLOPSD8DDxmxkRmxm6b9xd-eSx5ZMCT3KYtecALqBNPLWfGzWtotXbPQrQvhk75eXtp3rAHaWD4bTEscIjp-41=s294-w294-h220-n-k-.jpg",
      },
      {
        id: "proj-kitchen-6",
        category: "kitchen",
        badge: "Modular Kitchen",
        title: "Crimson Acrylic Island",
        summary: "Tandem Drawers • Quartz Top • Electrical",
        scope:
          "High-Gloss Acrylic Island, Induction Hob & Soft-Close Drawers",
        image:
          "images/imgi_17_AL4_8WjiAobVEdnNlTJpFvhgUVgM0Hpu8NaQMg47jkZMNGCWHOAzgF0Es-QJffiA3_RBqkj8TTnqrixVF4MJ0-sh5Ube2SeNugWVoo-F2KQ83jpu9_7lRl9HMmWfpnnDQpcFxsVlJYsQRplvppl7=s294-w294-h220-n-k-.jpg",
      },
      {
        id: "proj-kitchen-7",
        category: "kitchen",
        badge: "Modular Kitchen",
        title: "Champagne & Granite Kitchen",
        summary: "Granite Platform • LED Display • Civil Tiling",
        scope:
          "Granite Countertop, Geometric Tile Work & Display Lighting",
        image:
          "images/imgi_73_ALf8eb4WRLtmTPOoi_ATVnrsj3P9LR8Vfbz5SJ5q6I7Dn2mZcbIrETIxQQBIFUFYIUUpjU2oYcftH6F0TXYOWdHF2hkAQRAMt9cSFkgk1s9y0V3TJARnbRwfdGF-Yv6Fq5GSU194w6vVtxRs839N=w200-h200-n-k-no.jpg",
      },
    ],
  },
  videosSection: {
    eyebrow: "Complete Site Video Walkthroughs",
    heading: "Real Site Handovers & Completed Walkthroughs",
    subtitle:
      "Inspect our finishing quality, false ceiling alignment, BWR & BWP carpentry, and turnkey execution in motion.",
    items: [
      {
        id: "vid-1",
        tag: "Turnkey Residence • Mira Road / Thane",
        title: "3BHK Full Turnkey Site Walkthrough",
        description:
          "Complete civil, marble flooring, cove ceiling, dining & BWR/BWP carpentry handover.",
        videoUrl: "videos/turnkey-3bhk-walkthrough.mp4",
        posterUrl: "images/turnkey-3bhk-home.jpg",
      },
      {
        id: "vid-2",
        tag: "Wardrobe & Kitchen • Navi Mumbai / Pune",
        title: "Sliding Wardrobe & Modular Carpentry Tour",
        description:
          "Floor-to-ceiling walnut sliding wardrobe with BWR & BWP marine plywood and warm LED channels.",
        videoUrl: "videos/kitchen-wardrobe-walkthrough.mp4",
        posterUrl: "images/wardrobe-walnut-sliding.jpg",
      },
      {
        id: "vid-3",
        tag: "Commercial Office • Mumbai / Goa",
        title: "Executive Cabin & Workstation Walkthrough",
        description:
          "Toughened glass partitions, fluted walnut paneling, custom desks & acoustic ceiling lighting.",
        videoUrl: "videos/workstation-office-walkthrough.mp4",
        posterUrl: "images/workstation-executive-cabin.jpg",
      },
    ],
  },
  processSection: {
    eyebrow: "How We Work",
    heading: "From Concept Layout to Final Luxury Handover",
    subtitle:
      "Structured milestones that keep your project on schedule and within your agreed budget.",
    steps: [
      {
        num: "01",
        title: "Free Site Visit & Assessment",
        description:
          "We inspect your site in Mumbai, Navi Mumbai, Mira Road, Bhayandar, Thane, Pune, Maharashtra, or Goa and map your space requirements.",
      },
      {
        num: "02",
        title: "Layout & Transparent BOQ",
        description:
          "Receive room layout plans, ISI, BWR & BWP marine plywood specs, and a clear item-wise quotation with fixed timelines.",
      },
      {
        num: "03",
        title: "Supervised Turnkey Execution",
        description:
          "Our in-house civil, electrical, ceiling, carpentry, and painting teams work seamlessly under daily quality supervision.",
      },
      {
        num: "04",
        title: "Final Inspection & Handover",
        description:
          "Detailed snag check, clean finishing verification, and on-time key handover for your ready-to-move-in space.",
      },
    ],
  },
  whyUsSection: {
    eyebrow: "The Hemant Interior Standard",
    heading: "Built for Longevity.<br />Delivered on Promise.",
    description:
      "Every square foot we execute across Mumbai, Navi Mumbai, Mira Bhayandar, Thane, Pune, Maharashtra, and Goa reflects disciplined engineering, certified materials, and honest communication.",
    cards: [
      {
        title: "Certified BWR, BWP & ISI Materials",
        description:
          "Moisture-resistant BWR plywood and waterproof BWP marine plywood, branded soft-close hardware, copper wiring, and Royale/PU finishes built to last for years.",
      },
      {
        title: "Transparent Item-Wise Pricing",
        description:
          "Detailed item-by-item quotations before work begins. Clear scope, zero hidden charges, and milestone-linked payments.",
      },
      {
        title: "On-Time Project Delivery",
        description:
          "Because we manage civil, electrical, ceiling, carpentry, and painting under one roof, handover dates stay firmly on track.",
      },
      {
        title: "Tailored to Your Budget",
        description:
          "Smart material engineering that balances timeless luxury aesthetics with practical value for 1BHK/2BHK/3BHK homes and offices.",
      },
    ],
  },
  contactSection: {
    eyebrow: "Contact Hemant Interior",
    heading: "Get a Free Site Visit & Project Estimate",
    description:
      "Call or WhatsApp us directly for a free site visit and project estimate across Mumbai, Navi Mumbai, Mira Road, Bhayandar, Thane, Pune, Maharashtra, and Goa.",
    locationPlaceholder: "Mumbai, Navi Mumbai, Thane, Pune, Goa...",
  },
};

function clone<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

export function mergeWithDefaults(partial?: Partial<SiteContent> | null): SiteContent {
  const base = clone(DEFAULT_SITE_CONTENT);
  if (!partial || typeof partial !== "object") {
    return base;
  }

  return {
    business: { ...base.business, ...(partial.business ?? {}) },
    hero: {
      ...base.hero,
      ...(partial.hero ?? {}),
      trustItems: Array.isArray(partial.hero?.trustItems)
        ? partial.hero.trustItems
        : base.hero.trustItems,
      slides: Array.isArray(partial.hero?.slides)
        ? partial.hero.slides
        : base.hero.slides,
    },
    spaces: Array.isArray(partial.spaces) ? partial.spaces : base.spaces,
    about: {
      ...base.about,
      ...(partial.about ?? {}),
      highlights: Array.isArray(partial.about?.highlights)
        ? partial.about.highlights
        : base.about.highlights,
    },
    servicesSection: {
      ...base.servicesSection,
      ...(partial.servicesSection ?? {}),
      items: Array.isArray(partial.servicesSection?.items)
        ? partial.servicesSection.items
        : base.servicesSection.items,
    },
    portfolioSection: {
      ...base.portfolioSection,
      ...(partial.portfolioSection ?? {}),
      projects: Array.isArray(partial.portfolioSection?.projects)
        ? partial.portfolioSection.projects
        : base.portfolioSection.projects,
    },
    videosSection: {
      ...base.videosSection,
      ...(partial.videosSection ?? {}),
      items: Array.isArray(partial.videosSection?.items)
        ? partial.videosSection.items
        : base.videosSection.items,
    },
    processSection: {
      ...base.processSection,
      ...(partial.processSection ?? {}),
      steps: Array.isArray(partial.processSection?.steps)
        ? partial.processSection.steps
        : base.processSection.steps,
    },
    whyUsSection: {
      ...base.whyUsSection,
      ...(partial.whyUsSection ?? {}),
      cards: Array.isArray(partial.whyUsSection?.cards)
        ? partial.whyUsSection.cards
        : base.whyUsSection.cards,
    },
    contactSection: {
      ...base.contactSection,
      ...(partial.contactSection ?? {}),
    },
  };
}
