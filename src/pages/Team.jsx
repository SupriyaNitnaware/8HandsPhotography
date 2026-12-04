import { useState } from "react"

import TeamHero from "@/components/sections/team/TeamHero"
import PhotographerIntroduction from "@/components/sections/team/PhotographerIntroduction"
import PhotographyJourney from "@/components/sections/team/PhotographyJourney"
import CreativeTeam from "@/components/sections/team/CreativeTeam"
import PhotographyPhilosophy from "@/components/sections/team/PhotographyPhilosophy"
import TeamSpecializations from "@/components/sections/team/TeamSpecializations"
import BehindTheScenes from "@/components/sections/team/BehindTheScenes"
import CreativeProcess from "@/components/sections/team/CreativeProcess"
import TeamTestimonials from "@/components/sections/team/TeamTestimonials"
import TeamCTA from "@/components/sections/team/TeamCTA"
import GalleryLightbox from "@/components/sections/gallery/GalleryLightbox"
import { behindTheScenes } from "@/data/team"

const lightboxItems = behindTheScenes.images.map((image) => ({
  id: image.id,
  image: image.image,
  alt: image.alt,
  title: "Life Behind the Camera",
  category: "Behind the Scenes",
  description: image.alt,
}))

function Team() {
  const [lightboxIndex, setLightboxIndex] = useState(-1)

  const handlePrev = () =>
    setLightboxIndex(
      (index) => (index - 1 + lightboxItems.length) % lightboxItems.length
    )
  const handleNext = () =>
    setLightboxIndex((index) => (index + 1) % lightboxItems.length)

  return (
    <>
      <TeamHero />
      <PhotographerIntroduction />
      <PhotographyJourney />
      <CreativeTeam />
      <PhotographyPhilosophy />
      <TeamSpecializations />
      <BehindTheScenes onOpen={setLightboxIndex} />
      <CreativeProcess />
      <TeamTestimonials />
      <TeamCTA />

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

export default Team