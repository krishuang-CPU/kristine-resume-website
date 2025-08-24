"use client"

import { useState, useRef, useEffect } from "react"
import Image from "next/image"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"

interface ProjectImageCarouselProps {
  images: string[]
  title: string // For alt text
}

export default function ProjectImageCarousel({ images, title }: ProjectImageCarouselProps) {
  const [currentIndex, setCurrentIndex] = useState(0)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)

  // Filter out the portrait image, keep only videos and other images
  const filteredImages = images.filter((image) => !image.includes("kristine-headshot-homepage.jpeg"))

  useEffect(() => {
    if (isModalOpen && videoRef.current) {
      videoRef.current.volume = 0.5 // Set volume to 50%
    }
  }, [isModalOpen])

  const goToNext = () => {
    setCurrentIndex((prevIndex) => (prevIndex + 1) % filteredImages.length)
  }

  const goToPrevious = () => {
    setCurrentIndex((prevIndex) => (prevIndex - 1 + filteredImages.length) % filteredImages.length)
  }

  const handleVideoClick = () => {
    if (isVideo) {
      setIsModalOpen(true)
    }
  }

  if (!filteredImages || filteredImages.length === 0) {
    return (
      <div className="w-full aspect-[3/4] bg-gray-200 flex items-center justify-center rounded-t-lg">
        <span className="text-gray-500">No Image</span>
      </div>
    )
  }

  const currentFile = filteredImages[currentIndex]?.toLowerCase()
  const isVideo = currentFile?.endsWith(".mp4") || currentFile?.endsWith(".mov") || currentFile?.endsWith(".webm")

  return (
    <div className="relative w-full aspect-[3/4] overflow-hidden rounded-t-lg">
      {isVideo ? (
        <div className="cursor-pointer" onClick={handleVideoClick}>
          <video
            src={filteredImages[currentIndex]}
            className="w-full h-full object-cover transition-transform duration-300 ease-in-out"
            autoPlay
            muted
            loop
            playsInline
          />
        </div>
      ) : (
        <Image
          src={filteredImages[currentIndex] || "/placeholder.svg"}
          alt={`${title} - Image ${currentIndex + 1}`}
          width={225}
          height={400}
          className="w-full h-full object-cover transition-transform duration-300 ease-in-out"
        />
      )}

      {filteredImages.length > 1 && (
        <>
          {/* Navigation Buttons */}
          <Button
            variant="ghost"
            size="icon"
            onClick={goToPrevious}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full p-1"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            onClick={goToNext}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white rounded-full p-1"
            aria-label="Next image"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>

          {/* Dots */}
          <div className="absolute bottom-2 left-0 right-0 flex justify-center space-x-1">
            {filteredImages.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full ${
                  index === currentIndex ? "bg-white" : "bg-white/50"
                } transition-colors duration-200`}
                aria-label={`View image ${index + 1}`}
              />
            ))}
          </div>
        </>
      )}

      {/* Video Modal */}
      {isModalOpen && isVideo && (
        <div
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50"
          onClick={() => setIsModalOpen(false)}
        >
          <div className="relative max-w-4xl max-h-[90vh] w-full h-full flex items-center justify-center p-4">
            <video
              ref={videoRef}
              src={filteredImages[currentIndex]}
              className="max-w-full max-h-full object-contain"
              controls
              autoPlay
              loop
              controlsList="nodownload"
            />
            <button
              onClick={() => setIsModalOpen(false)}
              className="absolute top-4 right-4 text-white text-2xl hover:text-gray-300"
              aria-label="Close video"
            >
              ×
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
