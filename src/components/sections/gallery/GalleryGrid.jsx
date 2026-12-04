import GalleryCard from "@/components/sections/gallery/GalleryCard"

function GalleryGrid({ items, onOpen }) {
  return (
    <div
      id="gallery-grid"
      className="columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4"
    >
      {items.map((item) => (
        <div key={item.id} className="mb-5 break-inside-avoid">
          <GalleryCard item={item} onOpen={onOpen} />
        </div>
      ))}
    </div>
  )
}

export default GalleryGrid