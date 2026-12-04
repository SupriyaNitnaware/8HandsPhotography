import { useEffect, useRef } from "react"
import { AnimatePresence, motion } from "framer-motion"
import { ChevronLeft, ChevronRight, X } from "lucide-react"

function GalleryLightbox({ items, index, onClose, onPrev, onNext }) {
  const open = index !== null && index >= 0 && index < items.length
  const closeRef = useRef(null)
  const item = open ? items[index] : null

  useEffect(() => {
    if (!open) return
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    closeRef.current?.focus()

    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose()
      else if (event.key === "ArrowLeft") onPrev()
      else if (event.key === "ArrowRight") onNext()
    }
    window.addEventListener("keydown", handleKeyDown)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleKeyDown)
    }
  }, [open, onClose, onPrev, onNext])

  return (
    <AnimatePresence>
      {open ? (
        <motion.div
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 p-4 sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${item.title}, ${item.category}`}
        >
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Close viewer"
            className="absolute right-4 top-4 z-10 flex size-11 items-center justify-center rounded-full bg-pure-white/10 text-pure-white transition-colors hover:bg-pure-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige"
          >
            <X className="size-5" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onPrev()
            }}
            aria-label="Previous image"
            className="absolute left-2 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-pure-white/10 text-pure-white transition-colors hover:bg-pure-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige sm:left-6"
          >
            <ChevronLeft className="size-6" />
          </button>

          <button
            type="button"
            onClick={(event) => {
              event.stopPropagation()
              onNext()
            }}
            aria-label="Next image"
            className="absolute right-2 top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full bg-pure-white/10 text-pure-white transition-colors hover:bg-pure-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige sm:right-6"
          >
            <ChevronRight className="size-6" />
          </button>

          <motion.figure
            key={item.id}
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="flex max-h-full max-w-5xl flex-col items-center gap-4"
            onClick={(event) => event.stopPropagation()}
          >
            <img
              src={item.image}
              alt={item.alt}
              className="max-h-[75vh] w-auto max-w-full rounded-md object-contain"
            />
            <figcaption className="text-center">
              <span className="text-xs font-medium uppercase tracking-[0.2em] text-beige">
                {item.category}
              </span>
              <p className="mt-1 font-heading text-xl text-pure-white">
                {item.title}
              </p>
              {item.description ? (
                <p className="mx-auto mt-1 max-w-xl text-sm text-pure-white/70">
                  {item.description}
                </p>
              ) : null}
              <p className="mt-2 text-xs text-pure-white/50">
                {index + 1} / {items.length}
              </p>
            </figcaption>
          </motion.figure>
        </motion.div>
      ) : null}
    </AnimatePresence>
  )
}

export default GalleryLightbox