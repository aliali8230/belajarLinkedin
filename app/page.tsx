"use client"

import { useState, useEffect, useRef } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import {
  Users,
  TrendingUp,
  Award,
  Star,
  ChevronDown,
  ChevronUp,
  CheckCircle,
  Clock,
  Globe,
  ChevronLeft,
  ChevronRight,
  Menu,
  X,
} from "lucide-react"

export default function LinkedInLandingPage() {
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null)
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
  const [benefitsVisible, setBenefitsVisible] = useState(false)
  const [heroTitleVisible, setHeroTitleVisible] = useState(false)
  const benefitsRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !benefitsVisible) {
            setBenefitsVisible(true)
          }
        })
      },
      {
        threshold: 0.3,
        rootMargin: "-50px 0px",
      },
    )

    if (benefitsRef.current) {
      observer.observe(benefitsRef.current)
    }

    return () => {
      if (benefitsRef.current) {
        observer.unobserve(benefitsRef.current)
      }
    }
  }, [benefitsVisible])

  useEffect(() => {
    const timer = setTimeout(() => {
      setHeroTitleVisible(true)
    }, 300)

    return () => clearTimeout(timer)
  }, [])

  const toggleFaq = (index: number) => {
    setExpandedFaq(expandedFaq === index ? null : index)
  }

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen)
  }

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId)
    if (element) {
      element.scrollIntoView({ behavior: "smooth" })
    }
    setIsMobileMenuOpen(false)
  }

  const benefitsData = [
    {
      icon: <TrendingUp className="h-8 w-8 text-primary" />,
      title: "Membangun Personal Branding",
      description:
        "Pelajari cara menulis profil LinkedIn yang menarik, sehingga recruiter dan profesional lain mudah mengenal keahlianmu.",
    },
    {
      icon: <Users className="h-8 w-8 text-primary" />,
      title: "Strategi Networking yang Efektif",
      description:
        "Dapatkan tips untuk memperluas koneksi profesional, mulai dari cara mengirim invitation yang tepat hingga membangun relasi jangka panjang.",
    },
    {
      icon: <Award className="h-8 w-8 text-primary" />,
      title: "Optimasi untuk Recruiter",
      description: "Kuasai teknik SEO LinkedIn agar profilmu lebih mudah ditemukan oleh HR, recruiter, atau perusahaan yang mencari talenta sepertimu.",
    },
    {
      icon: <Globe className="h-8 w-8 text-primary" />,
      title: "Akses ke Peluang Karir",
      description: "Tingkatkan peluang mendapatkan kerja, magang, atau kolaborasi dengan memanfaatkan fitur job board, rekomendasi, dan konten profesional.",
    },
  ]
  
  const questionData = [
    {
      title: "Apakah ini terbuka untuk umum?",
      description: "Ya, platform kami terbuka untuk umum, siapa saja bisa ikut."
    },
    {
      title: "Bagaimana cara mendaftar?",
      description: "Cukup klik tombol daftar di pojok kanan atas dan isi formulir dengan data lengkap kamu."
    },
    {
      title: "Apakah kursus ini gratis?",
      description: "Ya, kamu bisa mencoba versi gratis terlebih dahulu sebelum beralih ke paket premium."
    },
  ];
  
  const testimonialsData = [
    {
      name: "Sarah Sehan",
      title: "Direktur HR di PT Maju Jaya",
      content:
        "Setelah ikut kursus ini, profil LinkedIn saya jadi lebih profesional. Banyak recruiter mulai menghubungi saya.",
      rating: 5,
      photo: "/professional-woman-business.png",
    },
    {
      name: "Rizky Aditya",
      title: "Content Creator & Social Media Specialist",
      content:
        "Dulu LinkedIn cuma kayak CV online aja, tapi setelah ikut kursus ini jadi ngerti cara bikin konten dan networking. Hasilnya, koneksi nambah pesat!",
      rating: 4,
      photo: "/asian-man-tech-casual.png",
    },
    {
      name: "Dr. Emily Widya",
      title: "Dosen & Peneliti di Universitas Indonesia",
      content:
        "Kursus ini memberikan wawasan praktis tentang optimasi LinkedIn. Mulai dari personal branding, strategi membuat postingan, hingga tips berinteraksi dengan recruiter. Sangat bermanfaat untuk perkembangan karier saya.",
      rating: 5,
      photo: "/confident-latina-businesswoman.png",
    },
    {
      name: "Andi Pratama",
      title: "Data Analyst di PerusahaanXXX",
      content:
        "Saya berhasil mendapatkan tawaran kerja baru hanya tiga minggu setelah menerapkan strategi yang diajarkan dalam kursus ini. Terima kasih banyak!",
      rating: 5,
      photo: "/professional-consultant.png",
    },
    {
      name: "Jamaika",
      title: "Project Manager di CreativeWorks Studio",
      content:
        "Awalnya saya bingung cara membangun personal branding di LinkedIn. Setelah ikut kursus, saya bisa membuat profil yang menarik dan mulai aktif berbagi insight. Sekarang, banyak profesional yang mengajak diskusi dan kolaborasi.",
      rating: 4,
      photo: "/professional-asian-woman-tech.png",
    },
    {
      name: "Dhimas Abimana",
      title: "Fresh Graduate Teknik Informatika, Universitas Pembangunan Nasional Veteran Yogyakarta ",
      content:
        "Kursus ini benar-benar membantu saya memahami bagaimana menulis deskripsi diri, menampilkan pengalaman organisasi, dan membangun jaringan profesional.",
      rating: 5,
      photo: "/ceo-startup-man.png",
    },
  ]

  const getCardsPerView = () => {
    if (typeof window !== "undefined") {
      if (window.innerWidth >= 1024) return 3
      if (window.innerWidth >= 768) return 2
    }
    return 1
  }

  const cardsPerView = getCardsPerView()
  const totalSlides = Math.ceil(testimonialsData.length / cardsPerView)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % totalSlides)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + totalSlides) % totalSlides)
  }

  const getCurrentTestimonials = () => {
    const startIndex = currentSlide * cardsPerView
    return testimonialsData.slice(startIndex, startIndex + cardsPerView)
  }

  return (
    <div className="min-h-screen bg-background">
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <div className="flex-shrink-0">
              <h1 className="text-xl font-bold text-primary">BelajarLinkedIn </h1>
            </div>

            <div className="hidden md:block">
              <div className="ml-10 flex items-baseline space-x-8">
                <button
                  onClick={() => scrollToSection("hero")}
                  className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors duration-200"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors duration-200"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("benefits")}
                  className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors duration-200"
                >
                  Benefit
                </button>
                <button
                  onClick={() => scrollToSection("testimonials")}
                  className="text-foreground hover:text-primary px-3 py-2 text-sm font-medium transition-colors duration-200"
                >
                  Testimoni
                </button>
                <Button
                  onClick={() => scrollToSection("register")}
                  size="sm"
                  className="bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Register
                </Button>
              </div>
            </div>

            <div className="md:hidden">
              <button
                onClick={toggleMobileMenu}
                className="text-foreground hover:text-primary p-2 rounded-md transition-colors duration-200"
              >
                {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </button>
            </div>
          </div>

          {isMobileMenuOpen && (
            <div className="md:hidden">
              <div className="px-2 pt-2 pb-3 space-y-1 bg-background border-t border-border">
                <button
                  onClick={() => scrollToSection("hero")}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors duration-200"
                >
                  Home
                </button>
                <button
                  onClick={() => scrollToSection("about")}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors duration-200"
                >
                  About
                </button>
                <button
                  onClick={() => scrollToSection("benefits")}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors duration-200"
                >
                  Benefit
                </button>
                <button
                  onClick={() => scrollToSection("testimonials")}
                  className="block w-full text-left px-3 py-2 text-base font-medium text-foreground hover:text-primary hover:bg-muted rounded-md transition-colors duration-200"
                >
                  Testimoni
                </button>
                <div className="px-3 py-2">
                  <Button
                    onClick={() => scrollToSection("register")}
                    size="sm"
                    className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                  >
                    Register
                  </Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      <section
        id="hero"
        className="relative bg-gradient-to-br from-primary to-secondary text-primary-foreground py-20 px-4 pt-32"
      >
        <div className="max-w-4xl mx-auto text-center">
          <Badge className="mb-6 bg-primary-foreground/20 text-primary-foreground border-primary-foreground/30">
            Professional Development
          </Badge>
          <h1
            className={`text-4xl md:text-6xl font-bold mb-6 leading-tight transition-all duration-1000 ease-out ${
              heroTitleVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            Mastering LinkedIn for Career Growth
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto leading-relaxed">
          Optimalkan LinkedIn Anda dengan strategi ampuh dan teknik praktis untuk membawa karier naik ke level berikutnya.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              Daftar Sekarang!
            </Button>
            <div className="flex items-center gap-2 text-primary-foreground/80">
              <Clock className="h-4 w-4" />
              <span>Penawaran Terbatas</span>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="py-16 px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">Tentang Kursus Ini</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Di era profesional saat ini, LinkedIn bukan hanya media sosial, 
            tapi platform utama untuk membangun karier dan mengembangkan bisnis. 
            Banyak peluang besar lahir dari profil yang menarik, jaringan yang luas, 
            dan konten yang tepat sasaran. Kursus ini dirancang khusus untuk membantu Anda 
            mengoptimalkan kehadiran di LinkedIn dengan strategi terbukti dan teknik yang mudah diterapkan. 
            Anda akan belajar bagaimana membuat profil profesional yang memikat, membangun koneksi yang bernilai, 
            serta menciptakan konten yang relevan agar dilihat sebagai pemimpin di bidang Anda. 
            Semua materi didasarkan pada kisah sukses nyata, sehingga hasilnya terukur dan nyata untuk pertumbuhan karier Anda. 
            Saatnya memaksimalkan LinkedIn dan membuka pintu menuju kesempatan baru!
            </p>
          </div>
        </div>
      </section>

      <section id="benefits" ref={benefitsRef} className="py-16 px-4 bg-muted">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Apa Saja Benefit yang Bisa Kamu Dapat?</h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {benefitsData.map((benefit, index) => (
              <Card
                key={index}
                className={`text-center hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                  benefitsVisible ? "opacity-100 animate-fade-up" : "opacity-0 translate-y-8"
                }`}
                style={{
                  animationDelay: benefitsVisible ? `${index * 1}s` : "0s",
                  animationFillMode: "forwards",
                  transitionDelay: benefitsVisible ? `${index * 1}s` : "0s",
                }}
              >
                <CardContent className="p-6">
                  <div className="flex justify-center mb-4">{benefit.icon}</div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{benefit.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{benefit.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="testimonials" className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">Apa Kata Mereka?</h2>

          <div className="relative">
            <div className="flex justify-between items-center mb-8">
              <Button
                variant="outline"
                size="icon"
                onClick={prevSlide}
                disabled={currentSlide === 0}
                className="h-12 w-12 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-transparent"
              >
                <ChevronLeft className="h-6 w-6" />
              </Button>

              <div className="flex gap-2">
                {Array.from({ length: totalSlides }).map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-3 h-3 rounded-full transition-all duration-300 ${
                      currentSlide === index ? "bg-primary" : "bg-muted-foreground/30"
                    }`}
                  />
                ))}
              </div>

              <Button
                variant="outline"
                size="icon"
                onClick={nextSlide}
                disabled={currentSlide === totalSlides - 1}
                className="h-12 w-12 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 bg-transparent"
              >
                <ChevronRight className="h-6 w-6" />
              </Button>
            </div>

            <div className="overflow-hidden">
              <div
                className="flex transition-transform duration-500 ease-in-out"
                style={{
                  transform: `translateX(-${currentSlide * 100}%)`,
                }}
              >
                {Array.from({ length: totalSlides }).map((_, slideIndex) => (
                  <div key={slideIndex} className="w-full flex-shrink-0">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 px-2">
                      {testimonialsData
                        .slice(slideIndex * cardsPerView, (slideIndex + 1) * cardsPerView)
                        .map((testimonial, cardIndex) => (
                          <Card
                            key={`${slideIndex}-${cardIndex}`}
                            className="hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
                          >
                            <CardContent className="p-6">
                              <div className="flex items-center mb-4">
                                {[...Array(testimonial.rating)].map((_, i) => (
                                  <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                                ))}
                              </div>
                              <blockquote className="text-muted-foreground italic mb-6 leading-relaxed">
                                "{testimonial.content}"
                              </blockquote>
                              <div className="flex items-center gap-3">
                                <img
                                  src={testimonial.photo || "/placeholder.svg"}
                                  alt={`${testimonial.name} profile photo`}
                                  className="w-12 h-12 rounded-full object-cover border-2 border-muted"
                                />
                                <div>
                                  <p className="font-semibold text-foreground">{testimonial.name}</p>
                                  <p className="text-sm text-muted-foreground">{testimonial.title}</p>
                                </div>
                              </div>
                            </CardContent>
                          </Card>
                        ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 px-4 bg-muted">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
          Pertanyaan Umum 
          </h2>
          <div className="space-y-4">
            {questionData.map((quest, index) => (
              <Card key={index} className="overflow-hidden">
                <CardContent className="p-0">
                  <button
                    onClick={() => toggleFaq(index)}
                    className="w-full p-6 text-left flex items-center justify-between hover:bg-muted/50 transition-colors duration-200"
                  >
                    <h3 className="text-lg font-semibold text-foreground">{quest.title}</h3>
                    {expandedFaq === index ? (
                      <ChevronUp className="h-5 w-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-muted-foreground" />
                    )}
                  </button>
                  {expandedFaq === index && (
                    <div className="px-6 pb-6 animate-in slide-in-from-top-2 duration-200">
                      <p className="text-muted-foreground leading-relaxed">{quest.description}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      <section id="register" className="py-20 px-4 bg-gradient-to-r from-primary to-secondary text-primary-foreground">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Siap Meluncur Bersama Kami? 🚀</h2>
          <p className="text-xl mb-8 text-primary-foreground/90 max-w-2xl mx-auto leading-relaxed">
          Sudah ribuan profesional meraih percepatan karier dengan memaksimalkan LinkedIn dan networking, sekarang giliran kamu!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button
              size="lg"
              className="bg-accent hover:bg-accent/90 text-accent-foreground px-8 py-4 text-lg font-semibold transition-all duration-300 hover:scale-105"
            >
              <CheckCircle className="mr-2 h-5 w-5" />
              Daftar Sekarang
            </Button>
            <div className="text-primary-foreground/80">
              <p className="text-sm">✓ Free Trial 30 Hari</p>
              <p className="text-sm">✓ Akses Materi Selamanya</p>
            </div>
          </div>
        </div>
      </section>

      <footer className="py-8 px-4 bg-foreground text-background">
        <div className="max-w-4xl mx-auto text-center">
          <p className="text-sm opacity-80">© 2025 BelajarLinkedIn. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
