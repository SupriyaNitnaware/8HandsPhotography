import { Link } from "react-router-dom"
import { motion } from "framer-motion"
import {
  ArrowUpRight,
  Calendar,
  Camera,
  Heart,
  Package,
  Sparkles,
  User,
} from "lucide-react"

import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import { specializations } from "@/data/team"

const iconMap = {
  heart: Heart,
  camera: Camera,
  user: User,
  calendar: Calendar,
  sparkles: Sparkles,
  package: Package,
}

function TeamSpecializations() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <SectionHeading eyebrow="OUR EXPERTISE" title="Our Creative Expertise." />

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {specializations.map((item, index) => {
            const Icon = iconMap[item.icon] ?? Camera
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col gap-4 rounded-lg border border-line bg-pure-white p-6 shadow-soft transition-shadow duration-300 hover:shadow-lift"
              >
                <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-charcoal">
                  <Icon className="size-5" />
                </span>
                <h3 className="font-heading text-lg text-text-primary">
                  {item.title}
                </h3>
                <p className="flex-1 text-sm leading-relaxed text-text-secondary">
                  {item.description}
                </p>
                <Link
                  to="/services"
                  className="link-underline inline-flex w-fit items-center gap-2 text-sm font-medium text-charcoal transition-colors hover:text-beige"
                >
                  Explore Service
                  <ArrowUpRight className="size-4" />
                </Link>
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default TeamSpecializations