import { cn } from "@/lib/utils"

function Input({ className, type = "text", ...props }) {
  return (
    <input
      type={type}
      data-slot="input"
      className={cn(
        "flex h-11 w-full rounded-md border border-input bg-pure-white px-3 py-2 text-sm text-text-primary shadow-xs transition-colors placeholder:text-text-muted focus-visible:border-beige focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige/40 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive",
        className
      )}
      {...props}
    />
  )
}

export { Input }