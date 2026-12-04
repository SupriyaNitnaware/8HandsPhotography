import { motion } from "framer-motion"

import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import { team } from "@/data/team"

function CreativeTeam() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow="OUR PEOPLE"
          title="Meet Our Creative Team."
          description="Behind every successful photoshoot is a team working together to capture every detail."
        />

        {team.length === 0 ? (
          <p className="mt-12 text-center text-text-secondary">
            Team information is coming soon. Please check back later.
          </p>
        ) : (
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, index) => (
              <motion.article
                key={member.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group flex flex-col overflow-hidden rounded-lg border border-line bg-pure-white shadow-soft transition-shadow duration-300 hover:shadow-lift"
              >
                <div className="media-zoom aspect-[4/5] w-full overflow-hidden">
                  <img
                    src={member.image}
                    alt={member.alt}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col gap-2 p-6">
                  <h3 className="font-heading text-lg text-text-primary">
                    {member.name}
                  </h3>
                  <span className="text-xs font-medium uppercase tracking-[0.2em] text-beige">
                    {member.role}
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-text-secondary">
                    {member.bio}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        )}

        <p className="mt-8 text-center text-xs text-text-muted">
          Sample team placeholders — replace with verified team members, or
          reduce this list if the studio operates with a single photographer.
        </p>
      </Container>
    </section>
  )
}

export default CreativeTeam