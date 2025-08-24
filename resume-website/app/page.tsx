"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Mail, Phone, MapPin, Calendar, GraduationCap, Briefcase, Award, Menu, X } from "lucide-react"
import Homepage from "./homepage"
import ResumePageChinese from "./resume-page-chinese" // Chinese version
import ResumePage from "./resume-page" // English version
import PortfolioPage from "./portfolio-page" // New: Portfolio page
import LoadingSpinner from "@/components/loading-spinner"
import PageTransition from "@/components/page-transition"

export default function App() {
  const [currentPage, setCurrentPage] = useState<"home" | "resume" | "resume-chinese" | "portfolio">("home")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  const handlePageTransition = (page: "home" | "resume" | "resume-chinese" | "portfolio") => {
    setIsLoading(true)

    // Simulate loading time for smooth transition
    setTimeout(() => {
      setCurrentPage(page)
      setIsLoading(false)
    }, 800)
  }

  const navigateToResume = () => {
    handlePageTransition("resume")
  }

  const navigateToChineseResume = () => {
    handlePageTransition("resume-chinese")
  }

  const navigateToEnglishResume = () => {
    handlePageTransition("resume")
  }

  const navigateToHome = () => {
    handlePageTransition("home")
  }

  const navigateToPortfolio = () => {
    handlePageTransition("portfolio")
  }

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const triggerConfetti = () => {
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 3000) // Hide confetti after 3 seconds
  }

  // Show loading spinner during transitions
  if (isLoading) {
    return <LoadingSpinner />
  }

  if (currentPage === "home") {
    return (
      <PageTransition isLoading={isLoading}>
        <Homepage onNavigateToResume={navigateToResume} onNavigateToPortfolio={navigateToPortfolio} />
      </PageTransition>
    )
  }

  if (currentPage === "resume-chinese") {
    return (
      <PageTransition isLoading={isLoading}>
        <ResumePageChinese onNavigateToHome={navigateToHome} onNavigateToEnglishResume={navigateToEnglishResume} />
      </PageTransition>
    )
  }

  if (currentPage === "resume") {
    return (
      <PageTransition isLoading={isLoading}>
        <ResumePage onNavigateToHome={navigateToHome} onNavigateToChineseResume={navigateToChineseResume} />
      </PageTransition>
    )
  }

  if (currentPage === "portfolio") {
    return (
      <PageTransition isLoading={isLoading}>
        <PortfolioPage onNavigateToHome={navigateToHome} />
      </PageTransition>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-yellow-50">
      {/* Navigation Bar */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-amber-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <h1 className="text-xl font-bold text-amber-800">Kristine Huang</h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <a
                  href="#about"
                  className="text-amber-700 hover:text-amber-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  About
                </a>
                <a
                  href="#experience"
                  className="text-amber-700 hover:text-amber-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Experience
                </a>
                <a
                  href="#education"
                  className="text-amber-700 hover:text-amber-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Education
                </a>
                <a
                  href="#skills"
                  className="text-amber-700 hover:text-amber-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  Skills
                </a>
                <Button size="sm" className="bg-amber-600 hover:bg-amber-700" onClick={navigateToChineseResume}>
                  中文
                </Button>
              </div>
            </div>

            {/* Mobile menu button */}
            <div className="md:hidden">
              <Button variant="ghost" size="sm" onClick={toggleMobileMenu}>
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-amber-200">
            <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
              <a
                href="#about"
                className="text-amber-700 hover:text-amber-900 block px-3 py-2 rounded-md text-base font-medium"
              >
                About
              </a>
              <a
                href="#experience"
                className="text-amber-700 hover:text-amber-900 block px-3 py-2 rounded-md text-base font-medium"
              >
                Experience
              </a>
              <a
                href="#education"
                className="text-amber-700 hover:text-amber-900 block px-3 py-2 rounded-md text-base font-medium"
              >
                Education
              </a>
              <a
                href="#skills"
                className="text-amber-700 hover:text-amber-900 block px-3 py-2 rounded-md text-base font-medium"
              >
                Skills
              </a>
              <div className="px-3 py-2">
                <Button size="sm" className="bg-amber-600 hover:bg-amber-700 w-full" onClick={navigateToChineseResume}>
                  中文
                </Button>
              </div>
            </div>
          </div>
        )}
      </nav>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Sidebar - Personal Information */}
          <div className="lg:col-span-1">
            <Card className="bg-white/70 backdrop-blur-sm border-amber-200 sticky top-24">
              <CardContent className="p-6">
                {/* Profile Photo */}
                <div className="text-center mb-6 relative">
                  <div
                    className="w-32 h-32 mx-auto mb-4 rounded-full overflow-hidden border-4 border-amber-200 cursor-pointer hover:border-amber-300 transition-colors transform hover:scale-105 transition-transform relative"
                    onClick={triggerConfetti}
                  >
                    <Image
                      src="/kristine-headshot.png"
                      alt="Kristine Huang"
                      width={128}
                      height={128}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  {/* Confetti Animation */}
                  {showConfetti && (
                    <div className="fixed inset-0 pointer-events-none z-50">
                      {[...Array(60)].map((_, i) => {
                        const angle = (i * 360) / 60 // Distribute evenly in a circle
                        const distance = 50 + Math.random() * 200 // Random distance from center
                        const colors = [
                          "#ff6b6b",
                          "#4ecdc4",
                          "#45b7d1",
                          "#96ceb4",
                          "#feca57",
                          "#ff9ff3",
                          "#54a0ff",
                          "#5f27cd",
                          "#00d2d3",
                          "#ff9f43",
                          "#10ac84",
                          "#ee5a24",
                        ]

                        return (
                          <div
                            key={i}
                            className="absolute"
                            style={{
                              left: "50%",
                              top: "50%",
                              transform: "translate(-50%, -50%)",
                              animation: `confetti-spread-${i} 2s ease-out forwards`,
                            }}
                          >
                            <div
                              className="w-3 h-8 rounded-sm"
                              style={{
                                backgroundColor: colors[Math.floor(Math.random() * colors.length)],
                                transform: `rotate(${Math.random() * 360}deg)`,
                                boxShadow: "0 2px 4px rgba(0,0,0,0.2)",
                              }}
                            />
                            <style jsx>{`
                              @keyframes confetti-spread-${i} {
                                0% {
                                  transform: translate(-50%, -50%) scale(0);
                                  opacity: 1;
                                }
                                50% {
                                  transform: translate(
                                    calc(-50% + ${Math.cos((angle * Math.PI) / 180) * distance}px), 
                                    calc(-50% + ${Math.sin((angle * Math.PI) / 180) * distance}px)
                                  ) scale(1);
                                  opacity: 1;
                                }
                                100% {
                                  transform: translate(
                                    calc(-50% + ${Math.cos((angle * Math.PI) / 180) * (distance + 100)}px), 
                                    calc(-50% + ${Math.sin((angle * Math.PI) / 180) * (distance + 100)}px + 100px)
                                  ) scale(0.5) rotate(720deg);
                                  opacity: 0;
                                }
                              }
                            `}</style>
                          </div>
                        )
                      })}
                    </div>
                  )}

                  <h2 className="text-2xl font-bold text-amber-900 mb-2">Kristine Huang</h2>
                  <p className="text-amber-700 font-medium">Regional Marketing Manager</p>
                </div>

                <Separator className="my-6 bg-amber-200" />

                {/* Contact Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-amber-900 mb-3">Contact</h3>

                  <div className="flex items-center space-x-3 text-sm">
                    <Phone className="w-4 h-4 text-amber-600" />
                    <span className="text-gray-700">13678500806</span>
                  </div>

                  <div className="flex items-center space-x-3 text-sm">
                    <Mail className="w-4 h-4 text-amber-600" />
                    <span className="text-gray-700">kristine.hx@outlook.com</span>
                  </div>

                  <div className="flex items-center space-x-3 text-sm">
                    <MapPin className="w-4 h-4 text-amber-600" />
                    <span className="text-gray-700">Guiyang, Guizhou</span>
                  </div>

                  <div className="flex items-center space-x-3 text-sm">
                    <Calendar className="w-4 h-4 text-amber-600" />
                    <span className="text-gray-700">Born: 03/21/1988</span>
                  </div>
                </div>

                <Separator className="my-6 bg-amber-200" />

                {/* Personal Summary */}
                <div>
                  <h3 className="text-lg font-semibold text-amber-900 mb-3">About Me</h3>
                  <p className="text-sm text-gray-700 leading-relaxed text-justify">
                    Experienced marketing professional with over 10 years in hospitality and luxury brand management.
                    Specialized in digital marketing, brand positioning, and cross-cultural communication. Proven track
                    record in driving revenue growth and enhancing brand visibility across multiple markets.
                  </p>
                </div>

                <Separator className="my-6 bg-amber-200" />

                {/* Languages */}
                <div>
                  <h3 className="text-lg font-semibold text-amber-900 mb-3">Languages</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-700">English</span>
                      <span className="text-amber-600 font-medium">CET-6</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-700">Mandarin</span>
                      <span className="text-amber-600 font-medium">Native</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-700">Cantonese</span>
                      <span className="text-amber-600 font-medium">Conversational</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Main Content */}
          <div className="lg:col-span-2 space-y-8">
            {/* Work Experience */}
            <section id="experience">
              <Card className="bg-white/70 backdrop-blur-sm border-amber-200">
                <CardContent className="p-6">
                  <div className="flex items-center mb-6">
                    <Briefcase className="w-6 h-6 text-amber-600 mr-3" />
                    <h2 className="text-2xl font-bold text-amber-900">Work Experience</h2>
                  </div>

                  <div className="space-y-8">
                    {/* Current Position */}
                    <div className="border-l-4 border-amber-400 pl-6">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                        <h3 className="text-lg font-semibold text-amber-900">Regional Marketing Manager - China</h3>
                        <Badge variant="secondary" className="bg-amber-100 text-amber-800 mt-1 sm:mt-0">
                          2023/5 - Present
                        </Badge>
                      </div>
                      <p className="text-amber-700 font-medium mb-3">The Executive Centre</p>
                      <ul className="text-sm text-gray-700 space-y-2">
                        <li>
                          {
                            "• Direct report to Managing Director of Greater China and Managing Director of Global Marketing & Communications"
                          }
                        </li>
                        <li>
                          {
                            "• Work closely with city heads from 9 cities in mainland China to plan and execute GC marketing strategy and campaigns from across online channels to media relations, partnership to help increase brand exposure and leads generation"
                          }
                        </li>
                        <li>
                          {
                            "• Channel management: create marketing strategy for multiple channels to enhance user experiences and content quality including WeChat mini program booking system, VR site and ecommerce channel, such as: Dianping"
                          }
                        </li>
                        <li>
                          • Manage social media content marketing and messaging across WeChat, Channels and Red Book
                        </li>
                        <li>
                          • Partnership with media agency to organize media events and seek interview opportunities
                        </li>
                      </ul>
                    </div>

                    {/* Previous Position 1 */}
                    <div className="border-l-4 border-amber-300 pl-6">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                        <h3 className="text-lg font-semibold text-amber-900">Marketing Manager</h3>
                        <Badge variant="outline" className="border-amber-300 text-amber-700 mt-1 sm:mt-0">
                          2021/3 - 2023/3
                        </Badge>
                      </div>
                      <p className="text-amber-700 font-medium mb-3">
                        Lendlease (Ardor Gardens, senior living community in Shanghai)
                      </p>
                      <ul className="text-sm text-gray-700 space-y-2">
                        <li>• Planned annual marketing strategy and optimized budget allocation</li>
                        <li>
                          • Drove sales leads through multiple marketing initiatives including TV commercial campaigns
                        </li>
                        <li>• Assisted with digital marketing & media buy campaigns across various platforms</li>
                        <li>
                          • Implemented new WeChat mini program to allow for maintenance requests and community
                          management
                        </li>
                      </ul>
                    </div>

                    {/* Previous Position 2 */}
                    <div className="border-l-4 border-amber-300 pl-6">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                        <h3 className="text-lg font-semibold text-amber-900">Field Marketing Manager</h3>
                        <Badge variant="outline" className="border-amber-300 text-amber-700 mt-1 sm:mt-0">
                          2017/9 - 2021/3
                        </Badge>
                      </div>
                      <p className="text-amber-700 font-medium mb-3">Marriott International, Hainan</p>
                      <ul className="text-sm text-gray-700 space-y-2">
                        <li>
                          • Worked closely with corporate Revenue Management and Sales team for regional marketing
                          programs
                        </li>
                        <li>
                          • Maintained good relationship with OTAs and duty-free partners for cluster marketing
                          initiatives
                        </li>
                        <li>
                          • Led and trained property marketing & communications team for better understanding of
                          corporate balance score
                        </li>
                        <li>
                          • Conducted cluster marketing initiatives to drive sales revenue and manage promotional
                          activities
                        </li>
                      </ul>
                    </div>

                    {/* Previous Position 3 */}
                    <div className="border-l-4 border-amber-300 pl-6">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                        <h3 className="text-lg font-semibold text-amber-900">Digital Marketing Manager</h3>
                        <Badge variant="outline" className="border-amber-300 text-amber-700 mt-1 sm:mt-0">
                          2017/9 - 2021/3
                        </Badge>
                      </div>
                      <p className="text-amber-700 font-medium mb-3">The Ritz-Carlton Shanghai, Pudong</p>
                      <ul className="text-sm text-gray-700 space-y-2">
                        <li>• Managed social media accounts and WeChat article layout design</li>
                        <li>• Established good relationship with media and KOL partnerships</li>
                        <li>• Organized hotel shooting and media/celebrity activities</li>
                        <li>• Participated in promotional activities and large-scale events</li>
                      </ul>
                    </div>

                    {/* Previous Position 4 */}
                    <div className="border-l-4 border-amber-300 pl-6">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                        <h3 className="text-lg font-semibold text-amber-900">
                          General Manager Assistant/Guest Relations Manager
                        </h3>
                        <Badge variant="outline" className="border-amber-300 text-amber-700 mt-1 sm:mt-0">
                          2012/8 - 2016/8
                        </Badge>
                      </div>
                      <p className="text-amber-700 font-medium mb-3">Pullman Guiyang</p>
                      <ul className="text-sm text-gray-700 space-y-2">
                        <li>• Responsible for daily reception, itinerary arrangement, and administrative work</li>
                        <li>• Managed customer reviews and maintained positive hotel image</li>
                        <li>• Analyzed monthly guest satisfaction reports and implemented improvement plans</li>
                        <li>• Assisted with brand audit and internal hotel inspections</li>
                      </ul>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Education */}
            <section id="education">
              <Card className="bg-white/70 backdrop-blur-sm border-amber-200">
                <CardContent className="p-6">
                  <div className="flex items-center mb-6">
                    <GraduationCap className="w-6 h-6 text-amber-600 mr-3" />
                    <h2 className="text-2xl font-bold text-amber-900">Education</h2>
                  </div>

                  <div className="border-l-4 border-amber-400 pl-6">
                    <h3 className="text-lg font-semibold text-amber-900">Bachelor of Art and Design</h3>
                    <p className="text-amber-700 font-medium">Guizhou Normal University</p>
                    <p className="text-sm text-gray-600 mt-1">
                      Specialized in visual communication and creative design
                    </p>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Skills */}
            <section id="skills">
              <Card className="bg-white/70 backdrop-blur-sm border-amber-200">
                <CardContent className="p-6">
                  <div className="flex items-center mb-6">
                    <Award className="w-6 h-6 text-amber-600 mr-3" />
                    <h2 className="text-2xl font-bold text-amber-900">Professional Skills</h2>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <h3 className="text-lg font-semibold text-amber-900 mb-3">Marketing Skills</h3>
                      <div className="flex flex-wrap gap-2">
                        <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200">Social Media</Badge>
                        <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200">Digital Marketing</Badge>
                        <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200">Events Planning</Badge>
                        <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200">Media Relations</Badge>
                        <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200">SEO/SEM</Badge>
                        <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200">{"Online Ads"}</Badge>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-amber-900 mb-3">Technical Skills</h3>
                      <div className="flex flex-wrap gap-2">
                        <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200">Graphic Design</Badge>
                        <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200">
                          FinalCut &amp; Pr &amp; AE{" "}
                        </Badge>
                        <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200">Photography</Badge>
                        <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200">
                          Photoshop &amp; Illustrator{" "}
                        </Badge>
                        <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200">Videography</Badge>
                        <Badge className="bg-amber-100 text-amber-800 hover:bg-amber-200">Figma &amp; Canva </Badge>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>

            {/* Key Achievements */}
            <section>
              <Card className="bg-white/70 backdrop-blur-sm border-amber-200">
                <CardContent className="p-6">
                  <div className="flex items-center mb-6">
                    <Award className="w-6 h-6 text-amber-600 mr-3" />
                    <h2 className="text-2xl font-bold text-amber-900">Key Achievements</h2>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-sm text-gray-700 text-justify">
                        {
                          "Built Cross-Industry Integrated Marketing System: \nLed omnichannel strategies across senior living (Lendlease), luxury hospitality (The Ritz-Carlton), and flexible workspace (TEC). Executed TV ads (Shanghai TV), digital marketing (Baidu/Tencent ads), social commerce (RED/WeChat), KOL live-streams, and large-scale events, boosting brand exposure and sales leads."
                        }
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-sm text-gray-700 text-justify">
                        {
                          "Drove Digital Growth & Channel Innovation\n\nEnhanced digital conversion capabilities: Optimized Baidu SEM ROI (TEC), managed WeChat Mini-Store ecosystem (The Ritz-Carlton), maintained VR property tours/app bookings (TEC), and spearheaded OTA content optimization to close online sales loops."
                        }
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-sm text-gray-700 text-justify">
                        {
                          "Established Dual Brand-Crisis Safeguards: Elevated brand equity via UGC platforms (Lendlease quarterly magazine/KOC storytelling) and tier-1 media networks (CCTV-level events/industry awards). Simultaneously established and participated in sentiment monitoring and crisis management protocols to protect brand reputation."
                        }
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </section>
          </div>
        </div>
      </div>
    </div>
  )
}
