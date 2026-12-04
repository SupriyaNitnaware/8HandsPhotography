import { motion } from "framer-motion"

import { cn } from "@/lib/utils"

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  as: Tag = "h2",
  className,
}) {
  const centered = align === "center"

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "flex flex-col gap-3",
        centered ? "items-center text-center" : "items-start text-left",
        className
      )}
    >
      {eyebrow ? (
        <span className="text-xs font-medium uppercase tracking-[0.2em] text-beige">
          {eyebrow}
        </span>
      ) : null}

      <Tag className="font-heading text-3xl leading-tight text-text-primary sm:text-4xl md:text-5xl">
        {title}
      </Tag>

      {description ? (
        <p
          className={cn(
            "max-w-2xl text-base leading-relaxed text-text-secondary",
            centered && "mx-auto"
          )}
        >
          {description}
        </p>
      ) : null}
    </motion.div>
  )
}

export default SectionHeading