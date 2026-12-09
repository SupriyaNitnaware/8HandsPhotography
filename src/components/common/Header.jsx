import { useState, useEffect, useCallback } from "react"
import { NavLink, useLocation } from "react-router-dom"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X, ArrowUpRight } from "lucide-react"

import { cn } from "@/lib/utils"

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/team", label: "Our Team" },
  { to: "/contact", label: "Contact" },
]

function Header() {
  const location = useLocation()
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const isHome = location.pathname === "/"

  const handleScroll = useCallback(() => {
    setIsScrolled(window.scrollY > 10)
  }, [])

  useEffect(() => {
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [handleScroll])

  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = ""
    }
    return () => {
      document.body.style.overflow = ""
    }
  }, [isMobileMenuOpen])

  const toggleMobileMenu = () => setIsMobileMenuOpen((prev) => !prev)
  const closeMobileMenu = () => setIsMobileMenuOpen(false)

  const glassBg = "bg-[#191919]/48 backdrop-blur-[20px] border border-white/28 shadow-[0_8px_32px_rgba(0,0,0,0.12)]"
  const glassBgScrolled = "bg-[#191919]/60 backdrop-blur-[20px] border border-white/28 shadow-[0_8px_32px_rgba(0,0,0,0.18)]"

  return (
    <header className="relative z-20">
      <nav
        className={cn(
          "fixed top-0 left-0 right-0 z-20 transition-all duration-300 ease-editorial rounded-full py-3 items-center justify-between",
          isScrolled ? glassBgScrolled : glassBg,
        )}
        style={{
          marginTop: isHome ? 26 : 22,
          marginLeft: "auto",
          marginRight: "auto",
          maxWidth: "1320px",
          // height: isScrolled ? 68 : 68,
          height: "auto",
        }}
      >
        <div className="mx-auto flex w-full items-center justify-between px-5 sm:px-8 lg:px-12 max-w-[1320px]">
          <div className="flex items-center gap-4">
            <NavLink
              to="/"
              className="flex items-center gap-3 font-heading font-semibold text-white tracking-tight text-sm sm:text-base"
            >
              8 Hands Photography
            </NavLink>
            <div className="hidden sm:block w-px h-5 bg-white/20" />
          </div>

          <div className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === "/"}
                className={({ isActive }) =>
                  cn(
                    "text-xs sm:text-sm font-medium text-white transition-colors whitespace-nowrap",
                    isActive ? "text-beige" : "hover:text-beige"
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </div>

          <div className="hidden lg:flex items-center gap-4">
            <a
              href="/booking"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-2.5 text-xs sm:text-sm font-semibold text-charcoal whitespace-nowrap transition-colors hover:bg-white/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige"
            >
              Book a Session
              <ArrowUpRight className="size-3.5" />
            </a>
          </div>

          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={toggleMobileMenu}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              className="rounded-full p-2 text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-beige"
            >
              {isMobileMenuOpen ? <X className="size-5" /> : <Menu className="size-5" />}
            </button>
          </div>
        </div>

        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="lg:hidden absolute top-full left-0 right-0 bg-[#191919]/95 backdrop-blur-[20px] border border-white/28 shadow-[0_8px_32px_rgba(0,0,0,0.15)] rounded-full mt-3 p-4 z-30"
            >
              <div className="flex flex-col gap-3">
                {navItems.map((item) => (
                  <NavLink
                    key={item.to}
                    to={item.to}
                    end={item.to === "/"}
                    onClick={closeMobileMenu}
                    className={({ isActive }) =>
                      cn(
                        "px-4 py-2.5 rounded-full text-sm font-medium text-white transition-colors whitespace-nowrap",
                        isActive ? "bg-white/10 text-beige" : "hover:bg-white/5 hover:text-beige"
                      )
                    }
                  >
                    {item.label}
                  </NavLink>
                ))}
                <a
                  href="/booking"
                  onClick={closeMobileMenu}
                  className="px-4 py-2.5 rounded-full bg-white text-sm font-semibold text-charcoal text-center whitespace-nowrap transition-colors hover:bg-white/90"
                >
                  Book a Session
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  )
}

export default Header
