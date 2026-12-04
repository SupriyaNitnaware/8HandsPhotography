import { cn } from "@/lib/utils"

function SectionDivider({ className }) {
  return (
    <hr
      role="separator"
      className={cn("border-0 border-t border-line", className)}
    />
  )
}

export default SectionDivider