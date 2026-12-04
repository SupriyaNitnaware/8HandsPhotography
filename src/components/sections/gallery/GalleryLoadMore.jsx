import { Plus } from "lucide-react"

import PrimaryButton from "@/components/common/PrimaryButton"

function GalleryLoadMore({ hasMore, onClick }) {
  if (!hasMore) return null
  return (
    <div className="mt-12 flex justify-center">
      <PrimaryButton onClick={onClick}>
        Load More
        <Plus className="size-4" />
      </PrimaryButton>
    </div>
  )
}

export default GalleryLoadMore