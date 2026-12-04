import { gallery } from "@/data/gallery"

const byCategory = (category) =>
  gallery.filter((item) => item.category === category)

const toGallery = (category) =>
  byCategory(category).map((item) => ({
    id: item.id,
    image: item.image,
    alt: item.alt,
    caption: item.description,
    ratio: item.ratio,
  }))

const toFeatured = (category, count = 3) =>
  byCategory(category)
    .slice(0, count)
    .map((item) => ({ image: item.image, alt: item.alt }))

export const projects = [
  {
    id: 1,
    slug: "royal-wedding-story",
    title: "A Celebration of Forever",
    category: "Weddings",
    displayCategory: "Wedding Photography",
    subtitle:
      "An intimate wedding story filled with emotions, traditions and unforgettable moments.",
    location: "Nagpur, Maharashtra",
    eventDate: "Editable Sample Date",
    photographer: "8 Hands Photography",
    photographyStyle: "Candid & Editorial",
    duration: "2 Days",
    coverImage: byCategory("Weddings")[0].image,
    introduction:
      "From the quiet anticipation before the ceremony to the joyful celebrations that followed, every moment of this wedding was filled with emotion. Our goal was to capture these memories naturally and preserve the story through timeless photographs.",
    perspective:
      "We worked unobtrusively in the background, letting real moments unfold while keeping an eye on light, composition and the small details that make a day unforgettable.",
    photographerNote:
      "Every project gives us an opportunity to see the world from a different perspective. We believe in capturing genuine emotions, natural interactions and the little details that make every story unique.",
    featuredImages: toFeatured("Weddings"),
    gallery: toGallery("Weddings"),
  },
  {
    id: 2,
    slug: "romantic-pre-wedding",
    title: "Before Forever",
    category: "Pre-Weddings",
    displayCategory: "Pre-Wedding Photography",
    subtitle:
      "A relaxed, story-driven session celebrating a couple's connection ahead of the big day.",
    location: "Nagpur, Maharashtra",
    eventDate: "Editable Sample Date",
    photographer: "8 Hands Photography",
    photographyStyle: "Cinematic & Natural",
    duration: "4 Hours",
    coverImage: byCategory("Pre-Weddings")[0].image,
    introduction:
      "This pre-wedding session was all about ease and authenticity. We wandered through meaningful locations, chased soft evening light and let the couple simply be themselves, resulting in a gallery that feels honest and warm.",
    perspective:
      "Our approach was to guide gently rather than pose rigidly, creating space for spontaneous laughter and quiet in-between moments.",
    photographerNote:
      "Every project gives us an opportunity to see the world from a different perspective. We believe in capturing genuine emotions, natural interactions and the little details that make every story unique.",
    featuredImages: toFeatured("Pre-Weddings"),
    gallery: toGallery("Pre-Weddings"),
  },
  {
    id: 3,
    slug: "elegant-portrait-session",
    title: "The Real You",
    category: "Portraits",
    displayCategory: "Portrait Photography",
    subtitle:
      "Personal, expressive portraits that reveal character, confidence and calm.",
    location: "Studio, Nagpur",
    eventDate: "Editable Sample Date",
    photographer: "8 Hands Photography",
    photographyStyle: "Studio & Editorial",
    duration: "2 Hours",
    coverImage: byCategory("Portraits")[0].image,
    introduction:
      "A portrait session designed to feel comfortable and collaborative. Through soft directional light and simple direction, we created a set of images that reflect genuine personality rather than a stiff pose.",
    perspective:
      "We focused on expression and connection, using light and shadow to add depth while keeping the finish natural and timeless.",
    photographerNote:
      "Every project gives us an opportunity to see the world from a different perspective. We believe in capturing genuine emotions, natural interactions and the little details that make every story unique.",
    featuredImages: toFeatured("Portraits"),
    gallery: toGallery("Portraits"),
  },
  {
    id: 4,
    slug: "grand-event-celebration",
    title: "An Evening to Recall",
    category: "Events",
    displayCategory: "Event Photography",
    subtitle:
      "Preserving the energy, colour and special moments of a vibrant celebration.",
    location: "Nagpur, Maharashtra",
    eventDate: "Editable Sample Date",
    photographer: "8 Hands Photography",
    photographyStyle: "Documentary & Vibrant",
    duration: "6 Hours",
    coverImage: byCategory("Events")[0].image,
    introduction:
      "This event was a whirlwind of colour, movement and connection. We moved through the room discreetly, documenting candid interactions and the atmosphere that made the evening so memorable.",
    perspective:
      "Our aim was to balance wide, atmospheric frames with intimate details, capturing both the scale and the feeling of the celebration.",
    photographerNote:
      "Every project gives us an opportunity to see the world from a different perspective. We believe in capturing genuine emotions, natural interactions and the little details that make every story unique.",
    featuredImages: toFeatured("Events"),
    gallery: toGallery("Events"),
  },
  {
    id: 5,
    slug: "editorial-fashion-story",
    title: "Editorial Stories",
    category: "Fashion",
    displayCategory: "Fashion Photography",
    subtitle:
      "Creative fashion imagery built around movement, texture and mood.",
    location: "Studio, Nagpur",
    eventDate: "Editable Sample Date",
    photographer: "8 Hands Photography",
    photographyStyle: "Editorial & Bold",
    duration: "5 Hours",
    coverImage: byCategory("Fashion")[0].image,
    introduction:
      "A fashion editorial exploring bold styling and graphic composition. We combined directional lighting with confident posing to create a story that feels modern, striking and cohesive.",
    perspective:
      "We collaborated closely with the styling team, using texture and colour to shape a narrative that carries through every frame.",
    photographerNote:
      "Every project gives us an opportunity to see the world from a different perspective. We believe in capturing genuine emotions, natural interactions and the little details that make every story unique.",
    featuredImages: toFeatured("Fashion"),
    gallery: toGallery("Fashion"),
  },
  {
    id: 6,
    slug: "premium-product-showcase",
    title: "Crafted to Perfection",
    category: "Products",
    displayCategory: "Product Photography",
    subtitle:
      "Refined commercial product images that make a brand stand out.",
    location: "Studio, Nagpur",
    eventDate: "Editable Sample Date",
    photographer: "8 Hands Photography",
    photographyStyle: "Commercial & Minimal",
    duration: "3 Hours",
    coverImage: byCategory("Products")[0].image,
    introduction:
      "A clean, detail-focused product shoot designed for e-commerce and campaigns. Through controlled lighting and considered composition, each frame lets the product speak for itself.",
    perspective:
      "We prioritised clarity and consistency, ensuring every image feels cohesive across a catalogue while highlighting unique details.",
    photographerNote:
      "Every project gives us an opportunity to see the world from a different perspective. We believe in capturing genuine emotions, natural interactions and the little details that make every story unique.",
    featuredImages: toFeatured("Products"),
    gallery: toGallery("Products"),
  },
]

export const slugByCategory = {
  Weddings: "royal-wedding-story",
  "Pre-Weddings": "romantic-pre-wedding",
  Portraits: "elegant-portrait-session",
  Events: "grand-event-celebration",
  Fashion: "editorial-fashion-story",
  Products: "premium-product-showcase",
}

export const getProjectBySlug = (slug) =>
  projects.find((project) => project.slug === slug)

export const getRelatedProjects = (current, count = 3) => {
  const sameCategory = projects.filter(
    (project) =>
      project.id !== current.id && project.category === current.category
  )
  const others = projects.filter(
    (project) =>
      project.id !== current.id && project.category !== current.category
  )
  return [...sameCategory, ...others].slice(0, count)
}

export const getAdjacentProjects = (current) => {
  const index = projects.findIndex((project) => project.id === current.id)
  const prev = projects[(index - 1 + projects.length) % projects.length]
  const next = projects[(index + 1) % projects.length]
  return { prev, next }
}