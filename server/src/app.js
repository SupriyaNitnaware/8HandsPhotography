import express from "express"
import cors from "cors"
import rateLimit from "express-rate-limit"

import contactRoutes from "./routes/contact.routes.js"

const app = express()

const allowedOrigins = (process.env.CORS_ORIGIN ?? "http://localhost:5173,http://localhost:5174")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean)

app.use(
  cors({
    origin(origin, callback) {
      // Allow non-browser tools (no Origin header) and whitelisted origins.
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true)
      }
      return callback(new Error("Not allowed by CORS"))
    },
  })
)

app.use(express.json({ limit: "16kb" }))

const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many requests. Please try again later.",
  },
})

app.use("/api/contact", contactLimiter)
app.use("/api", contactRoutes)

app.use((_req, res) => {
  res.status(404).json({ success: false, message: "Not found" })
})

app.use((error, _req, res, _next) => {
  console.error("[contact-api] Unhandled error:", error?.message)
  res.status(500).json({
    success: false,
    message: "Sorry, we couldn't submit your enquiry right now. Please try again later.",
  })
})

export default app