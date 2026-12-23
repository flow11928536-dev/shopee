import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { BANNER_EN_HOME } from "../banner-home";
import { BANNER_SOFAS, BANNER_WARDROBES, BANNER_KITCHENS, BANNER_BEDS, BANNER_TV_STANDS, BANNER_CHAIRS } from "../banners";
import { SITE } from "@/data/products";

// English pages for the US audience (Cozy Home Furniture Finds on Pinterest).
// Amazon Associates (US) links carry the associate tag below; prices are
// never shown here because they change — readers check the current price
// on Amazon through the links.
const AMAZON_TAG = "cozyhomefur01-20";
const PINTEREST_URL = "https://www.pinterest.com/cozyhomefurniturefindsusa/";

function amazonSearch(query: string) {
  return `https://www.amazon.com/s?k=${encodeURIComponent(query)}&tag=${AMAZON_TAG}`;
}

type ShopLink = { label: string; note: string; query: string };
const PICK_IMAGES: Record<string, string> = {
  "https://link.amazon/B0ghRKmJy": "https://m.media-amazon.com/images/I/41N8npfb3jL._SL1000_.jpg",
  "https://link.amazon/B0hidyyWY": "https://m.media-amazon.com/images/I/51iQ69nu7lL._SL1000_.jpg",
  "https://link.amazon/B09ih3PsV": "https://m.media-amazon.com/images/I/51J+6uIeo3L._SL1000_.jpg",
  "https://link.amazon/B07jz4A7b": "https://m.media-amazon.com/images/I/41lDqdpAtXL._SL1000_.jpg",
  "https://link.amazon/B0h4PoT0z": "https://m.media-amazon.com/images/I/41acC671rcL._SL1000_.jpg",
  "https://link.amazon/B0coef5An": "https://m.media-amazon.com/images/I/51GXVeLrfnL._SL1000_.jpg",
  "https://link.amazon/B02aKrfI3": "https://m.media-amazon.com/images/I/41SOdKaoC5L._SL1000_.jpg",
  "https://link.amazon/B04F7SqSL": "https://m.media-amazon.com/images/I/41+lsfqoQtL._SL1000_.jpg",
  "https://link.amazon/B0dSh1PeX": "https://m.media-amazon.com/images/I/41GUtZi4lBL._SL1000_.jpg",
  "https://link.amazon/B0dEFGnjf": "https://m.media-amazon.com/images/I/51hudZFQ3BL._SL1000_.jpg",
  "https://link.amazon/B02eyhQae": "https://m.media-amazon.com/images/I/41aU-IA7eCL._SL1000_.jpg",
  "https://link.amazon/B0hw7eXMu": "https://m.media-amazon.com/images/I/41jVoXKR4CL._SL1000_.jpg",
  "https://link.amazon/B04LvyeZY": "https://m.media-amazon.com/images/I/41KM2lYvGCL._SL1000_.jpg",
  "https://link.amazon/B0bajoRXM": "https://m.media-amazon.com/images/I/51XDSQdkvtL._SL1000_.jpg",
  "https://link.amazon/B0bxa03Pw": "https://m.media-amazon.com/images/I/41pfg98pK0L._SL1000_.jpg",
  "https://link.amazon/B04PMY1v0": "https://m.media-amazon.com/images/I/51nAcxlXpiL._SL1000_.jpg",
  "https://link.amazon/B05su3TlW": "https://m.media-amazon.com/images/I/41xY37CEM8L._SL1000_.jpg",
  "https://link.amazon/B0elbCf91": "https://m.media-amazon.com/images/I/51kICHhbM-L._SL1000_.jpg",
  "https://link.amazon/B0ghyjld1": "https://m.media-amazon.com/images/I/415G8-Sr64L._SL1000_.jpg",
  "https://link.amazon/B0dVcQOQ7": "https://m.media-amazon.com/images/I/411WrG25CLL._SL1000_.jpg",
  "https://link.amazon/B0fV7a2ZD": "https://m.media-amazon.com/images/I/41S6+4xPPTL._SL1000_.jpg",
  "https://link.amazon/B08wdEI5x": "https://m.media-amazon.com/images/I/41QkmiRO66L._SL1000_.jpg",
  "https://link.amazon/B00a7jrIN": "https://m.media-amazon.com/images/I/413IcbZwiPL._SL1000_.jpg",
  "https://link.amazon/B098XyTM0": "https://m.media-amazon.com/images/I/419kzlP2KAL._SL1000_.jpg",
};

type Pick = {
  badge: string;
  name: string;
  bestFor: string;
  keySpec: string;
  why: string;
  watchOut: string;
  query: string;
  link?: string;
  pros?: string[];
  cons?: string[];
  colorNote?: string;
};
type Section = { heading: string; paragraphs: string[]; bullets?: string[] };
type Faq = { question: string; answer: string };
type EnPage = {
  slug: string;
  title: string;
  description: string;
  eyebrow: string;
  heroImage: string;
  quickAnswer: string;
  intro: string[];
  picksTitle?: string;
  picks?: Pick[];
  sections: Section[];
  checklistTitle: string;
  checklist: string[];
  shopTitle: string;
  shopLinks: ShopLink[];
  faqs: Faq[];
};

const PAGES: EnPage[] = [
  {
    slug: "cozy-home-furniture-finds",
    title: "Furniture Picks That Fit Real Homes",
    description:
      "Cozy furniture ideas picked by a fitter with 27 years of experience assembling furniture: sofas for small living rooms, wardrobes with mirrors and kitchen cabinets, with honest buying tips before you order.",
    eyebrow: "Cozy Home Furniture Finds",
    heroImage: BANNER_EN_HOME,
    quickAnswer:
      "Short on time? Start with the sofa guide if your living room is small, the wardrobe guide if storage is the problem, and the kitchen guide before ordering any island. Each one names real products, the measurements that matter, and the mistake to avoid.",
    intro: [
      "Welcome to Cozy Home Furniture Finds! I am Francisco Carlos Santana, a furniture specialist from Brazil. I spent 27 years assembling furniture in people's homes, and I learned the hard way which pieces survive everyday life and which ones start wobbling, sagging or peeling within a year. Now I curate furniture internationally, applying that hands-on experience to the pieces you can order online in the United States.",
      "Here you will find the same practical advice I give in person — what to measure, which materials and hardware to look for, and what usually breaks first — applied to sofas, wardrobes, beds, TV stands and kitchen furniture you can order online in the United States. We also share daily ideas on Pinterest as Cozy Home Furniture Finds.",
    ],
    sections: [
      {
        heading: "Start with the room you are furnishing",
        paragraphs: [
          "Each guide below walks through the checks that matter most for that piece of furniture, in the order I would check them standing in your home: fit through the door, size in the room, material, hardware, and only then style and price.",
        ],
      },
      {
        heading: "How we pick what to link",
        paragraphs: [
          "We link to Amazon search results for the exact type of furniture discussed, so you always see current prices, sizes and reviews instead of a stale price copied into an article. Before ordering anything, compare the dimensions in the listing with your measurements, read the most recent reviews, and check whether assembly is included or if the piece arrives flat-packed.",
        ],
        bullets: [
          "Measure the doorway, hallway and elevator — not just the wall where the furniture will sit.",
          "Prefer solid hardware: soft-close hinges and full-extension drawer slides outlast the cheapest fittings.",
          "Check the return window before ordering large furniture online.",
        ],
      },
    ],
    checklistTitle: "Before you order any large furniture",
    checklist: [
      "Tape measure in hand: door width, hallway turns, ceiling height on stairs.",
      "Floor space marked with painter's tape where the piece will live.",
      "Material confirmed in the listing (solid wood, MDF, particleboard) — not just in the photos.",
      "Assembly plan: tools, a second pair of hands, and time set aside.",
      "Delivery details: room-of-choice or curbside, and who removes the packaging.",
    ],
    shopTitle: "Browse cozy furniture on Amazon",
    shopLinks: [
      { label: "Bouclé sofas", note: "The soft, curved look all over Pinterest right now", query: "boucle sofa" },
      { label: "Wardrobes with mirror doors", note: "Storage that makes a bedroom feel bigger", query: "wardrobe with mirror doors" },
      { label: "Kitchen islands with storage", note: "Extra counter space and cabinets in one piece", query: "kitchen island with storage" },
    ],
    faqs: [
      {
        question: "Who writes these guides?",
        answer:
          "Francisco Carlos Santana, a furniture specialist from Brazil with 27 years of experience assembling furniture. This is an international curation: the advice comes from thousands of real assemblies — what fits, what breaks, and what is worth paying more for — applied to furniture sold online in the United States.",
      },
      {
        question: "Do the links cost me anything extra?",
        answer:
          "No. If you buy through a link on this page, we may earn a small commission from Amazon at no extra cost to you. That is what keeps these guides free.",
      },
    ],
  },
  {
    slug: "best-sofas-for-small-living-rooms",
    title: "Best Sofas for Small Living Rooms: What a Furniture Fitter Checks First",
    description:
      "Choosing a sofa for a small living room? A fitter with 27 years of experience explains door measurements, seat depth, bouclé vs. velvet with pets, frames, legs and sofa beds — before you order.",
    eyebrow: "Living room guide",
    heroImage: BANNER_SOFAS,
    quickAnswer:
      "For most small living rooms, buy a sofa between 70 and 88 inches wide, with visible legs and a seat depth that matches your height. If you want the cozy curved bouclé look without the delivery drama, start with the Abbrevi framed bouclé below; if your doorway is narrow, the boneless KEIKI ships compressed and expands in the room.",
    intro: [
      "A sofa can look perfect in the listing and still be wrong for your home. In 27 years of assembling and delivering furniture, the most common sofa problem I saw was not quality — it was fit. The sofa that does not turn the hallway corner, blocks the door swing, or swallows a small room whole.",
      "This guide is the checklist I run through before recommending any sofa for a small living room, in the order that saves you the most trouble.",
    ],
    sections: [
      {
        heading: "1. Measure the route, not just the room",
        paragraphs: [
          "Measure every doorway, hallway turn, stairwell and elevator between the street and the living room. A sofa travels on its side or at an angle, so what matters is the diagonal: a sofa that is too long for the hallway turn will not arrive, no matter how well it fits the wall.",
          "If your route is tight, look for sofas that ship in two or more boxes, with removable legs and backs. That single detail saves more deliveries than any other.",
        ],
      },
      {
        heading: "2. Seat depth vs. your height",
        paragraphs: [
          "Deep seats look luxurious in photos, but if your feet do not touch the floor, your lower back pays for it every evening. Shorter people are usually happier with a seat depth around 20–22 inches; taller people who like to curl up can go deeper. In a small room, a slimmer arm also buys you real seating width without adding overall length.",
        ],
      },
      {
        heading: "3. Bouclé, velvet or performance fabric?",
        paragraphs: [
          "Bouclé gives that soft, cozy, curved look that photographs beautifully, and its looped texture hides small marks well. Velvet reads elegant and is surprisingly forgiving with pet hair if you brush it weekly. With kids or a dog that owns the sofa, a tightly woven performance fabric in a mid-tone color is the honest choice — it hides crumbs, claws and life in general better than pale bouclé.",
        ],
        bullets: [
          "Pets on the sofa: tight weave, removable and washable covers if you can get them.",
          "Sunny room: lighter fabrics fade slower and show less dust.",
          "Small room: a light color visually opens the space; legs you can see under make the sofa float.",
        ],
      },
      {
        heading: "4. Frame, legs and cushions",
        paragraphs: [
          "Kiln-dried hardwood or quality plywood frames outlast soft pine and particleboard. Metal or solid wood legs screwed into the frame beat plastic legs glued on. For cushions, high-resilience foam wrapped in fiber keeps its shape far longer than soft foam alone — press a cushion in reviews and look for comments after six months of use, not just on delivery day.",
        ],
      },
      {
        heading: "5. Sofa beds: check the mechanism",
        paragraphs: [
          "A sofa bed only earns its place if the mechanism opens without dragging across the floor or hitting the wall behind. Leave the clearance the listing asks for, and prefer a real mattress over a thin pad if guests stay more than one night. In a studio apartment, a good sofa bed is still the smartest two-in-one piece you can buy.",
        ],
      },
    ],
    picksTitle: "Our top sofa picks for small living rooms",
    picks: [
      {
        badge: "Best framed bouclé",
        name: "Abbrevi Bouclé Sofa Couch (88.6-inch)",
        bestFor: "The cozy curved look with a real frame under it",
        keySpec: "88.6\"W × 34.2\"D × 36.2\"H · solid wood frame · high-resilience foam · bouclé sherpa · wood legs",
        why: "What it is made of: a solid wood frame (not foam-only like most bouclé sofas), high-resilience foam cushions, channel-tufted bouclé sherpa upholstery and wood legs. Strong points: the frame is what decides whether a sofa still looks straight in three years, and this one has it; the 36.2-inch back is the tallest in this guide, so your shoulders actually rest; the 23.6-inch seat depth suits most adults without swallowing shorter people. Worth it if you want the curved bouclé look as your main, everyday sofa.",
        watchOut: "Weak points: at 88.6 inches wide it is the biggest framed piece here — measure doors and hallway turns first. The seat cushion covers are not removable, so spills mean spot-cleaning the bouclé, and light beige shows pet hair and denim dye transfer. Assembly is required.",
        query: "Abbrevi boucle sofa couch 88 inch",
        link: "https://link.amazon/B0hidyyWY",
        pros: ["Solid wood frame", "Tall 36.2-inch back", "High-resilience foam"],
        cons: ["88.6-inch wide, measure doors", "Covers not removable"],
        colorNote: "Beige boucle: brightens the room and hides dust, but shows pet hair and dark denim marks.",
      },
      {
        badge: "Best statement sectional",
        name: "BBTJOINT Modern Curved Sectional Sofa (beige bouclé)",
        bestFor: "Open-plan living rooms that can take a sculptural centerpiece",
        keySpec: "124.8\"W × 64\"D × 28.1\"H · high-density fiber-wrapped foam · bouclé · plastic legs · 4 seats",
        why: "What it is made of: high-density foam wrapped in fiber (the fiber layer is what keeps cushions from feeling like a gym mat), beige bouclé upholstery rated at 50,000 rubs, and a low 17.1-inch seat height with a deep 28-inch seat. Strong points: real sectional scale for four people, the oval chaise is genuinely made for stretching out, and the deep seat is lounge territory. Worth it as the centerpiece of an open-plan room where the sofa is the room.",
        watchOut: "Weak points: this is NOT a small-room sofa — 124.8 inches wide and 64 inches deep needs a big wall and a clear delivery route. The legs are plastic, the back cushions are attached (not removable), and the low seat is harder to get up from for older knees. Confirm the chaise side before ordering.",
        query: "BBTJOINT modern curved sectional sofa beige boucle",
        link: "https://link.amazon/B0ghRKmJy",
        pros: ["Seats 4, deep 28-inch seat", "Fiber-wrapped foam", "Durable boucle fabric"],
        cons: ["124.8-inch, big rooms only", "Plastic legs", "Low 17.1-inch seat"],
        colorNote: "Beige boucle: warm and photogenic; the light tone needs care with spills and pets.",
      },
      {
        badge: "Best for narrow doors",
        name: "KEIKI 80-Inch Bouclé Curved Modular Boneless Sofa",
        bestFor: "Apartments, lofts and tight stairwells",
        keySpec: "79.5\"W × 47.6\"D × 25.1\"H · boneless high-density foam · white bouclé · 2 pillows · no assembly",
        why: "What it is made of: a boneless body of high-density foam in white bouclé, with two throw pillows and no rigid frame — it ships vacuum-sealed and expands in the room in 48–72 hours. Strong points: it passes doors and stairwells that kill normal sofa deliveries, zero assembly, and the low 25.1-inch profile keeps a small room feeling open. Worth it for renters, lofts and anyone who moves often.",
        watchOut: "Weak points: no frame means a soft, lounge-style sit with a low back — not the sofa for upright sitting or bad backs. The footprint is deep (47.6 inches), white bouclé is dry-clean only and unforgiving with pets and kids, and three adults sit snug, not comfortable.",
        query: "KEIKI 80 inch boucle curved boneless sofa",
        link: "https://link.amazon/B09ih3PsV",
        pros: ["No assembly", "Fits narrow doors", "Low profile"],
        cons: ["No frame, soft sit", "Dry-clean only", "Deep 47.6-inch footprint"],
        colorNote: "White boucle: the cleanest look and the hardest to keep clean. Skip with pets or kids.",
      },
      {
        badge: "Best compact",
        name: "Abbrevi Curved Loveseat Sofa (65-inch)",
        bestFor: "Studio apartments and bedroom corners",
        keySpec: "65\"W × 35.8\"D × 26.8\"H · 30D high-resilience foam · chenille · 3 pillows · anti-slip base",
        why: "What it is made of: integrated 30D high-resilience foam (30D is the density rating — firmer and longer-lasting than the soft foam in cheap floor sofas), soft chenille upholstery, an anti-slip bottom and three throw pillows. Strong points: a real curved silhouette at only 65 inches wide, a deep 25.2-inch seat for its size, no assembly and no hardware to loosen later. Worth it for studios, bedroom corners and first apartments.",
        watchOut: "Weak points: the back is low (26.8 inches total height) and the 16.5-inch seat height sits close to the floor — tall people and anyone with knee trouble will feel it. 30D foam starts firm, and boneless foam will soften over the years in a way a framed sofa does not.",
        query: "Abbrevi curved loveseat sofa 65 inch",
        link: "https://link.amazon/B07jz4A7b",
        pros: ["Only 65-inch wide", "30D foam", "3 pillows included"],
        cons: ["Low back and seat", "Boneless, softens over time"],
        colorNote: "Beige chenille: a forgiving color that hides crumbs better than white boucle.",
      },
    ],
    checklistTitle: "Sofa checklist before you click buy",
    checklist: [
      "Route measured: doors, hallway turns, stairs or elevator diagonal.",
      "Overall width leaves at least a few inches on each side of the wall.",
      "Seat depth matches the height of the people who will sit every day.",
      "Fabric chosen for your real life: pets, kids, sun, snacks.",
      "Legs removable and frame material stated in the listing.",
      "Return policy and delivery type (room of choice vs. curbside) confirmed.",
    ],
    shopTitle: "Check current sofas on Amazon",
    shopLinks: [
      { label: "Bouclé sofas for small living rooms", note: "Curved, cozy, Pinterest-favorite style", query: "boucle sofa small living room" },
      { label: "Sofa beds for guests", note: "Small-apartment friendly two-in-one pieces", query: "sofa bed small apartment" },
      { label: "Velvet loveseats", note: "Elegant seating that fits tight spaces", query: "velvet loveseat" },
      { label: "Modular sofas in boxes", note: "Ships in pieces — easier through narrow doors", query: "modular sofa in a box" },
    ],
    faqs: [
      {
        question: "What size sofa fits a small living room?",
        answer:
          "For most small living rooms, a sofa between 70 and 84 inches wide works well. Leave walking space on at least one side, and choose visible legs and slim arms to keep the room feeling open.",
      },
      {
        question: "Is bouclé hard to keep clean?",
        answer:
          "Bouclé's looped texture hides light marks, but crumbs and pet hair settle into the loops. A weekly vacuum with an upholstery brush keeps it looking fresh; for heavy pet use, a tight performance weave is easier.",
      },
      {
        question: "Should I buy a sofa bed for a studio?",
        answer:
          "Yes, if guests stay over or the bed is your everyday bed. Check that the mechanism opens fully without hitting the wall, and prefer a proper mattress over a thin fold-out pad for regular sleep.",
      },
    ],
  },
  {
    slug: "wardrobe-buying-guide",
    title: "Wardrobe Buying Guide: Doors, Mirrors, Drawers and What Breaks First",
    description:
      "A furniture fitter with 27 years of experience explains what to check before buying a wardrobe: hinges and drawer slides, mirror doors, hanging depth, MDF vs. particleboard, and assembly clearance.",
    eyebrow: "Bedroom guide",
    heroImage: BANNER_WARDROBES,
    quickAnswer:
      "The wardrobe that lasts is the one with real hardware: soft-close hinges, ball-bearing drawer slides and an anti-tip strap. For a full-length mirror plus drawers, start with the Garvee 70-inch below; for wide coats on adult hangers, the deeper IRONCK three-door is the safer pick.",
    intro: [
      "Wardrobes are the furniture I have assembled most in 27 years — and the one that generates the most callbacks when it is badly chosen. Doors that sag, drawers that jam, mirrors that crack because the panel behind them flexed. Almost all of it is predictable before you buy, if you know where to look.",
      "Here is what I check, in the order things usually fail.",
    ],
    sections: [
      {
        heading: "1. Hinges and drawer slides break first",
        paragraphs: [
          "The panels of a wardrobe rarely fail; the hardware does. Look for soft-close hinges with metal cups and adjustment screws, and drawer slides that are ball-bearing and full-extension, so the back of the drawer actually comes out where you can reach it. If the listing does not mention the hardware at all, assume it is the cheapest option and budget for replacements.",
        ],
      },
      {
        heading: "2. Mirror doors need a firm panel and a firm wall",
        paragraphs: [
          "A full-length mirror on a wardrobe door is wonderful in a small bedroom — it doubles the light and replaces a separate mirror. But the door must be rigid, and the wardrobe must be anchored to the wall with the anti-tip strap. A tall wardrobe with mirror doors that is not anchored is a safety problem, not a style choice. Never skip the strap, especially with kids in the house.",
        ],
      },
      {
        heading: "3. Hanging depth: the measurement everyone forgets",
        paragraphs: [
          "Clothes on hangers need about 22–24 inches of depth, or sleeves will press against the doors and crease. Many slim wardrobes are only 18–20 inches deep; they work for folded clothes and shelves, but hanging shirts will tell on them within a week. Check the internal depth in the listing, not just the outside dimensions.",
        ],
      },
      {
        heading: "4. MDF vs. particleboard on the sides",
        paragraphs: [
          "MDF holds screws better and resists the daily push and pull of doors; particleboard (often sold as engineered wood) is fine for shelves but weaker where hinges mount. The best value wardrobes mix both: stronger material on sides and doors, lighter panels inside. Whatever you buy, assemble it on a flat floor and square the frame before tightening everything — a wardrobe assembled out of square will fight its doors forever.",
        ],
      },
      {
        heading: "5. Leave room to assemble",
        paragraphs: [
          "A tall wardrobe is usually assembled lying down and then stood up. That means you need ceiling height greater than the diagonal of the wardrobe, plus floor space to work. In a low-ceiling room, choose a model designed to be built upright, or two shorter units side by side.",
        ],
        bullets: [
          "Ceiling height vs. wardrobe diagonal — check before ordering, not during assembly.",
          "Two-person job: panels are heavy and awkward; do not assemble a tall wardrobe alone.",
          "Anchor to the wall the same day, before loading clothes.",
        ],
      },
    ],
    picksTitle: "Our top wardrobe picks with mirrors",
    picks: [
      {
        badge: "Best overall",
        name: "Garvee 70-Inch Wardrobe Closet with Mirror (oak)",
        bestFor: "Full-length mirror, hanging space and drawers in one piece",
        keySpec: "70 in tall · 4 doors · mirror · 3 drawers · oak finish",
        why: "What it is made of: engineered wood panels with a mirror door, hanging rod and three drawers. Strong points: this is the layout most bedrooms actually need: hang on one side, fold in drawers, check your outfit in the door. At 47 inches wide it replaces a dresser and a mirror without eating the wall.",
        watchOut: "Weak points: Anchor it to the wall the day it is assembled — mirror doors make tall wardrobes top-heavy.",
        query: "Garvee 70 inch wardrobe mirror drawers",
        link: "https://link.amazon/B0h4PoT0z",
        pros: ["Mirror door, 3 drawers", "Hang + fold in one piece", "Oak finish hides dust"],
        cons: ["Anchor to wall, top-heavy", "Assembly takes time"],
        colorNote: "Oak: warm, hides dust and fingerprints better than white; pairs with beige bedding.",
      },
      {
        badge: "Best sliding doors",
        name: "IRONCK 71-Inch Wardrobe with Sliding Barn Doors (walnut)",
        bestFor: "Tight walkways where hinged doors fight the bed",
        keySpec: "71 in tall · sliding barn doors · 4 drawers · hanging rod and shelves",
        why: "What it is made of: engineered wood in a walnut finish with sliding barn-door hardware, hanging rod, shelves and four drawers. Strong points: sliding barn doors need no swing clearance, which is the whole game in a small bedroom. Four drawers plus hanging space means it replaces a dresser too, and the walnut finish warms up white walls.",
        watchOut: "Weak points: Walnut finish is a statement; make sure it works with your bedroom tones.",
        query: "IRONCK wardrobe sliding barn doors walnut",
        link: "https://link.amazon/B0coef5An",
        pros: ["Sliding doors, no swing space", "4 drawers + hanging rod", "Walnut warms white walls"],
        cons: ["Dark finish shows dust", "Check barn-door track alignment"],
        colorNote: "Walnut: rich and forgiving with scratches, but darkens a small room; best with light walls.",
      },
      {
        badge: "Best with LED mirror",
        name: "PAKASEPT 3-Door Wardrobe with Mirror and LED Lights",
        bestFor: "Dressing in the dark without waking anyone",
        keySpec: "3 doors · mirror · LED lights · hanging rod and drawers",
        why: "What it is made of: engineered wood, three doors, a full mirror with built-in LED lighting, hanging rod and drawers. Strong points: the built-in LED mirror turns the wardrobe into a dressing station — genuinely useful at 6 a.m. Three doors split hanging, shelves and drawers so everything has a zone.",
        watchOut: "Weak points: Check how the LED is powered on the listing and plan the outlet or battery routine before assembly.",
        query: "PAKASEPT 3 door wardrobe mirror LED",
        link: "https://link.amazon/B02aKrfI3",
        pros: ["LED mirror dressing station", "3 zones: hang, shelves, drawers"],
        cons: ["LED power source to plan", "Mirror needs anti-tip anchor"],
        colorNote: "Light finish with mirror: makes the bedroom feel bigger; mirror shows fingerprints daily.",
      },
      {
        badge: "Best narrow pick",
        name: "RIETERN Metal Armoire with Mirror",
        bestFor: "Narrow walls, guest rooms and rentals",
        keySpec: "31.5 in wide · steel build · 2 drawers · integrated mirror",
        why: "What it is made of: a steel frame and panels with an integrated mirror and two drawers. Strong points: steel does not swell, sag or mind humidity, and 31.5 inches fits walls nothing else will. A practical pick for a second bedroom or a rental you cannot drill into.",
        watchOut: "Weak points: Listings for this model show conflicting heights — confirm the exact dimensions on the product page before ordering.",
        query: "RIETERN metal armoire mirror wardrobe",
        link: "https://link.amazon/B04F7SqSL",
        pros: ["Steel, no swelling or sagging", "Only 31.5-inch wide", "Good for rentals"],
        cons: ["Narrow hanging space", "Confirm exact height on listing"],
        colorNote: "White metal: clean and bright, shows scuffs; touch-up paint fixes most marks.",
      },
    ],
    checklistTitle: "Wardrobe checklist before you click buy",
    checklist: [
      "Internal hanging depth at least 22 inches if you hang clothes.",
      "Soft-close hinges and ball-bearing, full-extension drawer slides mentioned.",
      "Mirror doors on rigid panels, anti-tip strap included.",
      "Ceiling height clears the wardrobe diagonal, or it builds upright.",
      "Material of sides and doors stated (MDF preferred where hinges mount).",
      "Delivery type confirmed — wardrobe boxes are long and heavy.",
    ],
    shopTitle: "Check current wardrobes on Amazon",
    shopLinks: [
      { label: "Wardrobes with mirror doors", note: "Full-length mirror, small-bedroom friendly", query: "wardrobe with mirror doors" },
      { label: "Large wardrobes with drawers", note: "Hanging space plus drawer storage", query: "large wardrobe with drawers" },
      { label: "Closet wardrobes with shelves", note: "Open or closed storage for walk-in style", query: "closet wardrobe with shelves" },
      { label: "White wardrobes", note: "Bright, cozy bedroom look", query: "white wardrobe armoire" },
    ],
    faqs: [
      {
        question: "How deep should a wardrobe be for hanging clothes?",
        answer:
          "About 22 to 24 inches of internal depth. Shallower wardrobes crease sleeves against the doors; they are better used for folded clothes and shelves.",
      },
      {
        question: "Are mirror wardrobe doors safe?",
        answer:
          "Yes, when the door panel is rigid and the wardrobe is anchored to the wall with an anti-tip strap. The anchoring is not optional on tall wardrobes, with or without mirrors.",
      },
      {
        question: "MDF or particleboard wardrobe — which lasts longer?",
        answer:
          "MDF holds hinge screws better and handles daily door movement longer. Particleboard is acceptable for shelves and internal dividers. A mix of both is usually the best value.",
      },
    ],
  },
  {
    slug: "kitchen-cabinets-and-islands-guide",
    title: "Kitchen Cabinets and Islands: Sizes, Countertops and Assembly Tips",
    description:
      "Planning kitchen cabinets or an island? A fitter with 27 years of experience covers water and gas points, cooktop vs. oven bases, island circulation space, soft-close hardware and countertop choices.",
    eyebrow: "Kitchen guide",
    heroImage: BANNER_KITCHENS,
    quickAnswer:
      "Tape the island footprint on your floor before anything else: you need 36–42 inches of clearance around it. If the tape test passes and you want a breakfast bar with serious storage, start with the homary 72-inch island below; if space is tight, the 55-inch ONBRILL gives you seating and storage without strangling the kitchen.",
    intro: [
      "Kitchen furniture is where a centimeter of planning saves a weekend of regret. Cabinets that block a water point, an island that leaves no room to open the oven, a cooktop base ordered for the wrong appliance — I have seen all of it, usually after the boxes were already open.",
      "This guide covers the checks that matter before you order kitchen cabinets or an island online.",
    ],
    sections: [
      {
        heading: "1. Find your water, gas and power points first",
        paragraphs: [
          "Before choosing modules, mark where the sink plumbing, gas line and outlets sit on the wall. The sink base must land on the plumbing, the cooktop base on the gas or the dedicated outlet, and tall units should not cover sockets you need for small appliances. Photograph the wall with measurements — it is the best planning tool there is.",
        ],
      },
      {
        heading: "2. Cooktop base vs. oven base are different pieces",
        paragraphs: [
          "A cooktop sits in a countertop cutout over a cabinet; a built-in oven needs a tall or under-counter housing with ventilation clearances. Ordering one for the other is the most common kitchen mistake I see. Check the appliance dimensions first, then choose the base that matches, including the cutout size in the countertop.",
        ],
      },
      {
        heading: "3. An island needs circulation on both sides",
        paragraphs: [
          "An island looks great in a big kitchen and strangles a small one. You need comfortable walking and working space around it — roughly 36–42 inches between the island and the counters or walls, more where oven and dishwasher doors open. Tape the island footprint on the floor and live with it for a day before ordering. If the tape makes the kitchen feel tight, a rolling cart gives you most of the benefit with none of the commitment.",
        ],
        bullets: [
          "Tape the footprint on the floor and open every appliance door against it.",
          "Storage islands beat decorative ones: drawers and cabinets earn their floor space.",
          "Countertop overhang on one side turns the island into breakfast seating.",
        ],
      },
      {
        heading: "4. Soft-close hardware is worth it in a kitchen",
        paragraphs: [
          "Kitchen doors and drawers cycle dozens of times a day. Soft-close hinges and drawer slides are the difference between a kitchen that feels solid in year five and one that slams and sags. In a kitchen, hardware quality matters more than door style — spend there first.",
        ],
      },
      {
        heading: "5. Countertops: what the listing does not show",
        paragraphs: [
          "Laminate countertops are honest value if the edges are sealed; water creeping into an unsealed cutout around the sink is what kills them. Butcher block is warm and repairable but needs oiling. Whatever you choose, seal every cut edge, especially around the sink and cooktop, during assembly — it takes ten minutes and adds years.",
        ],
      },
    ],
    picksTitle: "Our top kitchen island picks",
    picks: [
      {
        badge: "Best overall",
        name: "homary 72-Inch White Kitchen Island",
        bestFor: "Breakfast bar plus serious storage in a larger kitchen",
        keySpec: "70.9 x 35.4 in top · sintered stone worktop · 3 drawers · 5 adjustable shelves",
        why: "What it is made of: a sintered stone worktop over engineered-wood cabinets with three drawers and five adjustable shelves. Strong points: a stone-look top you can actually prep on, deep drawers for utensils and adjustable shelves for pots and pantry goods. This is the island that replaces a counter run, not just decorates the middle of the room.",
        watchOut: "Weak points: It is heavy furniture — plan two adults or professional assembly, and run the tape test first.",
        query: "homary 72 inch white kitchen island seating",
        link: "https://link.amazon/B0dSh1PeX",
        pros: ["Sintered stone top, real prep surface", "3 drawers, 5 adjustable shelves", "Replaces a counter run"],
        cons: ["Heavy, two-person assembly", "Needs big kitchen footprint"],
        colorNote: "White with stone top: bright and timeless; white cabinets show scuffs near the floor.",
      },
      {
        badge: "Best enclosed storage",
        name: "Tribesigns 71-Inch Island with Four Doors",
        bestFor: "Hiding everything behind doors, seating for two",
        keySpec: "70.87 in top · 4 fluted doors · 4 interior shelves · 2 full-extension drawers",
        why: "What it is made of: engineered wood with four fluted doors, interior shelves and two full-extension drawers under a marble-look top. Strong points: full-extension drawers are the detail I always look for: the back of the drawer comes to you. Four doors keep the kitchen looking calm even when the storage is full.",
        watchOut: "Weak points: Seating is for two — if four people eat at the island daily, size up.",
        query: "Tribesigns 71 inch kitchen island four doors",
        link: "https://link.amazon/B0dEFGnjf",
        pros: ["Full-extension drawers", "4 doors hide clutter", "Fluted front, calm look"],
        cons: ["Seats 2, not 4", "Long assembly with many panels"],
        colorNote: "White fluted: hides fingerprints in the grooves better than flat white; dust settles in grooves.",
      },
      {
        badge: "Best for smaller kitchens",
        name: "ONBRILL 60-Inch Rolling Kitchen Island (white and brown)",
        bestFor: "Small kitchens that need power, storage and a trash cabinet",
        keySpec: "60 in class · drop leaf · power outlet · trash can storage · on wheels",
        why: "What it is made of: engineered wood on locking caster wheels, a drop-leaf top, built-in power and a trash-can cabinet. Strong points: wheels, a drop leaf and built-in power make this the flexible one: roll it out for prep, fold the leaf for a quick meal, hide the trash can inside. A bestseller in its class for a reason.",
        watchOut: "Weak points: Lock the wheels before leaning on the drop leaf, and confirm your trash can size fits the cabinet.",
        query: "ONBRILL 60 inch rolling kitchen island power outlet",
        link: "https://link.amazon/B02eyhQae",
        pros: ["Wheels + drop leaf", "Built-in power outlet", "Hidden trash cabinet"],
        cons: ["Lock wheels before leaning", "Check trash can size"],
        colorNote: "White and brown: the brown top hides crumbs and coffee rings better than all-white.",
      },
      {
        badge: "Best with power",
        name: "LIKIMIO 59-Inch Kitchen Island (blue)",
        bestFor: "Coffee stations and small appliances on the island",
        keySpec: "59 in long · faux marble top · power outlet with USB · trash cabinet · on wheels",
        why: "What it is made of: engineered wood in blue with a faux-marble top, power outlet with USB, trash cabinet and caster wheels. Strong points: built-in power turns an island into a working coffee or baking station without cords across the floor, and the blue cabinet with a marble-look top is the color pop white kitchens keep pinning. Wheels and a hidden trash cabinet make it easy to live with.",
        watchOut: "Weak points: Confirm the cord reaches a wall outlet without crossing a walkway.",
        query: "LIKIMIO 59 inch kitchen island outlet",
        link: "https://link.amazon/B0hw7eXMu",
        pros: ["Power + USB built in", "Wheels, trash cabinet", "Color pop for white kitchens"],
        cons: ["Cord must reach outlet", "Blue is a commitment"],
        colorNote: "Blue with marble-look top: the statement color; works with white/gray kitchens, fights warm wood.",
      },
    ],
    checklistTitle: "Kitchen checklist before you click buy",
    checklist: [
      "Water, gas and outlet positions marked and photographed with measurements.",
      "Appliance dimensions confirmed; cooktop base vs. oven housing matched.",
      "Island footprint taped on the floor; appliance doors open clear of it.",
      "Soft-close hinges and drawer slides specified.",
      "Countertop cutouts and edge sealing planned for sink and cooktop.",
      "Delivery and assembly plan: kitchen boxes are many, heavy and fragile.",
    ],
    shopTitle: "Check current kitchen furniture on Amazon",
    shopLinks: [
      { label: "Kitchen islands with storage", note: "Counter space, drawers and cabinets in one", query: "kitchen island with storage" },
      { label: "White kitchen cabinets", note: "Bright, cozy, easy to match", query: "white kitchen cabinets" },
      { label: "Pantry cabinets", note: "Tall storage for small kitchens", query: "pantry cabinet kitchen storage" },
      { label: "Rolling kitchen carts", note: "Island benefits without the commitment", query: "rolling kitchen cart island" },
    ],
    faqs: [
      {
        question: "How much space do I need around a kitchen island?",
        answer:
          "Aim for 36 to 42 inches between the island and counters or walls, and more where oven or dishwasher doors swing open. Tape the footprint on the floor first to test it in real life.",
      },
      {
        question: "Is soft-close hardware worth paying more for?",
        answer:
          "In a kitchen, yes. Doors and drawers cycle constantly, and soft-close hinges and slides keep the kitchen feeling solid for years instead of slamming and sagging.",
      },
      {
        question: "What kills laminate countertops fastest?",
        answer:
          "Water entering unsealed cut edges around the sink. Seal every cut edge during assembly and wipe standing water off seams, and a laminate top lasts far longer.",
      },
    ],
  },
  {
    slug: "best-upholstered-bed-frames-with-storage",
    title: "Best Upholstered Bed Frames with Storage: A Fitter's Guide to Bouclé Beds",
    description:
      "Bouclé and chenille upholstered bed frames with drawers, picked by a fitter with 27 years of experience: slat spacing, squeaks, headboard height and the storage that actually gets used.",
    eyebrow: "Bedroom furniture",
    heroImage: BANNER_BEDS,
    quickAnswer:
      "Want the cozy bouclé look without the squeaks? Pick a platform frame with closely spaced wood slats, a headboard tall enough to lean on, and drawers on smooth runners. Our top pick below adds four pull-out drawers under a cream bouclé frame; the statement option is a 54-inch wingback headboard in ivory.",
    intro: [
      "Upholstered beds are the piece I get asked about most after wardrobes, and for good reason: the headboard is what you see, but the slats and the frame are what you feel at 3 a.m. After 27 years of assembling beds in people's homes, I can tell within a minute of opening the box whether a frame will stay quiet or start creaking by Christmas.",
      "The good news is that the current bouclé and chenille frames are much better built than the flimsy upholstered beds of a decade ago. The checks below are the ones that separate a bed that feels like a hotel from one that feels like a trampoline.",
    ],
    sections: [
      {
        heading: "1. Slats decide how your mattress feels",
        paragraphs: [
          "A platform bed replaces the box spring, so the slats carry the mattress. Look for wood slats spaced no more than about 3 inches apart, screwed or strapped to the frame so they cannot shift. Wide gaps let foam mattresses sag between slats, and that sag is what people blame on the mattress.",
        ],
        bullets: [
          "Wood slats over thin metal tubes for quiet, even support.",
          "Center support legs on queen and king sizes — non-negotiable.",
          "Slats fixed in place, not loose boards that wander.",
        ],
      },
      {
        heading: "2. Storage drawers: runners make or break them",
        paragraphs: [
          "Under-bed drawers are only useful if they open fully and close without a fight. Drawers on wheels or smooth runners get used daily; drawers that drag on carpet become sealed tombs. Four smaller drawers beat two huge ones for organizing bedding, and a footboard drawer is the easiest to reach in a tight room.",
        ],
      },
      {
        heading: "3. Headboard height and fabric",
        paragraphs: [
          "If you read or watch TV in bed, a headboard around 44 to 54 inches tall supports your back properly; low platform headboards look sleek but disappear behind pillows. Bouclé hides wear and pet hair better than flat weaves, and light cream or ivory fabrics brighten a bedroom — just keep a lint roller nearby and check that covers can be vacuumed.",
        ],
      },
      {
        heading: "4. The squeak test I do on every assembly",
        paragraphs: [
          "Squeaks come from wood rubbing on wood or loose bolts. During assembly, tighten every bolt in a cross pattern, re-check after the first week, and add felt pads anywhere the frame touches the wall. A frame with rounded, padded corners also saves shins in small bedrooms — a detail you appreciate every single night.",
        ],
      },
    ],
    picksTitle: "Our top upholstered bed picks",
    picks: [
      {
        badge: "Best overall",
        name: "VELOCAVA Queen Bouclé Storage Bed (cream white)",
        bestFor: "Cozy look plus real storage in a primary bedroom",
        keySpec: "Queen · curved bouclé headboard · 4 pull-out drawers · wood slats",
        why: "What it is made of: a boucle-upholstered frame and curved headboard over wood slats, with four pull-out drawers. Strong points: four drawers under a cream bouclé frame is the combination most bedrooms need: bedding and off-season clothes disappear, and the curved padded headboard is made for leaning back with a book.",
        watchOut: "Weak points: Drawers need clearance on both sides — measure nightstand space before ordering.",
        query: "VELOCAVA queen boucle storage bed frame drawers",
        link: "https://link.amazon/B04LvyeZY",
        pros: ["4 storage drawers", "Curved padded headboard", "Wood slats, no box spring"],
        cons: ["Drawers need side clearance", "Cream boucle shows marks"],
        colorNote: "Cream boucle: cozy and bright; keep dark denim and pets off the headboard.",
      },
      {
        badge: "Best statement headboard",
        name: "54-Inch Wingback Bouclé Bed (ivory, king)",
        bestFor: "A tall, hotel-style headboard as the room's focal point",
        keySpec: "54 in wingback headboard · ivory bouclé · walnut oak legs · wood slats",
        why: "What it is made of: ivory boucle upholstery over a tall wingback frame, wood slats and solid wood legs in a walnut-oak finish. Strong points: height is luxury you can see from the doorway. The wingback shape wraps the pillows, the ivory bouclé keeps it light, and solid wood legs ground the whole piece.",
        watchOut: "Weak points: Check ceiling and stairwell clearance for the tall headboard box.",
        query: "54 inch tall wingback boucle bed frame ivory",
        link: "https://link.amazon/B0bajoRXM",
        pros: ["54-inch statement headboard", "Wingback wraps pillows", "Solid wood legs"],
        cons: ["Tall box, check stairs", "No storage drawers"],
        colorNote: "Ivory boucle: hotel look, lightens the room; ivory shows makeup and hair oil over time.",
      },
      {
        badge: "Best color pop",
        name: "BarnFurin Queen Cloud Bouclé Bed (blue)",
        bestFor: "Soft rounded corners and a calm blue focal point",
        keySpec: "Queen · cloud bouclé headboard · rounded corners · wood slats",
        why: "What it is made of: blue boucle upholstery over a low rounded frame with wood slats. Strong points: the low, rounded cloud silhouette is forgiving in small rooms — no sharp corners to catch — and the blue bouclé photographs beautifully against white bedding.",
        watchOut: "Weak points: No drawers on this one; pair it with under-bed boxes if storage matters.",
        query: "BarnFurin queen boucle bed frame rounded corners",
        link: "https://link.amazon/B0bxa03Pw",
        pros: ["Rounded corners, kid-friendly", "Low cloud silhouette", "Wood slats"],
        cons: ["No drawers", "Blue bedding matching needed"],
        colorNote: "Blue boucle: hides everyday marks better than cream and photographs beautifully with white bedding.",
      },
      {
        badge: "Best with headboard shelf",
        name: "Garvee Queen Chenille Bed with Headboard Shelf (black and beige)",
        bestFor: "Phone, book and glasses within reach in a tight room",
        keySpec: "Queen · chenille upholstery · recessed headboard shelf · rounded corners",
        why: "What it is made of: chenille upholstery in black and beige, a recessed headboard shelf and rounded corners over wood slats. Strong points: the recessed headboard shelf replaces a nightstand in tight rooms, and chenille is soft, warm and hides everyday wear better than flat fabric.",
        watchOut: "Weak points: Confirm the queen size is selected on the listing before checkout.",
        query: "Garvee queen chenille bed frame headboard shelf",
        link: "https://link.amazon/B04PMY1v0",
        pros: ["Headboard shelf replaces nightstand", "Chenille hides wear", "Rounded corners"],
        cons: ["No drawers", "Confirm queen size selected"],
        colorNote: "Black and beige chenille: the dark frame hides scuffs; beige panel keeps it from feeling heavy.",
      },
    ],
    checklistTitle: "Bed checklist before you click buy",
    checklist: [
      "Mattress size confirmed against the frame (queen vs. king vs. full).",
      "Room measured with drawers fully open on both sides.",
      "Slat spacing and center support legs confirmed in the listing.",
      "Headboard height checked against windows, outlets and wall art.",
      "Box dimensions checked against stairs, hallway turns and doorways.",
      "Felt pads and a hex key set ready for the first-week re-tighten.",
    ],
    shopTitle: "Browse bedroom furniture on Amazon",
    shopLinks: [
      { label: "Bouclé bed frames", note: "The cozy curved look, queen and king", query: "boucle upholstered bed frame" },
      { label: "Storage bed frames", note: "Drawers under the bed for bedding and clothes", query: "upholstered storage bed frame drawers" },
      { label: "Wardrobes with mirror doors", note: "Pair the bed with storage that reflects light", query: "wardrobe with mirror doors" },
    ],
    faqs: [
      {
        question: "Do I need a box spring with a platform bed?",
        answer:
          "No. Closely spaced slats support the mattress directly. Adding a box spring on a platform frame raises the bed too high and can void the mattress warranty.",
      },
      {
        question: "Why does my upholstered bed squeak?",
        answer:
          "Almost always loose bolts or slats shifting. Tighten every bolt in a cross pattern, fix the slats in place, and add felt pads where the frame meets the wall.",
      },
      {
        question: "Is bouclé hard to keep clean?",
        answer:
          "It hides lint and pet hair better than flat weaves. Vacuum with an upholstery brush weekly and blot spills immediately instead of rubbing.",
      },
    ],
  },
  {
    slug: "best-fluted-tv-stands-media-consoles",
    title: "Best Fluted TV Stands and Media Consoles: Sizes, Doors and Cable Sense",
    description:
      "Fluted wood TV stands for 65 to 80 inch TVs, picked by a fitter with 27 years of experience: correct width, door types, ventilation for consoles and hiding cables properly.",
    eyebrow: "Living room furniture",
    heroImage: BANNER_TV_STANDS,
    quickAnswer:
      "For a 65 to 80 inch TV, choose a console at least a few inches wider than the screen — 70 inches is the sweet spot — with fluted doors that hide clutter and open or ventilated space for anything that gets warm. Our picks below cover natural oak, walnut and a marble-top statement piece.",
    intro: [
      "The fluted TV stand is the living room piece of the moment, and I understand why: the vertical grooves add texture without visual noise, and the doors hide the tangle every media setup creates. I have assembled more TV consoles than I can count, and the difference between a good one and a frustrating one is rarely the style — it is width, doors and cables.",
      "Here is how I check a media console before recommending it, plus the four I would put under my own TV.",
    ],
    sections: [
      {
        heading: "1. Width first: the console should outsize the screen",
        paragraphs: [
          "A TV that overhangs its stand looks wrong and feels unstable. As a rule, the console should be at least 4 to 6 inches wider than the TV's actual width (not the diagonal on the box). A 70-inch console suits most 65 and 75 inch TVs and still balances an 80 inch screen in a larger room.",
        ],
        bullets: [
          "Measure the TV's real width, feet included, not the diagonal.",
          "Leave breathing room on both sides for speakers or decor.",
          "Check the top's weight limit if the TV sits on the console.",
        ],
      },
      {
        heading: "2. Doors: sliding, hinged or open",
        paragraphs: [
          "Sliding fluted doors are my favorite for media consoles: no swing clearance needed, and you can hide one side while the other stays open for a console or receiver. Hinged doors give full access to shelves but need room to open. Anything that generates heat — game consoles, receivers, streaming boxes — needs ventilation, so keep at least one open or slatted section.",
        ],
      },
      {
        heading: "3. Cables are part of the furniture",
        paragraphs: [
          "Look for cable cutouts in the back panel and enough depth for plugs behind devices. A console 15 to 16 inches deep fits most equipment with cables bent gently; shallower pieces force sharp bends that kill HDMI ports. Plan the power strip location before assembly, not after.",
        ],
      },
      {
        heading: "4. Finish and assembly honesty",
        paragraphs: [
          "Natural oak and light wood finishes brighten a room and hide dust; walnut reads richer and pairs with darker sofas. During assembly, do not overtighten cam locks in engineered wood — snug is enough — and level the console before loading it, or doors will never align.",
        ],
      },
    ],
    picksTitle: "Our top fluted TV stand picks",
    picks: [
      {
        badge: "Best overall",
        name: "OKD 70-Inch Fluted TV Stand (natural oak)",
        bestFor: "Most living rooms with a 65 to 75 inch TV",
        keySpec: "70 in wide · 4 fluted doors · rounded corners · adjustable shelves",
        why: "What it is made of: engineered wood with a fluted natural-oak front, four doors, adjustable shelves and rounded corners. Strong points: four doors of hidden storage, sculptural fluting and softened corners that are kind to shins and kids. Natural oak goes with almost every sofa color.",
        watchOut: "Weak points: Level it carefully on assembly or the four doors will not line up.",
        query: "OKD 70 inch fluted TV stand natural oak",
        link: "https://link.amazon/B05su3TlW",
        pros: ["4 doors, hidden storage", "Rounded corners", "Adjustable shelves"],
        cons: ["Level carefully or doors misalign", "70-inch needs wall space"],
        colorNote: "Natural oak: goes with almost every sofa color and hides dust between cleanings.",
      },
      {
        badge: "Best sliding doors",
        name: "VASAGLE 70-Inch TV Stand (walnut)",
        bestFor: "Hiding clutter while keeping devices reachable",
        keySpec: "70 in wide · fluted sliding doors · open center shelves · wood legs",
        why: "What it is made of: engineered wood in walnut with fluted sliding doors, open center shelves and wood legs. Strong points: sliding doors plus open center shelves is the most livable layout: consoles breathe in the middle, everything else disappears behind walnut fluting.",
        watchOut: "Weak points: Sliding doors cover half the front at a time — plan what lives where.",
        query: "VASAGLE 70 inch TV stand fluted sliding doors walnut",
        link: "https://link.amazon/B0elbCf91",
        pros: ["Sliding doors save space", "Open center for consoles", "Wood legs"],
        cons: ["Half the front covered at a time", "Walnut shows dust"],
        colorNote: "Walnut: warm depth against white walls; dust shows sooner than on oak.",
      },
      {
        badge: "Best statement piece",
        name: "OKD 70-Inch Fluted TV Stand with Marble Top (dark walnut)",
        bestFor: "A richer, moodier media wall",
        keySpec: "70 in wide · faux marble top · curved fluted front · storage cabinets",
        why: "What it is made of: engineered wood in dark walnut with a curved fluted front, faux-marble top and storage cabinets. Strong points: the marble-look top lifts the whole wall, and dark walnut fluting gives the room the depth that flat black consoles never do.",
        watchOut: "Weak points: Dark finishes show dust sooner — a microfiber cloth lives nearby.",
        query: "OKD 70 inch fluted TV stand faux marble top walnut",
        link: "https://link.amazon/B0ghyjld1",
        pros: ["Marble-look top lifts the wall", "Curved fluted front", "Hidden cabinets"],
        cons: ["Dark finish, dust shows", "Faux marble, use coasters"],
        colorNote: "Dark walnut with marble top: premium contrast; best with light sofa and rug.",
      },
      {
        badge: "Best rounded profile",
        name: "T4TREAM 70-Inch Fluted TV Stand (natural oak)",
        bestFor: "Soft modern rooms and TVs up to 75 inches",
        keySpec: "70 in wide · rounded corners · fluted doors · adjustable shelves",
        why: "What it is made of: engineered wood in natural oak with fluted doors, rounded corners and adjustable shelves. Strong points: rounded edges and warm oak make this the friendliest console of the four, with adjustable shelves that actually fit soundbars and consoles.",
        watchOut: "Weak points: Align screws patiently during assembly; do not force the veneer.",
        query: "T4TREAM 70 inch fluted TV stand natural oak",
        link: "https://link.amazon/B0dVcQOQ7",
        pros: ["Rounded corners", "Fluted oak front", "Cable-friendly storage"],
        cons: ["Check TV width vs 70-inch", "Level on assembly"],
        colorNote: "Natural oak: the safest color match for boucle sofas and light floors.",
      },
    ],
    checklistTitle: "TV stand checklist before you click buy",
    checklist: [
      "TV real width measured, feet included; console at least 4-6 in wider.",
      "Device list measured: console, receiver, soundbar heights and depths.",
      "Ventilation planned for anything that gets warm.",
      "Cable cutouts and power strip location confirmed.",
      "Wall studs located if the TV will be wall-mounted above.",
      "Floor leveled or shims ready so doors align.",
    ],
    shopTitle: "Browse living room furniture on Amazon",
    shopLinks: [
      { label: "Fluted TV stands", note: "70 inch consoles in oak and walnut", query: "fluted TV stand 70 inch" },
      { label: "Bouclé sofas", note: "Pair the console with a cozy curved sofa", query: "boucle sofa" },
      { label: "Media consoles with fireplace", note: "Warmth and storage in one piece", query: "TV stand with electric fireplace" },
    ],
    faqs: [
      {
        question: "What size TV stand do I need for a 75 inch TV?",
        answer:
          "A 75 inch TV is about 66 inches wide, so a 70 inch console is the minimum for a balanced look, and 78-80 inches is even better in a large room.",
      },
      {
        question: "Can I put a game console inside a closed cabinet?",
        answer:
          "Only with ventilation. Consoles and receivers need airflow; keep them in an open section or behind slatted doors, never sealed in.",
      },
      {
        question: "Why do my console doors not align?",
        answer:
          "Usually the floor or the assembly. Level the console first, then adjust hinges; overtightened cam locks in engineered wood also pull panels out of square.",
      },
    ],
  },
  {
    slug: "about",
    title: "About Cozy Home Furniture Finds",
    description: "Furniture buying advice from Francisco Carlos Santana, a Brazilian furniture assembly specialist with 27 years of hands-on experience, curating furniture for US buyers on Amazon.com.",
    eyebrow: "About us",
    heroImage: BANNER_EN_HOME,
    quickAnswer: "Cozy Home Furniture Finds is an international furniture curation for buyers in the United States. Every guide is written from 27 years of hands-on furniture assembly experience: what fits, what breaks, and what is worth paying more for.",
    intro: [
      "I am Francisco Carlos Santana, a furniture specialist from Brazil. For 27 years I assembled furniture in people's homes — wardrobes, kitchens, sofas, beds and everything between. I no longer assemble personally; today I curate furniture internationally and teach buyers what to check before ordering.",
      "The products we recommend are sold and delivered by Amazon.com or its sellers to buyers in the United States. We are not Amazon, and we do not control prices, stock, delivery, warranty or returns.",
    ],
    sections: [
      { heading: "How we choose what to recommend", paragraphs: ["We compare manufacturer specifications, product listings and customer feedback against what assembly experience says actually matters: frame material, hardware quality, dimensions that fit real doors and rooms, and the parts that usually fail first. Products with a pattern of frequent returns are left out."] },
      { heading: "What we do not do", paragraphs: ["We do not physically test every product, and we never claim we did. We do not invent prices, ratings or specifications. Always confirm current dimensions, price, availability, delivery details and return policies on Amazon before purchasing."] },
    ],
    checklistTitle: "Before you buy anything we link",
    checklist: ["Measure your doorways, hallway turns and the wall where the piece will live.", "Confirm dimensions, price and delivery type on the Amazon product page.", "Check whether assembly is included or the piece arrives flat-packed.", "Read the most recent customer reviews, not only the average rating."],
    shopTitle: "Start with our guides",
    shopLinks: [{ label: "Sofas for small living rooms", note: "Curved boucle picks that fit real doors", query: "boucle sofa small living room" }],
    faqs: [{ question: "Who writes Cozy Home Furniture Finds?", answer: "Francisco Carlos Santana, a Brazilian furniture assembly specialist with 27 years of hands-on experience, curating furniture internationally for US buyers." }],
  },
  {
    slug: "affiliate-disclosure",
    title: "Affiliate Disclosure",
    description: "How Cozy Home Furniture Finds earns money: as an Amazon Associate we earn from qualifying purchases, at no additional cost to you.",
    eyebrow: "Transparency",
    heroImage: BANNER_EN_HOME,
    quickAnswer: "As an Amazon Associate I earn from qualifying purchases. This means we may earn a commission when you buy through our links, at no additional cost to you.",
    intro: ["Cozy Home Furniture Finds participates in the Amazon Associates Program, an affiliate advertising program designed to provide a means for sites to earn advertising fees by advertising and linking to Amazon.com."],
    sections: [
      { heading: "What this means for you", paragraphs: ["Prices are set by Amazon and its sellers and can change at any time. We do not print fixed prices in our guides for that reason; the button on each product shows today's price on Amazon. Our commission never changes what you pay."] },
      { heading: "Editorial independence", paragraphs: ["A commission does not buy a recommendation. Products are chosen for fit, materials, hardware and return history first. If a product has a real drawback, the guide says so."] },
    ],
    checklistTitle: "Good to know",
    checklist: ["We are not Amazon and do not handle orders, delivery, warranty or returns.", "Confirm price, dimensions and delivery details on Amazon before purchasing."],
    shopTitle: "Browse our guides",
    shopLinks: [{ label: "Wardrobes with mirror doors", note: "Bedroom storage that earns its wall", query: "wardrobe with mirror doors" }],
    faqs: [{ question: "Do affiliate links cost me more?", answer: "No. The price you pay on Amazon is the same whether you use our link or not." }],
  },
  {
    slug: "editorial-policy",
    title: "Editorial Policy",
    description: "How Cozy Home Furniture Finds researches, writes and updates furniture guides: specifications, customer feedback and 27 years of assembly experience, without invented tests or prices.",
    eyebrow: "How we work",
    heroImage: BANNER_EN_HOME,
    quickAnswer: "Editorial note: we do not physically test every product. Our comparisons are based on manufacturer specifications, product listings, customer feedback and practical furniture-assembly experience.",
    intro: ["Every guide starts from the same question a fitter asks in your home: will it fit, what is it made of, what breaks first, and is it worth the money?"],
    sections: [
      { heading: "Sources", paragraphs: ["Manufacturer specifications, Amazon product listings, customer reviews and questions, and 27 years of assembling flat-pack and upholstered furniture. Dimensions and materials quoted in guides come from the listing at the time of writing."] },
      { heading: "Updates and corrections", paragraphs: ["Guides are reviewed when products change, links break or return patterns appear. If we get something wrong, we correct it and note the change. Prices are never printed as fixed, because Amazon prices change daily."] },
    ],
    checklistTitle: "Our rules",
    checklist: ["No invented tests, ratings, prices or specifications.", "Every product gets at least one real drawback.", "Products frequently returned by buyers are removed."],
    shopTitle: "Read a guide",
    shopLinks: [{ label: "Kitchen islands with storage", note: "Counter space and cabinets in one piece", query: "kitchen island with storage" }],
    faqs: [{ question: "Do you test the furniture yourselves?", answer: "Not physically. We evaluate construction, materials and dimensions from specifications and listings, judged against 27 years of assembly experience, and we say so openly." }],
  },
  {
    slug: "contact",
    title: "Contact Cozy Home Furniture Finds",
    description: "Contact Cozy Home Furniture Finds about our furniture guides. For orders, delivery, warranty and returns, contact Amazon.com or the seller.",
    eyebrow: "Contact",
    heroImage: BANNER_EN_HOME,
    quickAnswer: "Questions about a guide, a measurement or a product we linked? Email us at contato@lojademoveismarilia.com.br. For orders, delivery, warranty and returns, Amazon.com or the seller is responsible.",
    intro: ["We read every message about our guides and corrections. We cannot check order status, change deliveries or process returns, because purchases happen on Amazon.com."],
    sections: [{ heading: "What to include", paragraphs: ["Tell us which guide you read, your room and doorway measurements, and what you are trying to fit. That is the information a fitter needs to give a useful answer."] }],
    checklistTitle: "Before writing about an order",
    checklist: ["Order, delivery, warranty and returns: contact Amazon.com or the seller.", "Guide questions and corrections: email us with the page link."],
    shopTitle: "Meanwhile, start here",
    shopLinks: [{ label: "Upholstered beds with storage", note: "Boucle beds with drawers", query: "upholstered bed frame with storage" }],
    faqs: [{ question: "Can you track my Amazon order?", answer: "No. Orders are handled by Amazon.com and its sellers; your Amazon account has the tracking and return options." }],
  },
  {
    slug: "privacy-policy",
    title: "Privacy Policy",
    description: "Privacy policy for Cozy Home Furniture Finds: what data we collect, cookies, analytics and affiliate links to Amazon.com.",
    eyebrow: "Privacy",
    heroImage: BANNER_EN_HOME,
    quickAnswer: "We collect anonymous analytics to understand which guides help readers. When you click an Amazon link, Amazon's own privacy policy applies to your visit and purchase there.",
    intro: ["Cozy Home Furniture Finds is an editorial site. We do not sell products and we do not process payments."],
    sections: [
      { heading: "Analytics and cookies", paragraphs: ["We use analytics tools that may set cookies to measure visits, clicks on affiliate links and which guides are read. This data is aggregated and used to improve the guides."] },
      { heading: "Affiliate links", paragraphs: ["Links to Amazon.com contain our associate tag so Amazon can attribute a qualifying purchase. Amazon may set its own cookies under its privacy policy."] },
    ],
    checklistTitle: "Your choices",
    checklist: ["You can block or delete cookies in your browser settings.", "Email us to ask about data related to your visit."],
    shopTitle: "Back to the guides",
    shopLinks: [{ label: "Fluted TV stands", note: "Media consoles in oak and walnut", query: "fluted tv stand" }],
    faqs: [{ question: "Do you sell my data?", answer: "No. Analytics data is used in aggregate to improve our guides." }],
  },
  {
    slug: "terms-of-use",
    title: "Terms of Use",
    description: "Terms of use for Cozy Home Furniture Finds: editorial content, affiliate links, and your responsibility to confirm dimensions, price and delivery on Amazon.com.",
    eyebrow: "Terms",
    heroImage: BANNER_EN_HOME,
    quickAnswer: "Our guides are editorial advice, not a store. Purchases happen on Amazon.com under Amazon's terms. Always confirm dimensions, price, availability, delivery and returns on the product page before buying.",
    intro: ["By using Cozy Home Furniture Finds you agree that furniture decisions remain yours: measure your space, confirm the listing details, and plan assembly and delivery for large pieces."],
    sections: [{ heading: "Content and accuracy", paragraphs: ["We work to keep specifications and links current, but manufacturers change products and Amazon changes prices. The product page on Amazon is the final source at the moment of purchase."] }],
    checklistTitle: "Remember",
    checklist: ["Large furniture may require assembly and delivery planning.", "Warranty and returns are handled by Amazon or the seller."],
    shopTitle: "Browse the guides",
    shopLinks: [{ label: "Sofas for small living rooms", note: "Start with fit, then style", query: "sofa for small living room" }],
    faqs: [{ question: "Are you responsible for delivery or warranty?", answer: "No. Amazon.com and its sellers handle sales, delivery, warranty and returns." }],
  },
  {
    slug: "best-boucle-accent-chairs",
    title: "Best Boucle Accent Chairs: Swivel, Barrel and Reading Corner Picks",
    description: "Boucle and sherpa accent chairs compared by a furniture assembler with 27 years of experience: swivel bases, seat depth, frame material, fabric care and the drawback of each pick.",
    eyebrow: "Living room furniture",
    heroImage: BANNER_CHAIRS,
    quickAnswer: "For a reading corner you will actually use, pick the swivel chair with ottoman. For a small bedroom corner, the compact 25.5 inch sherpa barrel fits where others do not. For back support, the boucle chair with lumbar pillow and solid wood frame is the honest choice.",
    intro: [
      "An accent chair is the easiest piece to buy wrong: it looks perfect in the photo, then the seat is too shallow, the arms hit your elbows, or the boucle fabric starts pilling where your jeans rub. After 27 years assembling furniture, I check three things first: seat depth, frame material, and how the fabric is attached.",
      "These four chairs cover the real use cases: a swivel reading chair with ottoman, a corduroy barrel for everyday sitting, a compact sherpa chair for tight corners, and a boucle chair with lumbar support on a solid wood frame. Every pick lists its weak point, because every chair has one.",
    ],
    picksTitle: "Our boucle accent chair picks",
    picks: [
      {
        badge: "Best reading corner",
        name: "Zerel's HOME Swivel Boucle Accent Chair with Ottoman, Sand",
        bestFor: "Reading corners and living rooms where you want to put your feet up",
        keySpec: "360 swivel barrel chair, pleated back, matching ottoman",
        why: "What it is made of: boucle upholstery over foam on a swivel base, with a pleated barrel back that supports your shoulders instead of stopping at your waist. Strong points: the ottoman turns it into a real lounge seat, the swivel lets you turn toward conversation or the window without dragging the chair, and sand boucle hides dust better than white. Weak points: boucle is not pet-friendly — claws and rough denim will pill the loops over time — and a swivel base needs a flat floor or it will rock.",
        watchOut: "Keep pets' claws and velcro away from boucle loops; spot clean only.",
        query: "swivel boucle accent chair ottoman",
        link: "https://link.amazon/B0fV7a2ZD",
        pros: ["Ottoman included for real leg support", "360 swivel, no dragging across the floor", "Pleated back supports shoulders"],
        cons: ["Boucle pills with claws and rough fabric", "Needs a flat floor to swivel smoothly"],
        colorNote: "Sand is the smart boucle color: hides dust and lint far better than white.",
      },
      {
        badge: "Best everyday seat",
        name: "GarveeHome Barrel Accent Chair, Beige Corduroy",
        bestFor: "Everyday sitting in living room, bedroom or office",
        keySpec: "Barrel club chair, corduroy upholstery, curved backrest",
        why: "What it is made of: corduroy fabric over foam with a wraparound barrel back. Strong points: corduroy is tougher than boucle for daily use — the ribs hide wear and it vacuums clean — and the curved back cradles you without a separate pillow. Weak points: no swivel and no ottoman, so it is a sit-and-talk chair, not a lounge chair; check the seat height against your sofa so conversation does not feel like sitting in a hole.",
        watchOut: "Fixed base, no ottoman — measure seat height against your sofa.",
        query: "barrel accent chair beige",
        link: "https://link.amazon/B08wdEI5x",
        pros: ["Corduroy wears better than boucle daily", "Wraparound back, no pillow needed", "Works in office and bedroom too"],
        cons: ["No swivel, no ottoman", "Seat height must match your sofa"],
        colorNote: "Beige corduroy reads warm and hides everyday dust well.",
      },
      {
        badge: "Best for small corners",
        name: "Yaheetech Small Sherpa Barrel Chair 25.5 Inch, Ivory",
        bestFor: "Bedroom corners, vanities and small apartments",
        keySpec: "25.5 inches wide, sherpa upholstery, compact barrel silhouette",
        why: "What it is made of: sherpa fleece upholstery over foam on an engineered wood frame, sized at 25.5 inches wide so it fits corners a normal armchair cannot. Strong points: genuinely small footprint, soft curved silhouette, light enough to move between rooms. Weak points: compact means compact — taller and heavier sitters will feel the narrow seat, and sherpa traps lint and pet hair, so budget a lint roller by the chair.",
        watchOut: "Narrow seat: best for average builds, not a sprawling lounge chair.",
        query: "small sherpa barrel chair ivory",
        link: "https://link.amazon/B00a7jrIN",
        pros: ["Only 25.5 inches wide, fits tight corners", "Light and easy to move", "Soft sherpa, cozy look"],
        cons: ["Narrow seat for larger sitters", "Sherpa traps lint and pet hair"],
        colorNote: "Ivory sherpa is beautiful and high-maintenance; keep it out of entryways.",
      },
      {
        badge: "Best back support",
        name: "Garvee Boucle Accent Chair with Lumbar Support, Solid Wood Frame",
        bestFor: "Anyone who sits for hours and cares about their lower back",
        keySpec: "Boucle upholstery, ergonomic lumbar pillow, solid wood frame, 330 lb capacity",
        why: "What it is made of: boucle fabric over foam with S-springs, a separate lumbar pillow, and a solid wood frame rated to 330 pounds — the strongest construction in this guide. Strong points: real lumbar support instead of a decorative pillow, solid wood frame that will not flex like thin engineered board, and pet-friendly positioning in the listing. Weak points: it is the heaviest style here and the fixed arms make it a structured sit, not a curl-up chair; boucle still needs gentle cleaning.",
        watchOut: "Structured sit with fixed arms — try the posture before committing to long sessions.",
        query: "boucle accent chair lumbar support wood frame",
        link: "https://link.amazon/B098XyTM0",
        pros: ["Real lumbar pillow included", "Solid wood frame, 330 lb capacity", "S-springs keep the seat from sagging"],
        cons: ["Heavier than the barrel chairs", "Fixed arms, structured posture"],
        colorNote: "Light boucle with wood legs pairs with oak and walnut rooms alike.",
      },
    ],
    sections: [
      { heading: "What a fitter checks on an accent chair", paragraphs: ["Seat depth first: under 20 inches feels like a dining chair, over 24 inches swallows shorter legs. Then the frame: solid wood or metal beats thin engineered board at the arm joints, which is where barrel chairs loosen. Finally the fabric: boucle and sherpa are looped and fuzzy by design, so they pill where friction lives — arms and front edge. Corduroy and tight weaves age more gracefully in busy homes."] },
      { heading: "Swivel, fixed or ottoman?", paragraphs: ["Swivel suits open living rooms and conversation layouts. Fixed barrel chairs suit bedrooms and offices where the chair stays put. An ottoman only earns its floor space if you read or watch TV there daily; otherwise it becomes a laundry pile with legs."] },
    ],
    checklistTitle: "Before you order an accent chair",
    checklist: ["Measure the corner and the doorway it must pass through.", "Compare seat height with your sofa or bed.", "Decide honestly: boucle beauty or corduroy durability.", "Check weight capacity and frame material in the listing.", "Confirm delivery type and return window on Amazon."],
    shopTitle: "Browse accent chairs on Amazon",
    shopLinks: [
      { label: "Boucle accent chairs", note: "Barrel and swivel styles in cream and sand", query: "boucle accent chair" },
      { label: "Swivel chairs with ottoman", note: "Reading corner sets", query: "swivel accent chair ottoman" },
      { label: "Small accent chairs", note: "Compact chairs for bedroom corners", query: "small accent chair bedroom" },
    ],
    faqs: [
      { question: "Is boucle fabric durable for everyday use?", answer: "Boucle is a looped fabric, so it pills where friction is constant: arms, front edge, and anywhere pets climb. In a low-traffic reading corner it lasts well; in a busy family seat, corduroy or a tight weave ages better." },
      { question: "What size accent chair fits a small bedroom?", answer: "Look for 25 to 28 inches wide. The Yaheetech sherpa barrel at 25.5 inches is made for corners, while swivel chairs with ottomans need about 5 feet of clear floor to use comfortably." },
      { question: "Do accent chairs need assembly?", answer: "Most barrel chairs arrive with legs or a swivel base to attach, usually under 15 minutes with the included tool. Check the listing: tool-free leg designs exist and save real frustration." },
    ],
  },
];

const TRUST_SLUGS = ["about","affiliate-disclosure","editorial-policy","contact","privacy-policy","terms-of-use"];
const GUIDES = PAGES.filter((p) => p.slug !== "cozy-home-furniture-finds" && !TRUST_SLUGS.includes(p.slug));

export function generateStaticParams() {
  return PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = PAGES.find((p) => p.slug === slug);
  if (!page) return {};
  const url = `${SITE.url}/en/${page.slug}`;
  return {
    title: { absolute: `${page.title} | Cozy Home Furniture Finds` },
    description: page.description,
    alternates: { canonical: url },
    openGraph: {
      title: page.title,
      description: page.description,
      url,
      type: "article",
      locale: "en_US",
      siteName: "Cozy Home Furniture Finds",
    },
  };
}

export default async function EnPageRoute({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = PAGES.find((p) => p.slug === slug);
  if (!page) notFound();

  const url = `${SITE.url}/en/${page.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: page.title,
      description: page.description,
      inLanguage: "en-US",
      url,
      author: {
        "@type": "Person",
        name: "Francisco Carlos Santana",
        description:
          "Brazilian furniture specialist with 27 years of experience assembling furniture, curating furniture internationally for Cozy Home Furniture Finds.",
      },
      publisher: { "@id": `${SITE.url}/#organization` },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: page.faqs.map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
    },
  ];

  return (
    <main lang="en" className="bg-[#FAF7F2]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* English site header — separate from the Portuguese site */}
      <div className="sticky top-0 z-50 border-b border-[#E8E1D8] bg-[#FAF8F5]/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <Link
            href="/en/cozy-home-furniture-finds"
            className="flex items-center gap-2 text-lg font-bold tracking-tight text-stone-900"
          >
            <span aria-hidden="true" className="flex h-9 w-9 items-center justify-center rounded-full bg-amber-700 text-base text-white">
              ⌂
            </span>
            Cozy Home <span className="text-amber-700">Furniture Finds</span>
            <span className="hidden text-xs font-medium text-stone-500 sm:block">Practical furniture advice for real homes</span>
          </Link>
          <nav className="flex flex-wrap items-center gap-4 text-sm font-medium text-stone-700">
            <Link href="/en/cozy-home-furniture-finds" className="hover:text-amber-700">Home</Link>
            <Link href="/en/best-sofas-for-small-living-rooms" className="hover:text-amber-700">Sofas</Link>
            <Link href="/en/wardrobe-buying-guide" className="hover:text-amber-700">Bedroom Storage</Link>
            <Link href="/en/kitchen-cabinets-and-islands-guide" className="hover:text-amber-700">Kitchen Furniture</Link>
            <Link href="/en/about" className="hover:text-amber-700">About</Link>
            <Link href="/en/contact" className="hover:text-amber-700">Contact</Link>
            <a href={PINTEREST_URL} target="_blank" rel="noopener noreferrer" className="hover:text-amber-700">Pinterest</a>
            <span className="rounded-full border border-stone-300 px-3 py-1 text-xs font-semibold">
              EN · <Link href="/" className="text-stone-500 hover:text-amber-700">PT</Link>
            </span>
          </nav>
        </div>
      </div>

      {/* Hero */}
      <div className="relative flex min-h-[240px] items-center overflow-hidden sm:min-h-[300px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={page.heroImage}
          alt=""
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-stone-950/80 via-stone-900/60 to-stone-900/20" />
        <div className="relative mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 sm:py-12">
          <p className="text-sm font-semibold uppercase tracking-widest text-amber-300">
            {page.eyebrow}
          </p>
          <h1 className="mt-2 max-w-3xl text-2xl font-bold tracking-tight text-white sm:text-4xl">
            {page.title}
          </h1>
          <p className="mt-3 max-w-2xl text-sm text-stone-100 sm:text-base">
            {page.slug === "cozy-home-furniture-finds" ? (
              "Practical sofa, bedroom and kitchen furniture advice from a professional assembler with 27 years of hands-on experience."
            ) : (
              <>
                <strong className="text-white">Quick answer:</strong>{" "}
                {page.quickAnswer}
              </>
            )}
          </p>
          {page.slug === "cozy-home-furniture-finds" && (
            <div className="mt-6 flex flex-wrap gap-3">
              <Link href="/en/best-sofas-for-small-living-rooms" className="rounded-full bg-[#FFD814] px-6 py-3 text-sm font-bold text-stone-900 shadow hover:bg-[#F7CA00]">Explore Our Furniture Guides</Link>
              <Link href="/en/wardrobe-buying-guide" className="rounded-full border border-white/70 px-6 py-3 text-sm font-bold text-white hover:bg-white/10">Shop Furniture Picks on Amazon</Link>
            </div>
          )}
        </div>
      </div>

      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <p className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-900">
          Disclosure: As an Amazon Associate I earn from qualifying purchases. We may earn a commission when you buy through our links, at
          no additional cost to you.{" "}
          <Link href="/en/affiliate-disclosure" className="font-semibold underline">How we make money</Link>
        </p>
      <p className="mt-3 text-sm text-stone-500">
        By Francisco Carlos Santana — Brazilian furniture specialist, 27
        years of experience assembling furniture ·{" "}
        <a
          href={PINTEREST_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-amber-700 hover:underline"
        >
          Cozy Home Furniture Finds on Pinterest
        </a>{" "}
        · Updated <time dateTime="2026-12-23">December 23, 2026</time>
      </p>

      {page.intro.map((paragraph) => (
        <p key={paragraph.slice(0, 40)} className="mt-5 text-lg text-stone-700">
          {paragraph}
        </p>
      ))}

      {page.slug === "cozy-home-furniture-finds" && (
        <>
        <h2 className="mt-12 text-2xl font-semibold text-stone-900">Start with the room you are furnishing</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          {GUIDES.map((guide) => (
            <Link
              key={guide.slug}
              href={`/en/${guide.slug}`}
              className="rounded-2xl border border-stone-200 bg-stone-50 p-5 transition hover:border-amber-300 hover:bg-amber-50"
            >
              <p className="text-xs font-semibold uppercase tracking-wide text-amber-700">
                {guide.eyebrow}
              </p>
              <p className="mt-2 font-semibold text-stone-900">{guide.title}</p>
              <p className="mt-2 text-sm text-stone-600">{guide.description}</p>
              <p className="mt-4 inline-block rounded-full bg-[#FFD814] px-4 py-2 text-sm font-bold text-stone-900">
                {{ "best-sofas-for-small-living-rooms": "Read the sofa guide", "wardrobe-buying-guide": "Explore wardrobe picks", "kitchen-cabinets-and-islands-guide": "See kitchen furniture picks", "best-upholstered-bed-frames-with-storage": "Read the bed guide", "best-fluted-tv-stands-media-consoles": "Explore TV stands" }[guide.slug] ?? "Read the guide"} →
              </p>
            </Link>
          ))}
        </div>
        <section className="mt-12 rounded-2xl border border-stone-200 bg-white p-6">
          <h2 className="text-2xl font-semibold text-stone-900">Furniture advice from real assembly experience</h2>
          <p className="mt-3 text-stone-700">Francisco Carlos Santana spent 27 years assembling wardrobes, kitchens, sofas, beds and other furniture in people's homes. Today, he curates furniture for US buyers and focuses on the details that matter before delivery: dimensions, door clearance, materials, hardware, assembly and long-term practicality.</p>
          <Link href="/en/about" className="mt-3 inline-block font-semibold text-amber-700 hover:underline">Learn more about the author →</Link>
          <h3 className="mt-8 text-lg font-semibold text-stone-900">How we pick what to link</h3>
          <p className="mt-2 text-stone-700">Products are selected using manufacturer specifications, current Amazon listings, customer feedback and practical furniture-assembly experience. We focus on fit, materials, hardware, assembly and the problems buyers usually discover too late.</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-stone-700">
            <li>Measure doors, hallways and elevators before ordering.</li>
            <li>Check internal dimensions, not only exterior dimensions.</li>
            <li>Confirm materials and hardware in the product listing.</li>
            <li>Read recent customer reviews.</li>
            <li>Check assembly, delivery and return details on Amazon.</li>
          </ul>
        </section>
        <section className="mt-12 rounded-2xl bg-stone-900 p-6 text-white">
          <h2 className="text-2xl font-semibold">Ready to find furniture that fits?</h2>
          <p className="mt-2 text-stone-200">Start with the room you are furnishing, compare the details that matter and confirm today's price and delivery information on Amazon before ordering.</p>
          <div className="mt-5 flex flex-wrap gap-3">
            <Link href="/en/best-sofas-for-small-living-rooms" className="rounded-full bg-[#FFD814] px-5 py-2.5 text-sm font-bold text-stone-900 hover:bg-[#F7CA00]">Shop sofas</Link>
            <Link href="/en/wardrobe-buying-guide" className="rounded-full bg-[#FFD814] px-5 py-2.5 text-sm font-bold text-stone-900 hover:bg-[#F7CA00]">Shop bedroom storage</Link>
            <Link href="/en/kitchen-cabinets-and-islands-guide" className="rounded-full bg-[#FFD814] px-5 py-2.5 text-sm font-bold text-stone-900 hover:bg-[#F7CA00]">Shop kitchen furniture</Link>
          </div>
        </section>
        </>
      )}

      {page.picks && page.picks.length > 0 && (
        <section className="mt-12">
          <h2 className="text-2xl font-semibold text-stone-900">
            {page.picksTitle}
          </h2>
          <p className="mt-2 text-sm text-stone-500">
            Picks are compared from manufacturer specifications and current
            listings — we do not claim hands-on tests we have not done.
            Confirm dimensions and current price on Amazon before ordering.
          </p>

          <div className="mt-5 overflow-x-auto rounded-2xl border border-stone-200">
            <table className="w-full min-w-[560px] text-left text-sm">
              <thead className="bg-stone-50 text-stone-900">
                <tr>
                  <th className="px-4 py-3 font-semibold">Pick</th>
                  <th className="px-4 py-3 font-semibold">Best for</th>
                  <th className="px-4 py-3 font-semibold">Key spec</th>
                  <th className="px-4 py-3 font-semibold">Price</th>
                </tr>
              </thead>
              <tbody>
                {page.picks.map((pick) => (
                  <tr key={pick.name} className="border-t border-stone-200">
                    <td className="px-4 py-3 font-medium text-stone-900">
                      {pick.name}
                    </td>
                    <td className="px-4 py-3 text-stone-700">{pick.bestFor}</td>
                    <td className="px-4 py-3 text-stone-700">{pick.keySpec}</td>
                    <td className="px-4 py-3">
                      <a
                        href={pick.link ?? amazonSearch(pick.query)}
                        target="_blank"
                        rel="sponsored nofollow noopener noreferrer"
                        className="font-medium text-amber-700 hover:underline"
                      >
                        Check on Amazon
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="mt-6 space-y-5">
            {page.picks.map((pick, index) => (
              <article
                key={pick.name}
                className="group overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition duration-300 hover:shadow-[0_12px_35px_-12px_rgba(15,17,17,0.35)]"
              >
                {pick.link && PICK_IMAGES[pick.link] && (
                  <a
                    href={pick.link}
                    target="_blank"
                    rel="sponsored nofollow noopener noreferrer"
                    aria-label={`See ${pick.name} on Amazon`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={PICK_IMAGES[pick.link]}
                      alt={pick.name}
                      loading="lazy"
                      className="h-72 w-full bg-white object-contain p-6 transition duration-500 group-hover:scale-[1.03] sm:h-80"
                    />
                  </a>
                )}
                <div className="p-6 pt-4">
                <p className="inline-block rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-amber-800">
                  #{index + 1} · {pick.badge}
                </p>
                <h3 className="mt-3 text-xl font-semibold text-stone-900">
                  {pick.name}
                </h3>
                <p className="mt-1 text-sm font-medium text-stone-500">
                  {pick.keySpec}
                </p>
                <p className="mt-3 text-stone-700">{pick.why}</p>
                <p className="mt-3 rounded-xl bg-stone-50 px-4 py-3 text-sm text-stone-700">
                  <strong className="text-stone-900">Watch out:</strong>{" "}
                  {pick.watchOut}
                </p>
                {(pick.pros || pick.cons) && (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {pick.pros?.map((pro) => (
                      <span key={pro} className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-900">
                        ✓ {pro}
                      </span>
                    ))}
                    {pick.cons?.map((con) => (
                      <span key={con} className="inline-flex items-center gap-1 rounded-full bg-red-100 px-3 py-1 text-xs font-semibold text-red-900">
                        ✕ {con}
                      </span>
                    ))}
                  </div>
                )}
                {pick.colorNote && (
                  <p className="mt-3 rounded-2xl bg-amber-100 px-4 py-2 text-xs font-semibold text-amber-900">
                    Color verdict: {pick.colorNote}
                  </p>
                )}
                <a
                  href={pick.link ?? amazonSearch(pick.query)}
                  target="_blank"
                  rel="sponsored nofollow noopener noreferrer"
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FFD814] px-6 py-3 text-sm font-semibold text-[#0F1111] shadow-sm transition hover:bg-[#F7CA00] sm:w-auto"
                >
                  Check today's price on Amazon →
                </a>
                </div>
              </article>
            ))}
          </div>
        </section>
      )}

      {page.sections.map((section) => (
        <section key={section.heading} className="mt-10">
          <h2 className="text-2xl font-semibold text-stone-900">
            {section.heading}
          </h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 40)} className="mt-3 text-stone-700">
              {paragraph}
            </p>
          ))}
          {section.bullets && (
            <ul className="mt-3 list-disc space-y-2 pl-6 text-stone-700">
              {section.bullets.map((bullet) => (
                <li key={bullet.slice(0, 40)}>{bullet}</li>
              ))}
            </ul>
          )}
        </section>
      ))}

      <section className="mt-12 rounded-2xl border border-stone-200 bg-stone-50 p-6">
        <h2 className="text-xl font-semibold text-stone-900">
          {page.checklistTitle}
        </h2>
        <ul className="mt-4 space-y-2 text-stone-700">
          {page.checklist.map((item) => (
            <li key={item.slice(0, 40)} className="flex gap-2">
              <span aria-hidden="true" className="text-amber-700">
                ✓
              </span>
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-stone-900">
          {page.shopTitle}
        </h2>
        <p className="mt-2 text-sm text-stone-500">
          Prices and availability change often, so we link to live results
          instead of printing a price that may already be wrong.
        </p>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          {page.shopLinks.map((link) => (
            <a
              key={link.query}
              href={amazonSearch(link.query)}
              target="_blank"
              rel="sponsored nofollow noopener noreferrer"
              className="rounded-2xl border border-amber-200 bg-amber-50 p-5 transition hover:border-amber-400"
            >
              <p className="font-semibold text-stone-900">{link.label}</p>
              <p className="mt-1 text-sm text-stone-600">{link.note}</p>
              <p className="mt-3 text-sm font-medium text-amber-800">
                Check today's prices on Amazon →
              </p>
            </a>
          ))}
        </div>
      </section>

      <section className="mt-12">
        <h2 className="text-2xl font-semibold text-stone-900">
          Frequently asked questions
        </h2>
        {page.faqs.map((faq) => (
          <div key={faq.question} className="mt-5">
            <h3 className="font-semibold text-stone-900">{faq.question}</h3>
            <p className="mt-1 text-stone-700">{faq.answer}</p>
          </div>
        ))}
      </section>

      <aside className="mt-14 rounded-3xl border border-amber-200 bg-amber-50 p-6">
        <p className="text-sm font-semibold uppercase tracking-wide text-amber-700">
          About the author
        </p>
        <p className="mt-2 text-stone-700">
          <strong className="text-stone-900">Francisco Carlos Santana</strong>{" "}
          is a furniture specialist from Brazil who spent 27 years assembling
          furniture in people's homes — wardrobes, kitchens, sofas and
          everything between. He no longer assembles personally; today he
          curates furniture internationally, bringing a Brazilian fitter's
          eye to the pieces Americans buy online, and teaches buyers what to
          check before ordering, so the piece that arrives is the piece that
          lasts.
        </p>
      </aside>

      <nav className="mt-14 border-t border-stone-200 pt-8">
        <p className="text-sm font-semibold uppercase tracking-wide text-stone-500">
          More cozy furniture guides
        </p>
        <ul className="mt-3 space-y-2">
          {PAGES.filter((p) => p.slug !== page.slug).map((p) => (
            <li key={p.slug}>
              <Link
                href={`/en/${p.slug}`}
                className="font-medium text-amber-700 hover:underline"
              >
                {p.title}
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-stone-500">
          Daily furniture ideas on{" "}
          <a
            href={PINTEREST_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-medium text-amber-700 hover:underline"
          >
            Pinterest — Cozy Home Furniture Finds
          </a>
          .
        </p>
      </nav>
      </div>

      {/* English site footer */}
      <div className="mt-16 border-t border-[#E8E1D8] bg-[#1A1614] text-stone-300">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-3 sm:px-6">
          <div>
            <p className="text-lg font-bold text-white">
              Cozy Home <span className="text-amber-400">Furniture Finds</span>
            </p>
            <p className="mt-2 text-sm">
              International furniture curation by a Brazilian specialist
              with 27 years of experience assembling furniture — what to
              measure, what to check, and what usually breaks first.
            </p>
          </div>
          <div>
            <p className="font-semibold text-white">Guides</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li><Link href="/en/best-sofas-for-small-living-rooms" className="hover:text-amber-300">Best sofas for small living rooms</Link></li>
              <li><Link href="/en/wardrobe-buying-guide" className="hover:text-amber-300">Wardrobe buying guide</Link></li>
              <li><Link href="/en/kitchen-cabinets-and-islands-guide" className="hover:text-amber-300">Kitchen cabinets and islands</Link></li>
              <li><Link href="/en/best-upholstered-bed-frames-with-storage" className="hover:text-amber-300">Upholstered bed frames with storage</Link></li>
              <li><Link href="/en/best-fluted-tv-stands-media-consoles" className="hover:text-amber-300">Fluted TV stands and media consoles</Link></li>
              <li><Link href="/en/about" className="hover:text-amber-300">About</Link></li>
              <li><Link href="/en/affiliate-disclosure" className="hover:text-amber-300">Affiliate Disclosure</Link></li>
              <li><Link href="/en/editorial-policy" className="hover:text-amber-300">Editorial Policy</Link></li>
              <li><Link href="/en/contact" className="hover:text-amber-300">Contact</Link></li>
              <li><Link href="/en/privacy-policy" className="hover:text-amber-300">Privacy Policy</Link></li>
              <li><Link href="/en/terms-of-use" className="hover:text-amber-300">Terms of Use</Link></li>
            </ul>
          </div>
          <div>
            <p className="font-semibold text-white">Follow along</p>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <a href={PINTEREST_URL} target="_blank" rel="noopener noreferrer" className="hover:text-amber-300">
                  Pinterest — daily furniture ideas
                </a>
              </li>
              <li>
                <Link href="/" className="hover:text-amber-300">
                  Portuguese version
                </Link>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-stone-800">
          <p className="mx-auto max-w-6xl px-4 py-4 text-xs text-stone-500 sm:px-6">
            As an Amazon Associate I earn from qualifying purchases. Prices
            and availability change often — always confirm on Amazon before
            ordering.
          </p>
        </div>
      </div>
    </main>
  );
}
