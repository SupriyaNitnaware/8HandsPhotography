const unsplash = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const hero = {
  label: "OUR STORY",
  title: "Behind the Lens.",
  subtitle:
    "Every photograph has a story, and we are here to capture the moments that make life beautiful.",
  image: unsplash("photo-1519167758481-83f550bb49b3", 2000),
  imageAlt: "Elegant wedding venue ready for a celebration",
  breadcrumb: [{ label: "Home", to: "/" }, { label: "About" }],
}

export const intro = {
  eyebrow: "ABOUT 8 HANDS PHOTOGRAPHY",
  title: "More Than Pictures, We Capture Emotions.",
  body: "8 Hands Photography is a creative photography studio dedicated to capturing authentic emotions, meaningful celebrations and unforgettable memories. Through creativity, passion and attention to detail, we transform special moments into timeless visual stories.",
  approach:
    "Our approach is personal and unobtrusive. We take the time to understand you, then let genuine moments unfold naturally in front of the lens.",
  specialization:
    "We specialize in wedding, pre-wedding, portrait, event, fashion and product photography, adapting our craft to the story each client wants to tell.",
  personal:
    "Led by a small team of passionate photographers, the studio blends a documentary eye with an editorial finish on every project.",
  portrait: unsplash("photo-1502982720700-bfff97f2ecac", 1200),
  portraitAlt: "Photographer smiling while holding a professional camera",
  decorative: unsplash("photo-1471341971476-ae15ff5dd4ea", 800),
  decorativeAlt: "Vintage camera resting on a wooden surface",
}

export const journey = {
  eyebrow: "OUR JOURNEY",
  title: "Every Great Story Has a Beginning.",
  milestones: [
    {
      date: "The Beginning",
      title: "A Love for the Frame",
      description:
        "Our passion for photography started with a love for capturing everyday moments and the beauty in ordinary life.",
    },
    {
      date: "Growing Creatively",
      title: "Finding Our Voice",
      description:
        "We expanded into wedding, portrait and event photography, refining a style rooted in honest emotion.",
    },
    {
      date: "Building Our Brand",
      title: "8 Hands Photography",
      description:
        "We established 8 Hands Photography as a professional identity, built on trust, craft and consistency.",
    },
    {
      date: "Today",
      title: "Still Telling Stories",
      description:
        "We continue to create meaningful visual stories for clients, one thoughtful frame at a time.",
    },
  ],
}

export const philosophy = {
  eyebrow: "WHAT WE BELIEVE",
  title: "Photography Is the Art of Preserving Emotions.",
  cards: [
    {
      icon: "book",
      title: "Authentic Storytelling",
      description: "Capturing genuine emotions and natural moments.",
    },
    {
      icon: "eye",
      title: "Creative Vision",
      description: "Finding beauty in every frame.",
    },
    {
      icon: "search",
      title: "Attention to Detail",
      description: "Making every photograph meaningful.",
    },
    {
      icon: "infinity",
      title: "Timeless Memories",
      description:
        "Creating photographs that remain special for generations.",
    },
  ],
}

export const statistics = [
  { value: 8, suffix: "+", label: "Years of Experience" },
  { value: 250, suffix: "+", label: "Happy Clients" },
  { value: 500, suffix: "+", label: "Projects Completed" },
  { value: 100, suffix: "+", label: "Events Covered" },
]

export const behindTheScenes = {
  eyebrow: "BEHIND THE CAMERA",
  title: "The Moments Behind Every Photograph.",
  images: [
    {
      src: unsplash("photo-1542038784456-1ea8e935640e", 1000),
      alt: "Photographer adjusting a camera during a shoot",
      ratio: "aspect-[4/5]",
    },
    {
      src: unsplash("photo-1464366400600-7168b8af9bc3", 1000),
      alt: "Wedding photoshoot setup with floral arrangements",
      ratio: "aspect-[4/3]",
    },
    {
      src: unsplash("photo-1520390138845-fd2d229dd553", 1000),
      alt: "Bright photography studio environment with soft lighting",
      ratio: "aspect-square",
    },
    {
      src: unsplash("photo-1527529482837-4698179dc6ce", 1000),
      alt: "Crew working together while covering a live event",
      ratio: "aspect-[4/3]",
    },
    {
      src: unsplash("photo-1526170375885-4d8ecf77b99f", 1000),
      alt: "Camera and photography equipment laid out on a table",
      ratio: "aspect-[4/5]",
    },
  ],
}

export const approach = {
  eyebrow: "HOW WE WORK",
  title: "Our Creative Approach.",
  steps: [
    {
      step: "01",
      title: "Understanding Your Story",
      description:
        "We begin by listening — learning what matters most to you and the story you want to tell.",
    },
    {
      step: "02",
      title: "Planning Your Photoshoot",
      description:
        "Together we shape the locations, mood and details that will bring your vision to life.",
    },
    {
      step: "03",
      title: "Capturing Every Moment",
      description:
        "On the day, we blend into the background and capture honest, unrepeatable moments.",
    },
    {
      step: "04",
      title: "Delivering Beautiful Memories",
      description:
        "We carefully curate and edit each frame, delivering a gallery you will treasure for years.",
    },
  ],
}

export const cta = {
  title: "Let's Tell Your Story.",
  subtitle:
    "Every special moment deserves to be captured beautifully. Let's create something unforgettable together.",
  image: unsplash("photo-1537633552985-df8429e8048b", 2000),
  imageAlt: "Romantic wedding moment captured in warm evening light",
}