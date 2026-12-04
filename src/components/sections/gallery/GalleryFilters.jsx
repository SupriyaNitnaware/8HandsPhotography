import { motion } from "framer-motion"

import { categories } from "@/data/gallery"
import { cn } from "@/lib/utils"

function GalleryFilters({ active, onChange }) {
  return (
    <div
      role="group"
      aria-label="Filter gallery by category"
      className="flex gap-2 overflow-x-auto pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
    >
      {categories.map((category) => {
        const isActive = active === category
        return (
          <button
            key={category}
            type="button"
            onClick={() => onChange(category)}
            aria-pressed={isActive}
            className={cn(
              "relative shrink-0 rounded-full px-5 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige",
              isActive
                ? "bg-charcoal text-pure-white"
                : "border border-line bg-pure-white text-text-secondary hover:border-beige hover:text-charcoal"
            )}
          >
            {category}
            {isActive ? (
              <motion.span
                layoutId="filter-underline"
                className="absolute inset-0 -z-10 rounded-full bg-charcoal"
                transition={{ type: "spring", stiffness: 400, damping: 32 }}
              />
            ) : null}
          </button>
        )
      })}
    </div>
  )
}

export default GalleryFilters