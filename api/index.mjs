// server.ts
import fsSync from "node:fs";
import fs2 from "node:fs/promises";
import http from "node:http";
import path2 from "node:path";

// src/server/cms-storage.server.ts
import crypto from "node:crypto";
import fs from "node:fs/promises";
import os from "node:os";
import path from "node:path";

// src/data/store.ts
var DEFAULT_SITE_CONTENT = {
  business: {
    brandName: "HEMANT INTERIOR",
    brandSub: "",
    phoneDisplay: "+91 93211 49639",
    whatsappNumber: "919321149639",
    serviceAreasShort: "Mumbai \u2022 Navi Mumbai \u2022 Pune \u2022 Maharashtra \u2022 Goa",
    serviceAreasFull: "Mumbai \u2022 Navi Mumbai \u2022 Mira Road \u2022 Bhayandar \u2022 Pune \u2022 Maharashtra \u2022 Goa",
    workingHours: "Mon \u2013 Sun: 10:00 AM \u2013 8:00 PM",
    footerDescription: "Complete residential and commercial turnkey interior contracting across Mumbai, Navi Mumbai, Mira Road, Bhayandar, Pune, Maharashtra, and Goa."
  },
  hero: {
    eyebrowDesktop: "Mumbai \u2022 Navi Mumbai \u2022 Mira Road \u2022 Bhayandar \u2022 Pune \u2022 Maharashtra \u2022 Goa",
    eyebrowMobile: "Mumbai \u2022 Navi Mumbai \u2022 Pune \u2022 Goa",
    headline: "Transforming Spaces Into <em>Timeless Luxury.</em>",
    leadDesktop: "Turnkey interiors for <strong>homes, kitchens &amp; offices</strong>&mdash;crafted with certified <strong>BWR &amp; BWP marine plywood</strong>.",
    leadMobile: "Turnkey <strong>homes, kitchens &amp; offices</strong> in certified <strong>BWR &amp; BWP plywood</strong>.",
    ctaPrimary: "Book Free Site Visit \u2192",
    trustItems: [
      { value: "100%", label: "Turnkey Execution" },
      { value: "BWR & BWP", label: "Certified Plywood" },
      { value: "On-Time", label: "Luxury Handover" }
    ],
    slides: [
      {
        image: "images/imgi_224_2.jpg",
        alt: "Double-height luxury residence interior with marble feature wall and bespoke lighting by Hemant Interior",
        title: "Double-Height Residence \u2014 Marble Cladding & Turnkey Civil"
      },
      {
        image: "images/imgi_87_AL4_8WjN7sZjOK2VSwCvDwMBeCk5nUQ8ZmDwR5uvSzdQOYnWRm6py0tkQJIkskb2bKCCnOUXOk2VfvasYPNhm9hIDki5Sb_RNV4jXcGC9AO0HFgFH_anyYU4Yt-NQc7PGVaJ-LINOxWsyuLm1P92=s1360-w1360-h1020-.webp",
        alt: "Modern luxury living room with architectural cove false ceiling and custom wood cabinetry by Hemant Interior",
        title: "Minimalist Residence \u2014 Ceiling, Woodwork & Lighting"
      }
    ]
  },
  spaces: [
    {
      num: "01",
      title: "1BHK, 2BHK & 3BHK Homes",
      desktopDesc: "Full-home turnkey interiors, living room paneling, master wardrobes & space-saving storage",
      mobileDesc: "Full-home turnkey interiors & smart storage"
    },
    {
      num: "02",
      title: "Acrylic & Laminate Kitchens",
      desktopDesc: "L-shaped, U-shaped & parallel kitchens with soft-close tandem drawers & quartz tops",
      mobileDesc: "Soft-close tandem kitchens & quartz tops"
    },
    {
      num: "03",
      title: "Offices & Commercial Spaces",
      desktopDesc: "Glass partitions, executive cabins, staff workstations, clinics & retail showrooms",
      mobileDesc: "Executive cabins, workstations & showrooms"
    }
  ],
  about: {
    eyebrow: "About Hemant Interior",
    heading: "Precision Craftsmanship & Honest Execution",
    lead: "End-to-end turnkey interiors for homes, villas, and offices across Mumbai, Navi Mumbai, Mira Bhayandar, Pune, Maharashtra, and Goa.",
    secondaryText: "One experienced team managing carpentry, civil, electrical, and painting under strict quality supervision.",
    quote: "Certified BWR & BWP marine plywood, branded hardware, and transparent item-wise pricing.",
    primaryImage: "images/imgi_224_2.jpg",
    secondaryImage: "images/imgi_85_AL4_8WiCrjVWR1ewVAaijkJdt61XjZrquh43xc2Nb5JZgfb0hP4bemGO9LHGaq25a8uMfRfKvCsl6r7PJVU_3cGQnAlpUVyfU_7YJB-n8XT9wsQKQcB1W59ncyekKf1emrgHcfqukjv4lWPJPYo=s1360-w1360-h1020-r.webp",
    highlights: [
      {
        title: "Single-Point Responsibility",
        description: "From concept layout to final luxury handover under one dedicated team."
      },
      {
        title: "Certified BWR & BWP Materials & BOQ",
        description: "Branded ISI, BWR (Boiling Water Resistant) & BWP (Boiling Water Proof) marine plywood with upfront item-wise pricing."
      }
    ]
  },
  servicesSection: {
    eyebrow: "Our Turnkey Services",
    heading: "Complete Turnkey Services",
    subtitle: "",
    items: [
      {
        num: "01",
        title: "Modular Kitchen & Carpentry",
        description: "BWR & BWP marine ply kitchens, wardrobes, and TV units with soft-close hardware."
      },
      {
        num: "02",
        title: "False Ceiling & Lighting",
        description: "POP & gypsum ceilings with warm cove, COB, and profile lighting."
      },
      {
        num: "03",
        title: "Civil & Flooring Work",
        description: "Vitrified tiling, quartz counters, bathroom remodeling & waterproofing."
      },
      {
        num: "04",
        title: "Electrical & Wiring",
        description: "Concealed copper wiring, modular switchboards & smart lighting."
      },
      {
        num: "05",
        title: "Painting & Wall Finishes",
        description: "Royale emulsions, designer textures, PU polish & duco finishes."
      },
      {
        num: "06",
        title: "Office & Commercial",
        description: "Staff workstations, executive cabins, glass partitions & showrooms."
      }
    ]
  },
  portfolioSection: {
    eyebrow: "Signature Projects & Products",
    heading: "Executed Across Mumbai, Navi Mumbai, Pune, Maharashtra & Goa",
    projects: [
      {
        id: "proj-turnkey-1",
        category: "turnkey",
        badge: "Turnkey Project",
        title: "Complete 3BHK Turnkey Residence",
        summary: "Full Turnkey \u2022 Civil \u2022 BWR & BWP Carpentry",
        scope: "Full 3BHK Turnkey Execution: Civil, False Ceiling, Marble Flooring, BWR & BWP Carpentry & Lighting",
        image: "images/turnkey-3bhk-home.jpg",
        featured: true
      },
      {
        id: "proj-turnkey-2",
        category: "turnkey",
        badge: "Turnkey Project",
        title: "Double-Height Luxury Turnkey",
        summary: "Turnkey Civil \u2022 Marble Cladding \u2022 Profile Lighting",
        scope: "Full Turnkey Civil, Marble Cladding, Staircase, BWR & BWP Woodwork & Architectural Lighting",
        image: "images/imgi_224_2.jpg",
        featured: true
      },
      {
        id: "proj-living-1",
        category: "living",
        badge: "Living Room",
        title: "Minimalist Living & Cove Ceiling",
        summary: "False Ceiling \u2022 Custom Woodwork \u2022 COB Lighting",
        scope: "POP/Gypsum False Ceiling, Warm Cove & COB Spotlights, Custom Wood Cabinetry",
        image: "images/imgi_87_AL4_8WjN7sZjOK2VSwCvDwMBeCk5nUQ8ZmDwR5uvSzdQOYnWRm6py0tkQJIkskb2bKCCnOUXOk2VfvasYPNhm9hIDki5Sb_RNV4jXcGC9AO0HFgFH_anyYU4Yt-NQc7PGVaJ-LINOxWsyuLm1P92=s1360-w1360-h1020-.webp"
      },
      {
        id: "proj-living-2",
        category: "living",
        badge: "Living Room",
        title: "Contemporary Living & Dining",
        summary: "Wall Molding \u2022 Cove Lighting \u2022 Brass Partition",
        scope: "Wall Molding, Brass Mirror Partition, Cove Ceiling & Royale Painting",
        image: "images/imgi_85_AL4_8WiCrjVWR1ewVAaijkJdt61XjZrquh43xc2Nb5JZgfb0hP4bemGO9LHGaq25a8uMfRfKvCsl6r7PJVU_3cGQnAlpUVyfU_7YJB-n8XT9wsQKQcB1W59ncyekKf1emrgHcfqukjv4lWPJPYo=s1360-w1360-h1020-r.webp"
      },
      {
        id: "proj-wardrobe-1",
        category: "wardrobe",
        badge: "Wardrobe",
        title: "Walnut & Cashmere Sliding Wardrobe",
        summary: "BWR & BWP Ply \u2022 Soft-Close \u2022 Cove Lighting",
        scope: "BWR & BWP Marine Plywood, Soft-Close Sliding Channels & Warm Cove Lighting",
        image: "images/wardrobe-walnut-sliding.jpg"
      },
      {
        id: "proj-wardrobe-2",
        category: "wardrobe",
        badge: "Wardrobe",
        title: "Bespoke Sliding Wardrobe",
        summary: "BWR & BWP Ply \u2022 Loft Storage \u2022 COB Spot",
        scope: "BWR & BWP Marine Plywood, Fluted Laminate Finish & Loft Storage",
        image: "images/imgi_10_AL4_8Wia5oshW-Vwv3_HoUN3iDLjITzHmbqUsKQ-OldL78coK4N7iwzA-fSRyIV1BAqP1llHxTUdlqPgAAv5M778QXpd8_Qr0tDyzKheX02dwroyTuou2CJs7wlOkU2tZjcrd4QJajcNamf15sCU=s294-w294-h220-n-k-.jpg"
      },
      {
        id: "proj-workstation-1",
        category: "workstation",
        badge: "Workstation",
        title: "Executive Cabin & Workstation",
        summary: "Glass Partition \u2022 Fluted Wall \u2022 Custom Desk",
        scope: "Fluted Walnut Backdrop, Toughened Glass Partition, Executive Desk & Acoustic Ceiling",
        image: "images/workstation-executive-cabin.jpg"
      },
      {
        id: "proj-workstation-2",
        category: "workstation",
        badge: "Workstation",
        title: "Corporate Office Workstations",
        summary: "Workstations \u2022 Glass Partitions \u2022 Grid Ceiling",
        scope: "Staff Workstations, Toughened Glass Partitions, Acoustic Ceiling & Electrical",
        image: "images/imgi_75_ALf8eb7Nj5aIFVXdVFvnkXhUdzaf9Vl2qVU-5TuThYRILEdgiqTtjp8mygUe5zeVoB7pckFegerg9z4IqP7s0SVVyIaehVONbEV2-DvsvU3z4ifEOanfeImbITve9W20VcHZVSzKVAmiqCVAdjV1=w200-h200-n-k-no.jpg"
      },
      {
        id: "proj-kitchen-1",
        category: "kitchen",
        badge: "Modular Kitchen",
        title: "Slate & White Modular Kitchen",
        summary: "BWR & BWP Ply \u2022 Civil Flooring \u2022 Electrical",
        scope: "BWR & BWP Marine Ply, Soft-Close Tandem Drawers, Quartz Platform & Vitrified Tiling",
        image: "images/imgi_88_AL4_8WgLwutbEZKkTorzyY3sSmlcHirgEV6QhnKn7wpkex1FVrKf4VkM26h_T5TgmvFDm0DrYWZN7jz5Kj_bzaLaxy_5Y3HTrx-Mq4Ra0U7CbPp2dld_jjrHeBGsh-boaiYDKUPr4Q3Oeb3lxPZ1=s1360-w1360-h1020-.webp"
      },
      {
        id: "proj-kitchen-2",
        category: "kitchen",
        badge: "Modular Kitchen",
        title: "Mocha Acrylic Kitchen",
        summary: "Acrylic Finishes \u2022 Strip Lighting \u2022 Plumbing",
        scope: "BWR & BWP Marine Ply, Acrylic Finish Overhead Units, Under-Cabinet LED & Quartz Countertop",
        image: "images/imgi_12_AL4_8WhzN9km5VUcPRSsyI5PYyMtro7VjfrpqMFSG87Z6mfay4ZOgWaHLswoOXAIvS2jGr7qCC6hFmW3F3CT6O36UQ3ORELL4OZC0PwOQaxc7MYxudcFrE5EnuhiD4CrXeuG54SaZVQPDcK3QVs8=s294-w294-h220-n-k-.jpg"
      },
      {
        id: "proj-kitchen-3",
        category: "kitchen",
        badge: "Modular Kitchen",
        title: "Greige G-Profile Kitchen",
        summary: "Breakfast Counter \u2022 G-Profile \u2022 Quartz",
        scope: "BWR & BWP Marine Ply, G-Profile Channels, Soft-Close Tandem Drawers & Quartz Countertop",
        image: "images/imgi_16_AL4_8WjB_0Eby4gMOA0aU6N0QOPkHjYkHJi2IOU-xzVQDLD81AWzYwh5y71mQ87H5DCJeEQ69wxAd6vNNu7Pn08HY7E8ZfY5AynZh0r7S7t7aesvD4Ntcgphe6XNI2M3moDxc5SrKHKSOBIdluuB=s294-w294-h220-n-k-.jpg"
      },
      {
        id: "proj-kitchen-4",
        category: "kitchen",
        badge: "Modular Kitchen",
        title: "Monochrome Hex-Tile Kitchen",
        summary: "Two-Tone Units \u2022 Hex Backsplash \u2022 Cove Ceiling",
        scope: "Two-Tone Cabinetry, Wooden Flooring, Cove Ceiling & Civil Tiling",
        image: "images/imgi_20_AL4_8WjBNtEZbezVR9JT-IV1X9eRVAS6_P0mogr9T4vnUkYGN0E2JqnIdfzfCpkORlVR-sN9b_ZknK0bI221oI4sq79UEnDvo2YQ-91xBiE3JRSphTiUrOCxPhwVpyG2NJM4rFSZVTXP5P7-20Sd=s294-w294-h220-n-k-.jpg"
      },
      {
        id: "proj-kitchen-5",
        category: "kitchen",
        badge: "Modular Kitchen",
        title: "Walnut Island Kitchen",
        summary: "Island Counter \u2022 Tall Unit \u2022 Custom Carpentry",
        scope: "BWR & BWP Marine Ply, Custom Island Counter, Tall Appliance Unit & Wine Rack Carpentry",
        image: "images/imgi_19_AL4_8WjmDZdKIW1_UWYYEQaB80SnVlAOa4AZlQSptyEUqtuxhmxBS1nw7g_YpLXLOPSD8DDxmxkRmxm6b9xd-eSx5ZMCT3KYtecALqBNPLWfGzWtotXbPQrQvhk75eXtp3rAHaWD4bTEscIjp-41=s294-w294-h220-n-k-.jpg"
      },
      {
        id: "proj-kitchen-6",
        category: "kitchen",
        badge: "Modular Kitchen",
        title: "Crimson Acrylic Island",
        summary: "Tandem Drawers \u2022 Quartz Top \u2022 Electrical",
        scope: "High-Gloss Acrylic Island, Induction Hob & Soft-Close Drawers",
        image: "images/imgi_17_AL4_8WjiAobVEdnNlTJpFvhgUVgM0Hpu8NaQMg47jkZMNGCWHOAzgF0Es-QJffiA3_RBqkj8TTnqrixVF4MJ0-sh5Ube2SeNugWVoo-F2KQ83jpu9_7lRl9HMmWfpnnDQpcFxsVlJYsQRplvppl7=s294-w294-h220-n-k-.jpg"
      },
      {
        id: "proj-kitchen-7",
        category: "kitchen",
        badge: "Modular Kitchen",
        title: "Champagne & Granite Kitchen",
        summary: "Granite Platform \u2022 LED Display \u2022 Civil Tiling",
        scope: "Granite Countertop, Geometric Tile Work & Display Lighting",
        image: "images/imgi_73_ALf8eb4WRLtmTPOoi_ATVnrsj3P9LR8Vfbz5SJ5q6I7Dn2mZcbIrETIxQQBIFUFYIUUpjU2oYcftH6F0TXYOWdHF2hkAQRAMt9cSFkgk1s9y0V3TJARnbRwfdGF-Yv6Fq5GSU194w6vVtxRs839N=w200-h200-n-k-no.jpg"
      }
    ]
  },
  videosSection: {
    eyebrow: "Complete Site Video Walkthroughs",
    heading: "Completed Site Video Walkthroughs",
    subtitle: "",
    items: [
      {
        id: "vid-1",
        tag: "Turnkey Residence \u2022 Mira Road",
        title: "3BHK Full Turnkey Site Walkthrough",
        description: "Complete civil, marble flooring, cove ceiling, dining & BWR/BWP carpentry handover.",
        videoUrl: "videos/turnkey-3bhk-walkthrough.mp4",
        posterUrl: "images/turnkey-3bhk-home.jpg"
      },
      {
        id: "vid-2",
        tag: "Wardrobe & Kitchen \u2022 Navi Mumbai / Pune",
        title: "Sliding Wardrobe & Modular Carpentry Tour",
        description: "Floor-to-ceiling walnut sliding wardrobe with BWR & BWP marine plywood and warm LED channels.",
        videoUrl: "videos/kitchen-wardrobe-walkthrough.mp4",
        posterUrl: "images/wardrobe-walnut-sliding.jpg"
      },
      {
        id: "vid-3",
        tag: "Commercial Office \u2022 Mumbai / Goa",
        title: "Executive Cabin & Workstation Walkthrough",
        description: "Toughened glass partitions, fluted walnut paneling, custom desks & acoustic ceiling lighting.",
        videoUrl: "videos/workstation-office-walkthrough.mp4",
        posterUrl: "images/workstation-executive-cabin.jpg"
      }
    ]
  },
  processSection: {
    eyebrow: "How We Work",
    heading: "From Concept Layout to Final Luxury Handover",
    subtitle: "Structured milestones that keep your project on schedule and within your agreed budget.",
    steps: [
      {
        num: "01",
        title: "Free Site Visit & Assessment",
        description: "We inspect your site in Mumbai, Navi Mumbai, Mira Road, Bhayandar, Pune, Maharashtra, or Goa and map your space requirements."
      },
      {
        num: "02",
        title: "Layout & Transparent BOQ",
        description: "Receive room layout plans, ISI, BWR & BWP marine plywood specs, and a clear item-wise quotation with fixed timelines."
      },
      {
        num: "03",
        title: "Supervised Turnkey Execution",
        description: "Our in-house civil, electrical, ceiling, carpentry, and painting teams work seamlessly under daily quality supervision."
      },
      {
        num: "04",
        title: "Final Inspection & Handover",
        description: "Detailed snag check, clean finishing verification, and on-time key handover for your ready-to-move-in space."
      }
    ]
  },
  whyUsSection: {
    eyebrow: "The Hemant Interior Standard",
    heading: "Built for Longevity.<br />Delivered on Promise.",
    description: "Disciplined execution across Mumbai, Navi Mumbai, Pune, Maharashtra, and Goa.",
    cards: [
      {
        title: "Certified BWR, BWP & ISI Materials",
        description: "Moisture-resistant BWR & waterproof BWP marine plywood with branded hardware."
      },
      {
        title: "Transparent Item-Wise Pricing",
        description: "Clear upfront BOQ, zero hidden charges, and milestone-linked payments."
      },
      {
        title: "On-Time Project Delivery",
        description: "All trades managed under one roof so handover dates stay on track."
      },
      {
        title: "Tailored to Your Budget",
        description: "Smart material engineering for homes, offices & commercial spaces."
      }
    ]
  },
  contactSection: {
    eyebrow: "Contact Hemant Interior",
    heading: "Get a Free Site Visit & Project Estimate",
    description: "Call or WhatsApp us directly for a free site visit and project estimate across Mumbai, Navi Mumbai, Mira Road, Bhayandar, Pune, Maharashtra, and Goa.",
    locationPlaceholder: "Mumbai, Navi Mumbai, Pune, Goa..."
  }
};
function clone(value) {
  return JSON.parse(JSON.stringify(value));
}
function mergeWithDefaults(partial) {
  const base = clone(DEFAULT_SITE_CONTENT);
  if (!partial || typeof partial !== "object") {
    return base;
  }
  return {
    business: { ...base.business, ...partial.business ?? {} },
    hero: {
      ...base.hero,
      ...partial.hero ?? {},
      trustItems: Array.isArray(partial.hero?.trustItems) ? partial.hero.trustItems : base.hero.trustItems,
      slides: Array.isArray(partial.hero?.slides) ? partial.hero.slides : base.hero.slides
    },
    spaces: Array.isArray(partial.spaces) ? partial.spaces : base.spaces,
    about: {
      ...base.about,
      ...partial.about ?? {},
      highlights: Array.isArray(partial.about?.highlights) ? partial.about.highlights : base.about.highlights
    },
    servicesSection: {
      ...base.servicesSection,
      ...partial.servicesSection ?? {},
      items: Array.isArray(partial.servicesSection?.items) ? partial.servicesSection.items : base.servicesSection.items
    },
    portfolioSection: {
      ...base.portfolioSection,
      ...partial.portfolioSection ?? {},
      projects: Array.isArray(partial.portfolioSection?.projects) ? partial.portfolioSection.projects : base.portfolioSection.projects
    },
    videosSection: {
      ...base.videosSection,
      ...partial.videosSection ?? {},
      items: Array.isArray(partial.videosSection?.items) ? partial.videosSection.items : base.videosSection.items
    },
    processSection: {
      ...base.processSection,
      ...partial.processSection ?? {},
      steps: Array.isArray(partial.processSection?.steps) ? partial.processSection.steps : base.processSection.steps
    },
    whyUsSection: {
      ...base.whyUsSection,
      ...partial.whyUsSection ?? {},
      cards: Array.isArray(partial.whyUsSection?.cards) ? partial.whyUsSection.cards : base.whyUsSection.cards
    },
    contactSection: {
      ...base.contactSection,
      ...partial.contactSection ?? {}
    }
  };
}

// src/server/cms-storage.server.ts
var SESSION_COOKIE_NAME = "hemant_cms_session";
var SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1e3;
function getDataDir() {
  if (process.env.VERCEL) {
    return path.join(os.tmpdir(), "hemant-cms-data");
  }
  return path.join(process.cwd(), "cms-data");
}
function getMediaDir() {
  return path.join(getDataDir(), "media");
}
function getAdminFilePath() {
  return path.join(getDataDir(), "admin.json");
}
function getContentFilePath() {
  return path.join(getDataDir(), "content.json");
}
function useSupabase() {
  return Boolean(
    process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY
  );
}
function supabaseHeaders(extra) {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || "";
  return {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
    ...extra || {}
  };
}
function hashPassword(password) {
  return crypto.createHash("sha256").update(password, "utf8").digest("hex");
}
function verifyPasswordAgainstStored(password, stored) {
  if (/^[a-f0-9]{64}$/i.test(stored)) {
    return {
      ok: timingSafeStringEqual(hashPassword(password), stored.toLowerCase()),
      needsRehash: false
    };
  }
  return {
    ok: timingSafeStringEqual(password, stored),
    needsRehash: true
  };
}
function timingSafeStringEqual(a, b) {
  const bufA = Buffer.from(a, "utf8");
  const bufB = Buffer.from(b, "utf8");
  if (bufA.length !== bufB.length) return false;
  return crypto.timingSafeEqual(bufA, bufB);
}
async function ensureLocalDirs() {
  await fs.mkdir(getDataDir(), { recursive: true });
  await fs.mkdir(getMediaDir(), { recursive: true });
}
async function readOrCreateAdminConfig() {
  const initialUsername = process.env.ADMIN_USERNAME?.trim() || "admin";
  const initialPassword = process.env.ADMIN_PASSWORD?.trim() || "hemant@2026";
  const fallbackConfig = {
    username: initialUsername,
    passwordHash: hashPassword(initialPassword),
    sessionSecret: crypto.randomBytes(32).toString("hex")
  };
  if (useSupabase()) {
    const baseUrl = process.env.SUPABASE_URL.replace(/\/$/, "");
    const res = await fetch(
      `${baseUrl}/rest/v1/admin_config?id=eq.1&select=*`,
      { headers: supabaseHeaders() }
    );
    if (res.ok) {
      const rows = await res.json();
      const row = rows[0];
      const hasNewPassword =
        typeof row?.new_password === "string" && row.new_password.trim().length > 0;
      if (row?.username && row?.session_secret && (row.password_hash || hasNewPassword)) {
        if (hasNewPassword) {
          const promotedHash = hashPassword(row.new_password);
          const patchRes = await fetch(`${baseUrl}/rest/v1/admin_config?id=eq.1`, {
            method: "PATCH",
            headers: supabaseHeaders(),
            body: JSON.stringify({
              password_hash: promotedHash,
              new_password: null
            })
          });
          if (!patchRes.ok) {
            throw new Error(`Supabase admin new_password promotion failed: ${patchRes.status}`);
          }
          return {
            username: row.username,
            passwordHash: promotedHash,
            sessionSecret: row.session_secret
          };
        }
        return {
          username: row.username,
          passwordHash: row.password_hash,
          sessionSecret: row.session_secret
        };
      }
    }
    const upsertRes = await fetch(`${baseUrl}/rest/v1/admin_config`, {
      method: "POST",
      headers: supabaseHeaders({ Prefer: "resolution=merge-duplicates" }),
      body: JSON.stringify({
        id: 1,
        username: fallbackConfig.username,
        password_hash: fallbackConfig.passwordHash,
        session_secret: fallbackConfig.sessionSecret
      })
    });
    if (!upsertRes.ok) {
      throw new Error(`Supabase admin_config seed failed: ${upsertRes.status}`);
    }
    return fallbackConfig;
  }
  await ensureLocalDirs();
  const adminPath = getAdminFilePath();
  try {
    const raw = await fs.readFile(adminPath, "utf8");
    const parsed = JSON.parse(raw);
    if (parsed.username && parsed.passwordHash && parsed.sessionSecret) {
      return parsed;
    }
  } catch {
  }
  await fs.writeFile(adminPath, JSON.stringify(fallbackConfig, null, 2), "utf8");
  return fallbackConfig;
}
async function writeAdminConfig(config) {
  if (useSupabase()) {
    const baseUrl = process.env.SUPABASE_URL.replace(/\/$/, "");
    const res = await fetch(`${baseUrl}/rest/v1/admin_config?id=eq.1`, {
      method: "PATCH",
      headers: supabaseHeaders(),
      body: JSON.stringify({
        username: config.username,
        password_hash: config.passwordHash,
        session_secret: config.sessionSecret
      })
    });
    if (!res.ok) {
      throw new Error(`Supabase admin update failed: ${res.status}`);
    }
    return;
  }
  await ensureLocalDirs();
  await fs.writeFile(getAdminFilePath(), JSON.stringify(config, null, 2), "utf8");
}
async function verifyAdminCredentials(username, password) {
  const cfg = await readOrCreateAdminConfig();
  const userOk = timingSafeStringEqual(username.trim(), cfg.username);
  const { ok: passOk, needsRehash } = verifyPasswordAgainstStored(password, cfg.passwordHash);
  if (userOk && passOk && needsRehash) {
    await writeAdminConfig({
      ...cfg,
      passwordHash: hashPassword(password)
    });
  }
  return userOk && passOk;
}
async function updateAdminCredentials(currentPassword, newUsername, newPassword) {
  const cfg = await readOrCreateAdminConfig();
  const { ok: currentOk } = verifyPasswordAgainstStored(currentPassword, cfg.passwordHash);
  if (!currentOk) {
    return { ok: false, error: "Current password is incorrect." };
  }
  const cleanUser = newUsername.trim();
  if (cleanUser.length < 3) {
    return { ok: false, error: "Username must be at least 3 characters." };
  }
  if (newPassword.length < 6) {
    return { ok: false, error: "New password must be at least 6 characters." };
  }
  const updated = {
    username: cleanUser,
    passwordHash: hashPassword(newPassword),
    sessionSecret: cfg.sessionSecret
  };
  await writeAdminConfig(updated);
  return { ok: true, username: updated.username };
}
async function createSessionToken(username) {
  const cfg = await readOrCreateAdminConfig();
  const payload = JSON.stringify({
    u: username,
    exp: Date.now() + SESSION_TTL_MS
  });
  const encoded = Buffer.from(payload, "utf8").toString("base64url");
  const sig = crypto.createHmac("sha256", cfg.sessionSecret).update(encoded).digest("base64url");
  return `${encoded}.${sig}`;
}
async function verifySessionToken(token) {
  if (!token || !token.includes(".")) {
    return { authenticated: false, username: null };
  }
  const [encoded, sig] = token.split(".");
  if (!encoded || !sig) {
    return { authenticated: false, username: null };
  }
  const cfg = await readOrCreateAdminConfig();
  const expectedSig = crypto.createHmac("sha256", cfg.sessionSecret).update(encoded).digest("base64url");
  if (!timingSafeStringEqual(sig, expectedSig)) {
    return { authenticated: false, username: null };
  }
  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8")
    );
    if (!parsed.u || !parsed.exp || parsed.exp < Date.now()) {
      return { authenticated: false, username: null };
    }
    if (!timingSafeStringEqual(parsed.u, cfg.username)) {
      return { authenticated: false, username: null };
    }
    return { authenticated: true, username: parsed.u };
  } catch {
    return { authenticated: false, username: null };
  }
}
function getSessionCookieName() {
  return SESSION_COOKIE_NAME;
}
function buildSessionCookieHeader(token) {
  const maxAge = Math.floor(SESSION_TTL_MS / 1e3);
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : "";
  return `${SESSION_COOKIE_NAME}=${token}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${maxAge}${secure}`;
}
function buildClearSessionCookieHeader() {
  return `${SESSION_COOKIE_NAME}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0`;
}
function parseCookieHeader(cookieHeader, name) {
  if (!cookieHeader) return null;
  const parts = cookieHeader.split(";");
  for (const part of parts) {
    const idx = part.indexOf("=");
    if (idx === -1) continue;
    const k = part.slice(0, idx).trim();
    if (k === name) {
      return decodeURIComponent(part.slice(idx + 1).trim());
    }
  }
  return null;
}
function computeHasUnpublished(draft, published) {
  return JSON.stringify(draft) !== JSON.stringify(published);
}
async function readCmsEnvelope() {
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const defaultEnvelope = {
    draft: mergeWithDefaults(DEFAULT_SITE_CONTENT),
    published: mergeWithDefaults(DEFAULT_SITE_CONTENT),
    updatedAt: now,
    publishedAt: now,
    hasUnpublishedChanges: false
  };
  if (useSupabase()) {
    const baseUrl = process.env.SUPABASE_URL.replace(/\/$/, "");
    const res = await fetch(
      `${baseUrl}/rest/v1/site_content?id=eq.1&select=*`,
      { headers: supabaseHeaders() }
    );
    if (!res.ok) {
      throw new Error(`Supabase site_content read failed: ${res.status}`);
    }
    const rows = await res.json();
    if (rows[0]) {
      const draft = mergeWithDefaults(rows[0].draft);
      const published = mergeWithDefaults(rows[0].published);
      return {
        draft,
        published,
        updatedAt: rows[0].updated_at || now,
        publishedAt: rows[0].published_at || now,
        hasUnpublishedChanges: computeHasUnpublished(draft, published)
      };
    }
    await writeCmsEnvelope(defaultEnvelope);
    return defaultEnvelope;
  }
  await ensureLocalDirs();
  try {
    const raw = await fs.readFile(getContentFilePath(), "utf8");
    const parsed = JSON.parse(raw);
    const draft = mergeWithDefaults(parsed.draft);
    const published = mergeWithDefaults(parsed.published);
    return {
      draft,
      published,
      updatedAt: parsed.updatedAt || now,
      publishedAt: parsed.publishedAt || now,
      hasUnpublishedChanges: computeHasUnpublished(draft, published)
    };
  } catch {
    await writeCmsEnvelope(defaultEnvelope);
    return defaultEnvelope;
  }
}
async function writeCmsEnvelope(envelope) {
  if (useSupabase()) {
    const baseUrl = process.env.SUPABASE_URL.replace(/\/$/, "");
    const res = await fetch(`${baseUrl}/rest/v1/site_content`, {
      method: "POST",
      headers: supabaseHeaders({ Prefer: "resolution=merge-duplicates" }),
      body: JSON.stringify({
        id: 1,
        draft: envelope.draft,
        published: envelope.published,
        updated_at: envelope.updatedAt,
        published_at: envelope.publishedAt
      })
    });
    if (!res.ok) {
      throw new Error(`Supabase content write failed: ${res.status}`);
    }
    return;
  }
  await ensureLocalDirs();
  await fs.writeFile(
    getContentFilePath(),
    JSON.stringify(envelope, null, 2),
    "utf8"
  );
}
async function getPublishedContent() {
  const env = await readCmsEnvelope();
  return env.published;
}
async function getDraftContent() {
  const env = await readCmsEnvelope();
  return env.draft;
}
async function saveDraftContent(nextDraft) {
  const current = await readCmsEnvelope();
  const mergedDraft = mergeWithDefaults(nextDraft);
  const next = {
    draft: mergedDraft,
    published: current.published,
    updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    publishedAt: current.publishedAt,
    hasUnpublishedChanges: computeHasUnpublished(mergedDraft, current.published)
  };
  await writeCmsEnvelope(next);
  return next;
}
async function publishDraftContent(optionalDraft) {
  const current = await readCmsEnvelope();
  const finalDraft = optionalDraft ? mergeWithDefaults(optionalDraft) : current.draft;
  const now = (/* @__PURE__ */ new Date()).toISOString();
  const next = {
    draft: finalDraft,
    published: mergeWithDefaults(finalDraft),
    updatedAt: now,
    publishedAt: now,
    hasUnpublishedChanges: false
  };
  await writeCmsEnvelope(next);
  await cleanupUnusedUploads(next.draft, next.published);
  return next;
}
async function discardDraftContent() {
  const current = await readCmsEnvelope();
  const next = {
    draft: mergeWithDefaults(current.published),
    published: current.published,
    updatedAt: (/* @__PURE__ */ new Date()).toISOString(),
    publishedAt: current.publishedAt,
    hasUnpublishedChanges: false
  };
  await writeCmsEnvelope(next);
  await cleanupUnusedUploads(next.draft, next.published);
  return next;
}
function sanitizeFilename(originalName) {
  const ext = path.extname(originalName).toLowerCase().replace(/[^a-z0-9.]/g, "");
  const base = path.basename(originalName, path.extname(originalName)).toLowerCase().replace(/[^a-z0-9_-]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 48);
  const stamp = `${Date.now()}-${crypto.randomBytes(3).toString("hex")}`;
  return `${stamp}-${base || "media"}${ext || ".bin"}`;
}
async function saveUploadedMedia(originalName, buffer, mimeType = "application/octet-stream") {
  const filename = sanitizeFilename(originalName);
  if (useSupabase()) {
    const baseUrl = process.env.SUPABASE_URL.replace(/\/$/, "");
    const res = await fetch(
      `${baseUrl}/storage/v1/object/cms-media/${filename}`,
      {
        method: "POST",
        headers: {
          apikey: process.env.SUPABASE_SERVICE_ROLE_KEY,
          Authorization: `Bearer ${process.env.SUPABASE_SERVICE_ROLE_KEY}`,
          "Content-Type": mimeType,
          "x-upsert": "true"
        },
        body: new Uint8Array(buffer)
      }
    );
    if (!res.ok) {
      throw new Error(`Supabase media upload failed: ${res.status}`);
    }
    return {
      url: `${baseUrl}/storage/v1/object/public/cms-media/${filename}`,
      name: filename,
      size: buffer.length
    };
  }
  await ensureLocalDirs();
  const dest = path.join(getMediaDir(), filename);
  await fs.writeFile(dest, buffer);
  return {
    url: `/api/media/${filename}`,
    name: filename,
    size: buffer.length
  };
}
async function readLocalMediaFile(filename) {
  const safeName = path.basename(filename);
  if (safeName !== filename) return null;
  const filePath = path.join(getMediaDir(), safeName);
  try {
    const buffer = await fs.readFile(filePath);
    return { buffer, filePath };
  } catch {
    return null;
  }
}
async function cleanupUnusedUploads(draft, published) {
  const combined = `${JSON.stringify(draft)}
${JSON.stringify(published)}`;
  if (useSupabase()) {
    const baseUrl = process.env.SUPABASE_URL.replace(/\/$/, "");
    const res = await fetch(`${baseUrl}/storage/v1/object/list/cms-media`, {
      method: "POST",
      headers: supabaseHeaders(),
      body: JSON.stringify({ prefix: "", limit: 1e3 })
    });
    if (!res.ok) return;
    const files = await res.json();
    const toDelete = files.map((f) => f.name).filter((name) => Boolean(name && !combined.includes(name)));
    if (toDelete.length > 0) {
      await fetch(`${baseUrl}/storage/v1/object/cms-media`, {
        method: "DELETE",
        headers: supabaseHeaders(),
        body: JSON.stringify({ prefixes: toDelete })
      });
    }
    return;
  }
  await ensureLocalDirs();
  const mediaDir = getMediaDir();
  try {
    const entries = await fs.readdir(mediaDir);
    for (const entry of entries) {
      if (!combined.includes(entry)) {
        await fs.unlink(path.join(mediaDir, entry)).catch(() => {
        });
      }
    }
  } catch {
  }
}

// server.ts
function loadEnvFiles() {
  for (const filename of [".env", ".env.local"]) {
    const filePath = path2.join(process.cwd(), filename);
    if (!fsSync.existsSync(filePath)) continue;
    const lines = fsSync.readFileSync(filePath, "utf8").split(/\r?\n/);
    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line || line.startsWith("#")) continue;
      const eqIdx = line.indexOf("=");
      if (eqIdx === -1) continue;
      const key = line.slice(0, eqIdx).trim();
      let val = line.slice(eqIdx + 1).trim();
      if (val.startsWith('"') && val.endsWith('"') || val.startsWith("'") && val.endsWith("'")) {
        val = val.slice(1, -1);
      }
      if (key && process.env[key] === void 0) {
        process.env[key] = val;
      }
    }
  }
}
loadEnvFiles();
var PORT = Number(process.env.PORT || 3e3);
var ROOT_DIR = process.cwd();
var MIME_TYPES = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".ico": "image/x-icon"
};
function sendJson(res, status, data, extraHeaders) {
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store",
    ...extraHeaders || {}
  });
  res.end(body);
}
async function readBodyBuffer(req, maxBytes = 25 * 1024 * 1024) {
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    const buf = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk);
    total += buf.length;
    if (total > maxBytes) {
      throw new Error("Payload too large");
    }
    chunks.push(buf);
  }
  return Buffer.concat(chunks);
}
async function readJsonBody(req) {
  const buf = await readBodyBuffer(req, 5 * 1024 * 1024);
  if (buf.length === 0) return {};
  return JSON.parse(buf.toString("utf8"));
}
function parseMultipartFile(body, contentType) {
  const match = contentType.match(/boundary=(?:"([^"]+)"|([^;]+))/i);
  if (!match) return null;
  const boundary = `--${(match[1] || match[2]).trim()}`;
  const boundaryBuf = Buffer.from(boundary, "latin1");
  let start = body.indexOf(boundaryBuf);
  while (start !== -1) {
    const partStart = start + boundaryBuf.length;
    if (body.slice(partStart, partStart + 2).toString("latin1") === "--") {
      break;
    }
    const nextBoundary = body.indexOf(boundaryBuf, partStart);
    if (nextBoundary === -1) break;
    const part = body.slice(partStart + 2, nextBoundary - 2);
    const headerEnd = part.indexOf(Buffer.from("\r\n\r\n", "latin1"));
    if (headerEnd !== -1) {
      const headersText = part.slice(0, headerEnd).toString("utf8");
      const filenameMatch = headersText.match(/filename="([^"]+)"/i);
      if (filenameMatch) {
        const typeMatch = headersText.match(/Content-Type:\s*([^\r\n]+)/i);
        return {
          filename: filenameMatch[1],
          mimeType: typeMatch ? typeMatch[1].trim() : "application/octet-stream",
          data: part.slice(headerEnd + 4)
        };
      }
    }
    start = nextBoundary;
  }
  return null;
}
async function getSession(req) {
  const token = parseCookieHeader(req.headers.cookie, getSessionCookieName());
  return verifySessionToken(token);
}
async function handleApiAuth(req, res) {
  if (req.method === "GET") {
    const session = await getSession(req);
    sendJson(res, 200, {
      ...session,
      storage: useSupabase() ? "supabase" : "local",
      hasUrl: Boolean(process.env.SUPABASE_URL),
      hasKey: Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY),
      supaEnvKeys: Object.keys(process.env).filter((k) => k.toUpperCase().includes("SUPA"))
    });
    return;
  }
  if (req.method === "POST") {
    const body = await readJsonBody(req);
    if (body.action === "logout") {
      sendJson(
        res,
        200,
        { ok: true },
        { "Set-Cookie": buildClearSessionCookieHeader() }
      );
      return;
    }
    if (body.action === "update-credentials") {
      const session = await getSession(req);
      if (!session.authenticated) {
        sendJson(res, 401, { ok: false, error: "Unauthorized" });
        return;
      }
      const result = await updateAdminCredentials(
        String(body.currentPassword || ""),
        String(body.username || ""),
        String(body.password || "")
      );
      if (!result.ok || !result.username) {
        sendJson(res, 400, { ok: false, error: result.error });
        return;
      }
      const token2 = await createSessionToken(result.username);
      sendJson(
        res,
        200,
        { ok: true, username: result.username },
        { "Set-Cookie": buildSessionCookieHeader(token2) }
      );
      return;
    }
    const username = String(body.username || "");
    const password = String(body.password || "");
    const valid = await verifyAdminCredentials(username, password);
    if (!valid) {
      sendJson(res, 401, {
        ok: false,
        error: "Invalid username or password."
      });
      return;
    }
    const token = await createSessionToken(username.trim());
    sendJson(
      res,
      200,
      { ok: true, authenticated: true, username: username.trim() },
      { "Set-Cookie": buildSessionCookieHeader(token) }
    );
    return;
  }
  sendJson(res, 405, { error: "Method not allowed" });
}
async function handleApiCms(req, res, url) {
  if (req.method === "GET") {
    const mode = url.searchParams.get("mode");
    if (mode === "admin" || mode === "preview") {
      const session = await getSession(req);
      if (!session.authenticated) {
        sendJson(res, 401, { error: "Unauthorized" });
        return;
      }
      if (mode === "admin") {
        const envelope = await readCmsEnvelope();
        sendJson(res, 200, envelope);
        return;
      }
      const draft = await getDraftContent();
      sendJson(res, 200, draft);
      return;
    }
    const published = await getPublishedContent();
    sendJson(res, 200, published);
    return;
  }
  if (req.method === "POST") {
    const session = await getSession(req);
    if (!session.authenticated) {
      sendJson(res, 401, { error: "Unauthorized" });
      return;
    }
    const body = await readJsonBody(req);
    if (body.action === "save-draft") {
      if (!body.content) {
        sendJson(res, 400, { error: "Missing content payload" });
        return;
      }
      const envelope = await saveDraftContent(body.content);
      sendJson(res, 200, envelope);
      return;
    }
    if (body.action === "publish") {
      const envelope = await publishDraftContent(body.content);
      sendJson(res, 200, envelope);
      return;
    }
    if (body.action === "discard") {
      const envelope = await discardDraftContent();
      sendJson(res, 200, envelope);
      return;
    }
    sendJson(res, 400, { error: "Unknown action" });
    return;
  }
  sendJson(res, 405, { error: "Method not allowed" });
}
async function handleApiUpload(req, res) {
  if (req.method !== "POST") {
    sendJson(res, 405, { error: "Method not allowed" });
    return;
  }
  const session = await getSession(req);
  if (!session.authenticated) {
    sendJson(res, 401, { error: "Unauthorized" });
    return;
  }
  const contentType = req.headers["content-type"] || "";
  if (!contentType.includes("multipart/form-data")) {
    sendJson(res, 400, { error: "Expected multipart/form-data" });
    return;
  }
  const body = await readBodyBuffer(req, 30 * 1024 * 1024);
  const file = parseMultipartFile(body, contentType);
  if (!file || !file.data.length) {
    sendJson(res, 400, { error: "No file uploaded" });
    return;
  }
  const saved = await saveUploadedMedia(file.filename, file.data, file.mimeType);
  sendJson(res, 200, saved);
}
async function serveStaticFile(res, relPath) {
  const safeRel = path2.normalize(relPath).replace(/^(\.\.(\/|\\|$))+/, "");
  const fullPath = path2.join(ROOT_DIR, safeRel);
  if (!fullPath.startsWith(ROOT_DIR)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  try {
    const stat = await fs2.stat(fullPath);
    if (!stat.isFile()) {
      res.writeHead(404);
      res.end("Not Found");
      return;
    }
    const ext = path2.extname(fullPath).toLowerCase();
    const mime = MIME_TYPES[ext] || "application/octet-stream";
    const data = await fs2.readFile(fullPath);
    res.writeHead(200, { "Content-Type": mime });
    res.end(data);
  } catch {
    res.writeHead(404);
    res.end("Not Found");
  }
}
async function handleRequest(req, res) {
  try {
    const url = new URL(req.url || "/", `http://${req.headers.host || "localhost"}`);
    const pathname = decodeURIComponent(url.pathname);
    if (pathname === "/api/auth") {
      await handleApiAuth(req, res);
      return;
    }
    if (pathname === "/api/cms") {
      await handleApiCms(req, res, url);
      return;
    }
    if (pathname === "/api/upload") {
      await handleApiUpload(req, res);
      return;
    }
    if (pathname.startsWith("/api/media/")) {
      const filename = pathname.slice("/api/media/".length);
      const found = await readLocalMediaFile(filename);
      if (!found) {
        res.writeHead(404);
        res.end("Media not found");
        return;
      }
      const ext = path2.extname(found.filePath).toLowerCase();
      res.writeHead(200, {
        "Content-Type": MIME_TYPES[ext] || "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable"
      });
      res.end(found.buffer);
      return;
    }
    if (pathname.startsWith("/vendor/shaders/")) {
      const subPath = pathname.slice("/vendor/shaders/".length);
      await serveStaticFile(res, path2.join("node_modules", "shaders", "dist", subPath));
      return;
    }
    if (pathname === "/admin" || pathname === "/admin/") {
      await serveStaticFile(res, "admin.html");
      return;
    }
    if (pathname === "/" || pathname === "") {
      await serveStaticFile(res, "index.html");
      return;
    }
    await serveStaticFile(res, pathname.replace(/^\/+/, ""));
  } catch (err) {
    const message = err instanceof Error ? err.message : "Internal Server Error";
    sendJson(res, 500, { error: message });
  }
}
var server = http.createServer(handleRequest);
if (!process.env.VERCEL) {
  server.listen(PORT, () => {
    console.log(`Hemant Interior Website + Admin CMS running at http://localhost:${PORT}`);
    console.log(`Admin Dashboard: http://localhost:${PORT}/admin`);
  });
}
var server_default = handleRequest;
export {
  server_default as default,
  handleRequest
};
