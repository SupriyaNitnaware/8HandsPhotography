import { Link } from "react-router-dom"
import { ArrowLeft, ArrowRight, Grid2x2 } from "lucide-react"

import Container from "@/components/common/Container"

function ProjectNavigation({ prev, next }) {
  return (
    <section className="border-t border-line bg-ivory py-10">
      <Container>
        <nav
          aria-label="Project navigation"
          className="flex flex-col items-stretch justify-between gap-4 sm:flex-row sm:items-center"
        >
          {prev ? (
            <Link
              to={`/portfolio/${prev.slug}`}
              className="group inline-flex items-center gap-3 text-left text-text-secondary transition-colors hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige"
            >
              <ArrowLeft className="size-5 shrink-0 transition-transform group-hover:-translate-x-0.5" />
              <span className="flex flex-col">
                <span className="text-xs uppercase tracking-[0.2em] text-text-muted">
                  Previous
                </span>
                <span className="text-sm font-medium">{prev.title}</span>
              </span>
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}

          <Link
            to="/portfolio"
            className="inline-flex items-center justify-center gap-2 rounded-full border border-charcoal px-6 py-2.5 text-sm font-medium text-charcoal transition-colors hover:bg-charcoal hover:text-pure-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige"
          >
            <Grid2x2 className="size-4" />
            Back to Portfolio
          </Link>

          {next ? (
            <Link
              to={`/portfolio/${next.slug}`}
              className="group inline-flex items-center justify-end gap-3 text-right text-text-secondary transition-colors hover:text-charcoal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige"
            >
              <span className="flex flex-col">
                <span className="text-xs uppercase tracking-[0.2em] text-text-muted">
                  Next
                </span>
                <span className="text-sm font-medium">{next.title}</span>
              </span>
              <ArrowRight className="size-5 shrink-0 transition-transform group-hover:translate-x-0.5" />
            </Link>
          ) : (
            <span className="hidden sm:block" />
          )}
        </nav>
      </Container>
    </section>
  )
}

export default ProjectNavigation