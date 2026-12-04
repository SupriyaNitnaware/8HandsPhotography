import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { z } from "zod"
import { motion } from "framer-motion"
import { Loader2, Send } from "lucide-react"
import { toast } from "sonner"

import Container from "@/components/common/Container"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { formOptions } from "@/data/contact"
import { submitContact } from "@/lib/api"

const todayStart = new Date()
todayStart.setHours(0, 0, 0, 0)
const todayISO = todayStart.toISOString().split("T")[0]

const formSchema = z.object({
  fullName: z
    .string()
    .min(2, "Full name must be at least 2 characters."),
  email: z.string().email("Please enter a valid email address."),
  phone: z
    .string()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit Indian mobile number."),
  service: z.string().min(1, "Please select a photography service."),
  eventDate: z
    .string()
    .optional()
    .refine(
      (value) => !value || new Date(value) >= todayStart,
      "Event date cannot be in the past."
    ),
  location: z.string().optional(),
  budget: z.string().optional(),
  message: z
    .string()
    .min(10, "Message must be at least 10 characters."),
  website: z.string().optional().default(""),
})

const defaultValues = {
  fullName: "",
  email: "",
  phone: "",
  service: "",
  eventDate: "",
  location: "",
  budget: "",
  message: "",
  website: "",
}

function ContactForm() {
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues,
  })

  const { isSubmitting } = form.formState

  const onSubmit = async (values) => {
    try {
      const data = await submitContact(values)
      toast.success(
        data?.message ??
          "Thank you for contacting 8 Hands Photography! Your enquiry has been submitted successfully. We'll get back to you soon."
      )
      form.reset(defaultValues)
    } catch (error) {
      toast.error(
        error?.message ??
          "Sorry, we couldn't submit your enquiry right now. Please try again later."
      )
    }
  }

  return (
    <section id="enquiry-form" className="bg-ivory py-20 md:py-28">
      <Container className="max-w-content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-heading text-3xl leading-tight text-text-primary sm:text-4xl">
            Tell Us About Your Plans.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary">
            Fill in the details below and we&apos;ll be ready to discuss your
            photography requirements.
          </p>
        </motion.div>

        <Form {...form}>
          <form
            onSubmit={form.handleSubmit(onSubmit)}
            className="mx-auto mt-12 max-w-3xl rounded-lg border border-line bg-pure-white p-6 shadow-soft sm:p-10"
          >
            <div
              aria-hidden="true"
              className="absolute left-[-9999px] top-auto h-px w-px overflow-hidden"
            >
              <input
                type="text"
                tabIndex={-1}
                autoComplete="off"
                {...form.register("website")}
              />
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              <FormField
                control={form.control}
                name="fullName"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Enter your full name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input
                        type="email"
                        placeholder="Enter your email address"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="phone"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Phone Number</FormLabel>
                    <FormControl>
                      <Input
                        type="tel"
                        placeholder="Enter your phone number"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="service"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Photography Service</FormLabel>
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a service" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {formOptions.services.map((service) => (
                          <SelectItem key={service} value={service}>
                            {service}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="eventDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Event Date (optional)</FormLabel>
                    <FormControl>
                      <Input type="date" min={todayISO} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Event Location (optional)</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="Enter your event location"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="budget"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Estimated Budget (optional)</FormLabel>
                    <Select
                      value={field.value}
                      onValueChange={field.onChange}
                    >
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a budget range" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        {formOptions.budgets.map((budget) => (
                          <SelectItem key={budget} value={budget}>
                            {budget}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="message"
                render={({ field }) => (
                  <FormItem className="md:col-span-2">
                    <FormLabel>Message</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="Tell us more about your photography requirements..."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

            <Button
              type="submit"
              size="lg"
              disabled={isSubmitting}
              className="mt-8 w-full rounded-full bg-charcoal text-pure-white hover:bg-beige hover:text-charcoal"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="size-4 animate-spin" />
                  Sending...
                </>
              ) : (
                <>
                  Send Enquiry
                  <Send className="size-4" />
                </>
              )}
            </Button>
          </form>
        </Form>
      </Container>
    </section>
  )
}

export default ContactForm