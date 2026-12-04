import { z } from "zod"

const optionalText = (max) =>
  z
    .string()
    .trim()
    .max(max)
    .optional()
    .or(z.literal(""))
    .transform((value) => (value ? value : ""))

export const contactSchema = z.object({
  fullName: z
    .string()
    .trim()
    .min(2, "Full name must be at least 2 characters.")
    .max(120, "Full name is too long."),
  email: z
    .string()
    .trim()
    .email("Please provide a valid email address.")
    .max(200),
  phone: z
    .string()
    .trim()
    .regex(
      /^(\+?\d{1,3}[-.\s]?)?\d{10,15}$/,
      "Please provide a valid phone number."
    ),
  service: z.string().trim().min(1, "Please select a photography service.").max(120),
  eventDate: optionalText(40),
  location: optionalText(200),
  budget: optionalText(80),
  message: z
    .string()
    .trim()
    .min(10, "Message must be at least 10 characters.")
    .max(4000, "Message is too long."),
  website: z.string().max(0).optional().default(""),
})

export function validateContact(payload) {
  return contactSchema.safeParse(payload)
}