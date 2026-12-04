import { Router } from "express"

import { createContactEnquiry } from "../controllers/contact.controller.js"

const router = Router()

router.post("/contact", createContactEnquiry)

export default router