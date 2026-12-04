const unsplash = (id, w = 1600) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`

export const hero = {
  title: "Let's Start a Conversation.",
  description:
    "Every beautiful photograph begins with a conversation. Tell us about your plans, your ideas and the moments you want us to capture.",
  image: unsplash("photo-1521737711867-e3b97375f902", 2000),
  imageAlt: "Creative team collaborating around a table in a bright studio",
  breadcrumb: [{ label: "Home", to: "/" }, { label: "Contact" }],
}

export const intro = {
  title: "Let's Create Something Meaningful Together.",
  description:
    "Whether you're planning your wedding, celebrating a special occasion or looking for a professional photoshoot, we'd love to hear from you. Share your ideas with us and let's create something unforgettable.",
}

export const contactInfo = [
  {
    icon: "mail",
    title: "Email Us",
    value: "hello@8handsphotography.com",
    href: "mailto:hello@8handsphotography.com",
    supporting: "Send us your photography enquiry.",
  },
  {
    icon: "phone",
    title: "Call Us",
    value: "+91 98765 43210",
    href: "tel:+919876543210",
    supporting: "Let's discuss your photography requirements.",
  },
  {
    icon: "mapPin",
    title: "Our Studio",
    value: "Nagpur, Maharashtra, India",
    supporting: "Get in touch to discuss studio and outdoor sessions.",
  },
]

export const formOptions = {
  services: [
    "Wedding Photography",
    "Pre-Wedding Photography",
    "Portrait Photography",
    "Event Photography",
    "Fashion Photography",
    "Product Photography",
    "Other",
  ],
  budgets: [
    "Below ₹10,000",
    "₹10,000 – ₹20,000",
    "₹20,000 – ₹35,000",
    "₹35,000 – ₹50,000",
    "Above ₹50,000",
    "Not decided yet",
  ],
}

export const studio = {
  title: "Find Us & Connect With Us.",
  location: "Nagpur, Maharashtra, India",
  note: "Map is a placeholder until a verified studio address is provided.",
}

export const workingHours = {
  title: "Working Hours",
  rows: [
    { day: "Monday – Saturday", hours: "10:00 AM – 7:00 PM" },
    { day: "Sunday", hours: "By Appointment" },
  ],
}

export const socials = [
  { label: "Instagram", href: "", icon: "instagram" },
  { label: "Facebook", href: "", icon: "facebook" },
  { label: "Pinterest", href: "", icon: "pinterest" },
  { label: "YouTube", href: "", icon: "youtube" },
]

export const cta = {
  title: "Your Story Deserves to Be Captured.",
  description:
    "Let's turn your special moments into memories that last forever.",
}