import { useEffect, useMemo, useState } from "react"
import { useParams } from "react-router-dom"
import { ArrowLeft } from "lucide-react"

import Container from "@/components/common/Container"
import PrimaryButton from "@/components/common/PrimaryButton"
import ProjectHero from "@/components/sections/project-details/ProjectHero"
import ProjectIntroduction from "@/components/sections/project-details/ProjectIntroduction"
import ProjectInformation from "@/components/sections/project-details/ProjectInformation"
import FeaturedProjectImages from "@/components/sections/project-details/FeaturedProjectImages"
import ProjectGallery from "@/components/sections/project-details/ProjectGallery"
import PhotographerNote from "@/components/sections/project-details/PhotographerNote"
import RelatedProjects from "@/components/sections/project-details/RelatedProjects"
import ProjectNavigation from "@/components/sections/project-details/ProjectNavigation"
import ProjectCTA from "@/components/sections/project-details/ProjectCTA"
import GalleryLightbox from "@/components/sections/gallery/GalleryLightbox"
import {
  getProjectBySlug,
  getRelatedProjects,
  getAdjacentProjects,
} from "@/data/projects"

function ProjectDetails() {
  const { slug } = useParams()
  const project = getProjectBySlug(slug)
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [slug])

  const lightboxItems = useMemo(() => {
    if (!project) return []
    return project.gallery.map((image) => ({
      id: image.id,
      image: image.image,
      alt: image.alt,
      title: project.title,
      category: project.displayCategory,
      description: image.caption,
    }))
  }, [project])

  if (!project) {
    return (
      <section className="bg-ivory py-24">
        <Container className="flex flex-col items-center gap-6 text-center">
          <span className="font-heading text-6xl text-beige">404</span>
          <h1 className="font-heading text-3xl text-text-primary sm:text-4xl">
            This story could not be found.
          </h1>
          <p className="max-w-md text-text-secondary">
            The project you&apos;re looking for doesn&apos;t exist or may have
            been moved. Explore the full collection instead.
          </p>
          <div className="mt-2 flex flex-wrap justify-center gap-4">
            <PrimaryButton to="/portfolio">
              <ArrowLeft className="size-4" />
              Back to Portfolio
            </PrimaryButton>
          </div>
        </Container>
      </section>
    )
  }

  const related = getRelatedProjects(project)
  const { prev, next } = getAdjacentProjects(project)

  const handlePrev = () =>
    setLightboxIndex((index) =>
      (index - 1 + lightboxItems.length) % lightboxItems.length
    )
  const handleNext = () =>
    setLightboxIndex((index) => (index + 1) % lightboxItems.length)

  return (
    <>
      <ProjectHero project={project} />
      <ProjectIntroduction project={project} />
      <ProjectInformation project={project} />
      <FeaturedProjectImages project={project} />
      <ProjectGallery project={project} onOpen={setLightboxIndex} />
      <PhotographerNote project={project} />
      <RelatedProjects projects={related} />
      <ProjectNavigation prev={prev} next={next} />
      <ProjectCTA />

      <GalleryLightbox
        items={lightboxItems}
        index={lightboxIndex}
        onClose={() => setLightboxIndex(-1)}
        onPrev={handlePrev}
        onNext={handleNext}
      />
    </>
  )
}

export default ProjectDetails