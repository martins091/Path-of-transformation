'use client'

import { useState, useEffect } from 'react'
import { ChevronRight, ChevronLeft, Sparkles, Heart, Star, Compass, BookOpen, Users, PenTool, ArrowRight } from 'lucide-react'

interface Slide {
  id: number
  title: string
  subtitle: string
  description: string
  cta: string
  icon: typeof Compass
  gradientFrom: string
  gradientTo: string
  accentColor: string
}

const slides: Slide[] = [
  {
    id: 1,
    title: 'The Path of Transformation',
    subtitle: 'A Sacred Journey Through Scripture',
    description: 'Discover the profound depths of biblical wisdom and embark on a transformative spiritual journey with daily insights and reflections.',
    cta: 'Begin Your Journey',
    icon: Compass,
    gradientFrom: '#2D1F1A',
    gradientTo: '#1A0F0A',
    accentColor: '#D4A574',
  },
  {
    id: 2,
    title: 'Daily Devotionals',
    subtitle: 'Guidance for Your Soul',
    description: 'Receive carefully curated devotions each morning to strengthen your faith. Each day brings new wisdom and spiritual nourishment for your journey.',
    cta: 'Explore Devotions',
    icon: BookOpen,
    gradientFrom: '#3D2F1F',
    gradientTo: '#1A150A',
    accentColor: '#FFB703',
  },
  {
    id: 3,
    title: 'Reflect & Grow',
    subtitle: 'Deepen Your Understanding',
    description: 'Engage with scripture through guided reflections, journaling prompts, and contemplative practices designed for personal spiritual growth and self-discovery.',
    cta: 'Start Reflecting',
    icon: PenTool,
    gradientFrom: '#2D2015',
    gradientTo: '#1A1208',
    accentColor: '#E07A5F',
  },
  {
    id: 4,
    title: 'Community Connection',
    subtitle: 'Walk Together in Faith',
    description: 'Connect with a vibrant community of believers. Share your faith journey, learn from others, and grow spiritually in a supportive, sacred space.',
    cta: 'Join the Community',
    icon: Users,
    gradientFrom: '#3A2818',
    gradientTo: '#1A1008',
    accentColor: '#34D399',
  },
]

interface WelcomeOnboardingProps {
  onNext?: () => void
}

export default function WelcomeOnboarding({ onNext }: WelcomeOnboardingProps) {
  const [currentSlide, setCurrentSlide] = useState(0)
  const [isAnimating, setIsAnimating] = useState(false)
  const [direction, setDirection] = useState<'next' | 'prev'>('next')

  const goToNextSlide = () => {
    if (isAnimating) return
    if (isLastSlide) {
      onNext?.()
      return
    }
    setDirection('next')
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentSlide((prev) => Math.min(prev + 1, slides.length - 1))
      setTimeout(() => setIsAnimating(false), 100)
    }, 300)
  }

  const goToPreviousSlide = () => {
    if (isAnimating) return
    if (currentSlide === 0) return
    setDirection('prev')
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentSlide((prev) => Math.max(prev - 1, 0))
      setTimeout(() => setIsAnimating(false), 100)
    }, 300)
  }

  const goToSlide = (index: number) => {
    if (isAnimating || index === currentSlide) return
    setDirection(index > currentSlide ? 'next' : 'prev')
    setIsAnimating(true)
    setTimeout(() => {
      setCurrentSlide(index)
      setTimeout(() => setIsAnimating(false), 100)
    }, 300)
  }

  const slide = slides[currentSlide]
  const isLastSlide = currentSlide === slides.length - 1
  const IconComponent = slide.icon

  return (
    <div className="relative min-h-screen overflow-hidden">
      {/* Premium Animated Gradient Background */}
      <div 
        className="absolute inset-0 transition-all duration-1000 ease-in-out"
        style={{
          background: `radial-gradient(ellipse at 50% 50%, ${slide.gradientFrom}, ${slide.gradientTo})`,
        }}
      />
      
      {/* Animated Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute w-[600px] h-[600px] rounded-full opacity-[0.15] blur-[120px] animate-pulse"
          style={{
            background: slide.accentColor,
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            animationDuration: '6s',
          }}
        />
        <div 
          className="absolute w-[400px] h-[400px] rounded-full opacity-[0.08] blur-[100px] animate-pulse"
          style={{
            background: slide.accentColor,
            right: '-10%',
            top: '20%',
            animationDuration: '8s',
            animationDelay: '1s',
          }}
        />
        <div 
          className="absolute w-[350px] h-[350px] rounded-full opacity-[0.06] blur-[100px] animate-pulse"
          style={{
            background: slide.accentColor,
            left: '-10%',
            bottom: '10%',
            animationDuration: '7s',
            animationDelay: '2s',
          }}
        />
      </div>

      {/* Premium Subtle Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='${slide.accentColor.replace('#', '%23')}' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Main Content */}
      <div className="relative z-10 flex flex-col min-h-screen">
        {/* Header with Premium Badge */}
        <header className="pt-8 px-6 md:px-12">
          <div className="max-w-6xl mx-auto flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#FFB703]" />
              <h1 className="font-cormorant text-2xl md:text-3xl font-bold tracking-wide">
                <span className="bg-gradient-to-r from-[#D4A574] to-[#FFB703] bg-clip-text text-transparent">
                  Path of Transformation
                </span>
              </h1>
            </div>
            
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/5 backdrop-blur-sm border border-white/10">
              <Heart className="w-3 h-3 text-[#E07A5F]" />
              <span className="text-[10px] tracking-wider text-white/60 uppercase font-lato">
                Sacred Space
              </span>
            </div>
          </div>
        </header>

        {/* Main Slide Content */}
        <div className="flex-1 flex items-center justify-center px-6 md:px-12 py-12">
          <div className="w-full max-w-3xl mx-auto">
            <div 
              className={`transform transition-all duration-500 ease-out ${
                isAnimating 
                  ? direction === 'next' 
                    ? 'opacity-0 translate-x-10' 
                    : 'opacity-0 -translate-x-10'
                  : 'opacity-100 translate-x-0'
              }`}
            >
              <div className="text-center space-y-8">
                {/* Slide Number with Decorative Lines */}
                <div className="flex items-center justify-center gap-3">
                  <div className="w-12 h-px bg-gradient-to-r from-transparent to-white/30" />
                  <span className="text-sm font-lato tracking-[4px] text-white/50 uppercase">
                    {String(currentSlide + 1).padStart(2, '0')} / {String(slides.length).padStart(2, '0')}
                  </span>
                  <div className="w-12 h-px bg-gradient-to-l from-transparent to-white/30" />
                </div>

                {/* Icon with Animation */}
                <div className="flex justify-center">
                  <div className="relative">
                    <div className="absolute inset-0 rounded-full blur-xl animate-ping" style={{ background: slide.accentColor, opacity: 0.3, animationDuration: '2s' }} />
                    <div className="relative w-20 h-20 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center">
                      <IconComponent className="w-10 h-10" style={{ color: slide.accentColor }} />
                    </div>
                  </div>
                </div>

                {/* Title Section */}
                <div className="space-y-3">
                  <h2 className="font-cormorant text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight">
                    {slide.title}
                  </h2>
                  <p className="font-libre-baskerville text-xl md:text-2xl font-light italic" style={{ color: slide.accentColor }}>
                    {slide.subtitle}
                  </p>
                </div>

                {/* Decorative Line */}
                <div className="flex justify-center gap-1">
                  <div className="w-2 h-2 rounded-full" style={{ background: slide.accentColor }} />
                  <div className="w-8 h-px bg-gradient-to-r from-transparent to-white/30" />
                  <div className="w-2 h-2 rounded-full" style={{ background: slide.accentColor }} />
                  <div className="w-8 h-px bg-gradient-to-l from-transparent to-white/30" />
                  <div className="w-2 h-2 rounded-full" style={{ background: slide.accentColor }} />
                </div>

                {/* Description */}
                <p className="font-lato text-base md:text-lg text-white/70 leading-relaxed max-w-xl mx-auto">
                  {slide.description}
                </p>

                {/* CTA Button */}
                <div className="pt-6">
                  <button
                    onClick={goToNextSlide}
                    className="group relative inline-flex items-center justify-center gap-3 px-8 py-4 rounded-full font-lato font-bold text-base uppercase tracking-wide transition-all duration-500 hover:scale-105 hover:shadow-2xl overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${slide.accentColor}, ${slide.accentColor}dd)`,
                      color: '#0A0705',
                    }}
                  >
                    <span className="relative z-10 flex items-center gap-2">
                      {isLastSlide ? 'Continue Setup' : 'Continue'}
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                    </span>
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Footer Navigation */}
        <footer className="px-6 md:px-12 pb-12">
          <div className="max-w-6xl mx-auto space-y-8">
            {/* Premium Pagination Dots */}
            <div className="flex justify-center gap-2">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => goToSlide(index)}
                  className={`transition-all duration-500 rounded-full ${
                    index === currentSlide
                      ? 'w-10 h-2 bg-gradient-to-r from-[#D4A574] to-[#FFB703] shadow-lg'
                      : 'w-2 h-2 bg-white/30 hover:bg-white/50'
                  }`}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>

            {/* Navigation Buttons */}
            <div className="flex items-center justify-between gap-4">
              <button
                onClick={goToPreviousSlide}
                disabled={currentSlide === 0}
                className={`group flex items-center gap-2 px-6 py-2.5 rounded-full backdrop-blur-sm border transition-all duration-300 ${
                  currentSlide === 0
                    ? 'bg-white/5 border-white/5 opacity-40 cursor-not-allowed'
                    : 'bg-white/5 border-white/10 hover:bg-white/10 hover:scale-105'
                }`}
                aria-label="Previous slide"
              >
                <ChevronLeft className="w-4 h-4 text-white/70 group-hover:text-white transition-colors" />
                <span className="text-sm font-lato text-white/70 group-hover:text-white transition-colors hidden sm:inline">
                  Previous
                </span>
              </button>

              <div className="flex items-center gap-2">
                <Star className="w-3 h-3 text-[#FFB703]" />
                <span className="text-xs font-lato text-white/50 tracking-wider uppercase">
                  Guided Journey
                </span>
                <Star className="w-3 h-3 text-[#FFB703]" />
              </div>

              <button
                onClick={goToNextSlide}
                className="group flex items-center gap-2 px-6 py-2.5 rounded-full bg-white/10 backdrop-blur-sm border border-white/15 hover:bg-white/15 transition-all duration-300 hover:scale-105"
                aria-label="Next slide"
              >
                <span className="text-sm font-lato text-white/70 group-hover:text-white transition-colors hidden sm:inline">
                  {isLastSlide ? 'Setup' : 'Next'}
                </span>
                <ChevronRight className="w-4 h-4 text-white/70 group-hover:text-white transition-colors" />
              </button>
            </div>

            {/* Skip Section */}
            <div className="flex justify-center pt-4 border-t border-white/10">
              <button 
                onClick={onNext}
                className="text-sm font-lato text-white/60 hover:text-white transition-colors"
              >
                I already understand, take me to setup
              </button>
            </div>
          </div>
        </footer>
      </div>
    </div>
  )
}
