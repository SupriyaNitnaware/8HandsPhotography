import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import ServiceCard from "@/components/sections/ServiceCard"
import SectionDivider from "@/components/common/SectionDivider"
import { services } from "@/data/services"

function ServicesGrid() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="PHOTOGRAPHY SERVICES"
          title="Crafted for Every Kind of Story."
          align="center"
          className="mx-auto"
        />

        <div className="mt-16 flex flex-col gap-16 md:gap-24">
          {services.map((service, index) => (
            <div key={service.number} className="flex flex-col gap-16 md:gap-24">
              <ServiceCard service={service} />
              {index < services.length - 1 ? <SectionDivider /> : null}
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default ServicesGrid