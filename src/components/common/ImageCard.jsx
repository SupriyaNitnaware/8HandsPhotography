import { motion } from "framer-motion"

import { cn } from "@/lib/utils"

function ImageCard({
  src,
  alt = "",
  category,
  title,
  overlay = true,
  priority = false,
  ratio = "aspect-[4/5]",
  className,
  imgClassName,
}) {
  const showOverlay = overlay && (category || title)

  return (
    <motion.figure
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "group media-zoom relative overflow-hidden rounded-lg bg-muted shadow-soft",
        className
      )}
    >
      <div className={cn("w-full", ratio)}>
        <img
          src={src}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          className={cn(
            "h-full w-full object-cover",
            imgClassName
          )}
        />
      </div>

      {showOverlay ? (
        <figcaption className="pointer-events-none absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-charcoal/70 via-charcoal/10 to-transparent p-6 opacity-0 transition-opacity duration-500 ease-editorial group-hover:opacity-100">
          {category ? (
            <span className="text-xs font-medium uppercase tracking-[0.2em] text-beige">
              {category}
            </span>
          ) : null}
          {title ? (
            <span className="mt-1 font-heading text-xl text-pure-white">
              {title}
            </span>
          ) : null}
        </figcaption>
      ) : null}
    </motion.figure>
  )
}

export default ImageCard