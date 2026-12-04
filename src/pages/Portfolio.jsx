import { useMemo, useState } from "react"
import { useNavigate } from "react-router-dom"

import Container from "@/components/common/Container"
import GalleryHero from "@/components/sections/gallery/GalleryHero"
import FeaturedCollection from "@/components/sections/gallery/FeaturedCollection"
import GalleryFilters from "@/components/sections/gallery/GalleryFilters"
import GalleryGrid from "@/components/sections/gallery/GalleryGrid"
import GalleryLoadMore from "@/components/sections/gallery/GalleryLoadMore"
import GalleryCTA from "@/components/sections/gallery/GalleryCTA"
import { gallery } from "@/data/gallery"
import { slugByCategory } from "@/data/projects"

const INITIAL_VISIBLE = 8
const STEP = 8

function Portfolio() {
  const navigate = useNavigate()
  const [activeCategory, setActiveCategory] = useState("All Work")
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE)

  const filtered = useMemo(
    () =>
      activeCategory === "All Work"
        ? gallery
        : gallery.filter((item) => item.category === activeCategory),
    [activeCategory]
  )

  const displayed = filtered.slice(0, visibleCount)
  const hasMore = visibleCount < filtered.length

  const openProject = (id) => {
    const item = gallery.find((entry) => entry.id === id)
    const slug = item ? slugByCategory[item.category] : null
    if (slug) navigate(`/portfolio/${slug}`)
  }

  return (
    <>
      <GalleryHero />
      <FeaturedCollection />

      <section className="bg-ivory pb-20 md:pb-28">
        <Container>
          <GalleryFilters
            active={activeCategory}
            onChange={(category) => {
              setActiveCategory(category)
              setVisibleCount(INITIAL_VISIBLE)
            }}
          />
          <div className="mt-8">
            <GalleryGrid items={displayed} onOpen={openProject} />
          </div>
          <GalleryLoadMore
            hasMore={hasMore}
            onClick={() => setVisibleCount((count) => count + STEP)}
          />
        </Container>
      </section>

      <GalleryCTA />
    </>
  )
}

export default Portfolio