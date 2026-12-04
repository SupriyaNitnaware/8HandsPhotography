import { motion } from "framer-motion"
import { Check } from "lucide-react"

import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import PrimaryButton from "@/components/common/PrimaryButton"
import { packages } from "@/data/services"
import { cn } from "@/lib/utils"

function PricingPackages() {
  return (
    <section id="packages" className="bg-ivory py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="OUR PACKAGES"
          title="Choose the Experience That Suits You."
          align="center"
          className="mx-auto"
        />

        <p className="mx-auto mt-4 max-w-2xl text-center text-sm text-text-muted">
          Illustrative placeholder pricing — final rates are confirmed
          personally based on your requirements.
        </p>

        <div className="mt-14 grid items-stretch gap-6 lg:grid-cols-3">
          {packages.map((pkg, index) => {
            const highlight = pkg.popular
            return (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={cn(
                  "relative flex flex-col gap-6 rounded-lg p-8 transition-shadow duration-300",
                  highlight
                    ? "bg-charcoal text-pure-white shadow-lift lg:-mt-4 lg:mb-[-1rem]"
                    : "border border-line bg-pure-white text-text-primary shadow-soft hover:shadow-lift"
                )}
              >
                {highlight ? (
                  <span className="absolute right-6 top-6 rounded-full bg-beige px-3 py-1 text-xs font-medium uppercase tracking-wide text-charcoal">
                    Most Popular
                  </span>
                ) : null}

                <div>
                  <h3
                    className={cn(
                      "font-heading text-2xl",
                      highlight ? "text-pure-white" : "text-text-primary"
                    )}
                  >
                    {pkg.name}
                  </h3>
                  <p
                    className={cn(
                      "mt-3 text-sm",
                      highlight ? "text-pure-white/70" : "text-text-muted"
                    )}
                  >
                    Starting price
                  </p>
                  <p
                    className={cn(
                      "mt-1 font-heading text-4xl",
                      highlight ? "text-beige" : "text-charcoal"
                    )}
                  >
                    {pkg.price}
                  </p>
                </div>

                <ul className="flex flex-1 flex-col gap-3">
                  {pkg.features.map((feature) => (
                    <li
                      key={feature}
                      className={cn(
                        "flex items-start gap-2 text-sm",
                        highlight ? "text-pure-white/80" : "text-text-secondary"
                      )}
                    >
                      <Check
                        className={cn(
                          "mt-0.5 size-4 shrink-0",
                          highlight ? "text-beige" : "text-beige"
                        )}
                      />
                      {feature}
                    </li>
                  ))}
                </ul>

                <PrimaryButton
                  to="/contact"
                  className={cn(
                    "w-full",
                    highlight
                      ? "bg-beige text-charcoal hover:bg-pure-white"
                      : ""
                  )}
                >
                  Book This Package
                </PrimaryButton>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default PricingPackages