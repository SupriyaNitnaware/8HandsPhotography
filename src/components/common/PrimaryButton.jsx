import { Link } from "react-router-dom"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"

const MotionLink = motion(Link)

const base =
  "inline-flex items-center justify-center gap-2 rounded-full px-8 py-3 text-sm font-medium tracking-wide transition-colors duration-300 ease-editorial focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige focus-visible:ring-offset-2 focus-visible:ring-offset-ivory disabled:pointer-events-none disabled:opacity-50"

function PrimaryButton({
  children,
  to,
  href,
  type = "button",
  className,
  ...props
}) {
  const classes = cn(
    base,
    "bg-charcoal text-pure-white hover:bg-beige hover:text-charcoal",
    className
  )
  const motionProps = {
    whileHover: { y: -2 },
    whileTap: { y: 0 },
    transition: { duration: 0.2, ease: [0.22, 1, 0.36, 1] },
  }

  if (to) {
    return (
      <MotionLink to={to} className={classes} {...motionProps} {...props}>
        {children}
      </MotionLink>
    )
  }

  if (href) {
    return (
      <motion.a
        href={href}
        className={classes}
        {...motionProps}
        {...props}
      >
        {children}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      className={classes}
      {...motionProps}
      {...props}
    >
      {children}
    </motion.button>
  )
}

export default PrimaryButton