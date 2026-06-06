'use client'

import { useState, useEffect } from 'react'
import { BookOpen, Clock, Layers, ChevronRight, Sparkles, ArrowRight, Calendar, Hourglass, Palette } from 'lucide-react'

interface HowItWorksScreenProps {
  onNext?: () => void
  onBack?: () => void
}

export default function HowItWorksScreen({ onNext, onBack }: HowItWorksScreenProps) {
  const [currentSlide, setCurrentSlide] = useState(1)
  const [isHovering, setIsHovering] = useState(false)

  const goToNextSlide = () => {
    if (currentSlide === 4) {
      onNext?.()
    } else {
      setCurrentSlide((prev) => prev + 1)
    }
  }

  const goToPrevSlide = () => {
    if (currentSlide === 1) {
      onBack?.()
    } else {
      setCurrentSlide((prev) => prev - 1)
    }
  }

  const goToSlide = (index: number) => {
    setCurrentSlide(index)
  }

  return (
    <div className="relative min-h-screen bg-[#0A0705] overflow-hidden">
      {/* Premium Animated Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute w-[600px] h-[600px] rounded-full bg-[#D4A574] opacity-[0.07] blur-[100px] animate-pulse"
          style={{
            left: '50%',
            top: '30%',
            transform: 'translate(-50%, -50%)',
            animationDuration: '8s',
          }}
        />
        <div 
          className="absolute w-[400px] h-[400px] rounded-full bg-[#FFB703] opacity-[0.05] blur-[100px] animate-pulse"
          style={{
            right: '-10%',
            bottom: '-10%',
            animationDuration: '6s',
            animationDelay: '1s',
          }}
        />
        <div 
          className="absolute w-[350px] h-[350px] rounded-full bg-[#E07A5F] opacity-[0.04] blur-[100px] animate-pulse"
          style={{
            left: '-10%',
            top: '60%',
            animationDuration: '7s',
            animationDelay: '2s',
          }}
        />
      </div>

      {/* Premium Grid Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4A574' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Main Container with Premium Max Width */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="w-full max-w-3xl mx-auto">
          {/* Top Navigation Bar */}
          <div className="flex items-center justify-between mb-8 px-2">
            {onBack && currentSlide === 1 ? (
              <button
                onClick={onBack}
                className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <ChevronRight className="w-4 h-4 text-[#D4A574] rotate-180 group-hover:-translate-x-0.5 transition-transform" />
                <span className="text-sm font-lato text-[#FDF8F5]/70">Back</span>
              </button>
            ) : (
              <div className="w-20" />
            )}
            
            {/* Premium Logo/Badge */}
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#D4A574]/10 to-[#FFB703]/10 backdrop-blur-sm border border-[#D4A574]/20">
              <Sparkles className="w-3.5 h-3.5 text-[#FFB703]" />
              <span className="text-xs font-lato tracking-wide text-[#D4A574]">PREMIUM STUDY</span>
            </div>
            
            <div className="w-20" />
          </div>

          {/* Main Content Card */}
          <div className="relative">
            {/* Decorative Corner Elements */}
            <div className="absolute -top-4 -left-4 w-20 h-20 border-l-2 border-t-2 border-[#D4A574]/20 rounded-tl-2xl" />
            <div className="absolute -bottom-4 -right-4 w-20 h-20 border-r-2 border-b-2 border-[#D4A574]/20 rounded-br-2xl" />

            <div className="bg-gradient-to-br from-[#1A120C] to-[#120D09] backdrop-blur-sm rounded-3xl border border-[#D4A574]/20 p-8 md:p-10 shadow-2xl">
              {/* Section Header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4A574]/10 border border-[#D4A574]/20 mb-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#FFB703] animate-pulse" />
                  <span className="text-[10px] tracking-[3px] text-[#D4A574] uppercase font-libre-baskerville">
                    How It Works
                  </span>
                </div>
                
                <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl font-bold text-[#FDF8F5] leading-tight">
                  365 Days.
                  <br />
                  <span className="bg-gradient-to-r from-[#D4A574] via-[#FFB703] to-[#D4A574] bg-clip-text text-transparent">
                    One Day at a Time.
                  </span>
                </h1>
              </div>

              {/* Description */}
              <p className="text-center font-lato text-base md:text-lg leading-relaxed text-[#FDF8F5]/70 max-w-2xl mx-auto mb-12">
                Each day you receive a teaching, a narrative Bible passage, five anchor verses, and three reflection questions. Approximately two hours of study.
              </p>

              {/* Premium Feature Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mb-12">
                {/* Card 1 */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#2A1E18] to-[#1A120C] border border-[#D4A574]/20 p-6 text-center hover:border-[#D4A574]/50 transition-all duration-500 hover:-translate-y-2">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#D4A574]/0 to-[#D4A574]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4A574]/20 to-[#FFB703]/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-500">
                      <Calendar className="w-7 h-7 text-[#D4A574]" />
                    </div>
                    <div className="text-3xl font-bold font-cormorant text-[#FDF8F5] mb-1">365</div>
                    <div className="text-lg font-semibold font-lato text-[#D4A574] mb-1">Days</div>
                    <div className="text-xs font-lato text-[#A99285] uppercase tracking-wide">Of Study</div>
                  </div>
                </div>

                {/* Card 2 */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#2A1E18] to-[#1A120C] border border-[#D4A574]/20 p-6 text-center hover:border-[#D4A574]/50 transition-all duration-500 hover:-translate-y-2">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#D4A574]/0 to-[#D4A574]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4A574]/20 to-[#FFB703]/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-500">
                      <Hourglass className="w-7 h-7 text-[#D4A574]" />
                    </div>
                    <div className="text-3xl font-bold font-cormorant text-[#FDF8F5] mb-1">~2</div>
                    <div className="text-lg font-semibold font-lato text-[#D4A574] mb-1">Hours</div>
                    <div className="text-xs font-lato text-[#A99285] uppercase tracking-wide">Per Day</div>
                  </div>
                </div>

                {/* Card 3 */}
                <div className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#2A1E18] to-[#1A120C] border border-[#D4A574]/20 p-6 text-center hover:border-[#D4A574]/50 transition-all duration-500 hover:-translate-y-2">
                  <div className="absolute inset-0 bg-gradient-to-br from-[#D4A574]/0 to-[#D4A574]/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="relative z-10">
                    <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#D4A574]/20 to-[#FFB703]/10 flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-500">
                      <Palette className="w-7 h-7 text-[#D4A574]" />
                    </div>
                    <div className="text-3xl font-bold font-cormorant text-[#FDF8F5] mb-1">10</div>
                    <div className="text-lg font-semibold font-lato text-[#D4A574] mb-1">Themes</div>
                    <div className="text-xs font-lato text-[#A99285] uppercase tracking-wide">Covered</div>
                  </div>
                </div>
              </div>

              {/* Premium Pagination */}
              <div className="flex justify-center items-center gap-3 mb-8">
                {[1, 2, 3, 4].map((dot) => (
                  <div
                    key={dot}
                    className={`transition-all duration-500 ${
                      dot === 2
                        ? 'w-10 h-2 bg-gradient-to-r from-[#D4A574] to-[#FFB703] rounded-full shadow-lg shadow-[#D4A574]/30'
                        : 'w-2 h-2 bg-[#4A3022] rounded-full hover:bg-[#6B4C3A]'
                    }`}
                  />
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={onNext}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  className="group relative px-8 py-4 bg-gradient-to-r from-[#FFB703] to-[#FFD44D] rounded-full overflow-hidden transition-all duration-500 hover:shadow-2xl hover:shadow-[#FFB703]/30 hover:scale-105"
                >
                  <span className="relative z-10 flex items-center gap-2 text-[#0A0705] font-lato font-bold text-base uppercase tracking-wide">
                    Continue to Daily Shape
                    <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${isHovering ? 'translate-x-1' : ''}`} />
                  </span>
                  <div className="absolute inset-0 bg-gradient-to-r from-[#FFD44D] to-[#FFB703] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </button>
                
                <button
                  onClick={onBack}
                  className="px-6 py-3 font-lato text-sm text-[#A99285] hover:text-[#D4A574] transition-all duration-300 hover:scale-105"
                >
                  Back
                </button>
              </div>

              {/* Premium Footer Note */}
              <div className="mt-8 pt-6 border-t border-[#D4A574]/10 text-center">
                <p className="text-[10px] font-lato text-[#A99285]/50 tracking-wider uppercase">
                  Join thousands in transformative daily study
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
