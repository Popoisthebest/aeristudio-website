"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Code, Users, Rocket, Github, Mail, MapPin, ChevronDown, Menu, X, ExternalLink } from "lucide-react"

export default function AERIStudioWebsite() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [scrollY, setScrollY] = useState(0)

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const projects = [
    {
      title: "AI 챗봇 플랫폼",
      description: "자연어 처리를 활용한 스마트 챗봇 서비스",
      tech: ["React", "Node.js", "OpenAI API", "MongoDB"],
      status: "완료",
    },
    {
      title: "모바일 학습 앱",
      description: "개인화된 학습 경험을 제공하는 교육 플랫폼",
      tech: ["React Native", "Firebase", "JavaScript"],
      status: "진행중",
    },
    {
      title: "웹 포트폴리오 빌더",
      description: "개발자를 위한 포트폴리오 자동 생성 도구",
      tech: ["Next.js", "Tailwind CSS", "Vercel"],
      status: "기획",
    },
  ]

  const members = [
    {
      name: "김민수",
      role: "Frontend Developer",
      skills: ["React", "Vue.js", "JavaScript"],
      github: "minsu-kim",
    },
    {
      name: "이지은",
      role: "Backend Developer",
      skills: ["Node.js", "Python", "AWS"],
      github: "jieun-lee",
    },
    {
      name: "박준호",
      role: "Full Stack Developer",
      skills: ["React", "Express", "MongoDB"],
      github: "junho-park",
    },
    {
      name: "최서연",
      role: "UI/UX Designer",
      skills: ["Figma", "Adobe XD", "Prototyping"],
      github: "seoyeon-choi",
    },
  ]

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMenuOpen(false)
  }

  const handleProjectClick = (projectTitle) => {
    alert(`${projectTitle} 프로젝트 상세 페이지로 이동합니다!`)
  }

  const handleMemberGithub = (githubId) => {
    window.open(`https://github.com/${githubId}`, "_blank")
  }

  const handleJoinClick = () => {
    alert("가입 신청 폼으로 이동합니다!")
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Navigation */}
      <nav
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          scrollY > 50 ? "bg-slate-900/95 backdrop-blur-sm" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-3">
              <Image src="/images/logo.png" alt="AERIStudio Logo" width={40} height={40} className="rounded-lg" />
              <span className="text-2xl font-bold text-white">AERIStudio</span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex space-x-8">
              <button
                onClick={() => scrollToSection("about")}
                className="text-gray-300 hover:text-white transition-colors"
              >
                소개
              </button>
              <button
                onClick={() => scrollToSection("projects")}
                className="text-gray-300 hover:text-white transition-colors"
              >
                프로젝트
              </button>
              <button
                onClick={() => scrollToSection("members")}
                className="text-gray-300 hover:text-white transition-colors"
              >
                멤버
              </button>
              <button
                onClick={() => scrollToSection("contact")}
                className="text-gray-300 hover:text-white transition-colors"
              >
                연락처
              </button>
            </div>

            {/* Mobile Menu Button */}
            <button className="md:hidden text-white" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>

          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-slate-800 rounded-lg mt-2 p-4">
              <div className="flex flex-col space-y-4">
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-gray-300 hover:text-white transition-colors text-left"
                >
                  소개
                </button>
                <button
                  onClick={() => scrollToSection("projects")}
                  className="text-gray-300 hover:text-white transition-colors text-left"
                >
                  프로젝트
                </button>
                <button
                  onClick={() => scrollToSection("members")}
                  className="text-gray-300 hover:text-white transition-colors text-left"
                >
                  멤버
                </button>
                <button
                  onClick={() => scrollToSection("contact")}
                  className="text-gray-300 hover:text-white transition-colors text-left"
                >
                  연락처
                </button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center max-w-4xl mx-auto">
          <div className="mb-8">
            <Image
              src="/images/logo.png"
              alt="AERIStudio Logo"
              width={120}
              height={120}
              className="mx-auto rounded-2xl shadow-2xl"
            />
          </div>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-6">
            AERI<span className="text-purple-400">Studio</span>
          </h1>
          <p className="text-xl md:text-2xl text-gray-300 mb-8 leading-relaxed">
            혁신적인 기술로 미래를 만들어가는
            <br />
            <span className="text-purple-400 font-semibold">개발자 동아리</span>
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              size="lg"
              className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3"
              onClick={() => scrollToSection("projects")}
            >
              <Code className="mr-2 h-5 w-5" />
              프로젝트 보기
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white px-8 py-3 bg-transparent"
              onClick={handleJoinClick}
            >
              <Users className="mr-2 h-5 w-5" />
              멤버 가입하기
            </Button>
          </div>
          <div className="mt-12 animate-bounce">
            <ChevronDown
              className="mx-auto text-gray-400 cursor-pointer"
              size={32}
              onClick={() => scrollToSection("about")}
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">AERIStudio 소개</h2>
            <p className="text-xl text-gray-300">창의적인 아이디어와 최신 기술의 만남</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300">
              <CardHeader>
                <Code className="h-12 w-12 text-purple-400 mb-4" />
                <CardTitle className="text-white">혁신적인 개발</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-300">
                  최신 기술 스택을 활용하여 실용적이고 혁신적인 솔루션을 개발합니다.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300">
              <CardHeader>
                <Users className="h-12 w-12 text-purple-400 mb-4" />
                <CardTitle className="text-white">협업과 성장</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-300">
                  다양한 배경의 개발자들이 모여 서로의 경험을 공유하고 함께 성장합니다.
                </CardDescription>
              </CardContent>
            </Card>

            <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300">
              <CardHeader>
                <Rocket className="h-12 w-12 text-purple-400 mb-4" />
                <CardTitle className="text-white">실무 경험</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-gray-300">
                  실제 프로젝트를 통해 실무 경험을 쌓고 포트폴리오를 구축합니다.
                </CardDescription>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-20 px-4 bg-slate-800/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">주요 프로젝트</h2>
            <p className="text-xl text-gray-300">우리가 만들어가는 혁신적인 솔루션들</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map((project, index) => (
              <Card
                key={index}
                className="bg-slate-800/50 border-slate-700 backdrop-blur-sm hover:bg-slate-800/70 transition-all duration-300 cursor-pointer"
                onClick={() => handleProjectClick(project.title)}
              >
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <CardTitle className="text-white">{project.title}</CardTitle>
                    <Badge
                      variant={
                        project.status === "완료" ? "default" : project.status === "진행중" ? "secondary" : "outline"
                      }
                    >
                      {project.status}
                    </Badge>
                  </div>
                  <CardDescription className="text-gray-300">{project.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tech.map((tech, techIndex) => (
                      <Badge key={techIndex} variant="outline" className="text-purple-400 border-purple-400">
                        {tech}
                      </Badge>
                    ))}
                  </div>
                  <Button className="w-full bg-purple-600 hover:bg-purple-700">
                    <ExternalLink className="mr-2 h-4 w-4" />
                    자세히 보기
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Members Section */}
      <section id="members" className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">팀 멤버</h2>
            <p className="text-xl text-gray-300">함께 성장하는 개발자들</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {members.map((member, index) => (
              <Card
                key={index}
                className="bg-slate-800/50 border-slate-700 backdrop-blur-sm text-center hover:bg-slate-800/70 transition-all duration-300"
              >
                <CardHeader>
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-400 to-purple-600 rounded-full mx-auto mb-4 flex items-center justify-center text-white text-2xl font-bold">
                    {member.name[0]}
                  </div>
                  <CardTitle className="text-white">{member.name}</CardTitle>
                  <CardDescription className="text-purple-400">{member.role}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex flex-wrap gap-1 justify-center mb-4">
                    {member.skills.map((skill, skillIndex) => (
                      <Badge key={skillIndex} variant="secondary" className="text-xs">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    className="border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-white bg-transparent"
                    onClick={() => handleMemberGithub(member.github)}
                  >
                    <Github className="mr-2 h-4 w-4" />
                    GitHub
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 px-4 bg-slate-800/30">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-4">연락처</h2>
          <p className="text-xl text-gray-300 mb-12">함께 성장할 개발자를 찾습니다</p>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="flex flex-col items-center">
              <Mail className="h-12 w-12 text-purple-400 mb-4" />
              <h3 className="text-white font-semibold mb-2">이메일</h3>
              <p className="text-gray-300">contact@aeristudio.dev</p>
            </div>
            <div className="flex flex-col items-center">
              <Github className="h-12 w-12 text-purple-400 mb-4" />
              <h3 className="text-white font-semibold mb-2">GitHub</h3>
              <p className="text-gray-300">github.com/aeristudio</p>
            </div>
            <div className="flex flex-col items-center">
              <MapPin className="h-12 w-12 text-purple-400 mb-4" />
              <h3 className="text-white font-semibold mb-2">위치</h3>
              <p className="text-gray-300">서울, 대한민국</p>
            </div>
          </div>

          <Card className="bg-slate-800/50 border-slate-700 backdrop-blur-sm p-8">
            <CardHeader>
              <CardTitle className="text-white text-2xl">가입 신청</CardTitle>
              <CardDescription className="text-gray-300">
                AERIStudio와 함께 성장하고 싶다면 언제든 연락주세요!
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button
                size="lg"
                className="bg-purple-600 hover:bg-purple-700 text-white px-8 py-3"
                onClick={handleJoinClick}
              >
                <Mail className="mr-2 h-5 w-5" />
                가입 신청하기
              </Button>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 px-4 border-t border-slate-700">
        <div className="max-w-6xl mx-auto text-center">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Image src="/images/logo.png" alt="AERIStudio Logo" width={32} height={32} className="rounded-lg" />
            <span className="text-xl font-bold text-white">AERIStudio</span>
          </div>
          <p className="text-gray-400">© 2024 AERIStudio. 모든 권리 보유.</p>
        </div>
      </footer>
    </div>
  )
}
