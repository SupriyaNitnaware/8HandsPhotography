import { motion } from "framer-motion"

import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"

function ProjectIntroduction({ project }) {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container className="max-w-content">
        <SectionHeading eyebrow={project.title} title="Every Photograph Has a Story." />

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 flex flex-col gap-5 text-base leading-relaxed text-text-secondary"
        >
          <p>{project.introduction}</p>
          <p className="border-l-2 border-beige pl-5 text-text-primary">
            {project.perspective}
          </p>
        </motion.div>
      </Container>
    </section>
  )
}

export default ProjectIntroduction