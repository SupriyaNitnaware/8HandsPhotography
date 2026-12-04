const unsplash = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const hero = {
  eyebrow: "WHAT WE OFFER",
  title: "Photography Services.",
  description:
    "From intimate celebrations to extraordinary campaigns, we capture every story with creativity and care.",
  image: unsplash("photo-1511795409834-ef04bbd61622", 2000),
  imageAlt: "Elegant event space prepared for a photography session",
  breadcrumb: [{ label: "Home", to: "/" }, { label: "Services" }],
}

export const intro = {
  eyebrow: "OUR EXPERTISE",
  title: "Every Story Deserves Its Own Perspective.",
  body: "At 8 Hands Photography, we treat every assignment as a collaboration. We combine a documentary instinct with an editorial eye to create images that feel honest, refined and unmistakably yours.",
  image: unsplash("photo-1492691527719-9d1e07e534b4", 1200),
  imageAlt: "Photographer composing a shot on location",
}

export const services = [
  {
    number: "01",
    title: "Wedding Photography",
    description:
      "Capturing the emotions, traditions and unforgettable moments of your special day.",
    image: unsplash("photo-1460978812857-470ed1c77af0", 1200),
    alt: "Bride and groom sharing a tender moment during their wedding",
    features: [
      "Wedding ceremonies",
      "Candid photography",
      "Couple portraits",
      "Family photographs",
      "Wedding album",
    ],
    layout: "image-left",
  },
  {
    number: "02",
    title: "Pre-Wedding Photography",
    description:
      "Beautifully crafted couple portraits that tell your unique love story.",
    image: unsplash("photo-1522673607200-164d1b6ce486", 1200),
    alt: "Couple laughing together during a relaxed pre-wedding photoshoot",
    features: [
      "Outdoor photoshoots",
      "Creative concepts",
      "Couple portraits",
      "Location planning",
      "Edited photographs",
    ],
    layout: "image-right",
  },
  {
    number: "03",
    title: "Portrait Photography",
    description:
      "Personal, professional and expressive portraits that reflect your personality.",
    image: unsplash("photo-1506794778202-cad84cf45f1d", 1200),
    alt: "Expressive studio portrait of a man in soft light",
    features: [
      "Individual portraits",
      "Professional headshots",
      "Family portraits",
      "Personal branding",
      "Studio sessions",
    ],
    layout: "image-left",
  },
  {
    number: "04",
    title: "Event Photography",
    description:
      "Preserving the energy and special moments of every celebration.",
    image: unsplash("photo-1505236858219-8359eb29e329", 1200),
    alt: "Guests celebrating at a vibrant evening event",
    features: [
      "Birthday events",
      "Corporate events",
      "Engagements",
      "Social celebrations",
      "Event highlights",
    ],
    layout: "image-right",
  },
  {
    number: "05",
    title: "Fashion Photography",
    description:
      "Creative fashion imagery for designers, models and fashion brands.",
    image: unsplash("photo-1490481651871-ab68de25d43d", 1200),
    alt: "Fashion model posing in an editorial studio shoot",
    features: [
      "Editorial shoots",
      "Model portfolios",
      "Clothing photography",
      "Brand campaigns",
      "Creative concepts",
    ],
    layout: "image-left",
  },
  {
    number: "06",
    title: "Product Photography",
    description:
      "Professional product images that make your brand stand out.",
    image: unsplash("photo-1542291026-7eec264c27ff", 1200),
    alt: "Studio product shot of a sneaker on a clean background",
    features: [
      "E-commerce photography",
      "Commercial photography",
      "Product styling",
      "Studio photography",
      "Advertising visuals",
    ],
    layout: "image-right",
  },
]

export const process = {
  eyebrow: "HOW WE WORK",
  title: "From Your First Idea to the Final Frame.",
  steps: [
    {
      step: "01",
      title: "Discover",
      description:
        "Understand your requirements, vision and expectations.",
    },
    {
      step: "02",
      title: "Plan",
      description:
        "Discuss concepts, locations, schedules and creative direction.",
    },
    {
      step: "03",
      title: "Capture",
      description:
        "Execute the photoshoot with professional attention to detail.",
    },
    {
      step: "04",
      title: "Deliver",
      description: "Edit, finalize and deliver the photographs.",
    },
  ],
}

export const packages = [
  {
    name: "Essential",
    price: "₹9,999",
    popular: false,
    features: [
      "2 hours of photography",
      "50 edited photographs",
      "Digital gallery",
      "Standard editing",
      "Online delivery",
    ],
  },
  {
    name: "Premium",
    price: "₹19,999",
    popular: true,
    features: [
      "4 hours of photography",
      "100 edited photographs",
      "Premium editing",
      "Digital gallery",
      "Photo album consultation",
    ],
  },
  {
    name: "Luxury",
    price: "₹34,999",
    popular: false,
    features: [
      "8 hours of photography",
      "200 edited photographs",
      "Premium editing",
      "Priority delivery",
      "Premium album consultation",
      "Extended photography coverage",
    ],
  },
]

export const faqs = {
  eyebrow: "FAQs",
  title: "Frequently Asked Questions.",
  items: [
    {
      question: "How early should I book a photography session?",
      answer:
        "We recommend booking 4–8 weeks in advance for portraits and events, and 6–12 months ahead for weddings, especially during peak season.",
    },
    {
      question: "Do you provide edited photographs?",
      answer:
        "Yes. Every package includes professionally edited, high-resolution photographs delivered through a private online gallery.",
    },
    {
      question: "Can we select our photoshoot location?",
      answer:
        "Absolutely. We help you choose locations that suit your vision, lighting and comfort, whether studio, outdoor or a meaningful personal setting.",
    },
    {
      question: "How long does photo delivery take?",
      answer:
        "Standard delivery is typically 2–3 weeks after the shoot. Premium and Luxury packages include priority delivery for faster turnaround.",
    },
    {
      question: "Do you travel for destination photography?",
      answer:
        "Yes, we are available for destination assignments. Travel and accommodation are quoted separately based on the location.",
    },
    {
      question: "Can I customize a photography package?",
      answer:
        "Of course. Our packages are a starting point, and we are happy to tailor coverage, deliverables and timelines to your needs.",
    },
  ],
}

export const cta = {
  title: "Have a Story Worth Capturing?",
  description:
    "Let's turn your special moments into timeless photographs.",
  image: unsplash("photo-1515187029135-18ee286d815b", 2000),
  imageAlt: "Romantic wedding celebration in a warmly lit setting",
}