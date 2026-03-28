import type { Product } from "../backend.d";

export const INITIAL_PRODUCTS: Array<{ product: Product; stock: bigint }> = [
  {
    product: {
      id: 1n,
      name: "Daily Dose",
      description: "The Essential Top-Up. Vitality & Daily Wellness.",
      benefits: [
        "Vitamin D3 for bone health and immunity",
        "B12 Methylcobalamin for energy metabolism",
        "Daily vitality support in a single ritual",
        "Sustained wellness without pills or powders",
        "Reusable precision-milled slider tin",
      ],
      certifications: [
        "FSSAI Certified",
        "Non-GMO",
        "No Artificial Color",
        "No Refined Sugar",
        "Microplastic-Free Tested",
      ],
      priceInr: 599n,
      ingredients: [
        {
          name: "Vitamin D3",
          origin: "Plant-based cholecalciferol",
          function: "Bone density and immune support",
        },
        {
          name: "B12 Methylcobalamin",
          origin: "Bio-active complex",
          function: "Energy metabolism and nerve health",
        },
        {
          name: "Compressed Seed-Matrix Pearl",
          origin: "Proprietary botanical blend",
          function: "Delivery mechanism for bioavailability",
        },
      ],
      usageTiming: "Every morning as your foundational daily ritual",
    },
    stock: 100n,
  },
  {
    product: {
      id: 2n,
      name: "Revive-X",
      description:
        "The Recovery & Focus Blend. Mental Clarity & Physical Recovery.",
      benefits: [
        "KSM-66® Ashwagandha for stress adaptation",
        "Natural Caffeine Complex — 100mg per serving",
        "Mental clarity without the crash",
        "Post-exertion physical recovery support",
        "Reusable precision-milled slider tin",
      ],
      certifications: [
        "FSSAI Certified",
        "Non-GMO",
        "No Artificial Color",
        "No Refined Sugar",
        "Microplastic-Free Tested",
      ],
      priceInr: 699n,
      ingredients: [
        {
          name: "KSM-66® Ashwagandha",
          origin: "Madhya Pradesh",
          function: "Cortisol regulation and recovery",
        },
        {
          name: "Natural Caffeine Complex",
          origin: "Green tea extract",
          function: "Clean focus and mental alertness",
        },
        {
          name: "Adaptogenic Blend",
          origin: "Certified botanical sources",
          function: "Physical and mental resilience",
        },
      ],
      usageTiming: "Post-workout or during high-demand cognitive sessions",
    },
    stock: 100n,
  },
  {
    product: {
      id: 3n,
      name: "Energy Ritual",
      description: "The Purest. The Classic Reset.",
      benefits: [
        "Bio-Pearl Compressed Seed-Matrix technology",
        "Organic fennel for digestive harmony",
        "Turmeric for anti-inflammatory support",
        "Classic fresh breath with functional depth",
        "Reusable precision-milled slider tin",
      ],
      certifications: [
        "FSSAI Certified",
        "Non-GMO",
        "No Artificial Color",
        "No Refined Sugar",
        "Microplastic-Free Tested",
      ],
      priceInr: 549n,
      ingredients: [
        {
          name: "Organic Fennel",
          origin: "Rajasthan",
          function: "Digestive ease and breath freshness",
        },
        {
          name: "Turmeric",
          origin: "Tamil Nadu",
          function: "Anti-inflammatory and gut health",
        },
        {
          name: "Bio-Pearl Matrix",
          origin: "Proprietary compression technology",
          function: "Sustained botanical release",
        },
      ],
      usageTiming: "After meals or anytime as a pure botanical reset",
    },
    stock: 100n,
  },
  {
    product: {
      id: 4n,
      name: "Bio Balance",
      description: "The Gut Fix. Microbiome Optimization.",
      benefits: [
        "Bacillus Coagulans — 1 Billion CFUs",
        "Microbiome restoration from within",
        "Gut-brain axis support",
        "Clinically studied probiotic strain",
        "Reusable precision-milled slider tin",
      ],
      certifications: [
        "FSSAI Certified",
        "Non-GMO",
        "No Artificial Color",
        "No Refined Sugar",
        "Microplastic-Free Tested",
      ],
      priceInr: 649n,
      ingredients: [
        {
          name: "Bacillus Coagulans",
          origin: "Pharmaceutical-grade fermentation",
          function: "1 Billion CFUs for gut microbiome balance",
        },
        {
          name: "Prebiotic Fiber",
          origin: "Chicory root extract",
          function: "Probiotic activation and gut nourishment",
        },
        {
          name: "Digestive Botanicals",
          origin: "Certified Ayurvedic sources",
          function: "Digestive harmony and microbiome diversity",
        },
      ],
      usageTiming:
        "Daily after your largest meal for consistent microbiome support",
    },
    stock: 100n,
  },
];
