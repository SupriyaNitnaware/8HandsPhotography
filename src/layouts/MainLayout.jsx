import { NavLink, Outlet } from "react-router-dom"
import { Camera } from "lucide-react"
import { motion } from "framer-motion"

import { cn } from "@/lib/utils"

const navItems = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/portfolio", label: "Portfolio" },
  { to: "/team", label: "Our Team" },
  { to: "/contact", label: "Contact" },
]

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b">
        <nav className="mx-auto flex items-center justify-between px-4 py-4">
          <NavLink to="/" className="flex items-center gap-2 font-semibold">
            <Camera className="size-5" />
            <span>8 Hands Photography</span>
          </NavLink>
          <ul className="flex items-center gap-1">
            {navItems.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    cn(
                      "rounded-md px-3 py-2 text-sm font-medium transition-colors",
                      isActive
                        ? "bg-accent text-accent-foreground"
                        : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                    )
                  }
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <motion.main
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="mx-auto w-full flex-1"
      >
        <Outlet />
      </motion.main>

      <footer className="border-t">
        <div className="mx-auto px-4 py-6 text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} 8 Hands Photography
        </div>
      </footer>
    </div>
  )
}

export default MainLayout