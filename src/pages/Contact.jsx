import { Toaster } from "sonner"

import ContactHero from "@/components/sections/contact/ContactHero"
import ContactIntroduction from "@/components/sections/contact/ContactIntroduction"
import ContactInfo from "@/components/sections/contact/ContactInfo"
import ContactForm from "@/components/sections/contact/ContactForm"
import StudioLocation from "@/components/sections/contact/StudioLocation"
import WorkingHours from "@/components/sections/contact/WorkingHours"
import ContactCTA from "@/components/sections/contact/ContactCTA"

function Contact() {
  return (
    <>
      <Toaster richColors position="top-center" />
      <ContactHero />
      <ContactIntroduction />
      <ContactInfo />
      <ContactForm />
      <StudioLocation />
      <WorkingHours />
      <ContactCTA />
    </>
  )
}

export default Contact