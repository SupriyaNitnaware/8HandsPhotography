import Container from "@/components/common/Container"

function ProjectInformation({ project }) {
  const fields = [
    { label: "Project", value: project.title },
    { label: "Category", value: project.displayCategory },
    { label: "Location", value: project.location },
    { label: "Event Date", value: project.eventDate },
    { label: "Photographer", value: project.photographer },
    { label: "Style", value: project.photographyStyle },
    { label: "Duration", value: project.duration },
  ]

  return (
    <section className="bg-ivory pb-20 md:pb-28">
      <Container>
        <dl className="grid gap-x-10 gap-y-6 rounded-lg border border-line bg-pure-white p-8 shadow-soft sm:grid-cols-2 lg:grid-cols-4">
          {fields.map((field) => (
            <div key={field.label} className="flex flex-col gap-1">
              <dt className="text-xs font-medium uppercase tracking-[0.2em] text-text-muted">
                {field.label}
              </dt>
              <dd className="text-sm font-medium text-text-primary">
                {field.value}
              </dd>
            </div>
          ))}
        </dl>
        <p className="mt-4 text-xs text-text-muted">
          Sample project details — placeholder content, not verified client
          information.
        </p>
      </Container>
    </section>
  )
}

export default ProjectInformation