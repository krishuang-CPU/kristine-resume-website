"use client"

import { useState } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Mail, Phone, MapPin, Calendar, GraduationCap, Briefcase, Award, Menu, X, ArrowLeft } from "lucide-react"

interface ResumePageChineseProps {
  onNavigateToHome: () => void
  onNavigateToEnglishResume: () => void // New prop for navigating to English resume
}

export default function ResumePageChinese({ onNavigateToHome, onNavigateToEnglishResume }: ResumePageChineseProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [showConfetti, setShowConfetti] = useState(false)

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen)
  }

  const triggerConfetti = () => {
    setShowConfetti(true)
    setTimeout(() => setShowConfetti(false), 3000) // Hide confetti after 3 seconds
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-yellow-50">
      {/* Navigation Bar */}
      <nav className="bg-white/80 backdrop-blur-sm border-b border-amber-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-4">
              <Button
                variant="ghost"
                size="sm"
                onClick={onNavigateToHome}
                className="text-amber-700 hover:text-amber-900"
              >
                <ArrowLeft className="w-4 h-4 mr-2" />
                返回主页
              </Button>
              <h1 className="text-xl font-bold text-amber-800">黄馨</h1>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-4">
                <a
                  href="#about"
                  className="text-amber-700 hover:text-amber-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  关于我
                </a>
                <a
                  href="#experience"
                  className="text-amber-700 hover:text-amber-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  工作经历
                </a>
                <a
                  href="#education"
                  className="text-amber-700 hover:text-amber-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  教育背景
                </a>
                <a
                  href="#skills"
                  className="text-amber-700 hover:text-amber-900 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                >
                  专业技能
                </a>
                <Button size="sm" className="bg-amber-600 hover:bg-amber-700" onClick={onNavigateToEnglishResume}>
                  EN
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
                关于我
              </a>
              <a
                href="#experience"
                className="text-amber-700 hover:text-amber-900 block px-3 py-2 rounded-md text-base font-medium"
              >
                工作经历
              </a>
              <a
                href="#education"
                className="text-amber-700 hover:text-amber-900 block px-3 py-2 rounded-md text-base font-medium"
              >
                教育背景
              </a>
              <a
                href="#skills"
                className="text-amber-700 hover:text-amber-900 block px-3 py-2 rounded-md text-base font-medium"
              >
                专业技能
              </a>
              <div className="px-3 py-2">
                <Button
                  size="sm"
                  className="bg-amber-600 hover:bg-amber-700 w-full"
                  onClick={onNavigateToEnglishResume}
                >
                  EN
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

                  <h2 className="text-2xl font-bold text-amber-900 mb-2">黄馨</h2>
                  <p className="text-amber-700 font-medium">中国区市场经理</p>
                </div>

                <Separator className="my-6 bg-amber-200" />

                {/* Contact Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-amber-900 mb-3">联系方式</h3>

                  <div className="flex items-center space-x-3 text-sm">
                    <Phone className="w-4 h-4 text-amber-600" />
                    <span className="text-gray-700">+86 13391105771</span>
                  </div>

                  <div className="flex items-center space-x-3 text-sm">
                    <Mail className="w-4 h-4 text-amber-600" />
                    <span className="text-gray-700">kristine.hx@outlook.com</span>
                  </div>

                  <div className="flex items-center space-x-3 text-sm">
                    <MapPin className="w-4 h-4 text-amber-600" />
                    <span className="text-gray-700">贵州贵阳</span>
                  </div>

                  <div className="flex items-center space-x-3 text-sm">
                    <Calendar className="w-4 h-4 text-amber-600" />
                    <span className="text-gray-700">出生日期: 1988/03/24</span>
                  </div>
                </div>

                <Separator className="my-6 bg-amber-200" />

                {/* Personal Summary */}
                <div>
                  <h3 className="text-lg font-semibold text-amber-900 mb-3">关于我</h3>
                  <p className="text-sm text-gray-700 leading-relaxed text-justify">
                    资深市场营销专业人士，在酒店和奢侈品牌管理领域拥有超过10年经验。
                    擅长数字营销、品牌定位和跨文化沟通。在多个市场推动收入增长和提升品牌知名度方面拥有良好记录。
                  </p>
                </div>

                <Separator className="my-6 bg-amber-200" />

                {/* Languages */}
                <div>
                  <h3 className="text-lg font-semibold text-amber-900 mb-3">语言能力</h3>
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-700">英语</span>
                      <span className="text-amber-600 font-medium">CET-6</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-700">普通话</span>
                      <span className="text-amber-600 font-medium">母语</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-700">粤语</span>
                      <span className="text-amber-600 font-medium">日常会话</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Right Main Content - Same as before */}
          <div className="lg:col-span-2 space-y-8">
            {/* Work Experience */}
            <section id="experience">
              <Card className="bg-white/70 backdrop-blur-sm border-amber-200">
                <CardContent className="p-6">
                  <div className="flex items-center mb-6">
                    <Briefcase className="w-6 h-6 text-amber-600 mr-3" />
                    <h2 className="text-2xl font-bold text-amber-900">工作经历</h2>
                  </div>

                  <div className="space-y-8">
                    {/* Current Position */}
                    <div className="border-l-4 border-amber-400 pl-6">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                        <h3 className="text-lg font-semibold text-amber-900">区域市场经理 - 中国</h3>
                        <Badge variant="secondary" className="bg-amber-100 text-amber-800 mt-1 sm:mt-0">
                          2023/5 - 至今
                        </Badge>
                      </div>
                      <p className="text-amber-700 font-medium mb-3">德事商务中心 (The Executive Centre)</p>
                      <ul className="text-sm text-gray-700 space-y-2">
                        <li>
                          • <strong>汇报对象：</strong>大中华区董事总经理，全球市场营销董事总经理
                        </li>
                        <li>
                          • <strong>跨区域协同：</strong>
                          主导与上海等10个城市总经理的远程协作，精准把握一、二线市场差异与团队需求，提供高效支持
                        </li>
                        <li>
                          • <strong>跨部门协作：</strong>
                          统筹香港总部市场部、设计部、数字营销团队及大中华区各城市销售运营团队确保业务联动与策略落地
                        </li>
                        <li>
                          • <strong>代理商管理：</strong>
                          全面负责搜索引擎、线上广告及公关代理商的管理与绩效优化，保障策略高效执行
                        </li>
                      </ul>

                      <div className="mt-4">
                        <h4 className="text-sm font-semibold text-amber-800 mb-2">数字营销 (DIGITAL MARKETING)</h4>
                        <ul className="text-sm text-gray-700 space-y-1 ml-4">
                          <li>• 负责百度、腾讯、小红书等平台广告投放</li>
                          <li>• 首月腾讯广告带动销售线索量增长153%，CPL达标且CTR优于行业</li>
                          <li>• 持续优化素材与人群策略，提升投放效果</li>
                          <li>
                            • <strong>核心技能：</strong>创意策划｜数据优化｜KPI管理
                          </li>
                        </ul>
                      </div>

                      <div className="mt-4">
                        <h4 className="text-sm font-semibold text-amber-800 mb-2">
                          新媒体运营及KOL/KOC (SOCIAL MEDIA)
                        </h4>
                        <ul className="text-sm text-gray-700 space-y-1 ml-4">
                          <li>• 独立运营微信公众号、视频号、小红书等平台</li>
                          <li>• 完成内容策划、创作、设计、发布及广告投放在内的全流程管理</li>
                          <li>• 依托行业趋势与热点持续输出高质量内容</li>
                          <li>• 拓展并管理KOL/KOC合作关系，推动内容铺垫策略落地，提升品牌影响力</li>
                          <li>
                            • <strong>核心技能：</strong>视频剪辑 | 平面设计 | 文案撰写 | 内容规划与排期
                          </li>
                        </ul>
                      </div>

                      <div className="mt-4">
                        <h4 className="text-sm font-semibold text-amber-800 mb-2">大型活动策划与执行 (EVENTS)</h4>
                        <ul className="text-sm text-gray-700 space-y-1 ml-4">
                          <li>• 远程协同北京团队策划并执行新中心开业盛典，吸引外资高管、商会与政府代表出席</li>
                          <li>
                            •
                            全流程管控：涵盖预热阶段（物料设计、流程安排、礼品与节目策划）、现场执行与后期宣传（KOL及自媒体联动），确保项目完整落地
                          </li>
                          <li>
                            • <strong>核心技能：</strong>跨城市/跨团队项目管理｜全流程传播计划制定（预热-执行-复盘）
                          </li>
                        </ul>
                      </div>

                      <div className="mt-4">
                        <h4 className="text-sm font-semibold text-amber-800 mb-2">市场部工作管理 (MANAGEMENT)</h4>
                        <ul className="text-sm text-gray-700 space-y-1 ml-4">
                          <li>市场相关项目管理：所有城市的日常设计需求，品牌片拍摄、VR拍摄等</li>
                        </ul>
                      </div>
                    </div>

                    {/* Previous Position 1 */}
                    <div className="border-l-4 border-amber-300 pl-6">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                        <h3 className="text-lg font-semibold text-amber-900">市场经理</h3>
                        <Badge variant="outline" className="border-amber-300 text-amber-700 flex-shrink-0">
                          2021/3 - 2023/3
                        </Badge>
                      </div>
                      <p className="text-amber-700 font-medium mb-3">联实 (Lendlease) (上海逸浦荟，高端养老社区)</p>
                      <ul className="text-sm text-gray-700 space-y-2">
                        <li>
                          • <strong>直接汇报：</strong>联实中国企业事务与市场营销负责人，虚线汇报社区总经理
                        </li>
                        <li>
                          • <strong>战略规划：</strong>
                          制定全年营销计划与预算管理，通过行业活动与合作获取销售线索并追踪转化，完成ROI分析
                        </li>
                        <li>
                          • <strong>品牌标准与媒体：</strong>
                          建立项目品牌标准，统筹线上媒体投放（电视、城市号、腾讯系、抖音、头条、百度及SEO/SEM）及自媒体运营—月刊、小红书、视频号原创内容
                        </li>
                        <li>
                          • <strong>活动管理：</strong>
                          策划执行季度大型活动（如开业典礼、跨年晚会、主题音乐会、周年庆等），活动满意度调查结果超过90%，有效促进品牌曝光，销售转化及提升居民满意度
                        </li>
                        <li>
                          • <strong>销售赋能：</strong>
                          通过策划KOC客户证言视频、内刊等内容赋能销售，电视投放及直播活动有效转化10+会籍签约（会籍价格百万以上）
                        </li>
                      </ul>
                    </div>

                    {/* Previous Position 2 - Marriott International Group */}
                    <div className="border-l-4 border-amber-300 pl-6">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                        <h3 className="text-lg font-semibold text-amber-900">万豪国际集团 (Marriott International)</h3>
                        <Badge variant="outline" className="border-amber-300 text-amber-700 flex-shrink-0">
                          2017/9 - 2021/3
                        </Badge>
                      </div>
                      <p className="text-amber-700 font-medium mb-3">
                        在万豪国际集团担任多个市场营销职位，负责不同品牌和地区的营销策略制定与执行
                      </p>

                      <div className="space-y-4">
                        {/* Field Marketing Manager */}
                        <div className="ml-4">
                          <h4 className="text-sm font-semibold text-amber-800 mb-2">区域市场经理 - 海南</h4>
                          <ul className="text-sm text-gray-700 space-y-1">
                            <li>• 与公司收益管理和销售团队紧密合作，开展区域营销项目</li>
                            <li>• 与OTA和免税店合作伙伴保持良好关系，推动集群营销活动</li>
                            <li>• 领导并培训酒店市场与传播团队，以更好地理解公司平衡计分卡</li>
                            <li>• 开展集群营销活动，推动销售收入并管理促销活动</li>
                          </ul>
                        </div>

                        {/* Digital Marketing Manager */}
                        <div className="ml-4">
                          <h4 className="text-sm font-semibold text-amber-800 mb-2">
                            数字营销经理 - 上海浦东丽思卡尔顿酒店
                          </h4>
                          <ul className="text-sm text-gray-700 space-y-1">
                            <li>• 管理社交媒体账户和微信文章排版设计</li>
                            <li>• 与媒体和KOL建立良好合作关系</li>
                            <li>• 组织酒店拍摄和媒体/名人活动</li>
                            <li>• 参与促销活动和大型活动</li>
                          </ul>
                        </div>

                        {/* Marketing Communications Manager */}
                        <div className="ml-4">
                          <h4 className="text-sm font-semibold text-amber-800 mb-2">
                            市场传播经理 - 三亚丽思卡尔顿酒店
                          </h4>
                          <ul className="text-sm text-gray-700 space-y-1">
                            <li>
                              • <strong>营销策略：</strong>
                              制定年度营销计划和促销时间表；优化直销和OTA渠道在线内容，确保100%内容评分
                            </li>
                            <li>
                              • <strong>数字商务：</strong>负责微信商城运营管理，监控月度在线销售并向各部门提供反馈
                            </li>
                            <li>
                              • <strong>活动管理：</strong>
                              组织大型节庆活动，包括年度餐饮节、婚博会、周年庆典和季节性活动
                            </li>
                            <li>
                              • <strong>社交媒体与公关：</strong>
                              制定多渠道社交媒体策略，进行KOL直播，组织媒体活动并申请行业奖项
                            </li>
                            <li>
                              • <strong>危机管理：</strong>监控舆情并与运营团队协调危机应对，获得总部支持
                            </li>
                          </ul>
                          <div className="mt-2">
                            <h5 className="text-xs font-semibold text-amber-700 mb-1">主要成就：</h5>
                            <ul className="text-xs text-gray-600 space-y-1 ml-2">
                              <li>• 邀请世界知名丽思卡尔顿酒店主厨举办为期3天的海南非凡美食节，获得宝贵媒体曝光</li>
                              <li>• 为酒店11周年庆典创作超过10,000阅读量的微信内容</li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Previous Position 3 */}
                    <div className="border-l-4 border-amber-300 pl-6">
                      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start mb-2">
                        <h3 className="text-lg font-semibold text-amber-900">总经理助理/宾客关系经理</h3>
                        <Badge variant="outline" className="border-amber-300 text-amber-700 flex-shrink-0">
                          2012/8 - 2016/8
                        </Badge>
                      </div>
                      <p className="text-amber-700 font-medium mb-3">贵阳铂尔曼酒店 (Pullman Guiyang)</p>
                      <ul className="text-sm text-gray-700 space-y-2">
                        <li>• 负责日常接待、行程安排和行政工作</li>
                        <li>• 管理客户评论并维护酒店良好形象</li>
                        <li>• 分析月度宾客满意度报告并实施改进计划</li>
                        <li>• 协助品牌审计和酒店内部检查</li>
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
                    <h2 className="text-2xl font-bold text-amber-900">教育背景</h2>
                  </div>

                  <div className="border-l-4 border-amber-400 pl-6">
                    <h3 className="text-lg font-semibold text-amber-900">艺术与设计学士</h3>
                    <p className="text-amber-700 font-medium">贵州师范大学</p>
                    <p className="text-sm text-gray-600 mt-1">主修视觉传达与创意设计</p>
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
                    <h2 className="text-2xl font-bold text-amber-900">专业技能</h2>
                  </div>

                  <div className="space-y-6">
                    <div>
                      <h3 className="text-lg font-semibold text-amber-900 mb-4">市场营销技能</h3>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-gray-700">社交媒体营销</span>
                            <span className="text-xs text-amber-600">95%</span>
                          </div>
                          <div className="w-full bg-amber-100 rounded-full h-2">
                            <div className="bg-amber-500 h-2 rounded-full" style={{ width: "95%" }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-gray-700">数字营销</span>
                            <span className="text-xs text-amber-600">90%</span>
                          </div>
                          <div className="w-full bg-amber-100 rounded-full h-2">
                            <div className="bg-amber-500 h-2 rounded-full" style={{ width: "90%" }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-gray-700">活动策划</span>
                            <span className="text-xs text-amber-600">88%</span>
                          </div>
                          <div className="w-full bg-amber-100 rounded-full h-2">
                            <div className="bg-amber-500 h-2 rounded-full" style={{ width: "88%" }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-gray-700">媒体关系</span>
                            <span className="text-xs text-amber-600">85%</span>
                          </div>
                          <div className="w-full bg-amber-100 rounded-full h-2">
                            <div className="bg-amber-500 h-2 rounded-full" style={{ width: "85%" }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-gray-700">SEO/SEM</span>
                            <span className="text-xs text-amber-600">80%</span>
                          </div>
                          <div className="w-full bg-amber-100 rounded-full h-2">
                            <div className="bg-amber-500 h-2 rounded-full" style={{ width: "80%" }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-gray-700">在线广告</span>
                            <span className="text-xs text-amber-600">82%</span>
                          </div>
                          <div className="w-full bg-amber-100 rounded-full h-2">
                            <div className="bg-amber-500 h-2 rounded-full" style={{ width: "82%" }}></div>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg font-semibold text-amber-900 mb-4">技术技能</h3>
                      <div className="space-y-3">
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-gray-700">平面设计</span>
                            <span className="text-xs text-amber-600">85%</span>
                          </div>
                          <div className="w-full bg-amber-100 rounded-full h-2">
                            <div className="bg-amber-500 h-2 rounded-full" style={{ width: "85%" }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-gray-700">视频剪辑 (FinalCut & Pr & AE)</span>
                            <span className="text-xs text-amber-600">78%</span>
                          </div>
                          <div className="w-full bg-amber-100 rounded-full h-2">
                            <div className="bg-amber-500 h-2 rounded-full" style={{ width: "78%" }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-gray-700">摄影</span>
                            <span className="text-xs text-amber-600">80%</span>
                          </div>
                          <div className="w-full bg-amber-100 rounded-full h-2">
                            <div className="bg-amber-500 h-2 rounded-full" style={{ width: "80%" }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-gray-700">Photoshop & Illustrator</span>
                            <span className="text-xs text-amber-600">75%</span>
                          </div>
                          <div className="w-full bg-amber-100 rounded-full h-2">
                            <div className="bg-amber-500 h-2 rounded-full" style={{ width: "75%" }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-gray-700">视频制作</span>
                            <span className="text-xs text-amber-600">72%</span>
                          </div>
                          <div className="w-full bg-amber-100 rounded-full h-2">
                            <div className="bg-amber-500 h-2 rounded-full" style={{ width: "72%" }}></div>
                          </div>
                        </div>
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="text-sm font-medium text-gray-700">Figma & Canva</span>
                            <span className="text-xs text-amber-600">88%</span>
                          </div>
                          <div className="w-full bg-amber-100 rounded-full h-2">
                            <div className="bg-amber-500 h-2 rounded-full" style={{ width: "88%" }}></div>
                          </div>
                        </div>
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
                    <h2 className="text-2xl font-bold text-amber-900">主要成就</h2>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-sm text-gray-700 text-justify">
                        {
                          "构建跨行业整合营销体系：\n领导了养老（联实）、奢华酒店（丽思卡尔顿）和灵活办公空间（德事商务中心）的全渠道战略。执行了电视广告（上海电视台）、数字营销（百度/腾讯广告）、社交电商（小红书/微信）、KOL直播和大型活动，提升了品牌曝光度和销售线索。"
                        }
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-sm text-gray-700 text-justify">
                        {
                          "推动数字增长与渠道创新：\n增强了数字转化能力：优化了百度SEM投资回报率（德事商务中心），管理了微信小程序生态系统（丽思卡尔顿），维护了VR物业导览/应用预订（德事商务中心），并率先优化了OTA内容以完成在线销售闭环。"
                        }
                      </p>
                    </div>
                    <div className="flex items-start space-x-3">
                      <div className="w-2 h-2 bg-amber-500 rounded-full mt-2 flex-shrink-0"></div>
                      <p className="text-sm text-gray-700 text-justify">
                        {
                          "建立双重品牌危机保障：\n通过UGC平台（联实季度杂志/KOC故事讲述）和一线媒体网络（央视级别活动/行业奖项）。同时建立并参与了舆情监控和危机管理协议，以保护品牌声誉。"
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
