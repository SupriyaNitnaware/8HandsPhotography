import { ZoomIn } from "lucide-react"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"

function GalleryCard({ item, onOpen }) {
  return (
    <motion.button
      type="button"
      onClick={() => onOpen(item.id)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className="group media-zoom relative block w-full overflow-hidden rounded-lg bg-muted text-left shadow-soft focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige focus-visible:ring-offset-2 focus-visible:ring-offset-ivory"
      aria-label={`View ${item.title}, ${item.category}`}
    >
      <div className={cn("w-full", item.ratio)}>
        <img
          src={item.image}
          alt={item.alt}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      </div>

      <div className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-charcoal/80 via-charcoal/10 to-transparent p-5 opacity-0 transition-opacity duration-500 ease-editorial group-hover:opacity-100">
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-beige">
          {item.category}
        </span>
        <span className="mt-1 font-heading text-lg text-pure-white">
          {item.title}
        </span>
      </div>

      <span className="pointer-events-none absolute right-4 top-4 flex size-10 items-center justify-center rounded-full bg-ivory/90 text-charcoal opacity-0 shadow-soft transition-opacity duration-300 group-hover:opacity-100">
        <ZoomIn className="size-5" />
      </span>
    </motion.button>
  )
}

export default GalleryCard