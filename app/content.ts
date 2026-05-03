export const site = {
  name: "Glow Health & Aesthetics",
  tagline: "where modern medicine meets refined aesthetics",
  phone: "+27 79 327 4292",
  phoneDisplay: "+27 79 327 4292",
  whatsapp: "https://wa.me/27793274292",
  email: "info@glowhealthandaestheticssa.com",
  instagram: "https://www.instagram.com/glowhealthandaesthetics/",
  tiktok: "https://www.tiktok.com/@glowhealthandaesthetics",
  facebook: "https://www.facebook.com/glowhealthandaesthetics",
  bookingUrl: "mailto:info@glowhealthandaestheticssa.com?subject=Booking%20Enquiry",
};

export const hero = {
  eyebrow: "Welcome",
  heading: "Welcome to Glow Health & Aesthetics",
  body:
    "where modern medicine meets refined aesthetics. Our clinic offers advanced anti-ageing and regenerative treatments, medical weight-loss programmes, and holistic health guidance — all designed to enhance longevity, confidence, and natural radiance. Every experience is tailored, evidence-based, and delivered with the highest standard of personalised care.",
  ctaLabel: "Learn More About the Doctor",
  ctaHref: "#about",
  badgeTitle: "Elite Care",
  badgeSubtitle: "Tailored Programs",
  image:
    "https://images.unsplash.com/photo-1573461160327-b450ce3d8e7f?w=1200&q=85&auto=format&fit=crop",
  imageAlt: "Three women with radiant, glowing skin",
};

export const aboutImage = {
  src: "https://images.unsplash.com/photo-1559599101-f09722fb4948?w=900&q=85&auto=format&fit=crop",
  alt: "Dr. Claudia, Founder & Medical Director",
};

export const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1556228720-195a672e8a03?w=900&q=85&auto=format&fit=crop",
    alt: "Skincare ritual with natural light",
  },
  {
    src: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=85&auto=format&fit=crop",
    alt: "Cream and serum textures",
  },
  {
    src: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=900&q=85&auto=format&fit=crop",
    alt: "Treatment moment",
  },
  {
    src: "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=900&q=85&auto=format&fit=crop",
    alt: "Soft, glowing skin in golden light",
  },
  {
    src: "https://images.unsplash.com/photo-1584302179602-e4c3d3fd629d?w=900&q=85&auto=format&fit=crop",
    alt: "Serum dropper detail",
  },
];

export const about = {
  eyebrow: "About",
  name: "Dr. Claudia",
  title: "Founder & Medical Director",
  paragraphs: [
    "Dr. Claudia personally oversees every treatment, blending medical innovation with a holistic approach to wellness. Her practice is built on the belief that genuine beauty begins with feeling your best — inside and out.",
    "From IV infusions and NAD+ therapy to aesthetic injectables and medical weight-loss, every protocol is tailored to the individual: evidence-based, considered, and unhurried.",
  ],
  principles: [
    {
      label: "Patient-Centric Care",
      copy: "Personalised attention and treatment plans built around your goals.",
    },
    {
      label: "Clinical Excellence",
      copy: "Evidence-based medicine, measured outcomes, the highest standards.",
    },
    {
      label: "Holistic Wellness",
      copy: "True beauty comes from feeling your best inside and out.",
    },
    {
      label: "Inclusive Community",
      copy: "Accessible, compassionate care that celebrates diversity.",
    },
  ],
};

export type ServiceItem = {
  name: string;
  blurb: string;
  image: string;
  description: string;
  duration: string;
  bestFor: string[];
  pricing: { label: string; price: string }[];
};

export const services = {
  eyebrow: "Treatments",
  heading: "A considered menu of medical aesthetics",
  intro:
    "Each treatment is consultation-led and delivered by Dr. Claudia. Tap any treatment for full details, duration, and pricing.",
  items: [
    {
      name: "IV Drip Therapy",
      blurb: "Hydration, immunity, and skin-glow infusions tailored to your needs.",
      image:
        "https://images.unsplash.com/photo-1581595220892-b0739db3ba8c?w=1200&q=85&auto=format&fit=crop",
      description:
        "Targeted intravenous infusions deliver vitamins, minerals, and amino acids directly into the bloodstream — bypassing digestion for fast, complete absorption. Choose from formulations for skin glow, immunity, recovery, hangover, detox, mental fatigue, or pregnancy support. Personalised protocols available for in-clinic or home call-out.",
      duration: "45 – 60 minutes",
      bestFor: ["Hydration", "Skin glow", "Recovery", "Immunity"],
      pricing: [
        { label: "Standard IV Drip (any formulation)", price: "R 1,500" },
        { label: "Personalised IV (call-out fee)", price: "+ R 500" },
      ],
    },
    {
      name: "NAD+ Infusions",
      blurb: "Cellular regeneration and longevity support at the cofactor level.",
      image:
        "https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=1200&q=85&auto=format&fit=crop",
      description:
        "NAD+ (nicotinamide adenine dinucleotide) is a critical coenzyme for energy production, DNA repair, and cellular longevity. Levels naturally decline with age. We offer subcutaneous pens for sustained dosing and full IV infusions for therapeutic protocols.",
      duration: "Subcutaneous: 15 min · IV: 2 – 4 hours",
      bestFor: ["Anti-ageing", "Energy", "Cognitive support", "Recovery"],
      pricing: [
        { label: "Subcutaneous Pen (typically 2/month)", price: "R 1,600" },
        { label: "Single IV Drip", price: "R 3,000" },
        { label: "Starter Protocol (4 IV drips)", price: "R 11,000" },
      ],
    },
    {
      name: "Medical Weight-Loss",
      blurb: "GLP-1 protocols with full medical supervision and lifestyle guidance.",
      image:
        "https://images.unsplash.com/photo-1571902943202-507ec2618e8f?w=1200&q=85&auto=format&fit=crop",
      description:
        "A medically-supervised programme combining GLP-1 medication with personalised nutrition, lifestyle, and metabolic guidance. Dr. Claudia conducts thorough initial assessments to determine the right protocol, with regular follow-ups to monitor progress and adjust dosing.",
      duration: "Initial 60 min · Follow-ups 30 min",
      bestFor: ["Sustainable weight management", "Metabolic health"],
      pricing: [
        { label: "Initial Consultation", price: "R 750" },
        { label: "Follow-up Consultation", price: "R 450" },
        { label: "Treatment", price: "Quoted individually" },
      ],
    },
    {
      name: "Botulinum Toxin (Dysport)",
      blurb: "Soft, natural-looking expression refinement — never frozen.",
      image:
        "https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=1200&q=85&auto=format&fit=crop",
      description:
        "Targeted neuromodulator treatment to soften dynamic lines while preserving natural expression. Dr. Claudia is conservative by design — the goal is for you to look refreshed, not different.",
      duration: "30 minutes",
      bestFor: ["Forehead lines", "Crow's feet", "Frown lines", "Brow lift"],
      pricing: [
        { label: "Consultation (R 350 deducted on treatment)", price: "R 750" },
        { label: "Per face unit", price: "R 90" },
        { label: "Per body unit", price: "R 75" },
      ],
    },
    {
      name: "Medical Microneedling",
      blurb: "Collagen induction with serum infusions for tone, texture, and renewal.",
      image:
        "https://images.unsplash.com/photo-1571781926291-c477ebfd024b?w=1200&q=85&auto=format&fit=crop",
      description:
        "Controlled micro-channels stimulate the skin's natural healing cascade and dramatically increase the absorption of paired serums — from hydrating peptides to growth factors and exosomes.",
      duration: "60 – 90 minutes",
      bestFor: ["Texture", "Pigmentation", "Fine lines", "Hair regeneration"],
      pricing: [
        { label: "HydraGlow", price: "R 2,000" },
        { label: "Exosomes", price: "R 2,000" },
        { label: "Melaclear (pigmentation)", price: "R 2,000" },
        { label: "Microtox", price: "R 3,500" },
        { label: "Salmon Sperm DNA", price: "R 3,500" },
        { label: "Hair Regeneration", price: "R 1,500" },
      ],
    },
    {
      name: "Skin Boosters",
      blurb: "Injectable hydration for luminous, well-rested skin quality.",
      image:
        "https://images.unsplash.com/photo-1487412947147-5cebf100ffc2?w=1200&q=85&auto=format&fit=crop",
      description:
        "Hyaluronic acid skin boosters hydrate from within, improving skin quality, elasticity, and luminosity over a course of treatments. Profhilo and Swiss Hyavital offer different formulations for different skin needs.",
      duration: "30 – 45 minutes",
      bestFor: ["Skin quality", "Hydration", "Fine lines", "Luminosity"],
      pricing: [
        { label: "Profhilo — Full Face or Neck", price: "R 5,200" },
        { label: "Profhilo — Face & Neck", price: "R 9,800" },
        { label: "Swiss Hyavital", price: "R 4,900" },
        { label: "Swiss SuperHydra", price: "R 6,000" },
      ],
    },
    {
      name: "Biostimulators",
      blurb: "Long-acting collagen stimulation for structural support.",
      image:
        "https://images.unsplash.com/photo-1576091160550-2173dba999ef?w=1200&q=85&auto=format&fit=crop",
      description:
        "Biostimulators (PLLA and CaHA) trigger the body's own collagen production for gradual, natural-looking restoration of facial structure. Results build over months and last for years.",
      duration: "45 – 60 minutes",
      bestFor: ["Facial structure", "Volume loss", "Long-term anti-ageing"],
      pricing: [
        { label: "PLLA — 1 vial", price: "R 7,500" },
        { label: "PLLA — 2 vials", price: "R 14,500" },
        { label: "CaHA (HarmoniCa)", price: "R 5,500" },
      ],
    },
    {
      name: "Lip Fillers",
      blurb: "Subtle volume and shape, balanced to your features.",
      image:
        "https://images.unsplash.com/photo-1607779097040-26e80aa78e66?w=1200&q=85&auto=format&fit=crop",
      description:
        "Hyaluronic acid lip filler is artistry as much as medicine. Dr. Claudia approaches every lip individually — enhancing shape and proportion rather than pursuing a trend.",
      duration: "45 minutes",
      bestFor: ["Lip definition", "Subtle volume", "Hydration"],
      pricing: [
        { label: "0.5 ml", price: "R 2,800" },
        { label: "1 ml", price: "R 5,300" },
        { label: "2 ml", price: "R 10,200" },
      ],
    },
    {
      name: "Dermal Fillers",
      blurb: "Restoration of facial harmony with hyaluronic acid fillers.",
      image:
        "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=1200&q=85&auto=format&fit=crop",
      description:
        "Hyaluronic acid fillers placed in the cheeks, jaw, chin, or temples to restore volume and harmony. Subtle, considered, and reversible.",
      duration: "45 – 60 minutes",
      bestFor: ["Cheek contour", "Jawline", "Chin definition", "Temples"],
      pricing: [{ label: "Per ml", price: "R 4,600" }],
    },
  ] as ServiceItem[],
};

export const gallery = {
  eyebrow: "Aesthetic",
  heading: "A quiet record of the work",
  images: galleryImages,
};

export const contact = {
  eyebrow: "Visit",
  heading: "Two locations in Cape Town",
  locations: [
    {
      name: "Sea Point",
      address: "Regent Road, Sea Point",
      hours: "Monday – Tuesday",
      time: "09:00 – 17:00",
    },
    {
      name: "V&A Waterfront",
      address: "V&A Waterfront, Cape Town",
      hours: "Wednesday – Friday",
      time: "09:00 – 17:00",
    },
  ],
  saturday: "Saturdays by WhatsApp arrangement.",
  responseTime: "We typically respond within 24 hours.",
};

export const nav = {
  links: [
    { label: "Welcome", href: "#welcome" },
    { label: "About", href: "#about" },
    { label: "Treatments", href: "#services" },
    { label: "Gallery", href: "#gallery" },
    { label: "Contact", href: "#contact" },
  ],
};
