import { motion } from "framer-motion"
import { Mail, MapPin, Phone } from "lucide-react"

import Container from "@/components/common/Container"
import { contactInfo } from "@/data/contact"

const iconMap = { mail: Mail, phone: Phone, mapPin: MapPin }

function ContactInfo() {
  return (
    <section className="bg-ivory py-20 md:py-24">
      <Container>
        <div className="grid gap-6 md:grid-cols-3">
          {contactInfo.map((info, index) => {
            const Icon = iconMap[info.icon] ?? Mail
            const content = (
              <>
                <span className="flex size-12 items-center justify-center rounded-full bg-secondary text-charcoal">
                  <Icon className="size-5" />
                </span>
                <h3 className="font-heading text-lg text-text-primary">
                  {info.title}
                </h3>
                <p className="break-words text-sm font-medium text-charcoal">
                  {info.value}
                </p>
                <p className="text-sm leading-relaxed text-text-secondary">
                  {info.supporting}
                </p>
              </>
            )

            return (
              <motion.div
                key={info.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.1,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="flex flex-col gap-3 rounded-lg border border-line bg-pure-white p-7 shadow-soft transition-shadow duration-300 hover:shadow-lift"
              >
                {info.href ? (
                  <a
                    href={info.href}
                    className="flex flex-col gap-3 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige"
                  >
                    {content}
                  </a>
                ) : (
                  <div className="flex flex-col gap-3">{content}</div>
                )}
              </motion.div>
            )
          })}
        </div>
      </Container>
    </section>
  )
}

export default ContactInfo