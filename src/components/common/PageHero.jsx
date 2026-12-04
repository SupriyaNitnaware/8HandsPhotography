import { Link } from "react-router-dom"
import { motion } from "framer-motion"

import Container from "@/components/common/Container"
import { cn } from "@/lib/utils"

function PageHero({ title, subtitle, breadcrumb = [], className }) {
  return (
    <section className={cn("border-b border-line bg-ivory", className)}>
      <Container className="py-16 sm:py-20 md:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-4"
        >
          {breadcrumb.length > 0 ? (
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs uppercase tracking-[0.2em] text-text-muted"
            >
              {breadcrumb.map((crumb, index) => (
                <span key={index} className="flex items-center gap-2">
                  {crumb.to ? (
                    <Link
                      to={crumb.to}
                      className="transition-colors hover:text-charcoal"
                    >
                      {crumb.label}
                    </Link>
                  ) : (
                    <span className="text-charcoal">{crumb.label}</span>
                  )}
                  {index < breadcrumb.length - 1 ? (
                    <span aria-hidden="true">/</span>
                  ) : null}
                </span>
              ))}
            </nav>
          ) : null}

          <h1 className="font-heading text-4xl leading-tight text-text-primary sm:text-5xl md:text-6xl">
            {title}
          </h1>

          {subtitle ? (
            <p className="max-w-2xl text-base leading-relaxed text-text-secondary sm:text-lg">
              {subtitle}
            </p>
          ) : null}
        </motion.div>
      </Container>
    </section>
  )
}

export default PageHero