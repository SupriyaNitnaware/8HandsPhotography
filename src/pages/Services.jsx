import ServicesHero from "@/components/sections/ServicesHero"
import ServicesIntroduction from "@/components/sections/ServicesIntroduction"
import ServicesGrid from "@/components/sections/ServicesGrid"
import PhotographyProcess from "@/components/sections/PhotographyProcess"
import PricingPackages from "@/components/sections/PricingPackages"
import ServiceFAQ from "@/components/sections/ServiceFAQ"
import ServicesCTA from "@/components/sections/ServicesCTA"

function Services() {
  return (
    <>
      <ServicesHero />
      <ServicesIntroduction />
      <ServicesGrid />
      <PhotographyProcess />
      <PricingPackages />
      <ServiceFAQ />
      <ServicesCTA />
    </>
  )
}

export default Services