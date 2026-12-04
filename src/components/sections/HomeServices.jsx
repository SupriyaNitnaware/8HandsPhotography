import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import { ArrowUpRight } from "lucide-react"

import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import PrimaryButton from "@/components/common/PrimaryButton"
import { services } from "@/data/home"

function HomeServices() {
  return (
    <section className="bg-charcoal py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="WHAT WE DO"
          title="Photography That Speaks Without Words."
          className="[&_span]:text-beige [&_h2]:text-pure-white"
        />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <motion.article
              key={service.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.5,
                delay: index * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="group flex flex-col overflow-hidden rounded-lg bg-pure-white/5 ring-1 ring-pure-white/10 transition-shadow duration-300 hover:shadow-lift"
            >
              <div className="media-zoom aspect-[4/3] w-full overflow-hidden">
                <img
                  src={service.image}
                  alt={service.alt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-3 p-6">
                <h3 className="font-heading text-xl text-pure-white">
                  {service.title}
                </h3>
                <p className="flex-1 text-sm leading-relaxed text-pure-white/70">
                  {service.description}
                </p>
                <Link
                  to="/services"
                  className="link-underline mt-2 inline-flex w-fit items-center gap-2 text-sm font-medium text-beige transition-colors hover:text-pure-white"
                >
                  Explore Service
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </motion.article>
          ))}
        </div>

        <div className="mt-12 flex justify-center">
          <PrimaryButton
            to="/services"
            className="bg-beige text-charcoal hover:bg-pure-white"
          >
            View All Services
          </PrimaryButton>
        </div>
      </Container>
    </section>
  )
}

export default HomeServices