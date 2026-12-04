import { useNavigate } from "react-router-dom"
import { motion } from "framer-motion"

import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import SecondaryButton from "@/components/common/SecondaryButton"
import { intro } from "@/data/about"

function AboutStory() {
  const navigate = useNavigate()

  const discoverWork = () => {
    navigate("/")
    window.setTimeout(() => {
      document.getElementById("portfolio")?.scrollIntoView({ behavior: "smooth" })
    }, 80)
  }

  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <div className="grid items-center gap-12 md:grid-cols-2 md:gap-16">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            <div className="media-zoom group relative overflow-hidden rounded-lg shadow-lift">
              <div className="aspect-[4/5] w-full">
                <img
                  src={intro.portrait}
                  alt={intro.portraitAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>

            <div className="absolute -bottom-8 -right-4 hidden w-40 overflow-hidden rounded-lg border-4 border-ivory shadow-lift sm:block lg:-right-8 lg:w-52">
              <div className="aspect-square w-full">
                <img
                  src={intro.decorative}
                  alt={intro.decorativeAlt}
                  loading="lazy"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </motion.div>

          <div>
            <SectionHeading eyebrow={intro.eyebrow} title={intro.title} />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="mt-6 flex flex-col gap-4 text-base leading-relaxed text-text-secondary"
            >
              <p>{intro.body}</p>
              <p>{intro.approach}</p>
              <p>{intro.specialization}</p>
              <p className="text-text-primary">{intro.personal}</p>
            </motion.div>

            <div className="mt-8">
              <SecondaryButton onClick={discoverWork}>
                Discover Our Work
              </SecondaryButton>
            </div>
          </div>
        </div>
      </Container>
    </section>
  )
}

export default AboutStory