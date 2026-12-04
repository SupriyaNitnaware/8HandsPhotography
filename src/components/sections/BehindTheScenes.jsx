import Container from "@/components/common/Container"
import SectionHeading from "@/components/common/SectionHeading"
import ImageCard from "@/components/common/ImageCard"
import { behindTheScenes } from "@/data/about"

function BehindTheScenes() {
  return (
    <section className="bg-ivory py-20 md:py-28">
      <Container>
        <SectionHeading
          eyebrow={behindTheScenes.eyebrow}
          title={behindTheScenes.title}
        />

        <div className="mt-12 columns-1 gap-5 sm:columns-2 lg:columns-3">
          {behindTheScenes.images.map((image) => (
            <div key={image.src} className="mb-5 break-inside-avoid">
              <ImageCard
                src={image.src}
                alt={image.alt}
                ratio={image.ratio}
                overlay={false}
              />
            </div>
          ))}
        </div>
      </Container>
    </section>
  )
}

export default BehindTheScenes