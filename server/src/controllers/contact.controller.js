import { validateContact } from "../validators/contact.validator.js"
import { sendContactEmail } from "../services/email.service.js"

export async function createContactEnquiry(req, res, next) {
  try {
    const payload = req.body ?? {}

    // Honeypot: pretend success for bots without sending an email.
    if (payload.website && String(payload.website).trim() !== "") {
      return res.status(200).json({
        success: true,
        message:
          "Thank you for contacting 8 Hands Photography! Your enquiry has been submitted successfully. We'll get back to you soon.",
      })
    }

    const parsed = validateContact(payload)
    if (!parsed.success) {
      return res.status(422).json({
        success: false,
        message: "Please check the form and try again.",
        errors: parsed.error.flatten().fieldErrors,
      })
    }

    await sendContactEmail(parsed.data)

    return res.status(200).json({
      success: true,
      message:
        "Thank you for contacting 8 Hands Photography! Your enquiry has been submitted successfully. We'll get back to you soon.",
    })
  } catch (error) {
    console.error("[contact-api] Failed to send email:", error?.message)
    return res.status(500).json({
      success: false,
      message:
        "Sorry, we couldn't submit your enquiry right now. Please try again later.",
    })
  }
}