const unsplash = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const hero = {
  eyebrow: "8 HANDS PHOTOGRAPHY",
  title: "Every Moment Has a Story.",
  subtitle:
    "We capture emotions, preserve memories and turn life's beautiful moments into timeless photographs.",
  image: unsplash("photo-1519741497674-611481863552", 2000),
  imageAlt: "Bride and groom sharing a quiet moment on their wedding day",
}

export const about = {
  eyebrow: "BEHIND THE LENS",
  title: "More Than Pictures, We Capture Emotions.",
  description:
    "8 Hands Photography is a creative studio specializing in capturing meaningful moments. We blend artistic vision with a documentary approach to tell the honest story behind every frame.",
  approach:
    "Backed by years of experience and a deeply personal creative process, we take the time to understand your story before we ever pick up the camera.",
  image: unsplash("photo-1554048612-b6a482bc67e5", 1200),
  imageAlt: "Photographer holding a professional camera in natural light",
}

export const portfolio = [
  {
    category: "Wedding Photography",
    title: "A Day to Remember",
    image: unsplash("photo-1465495976277-4387d4b0b4c6", 1200),
    alt: "Newly married couple walking together after their ceremony",
    ratio: "aspect-[4/5]",
  },
  {
    category: "Pre-Wedding Photography",
    title: "Before Forever",
    image: unsplash("photo-1522673607200-164d1b6ce486", 1000),
    alt: "Couple laughing together during a pre-wedding shoot",
    ratio: "aspect-[4/3]",
  },
  {
    category: "Portrait Photography",
    title: "The Real You",
    image: unsplash("photo-1500648767791-00dcc994a43e", 1000),
    alt: "Studio portrait of a man in soft directional light",
    ratio: "aspect-square",
  },
  {
    category: "Event Photography",
    title: "Moments in Motion",
    image: unsplash("photo-1511578314322-379afb476865", 1000),
    alt: "Guests celebrating at a lively evening event",
    ratio: "aspect-[4/3]",
  },
  {
    category: "Fashion Photography",
    title: "Editorial Stories",
    image: unsplash("photo-1483985988355-763728e1935b", 1000),
    alt: "Fashion model posing in an editorial studio setting",
    ratio: "aspect-square",
  },
  {
    category: "Product Photography",
    title: "Crafted to Perfection",
    image: unsplash("photo-1523275335684-37898b6baf30", 1000),
    alt: "Minimal product shot of a wristwatch on a clean surface",
    ratio: "aspect-[4/3]",
  },
]

export const services = [
  {
    title: "Wedding Photography",
    description:
      "Honest, cinematic coverage of your celebration, from the quiet anticipation to the last dance.",
    image: unsplash("photo-1511285560929-80b456fea0bc", 1000),
    alt: "Wedding couple surrounded by guests throwing petals",
  },
  {
    title: "Pre-Wedding Photography",
    description:
      "Relaxed, story-driven sessions that celebrate your connection ahead of the big day.",
    image: unsplash("photo-1529634806980-85c3dd6d34ac", 1000),
    alt: "Couple embracing outdoors during a golden-hour session",
  },
  {
    title: "Portrait Photography",
    description:
      "Timeless individual and family portraits that reveal genuine personality and character.",
    image: unsplash("photo-1524504388940-b1c1722653e1", 1000),
    alt: "Woman in a sunlit portrait with warm tones",
  },
  {
    title: "Event Photography",
    description:
      "Discreet, professional documentation of conferences, launches and celebrations of every scale.",
    image: unsplash("photo-1492684223066-81342ee5ff30", 1000),
    alt: "Crowd enjoying an evening event with stage lighting",
  },
]

export const benefits = [
  {
    icon: "sparkles",
    title: "Creative Storytelling",
    description:
      "Every shoot is approached as a narrative, weaving genuine emotion into a cohesive visual story.",
  },
  {
    icon: "award",
    title: "Professional Quality",
    description:
      "Premium equipment and meticulous editing deliver images worthy of your most important memories.",
  },
  {
    icon: "eye",
    title: "Attention to Detail",
    description:
      "From light and composition to the smallest expression, nothing escapes our considered eye.",
  },
  {
    icon: "heart",
    title: "Personalized Experience",
    description:
      "A calm, collaborative process tailored to your comfort, your vision and your unique story.",
  },
]

export const statistics = [
  { value: 8, suffix: "+", label: "Years of Experience" },
  { value: 250, suffix: "+", label: "Happy Clients" },
  { value: 500, suffix: "+", label: "Projects Completed" },
  { value: 100, suffix: "+", label: "Events Covered" },
]

export const testimonials = [
  {
    name: "Ananya & Rohan",
    initials: "AR",
    service: "Wedding Photography",
    rating: 5,
    quote:
      "8 Hands Photography captured our wedding exactly as it felt — warm, honest and full of life. Every photo takes us right back to that day.",
  },
  {
    name: "Priya Mehta",
    initials: "PM",
    service: "Portrait Photography",
    rating: 5,
    quote:
      "I have never felt so comfortable in front of a camera. The portraits are genuinely me, and the quality is absolutely gallery-worthy.",
  },
  {
    name: "Karan & Diya",
    initials: "KD",
    service: "Pre-Wedding Photography",
    rating: 5,
    quote:
      "Our pre-wedding shoot felt like a fun afternoon with friends. The team's creativity turned simple moments into art we will treasure forever.",
  },
]

export const cta = {
  title: "Let's Create Something Beautiful Together.",
  subtitle: "Your special moments deserve to be remembered forever.",
  image: unsplash("photo-1519225421980-715cb0215aed", 2000),
  imageAlt: "Elegant wedding reception setup with warm lighting",
}