"use client"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ArrowLeft } from "lucide-react"
import ProjectImageCarousel from "@/components/project-image-carousel" // Import the new component

interface PortfolioPageProps {
  onNavigateToHome: () => void
}

export default function PortfolioPage({ onNavigateToHome }: PortfolioPageProps) {
  const projects = [
    {
      id: 1,
      title: "AI GENERATED IMAGES",
      description:
        "Created an extensive series of vintage and classic car imagery using advanced AI generation tools. Each image was meticulously crafted with attention to lighting, composition, and atmospheric details, then transformed into engaging short-form video content through post-production editing. This content strategy successfully drove consistent follower growth and engagement across social media platforms, demonstrating the powerful combination of AI creativity and strategic content marketing.",
      images: [
        "/ai-generated/shelby-route66.jpeg",
        "/ai-generated/toyota-sakura.jpeg",
        "/ai-generated/bmw-snow-drift.jpeg",
        "/ai-generated/glamping-tent.jpeg",
        "/ai-generated/mustang-drone.png",
        "/ai-generated/coastal-camping.jpeg",
      ],
      tags: ["AI Art Generation", "Creative Design", "Video Editing", "Social Media Strategy"],
    },
    {
      id: 2,
      title: "AI GENERATED VIDEOS",
      description:
        "This is one of my AI-generated videos that has received the most likes to date. The design concept features a seamless transformation from automotive sketches to photorealistic renderings, enhanced with rhythmic music beats to create dynamic tension and visual impact. This project demonstrates the creative potential of combining AI technology with strategic content design for maximum audience engagement.",
      images: ["https://hebbkx1anhila5yf.public.blob.vercel-storage.com/8%E6%9C%8824%E6%97%A5%281%29-c0v8jxjpjc0ROwRxgUFkKPGmn2pEAu.mp4", "/kristine-headshot-homepage.jpeg"],
      tags: ["AI Video Creation", "Concept Design", "Music Synchronization", "Visual Storytelling"],
      socialAccounts: [
        { name: "@Shelby", link: "https://xhslink.com/m/78eJ8OERCpe" },
        { name: "@小熊糖糖", link: "https://xhslink.com/m/2jdHiaQSnxd" },
      ],
    },
    {
      id: 4,
      title: "EVENTS MANAGEMENT",
      description:
        "During my tenure at Lendlease's senior living resort, I designed and executed comprehensive events—from intimate gatherings to large celebrations—managing all aspects including venue design, entertainment, and catering. These curated events became beloved highlights for residents and their families, fostering community connections and bringing joy, which was a career highlight for me.",
      images: [
        "/events/img-1139.jpeg",
        "/events/img-1149.jpeg",
        "/events/img-1147.jpeg",
        "/events/img-1141.jpeg",
        "/events/img-1142.jpeg",
        "/events/img-1140.jpeg",
      ],
      tags: ["Event Design", "Community Engagement", "Entertainment Coordination", "Guest Experience"],
    },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-100 to-blue-100 py-8">
      <nav className="bg-white/80 backdrop-blur-sm border-b border-purple-200 sticky top-0 z-50 mb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <Button
              variant="ghost"
              size="sm"
              onClick={onNavigateToHome}
              className="text-purple-700 hover:text-purple-900"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Home
            </Button>
            <h1 className="text-xl font-bold text-purple-800">MY PORTFOLIO</h1>
            <div className="w-10"></div> {/* Placeholder for balance */}
          </div>
        </div>
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {" "}
        {/* Increased vertical padding */}
        <h2 className="text-5xl font-bold text-purple-900 mb-12 text-center">Projects &amp; Artwork</h2>{" "}
        {/* Larger heading */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <Card
              key={project.id}
              className="group bg-white/70 backdrop-blur-sm border-purple-200 shadow-lg hover:shadow-2xl hover:border-purple-300 transition-all duration-300 transform hover:-translate-y-1" // Enhanced shadow and hover effect
            >
              <CardHeader className="p-0">
                <ProjectImageCarousel images={project.images} title={project.title} />
              </CardHeader>
              <CardContent className="p-6">
                {" "}
                {/* Consistent padding */}
                <CardTitle className="text-xl font-semibold text-purple-800 mb-3">{project.title}</CardTitle>
                <p className="text-sm text-gray-700 mb-4 text-left">{project.description}</p>{" "}
                {/* Adjusted text color */}
                {project.socialAccounts && (
                  <div className="mb-4">
                    <span className="text-xs text-purple-600 font-medium">RedNote: </span>
                    {project.socialAccounts.map((account, index) => (
                      <span key={index}>
                        <a
                          href={account.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-xs text-purple-700 hover:text-purple-900 underline hover:no-underline transition-colors"
                        >
                          {account.name}
                        </a>
                        {index < project.socialAccounts.length - 1 && (
                          <span className="text-xs text-purple-600 mx-1">|</span>
                        )}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="inline-flex items-center rounded-full bg-purple-100 px-2.5 py-0.5 text-xs font-medium text-purple-800 transition-colors duration-200 hover:bg-purple-800 hover:text-purple-100"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  )
}
