import { motion } from "framer-motion"
import { Clock } from "lucide-react"

import Container from "@/components/common/Container"
import { workingHours, socials } from "@/data/contact"
import { cn } from "@/lib/utils"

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

function YoutubeIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="1em" height="1em" {...props}>
      <path d="M23.5 6.2a3 3 0 0 0-2.11-2.12C19.5 3.55 12 3.55 12 3.55s-7.5 0-9.39.53A3 3 0 0 0 .5 6.2 31.3 31.3 0 0 0 0 12a31.3 31.3 0 0 0 .5 5.8 3 3 0 0 0 2.11 2.12c1.89.53 9.39.53 9.39.53s7.5 0 9.39-.53a3 3 0 0 0 2.11-2.12A31.3 31.3 0 0 0 24 12a31.3 31.3 0 0 0-.5-5.8ZM9.6 15.27V8.73L15.2 12l-5.6 3.27Z" />
    </svg>
  )
}

function PinterestIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" width="1em" height="1em" {...props}>
      <path d="M12 0a12 12 0 0 0-4.37 23.17c-.05-.94-.01-2.06.24-3.08l1.29-5.47s-.32-.64-.32-1.58c0-1.48.86-2.58 1.93-2.58.91 0 1.35.68 1.35 1.5 0 .91-.58 2.28-.88 3.55-.25 1.06.53 1.92 1.58 1.92 1.9 0 3.36-2 3.36-4.89 0-2.56-1.84-4.35-4.47-4.35-3.05 0-4.84 2.29-4.84 4.66 0 .92.35 1.91.8 2.45.09.1.1.2.07.31l-.3 1.23c-.05.2-.16.24-.37.14-1.39-.65-2.26-2.69-2.26-4.33 0-3.53 2.56-6.77 7.39-6.77 3.88 0 6.9 2.76 6.9 6.45 0 3.85-2.43 6.95-5.8 6.95-1.13 0-2.2-.59-2.57-1.29l-.7 2.67c-.25.97-.93 2.19-1.39 2.93A12 12 0 1 0 12 0Z" />
    </svg>
  )
}

const iconMap = {
  instagram: InstagramIcon,
  facebook: FacebookIcon,
  pinterest: PinterestIcon,
  youtube: YoutubeIcon,
}

function WorkingHours() {
  return (
    <section className="bg-charcoal py-20 md:py-24">
      <Container>
        <div className="grid gap-12 md:grid-cols-2 md:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5"
          >
            <div className="flex items-center gap-3">
              <Clock className="size-5 text-beige" />
              <h2 className="font-heading text-2xl text-pure-white">
                {workingHours.title}
              </h2>
            </div>
            <dl className="flex flex-col gap-3">
              {workingHours.rows.map((row) => (
                <div
                  key={row.day}
                  className="flex items-center justify-between gap-4 border-b border-pure-white/10 pb-3 text-sm"
                >
                  <dt className="text-pure-white/70">{row.day}</dt>
                  <dd className="text-pure-white">{row.hours}</dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="flex flex-col gap-5"
          >
            <h2 className="font-heading text-2xl text-pure-white">
              Follow Our Work
            </h2>
            <div className="flex flex-wrap gap-3">
              {socials.map((social) => {
                const Icon = iconMap[social.icon] ?? InstagramIcon
                const classes = cn(
                  "flex size-11 items-center justify-center rounded-full border border-pure-white/20 text-pure-white/80 transition-colors",
                  social.href
                    ? "hover:border-beige hover:bg-beige hover:text-charcoal"
                    : "cursor-not-allowed opacity-50"
                )
                return social.href ? (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={social.label}
                    className={classes}
                  >
                    <Icon className="size-5" />
                  </a>
                ) : (
                  <span
                    key={social.label}
                    className={classes}
                    aria-disabled="true"
                    title="Social link coming soon"
                  >
                    <Icon className="size-5" />
                  </span>
                )
              })}
            </div>
            <p className="text-sm text-pure-white/60">
              Social links are placeholders and can be configured in the contact
              data file.
            </p>
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export default WorkingHours