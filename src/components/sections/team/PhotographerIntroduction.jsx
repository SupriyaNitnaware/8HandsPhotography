import { motion } from "framer-motion"

import Container from "@/components/common/Container"
import { photographer } from "@/data/team"

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" width="1em" height="1em" {...props}>
      <rect x="2" y="2" width="20" height="20" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="1em" height="1em" {...props}>
      <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.45 2.89h-2.33v6.99A10 10 0 0 0 22 12Z" />
    </svg>
  )
}

function PhotographerIntroduction() {
  const socials = [
    { label: "Instagram", href: photographer.socialLinks.instagram, Icon: InstagramIcon },
    { label: "Facebook", href: photographer.socialLinks.facebook, Icon: FacebookIcon },
  ].filter((social) => social.href)

  const fields = [
    { label: "Name", value: photographer.name },
    { label: "Role", value: photographer.role },
    { label: "Experience", value: photographer.experience },
    { label: "Specialization", value: photographer.specialization },
  ]

  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="media-zoom group relative overflow-hidden rounded-lg shadow-lift"
          >
            <div className="aspect-[4/5] w-full">
              <img
                src={photographer.image}
                alt={photographer.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          <div>
            <span className="text-xs font-medium uppercase tracking-[0.3em] text-beige">
              {photographer.label}
            </span>
            <h2 className="mt-3 font-heading text-3xl leading-tight text-text-primary sm:text-4xl">
              {photographer.title}
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-5 text-base leading-relaxed text-text-secondary"
            >
              {photographer.description}
            </motion.p>

            <dl className="mt-8 grid gap-4 sm:grid-cols-2">
              {fields.map((field) => (
                <div key={field.label} className="flex flex-col gap-1">
                  <dt className="text-xs font-medium uppercase tracking-[0.2em] text-text-muted">
                    {field.label}
                  </dt>
                  <dd className="text-sm font-medium text-text-primary">
                    {field.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 text-sm leading-relaxed text-text-secondary">
              {photographer.bio}
            </p>

            {socials.length > 0 ? (
              <div className="mt-6 flex gap-3">
                {socials.map(({ label, href, Icon }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={label}
                    className="flex size-10 items-center justify-center rounded-full border border-line text-charcoal transition-colors hover:border-beige hover:bg-beige focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige"
                  >
                    <Icon className="size-4" />
                  </a>
                ))}
              </div>
            ) : null}

            <p className="mt-6 text-xs text-text-muted">
              Placeholder profile — replace with verified photographer details.
            </p>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default PhotographerIntroduction