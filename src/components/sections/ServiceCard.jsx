import { motion } from "framer-motion"
import { ArrowUpRight, Check } from "lucide-react"

import PrimaryButton from "@/components/common/PrimaryButton"
import SecondaryButton from "@/components/common/SecondaryButton"
import { cn } from "@/lib/utils"

function ServiceCard({ service }) {
  const imageFirst = service.layout !== "image-right"

  const scrollToPackages = () => {
    document.getElementById("packages")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="grid items-center gap-8 md:grid-cols-2 md:gap-14"
    >
      <div
        className={cn(
          "media-zoom group relative overflow-hidden rounded-lg shadow-lift",
          !imageFirst && "md:order-2"
        )}
      >
        <div className="aspect-[4/3] w-full">
          <img
            src={service.image}
            alt={service.alt}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover"
          />
        </div>
        <span className="absolute left-5 top-5 flex size-12 items-center justify-center rounded-full bg-ivory/90 font-heading text-lg text-charcoal shadow-soft">
          {service.number}
        </span>
      </div>

      <div className={cn(!imageFirst && "md:order-1")}>
        <h3 className="font-heading text-2xl text-text-primary sm:text-3xl">
          {service.title}
        </h3>
        <p className="mt-3 text-base leading-relaxed text-text-secondary">
          {service.description}
        </p>

        <ul className="mt-6 grid gap-2 sm:grid-cols-2">
          {service.features.map((feature) => (
            <li
              key={feature}
              className="flex items-center gap-2 text-sm text-text-primary"
            >
              <Check className="size-4 shrink-0 text-beige" />
              {feature}
            </li>
          ))}
        </ul>

        <div className="mt-8 flex flex-wrap gap-4">
          <PrimaryButton to="/contact">
            Book Now
            <ArrowUpRight className="size-4" />
          </PrimaryButton>
          <SecondaryButton onClick={scrollToPackages}>
            Explore Service
          </SecondaryButton>
        </div>
      </div>
    </motion.article>
  )
}

export default ServiceCard