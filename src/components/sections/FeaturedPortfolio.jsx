import { Link } from "react-router-dom"
import { ArrowUpRight } from "lucide-react"

import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import ImageCard from "@/components/common/ImageCard"
import { portfolio } from "@/data/home"

function FeaturedPortfolio() {
  return (
    <section id="portfolio" className="bg-ivory py-20 md:py-28">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <SectionHeading
            eyebrow="OUR SELECTED WORK"
            title="Stories Told Through Our Lens."
          />
          <Link
            to="/services"
            className="link-underline inline-flex shrink-0 items-center gap-2 text-sm font-medium text-charcoal transition-colors hover:text-beige"
          >
            View Portfolio
            <ArrowUpRight className="size-4" />
          </Link>
        </div>

        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {portfolio.map((item) => (
            <div key={item.category} className="mb-5 break-inside-avoid">
              <Link
                to="/services"
                className="block focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
                aria-label={`View ${item.category}`}
              >
                <ImageCard
                  src={item.image}
                  alt={item.alt}
                  category={item.category}
                  title={item.title}
                  ratio={item.ratio}
                />
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default FeaturedPortfolio