import { Outlet } from "react-router-dom"
import { motion } from "framer-motion"

import Header from "@/components/common/Header"
import { cn } from "@/lib/utils"

function MainLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />

      <motion.main
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className={cn("mx-auto w-full flex-1", { "": true })}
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
