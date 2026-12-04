const unsplash = (id, w = 1200) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const hero = {
  title: "The People Behind the Lens.",
  description:
    "Every beautiful photograph begins with a creative mind, a passionate heart and a team that believes in capturing moments that last forever.",
  image: unsplash("photo-1521737711867-e3b97375f902", 2000),
  imageAlt: "Creative photography team collaborating in a bright studio",
  breadcrumb: [{ label: "Home", to: "/" }, { label: "Our Team" }],
}

export const photographer = {
  label: "MEET THE PHOTOGRAPHER",
  title: "Passion Behind Every Frame.",
  description:
    "Photography is more than capturing an image. It is about understanding people, noticing little details and preserving emotions that deserve to be remembered. At 8 Hands Photography, our approach combines creativity, technical expertise and a genuine passion for storytelling.",
  name: "Photographer Name (placeholder)",
  role: "Lead Photographer (placeholder)",
  experience: "Editable — e.g. 8+ years",
  specialization: "Weddings, Portraits & Editorial",
  bio: "Add the photographer's real biography here. This is an editable placeholder and does not represent verified professional information.",
  image: unsplash("photo-1502982720700-bfff97f2ecac", 1200),
  imageAlt: "Portrait of the lead photographer holding a camera",
  socialLinks: { instagram: "", facebook: "" },
}

export const journey = {
  title: "Our Creative Journey.",
  milestones: [
    {
      date: "Editable Year",
      title: "The Beginning",
      description: "First steps into photography and a love for capturing everyday moments.",
    },
    {
      date: "Editable Year",
      title: "Finding Our Style",
      description: "Developing a unique photography perspective and visual voice.",
    },
    {
      date: "Editable Year",
      title: "Growing Together",
      description: "Building a creative team and expanding the range of services.",
    },
    {
      date: "Editable Year",
      title: "8 Hands Photography",
      description: "Establishing the 8 Hands Photography brand identity.",
    },
    {
      date: "Today",
      title: "Meaningful Stories",
      description: "Capturing meaningful stories and creating lasting memories.",
    },
  ],
}

export const team = [
  {
    name: "Team Member One (placeholder)",
    role: "Lead Photographer",
    bio: "Editable short biography. Replace with real team information.",
    image: unsplash("photo-1500648767791-00dcc994a43e", 800),
    alt: "Portrait of the lead photographer",
    socialLinks: { instagram: "", facebook: "" },
  },
  {
    name: "Team Member Two (placeholder)",
    role: "Wedding Photographer",
    bio: "Editable short biography. Replace with real team information.",
    image: unsplash("photo-1524504388940-b1c1722653e1", 800),
    alt: "Portrait of the wedding photographer",
    socialLinks: { instagram: "", facebook: "" },
  },
  {
    name: "Team Member Three (placeholder)",
    role: "Cinematographer",
    bio: "Editable short biography. Replace with real team information.",
    image: unsplash("photo-1506794778202-cad84cf45f1d", 800),
    alt: "Portrait of the cinematographer",
    socialLinks: { instagram: "", facebook: "" },
  },
  {
    name: "Team Member Four (placeholder)",
    role: "Photo Editor",
    bio: "Editable short biography. Replace with real team information.",
    image: unsplash("photo-1517841905240-472988babdf9", 800),
    alt: "Portrait of the photo editor",
    socialLinks: { instagram: "", facebook: "" },
  },
  {
    name: "Team Member Five (placeholder)",
    role: "Creative Director",
    bio: "Editable short biography. Replace with real team information.",
    image: unsplash("photo-1531123897727-8f129e1688ce", 800),
    alt: "Portrait of the creative director",
    socialLinks: { instagram: "", facebook: "" },
  },
  {
    name: "Team Member Six (placeholder)",
    role: "Production Assistant",
    bio: "Editable short biography. Replace with real team information.",
    image: unsplash("photo-1544005313-94ddf0286df2", 800),
    alt: "Portrait of the production assistant",
    socialLinks: { instagram: "", facebook: "" },
  },
]

export const philosophy = {
  title: "What We Believe In.",
  cards: [
    {
      icon: "book",
      title: "Authentic Storytelling",
      description:
        "We focus on genuine emotions and natural moments rather than forced expressions.",
    },
    {
      icon: "eye",
      title: "Creative Vision",
      description:
        "Every project deserves a thoughtful perspective and a unique visual identity.",
    },
    {
      icon: "search",
      title: "Attention to Detail",
      description: "From lighting to composition, every little detail matters.",
    },
    {
      icon: "infinity",
      title: "Timeless Memories",
      description:
        "We create photographs that remain meaningful for years to come.",
    },
  ],
}

export const specializations = [
  {
    icon: "heart",
    title: "Wedding Photography",
    description: "Emotion, tradition and celebration, captured honestly.",
  },
  {
    icon: "camera",
    title: "Pre-Wedding Photography",
    description: "Story-driven couple portraits before the big day.",
  },
  {
    icon: "user",
    title: "Portrait Photography",
    description: "Expressive portraits that reveal real personality.",
  },
  {
    icon: "calendar",
    title: "Event Photography",
    description: "The energy and highlights of every celebration.",
  },
  {
    icon: "sparkles",
    title: "Fashion Photography",
    description: "Editorial imagery with a bold, modern point of view.",
  },
  {
    icon: "package",
    title: "Product Photography",
    description: "Clean, commercial images that make brands stand out.",
  },
]

export const behindTheScenes = {
  title: "Life Behind the Camera.",
  description:
    "Take a look at the creative process, preparation and little moments that happen behind every photoshoot.",
  images: [
    {
      id: "bts1",
      image: unsplash("photo-1542038784456-1ea8e935640e"),
      alt: "Photographer adjusting a camera during a shoot",
      ratio: "aspect-[4/5]",
    },
    {
      id: "bts2",
      image: unsplash("photo-1526170375885-4d8ecf77b99f"),
      alt: "Camera and photography equipment laid out on a table",
      ratio: "aspect-[3/2]",
    },
    {
      id: "bts3",
      image: unsplash("photo-1527529482837-4698179dc6ce"),
      alt: "Crew preparing and working together at an event",
      ratio: "aspect-square",
    },
    {
      id: "bts4",
      image: unsplash("photo-1520390138845-fd2d229dd553"),
      alt: "Bright studio setup prepared for a photoshoot",
      ratio: "aspect-[3/2]",
    },
    {
      id: "bts5",
      image: unsplash("photo-1471341971476-ae15ff5dd4ea"),
      alt: "Camera used for outdoor photography",
      ratio: "aspect-[4/5]",
    },
    {
      id: "bts6",
      image: unsplash("photo-1464366400600-7168b8af9bc3"),
      alt: "Editing and post-production workspace inspiration",
      ratio: "aspect-square",
    },
  ],
}

export const process = {
  title: "How We Bring Your Story to Life.",
  steps: [
    {
      step: "01",
      title: "Understand",
      description: "We learn about your story, preferences and expectations.",
    },
    {
      step: "02",
      title: "Plan",
      description:
        "We prepare the creative direction, schedule and photography approach.",
    },
    {
      step: "03",
      title: "Capture",
      description: "We focus on meaningful moments and beautiful details.",
    },
    {
      step: "04",
      title: "Deliver",
      description:
        "We carefully select and edit photographs for a memorable final collection.",
    },
  ],
}