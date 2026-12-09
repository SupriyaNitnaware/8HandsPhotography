import { motion } from "framer-motion"

import Container from "@/components/common/Container"
import PrimaryButton from "@/components/common/PrimaryButton"

function Booking() {
  return (
    <section className="py-20 md:py-28">
      <Container>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-2xl text-center"
        >
          <h2 className="font-heading text-3xl leading-tight text-charcoal sm:text-4xl">
            Book a Session
          </h2>
          <p className="mt-4 text-base leading-relaxed text-text-secondary">
            Tell us about your photography project and we&apos;ll get back to
            you to schedule your session.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mx-auto mt-12 max-w-xl rounded-lg border border-line bg-pure-white p-6 shadow-soft sm:p-10"
        >
          <form className="space-y-5" onSubmit={(e) => e.preventDefault()}>
            <div className="grid gap-5 md:grid-cols-2">
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-text-primary">
                  Full Name
                </label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="rounded-lg border border-line bg-ivory px-4 py-2.5 text-text-primary focus:border-beige focus:outline-none transition-colors"
                />
              </div>
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium text-text-primary">
                  Email Address
                </label>
                <input
                  type="email"
                  placeholder="Enter your email address"
                  className="rounded-lg border border-line bg-ivory px-4 py-2.5 text-text-primary focus:border-beige focus:outline-none transition-colors"
                />
              </div>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-primary">
                Phone Number
              </label>
              <input
                type="tel"
                placeholder="Enter your phone number"
                className="rounded-lg border border-line bg-ivory px-4 py-2.5 text-text-primary focus:border-beige focus:outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-primary">
                Photography Service
              </label>
              <select
                className="rounded-lg border border-line bg-ivory px-4 py-2.5 text-text-primary focus:border-beige focus:outline-none transition-colors appearance-none"
              >
                <option>Select a service</option>
                <option>Wedding Photography</option>
                <option>Pre-Wedding Photography</option>
                <option>Portrait Photography</option>
                <option>Event Photography</option>
                <option>Fashion Photography</option>
                <option>Product Photography</option>
                <option>Other</option>
              </select>
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-primary">
                Event Date (optional)
              </label>
              <input
                type="date"
                className="rounded-lg border border-line bg-ivory px-4 py-2.5 text-text-primary focus:border-beige focus:outline-none transition-colors"
              />
            </div>

            <div className="flex flex-col gap-1.5">
              <label className="text-sm font-medium text-text-primary">
                Message
              </label>
              <textarea
                rows={4}
                placeholder="Tell us more about your photography requirements..."
                className="rounded-lg border border-line bg-ivory px-4 py-2.5 text-text-primary focus:border-beige focus:outline-none transition-colors"
              />
            </div>

            <PrimaryButton type="submit" className="w-full">
              Send Booking Request
            </PrimaryButton>
          </form>
        </motion.div>
      </Container>
    </section>
  )
}

export default Booking
