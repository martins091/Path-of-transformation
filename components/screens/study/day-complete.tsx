'use client'

import { Check, Flame, Sparkles, Share2, Home, Calendar, ArrowRight, Heart } from 'lucide-react'
import { useEffect, useState } from 'react'

interface DayCompleteScreenProps {
  dayNumber: number
  streakCount: number
  onNext?: () => void
  onHome?: () => void
}

export default function DayCompleteScreen({ dayNumber, streakCount, onNext, onHome }: DayCompleteScreenProps) {
  const [isVisible, setIsVisible] = useState(false)
  const [showConfetti, setShowConfetti] = useState(true)

  useEffect(() => {
    setIsVisible(true)
    const timer = setTimeout(() => setShowConfetti(false), 4000)
    console.log('[Premium] Day completed:', dayNumber)
    return () => clearTimeout(timer)
  }, [dayNumber])

  // Confetti particles
  const particles = Array.from({ length: 50 })
  
  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#0A0705] to-[#16100C] overflow-hidden flex flex-col items-center justify-center">
      
      {/* Premium Animated Background Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute w-[500px] h-[500px] rounded-full bg-[#D4A574] opacity-[0.08] blur-[120px] animate-pulse"
          style={{
            left: '50%',
            top: '30%',
            transform: 'translate(-50%, -50%)',
            animationDuration: '6s',
          }}
        />
        <div 
          className="absolute w-[400px] h-[400px] rounded-full bg-[#FFB703] opacity-[0.06] blur-[100px] animate-pulse"
          style={{
            right: '-10%',
            bottom: '20%',
            animationDuration: '8s',
            animationDelay: '1s',
          }}
        />
        <div 
          className="absolute w-[350px] h-[350px] rounded-full bg-[#E07A5F] opacity-[0.05] blur-[100px] animate-pulse"
          style={{
            left: '-10%',
            top: '70%',
            animationDuration: '7s',
            animationDelay: '2s',
          }}
        />
      </div>

      {/* Confetti Particles Animation */}
      {showConfetti && (
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {particles.map((_, i) => (
            <div
              key={i}
              className="absolute animate-confetti"
              style={{
                left: `${Math.random() * 100}%`,
                top: '-10px',
                width: `${Math.random() * 8 + 4}px`,
                height: `${Math.random() * 8 + 4}px`,
                background: `hsl(${Math.random() * 60 + 30}, 100%, 50%)`,
                borderRadius: Math.random() > 0.5 ? '50%' : '0',
                animationDelay: `${Math.random() * 0.5}s`,
                animationDuration: `${Math.random() * 2 + 2}s`,
              }}
            />
          ))}
        </div>
      )}

      {/* Premium Subtle Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4A574' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Main Content */}
      <div className={`relative z-10 flex flex-col items-center px-6 transition-all duration-700 transform ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'
      }`}>
        
        {/* Premium Completion Badge with Ripple Effect */}
        <div className="relative mb-8">
          <div className="absolute inset-0 rounded-full animate-ping" style={{ background: '#D4A574', opacity: 0.3, animationDuration: '1.5s' }} />
          <div className="absolute inset-0 rounded-full animate-pulse" style={{ background: '#D4A574', opacity: 0.2, animationDuration: '2s' }} />
          <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-[#D4A574]/20 to-[#FFB703]/10 border-2 border-[#D4A574] flex items-center justify-center">
            <Check className="w-12 h-12 text-[#FFB703]" strokeWidth={2.5} />
          </div>
          <div className="absolute -bottom-1 -right-1 animate-bounce">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#FFB703] to-[#D4A574] flex items-center justify-center">
              <Flame className="w-4 h-4 text-[#0A0705]" fill="#0A0705" />
            </div>
          </div>
        </div>

        {/* Headline with Gradient */}
        <h1 className="font-cormorant font-bold text-5xl md:text-6xl text-center tracking-wide">
          <span className="bg-gradient-to-r from-[#FFB703] via-[#D4A574] to-[#FFB703] bg-clip-text text-transparent">
            Day Complete!
          </span>
        </h1>

        {/* Subheadline */}
        <p className="font-libre-baskerville italic text-xl text-[#FDF8F5]/80 text-center mt-3">
          Well done, faithful servant.
        </p>

        {/* Scripture Reference */}
        <div className="flex items-center gap-2 mt-2">
          <Heart className="w-3 h-3 text-[#E07A5F]" />
          <span className="text-[10px] tracking-wider text-[#A99285] uppercase font-lato">Matthew 25:21</span>
        </div>

        {/* Streak Display with Fire Animation */}
        <div className="mt-8 flex items-center gap-2 px-6 py-3 rounded-full bg-white/5 backdrop-blur-sm border border-[#D4A574]/20">
          <Flame className="w-4 h-4 text-[#FFB703] animate-pulse" />
          <span className="font-lato text-sm text-[#FDF8F5]/70">Your streak is now</span>
          <span className="font-lato font-bold text-xl text-[#FFB703]">{streakCount} days</span>
          <Sparkles className="w-3 h-3 text-[#D4A574]" />
        </div>

        {/* Carry This Verse Section - Premium Card */}
        <div className="mt-12 w-full max-w-md">
          <div className="text-center mb-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#D4A574]/10 border border-[#D4A574]/20">
              <Sparkles className="w-3 h-3 text-[#FFB703]" />
              <span className="text-[10px] tracking-[2px] text-[#D4A574] uppercase font-libre-baskerville font-bold">
                Carry This Verse Today
              </span>
            </div>
          </div>

          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#D4A574] to-[#FFB703] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur" />
            <div className="relative bg-gradient-to-br from-[#2A1E18] to-[#1A120C] rounded-xl p-6 border border-[#D4A574]/20">
              <div className="flex items-start gap-3">
                <div className="w-1 h-full bg-gradient-to-b from-[#D4A574] to-[#FFB703] rounded-full" />
                <div className="flex-1">
                  <div className="font-libre-baskerville font-bold text-xs text-[#D4A574] tracking-[1px] uppercase mb-2">
                    John 1:14
                  </div>
                  <p className="font-cormorant italic text-lg text-[#FDF8F5] leading-relaxed">
                    "And the Word became flesh and dwelt among us, and we beheld His glory, the glory as of the only begotten of the Father, full of grace and truth."
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Premium Action Buttons */}
        <div className="mt-10 flex flex-col items-center gap-3 w-full max-w-xs">
          <button
            onClick={onNext}
            className="group relative w-full py-4 bg-gradient-to-r from-[#FFB703] to-[#FFD44D] rounded-full font-lato font-bold text-sm uppercase tracking-wide transition-all duration-500 hover:shadow-2xl hover:shadow-[#FFB703]/30 hover:scale-105 overflow-hidden"
          >
            <span className="relative z-10 flex items-center justify-center gap-2 text-[#0A0705]">
              See Tomorrow
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </span>
            <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FFD44D] to-[#FFB703] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
          </button>

          <button
            onClick={onHome}
            className="group relative w-full py-4 bg-transparent border-2 border-[#D4A574] rounded-full font-lato font-bold text-sm uppercase tracking-wide transition-all duration-500 hover:bg-[#D4A574]/10 hover:border-[#FFB703] hover:scale-105"
          >
            <span className="flex items-center justify-center gap-2 text-[#D4A574] group-hover:text-[#FFB703] transition-colors">
              <Home className="w-4 h-4" />
              Back to Home
            </span>
          </button>

          <button className="group mt-2 flex items-center gap-2 font-lato text-xs text-[#A99285] hover:text-[#D4A574] transition-all duration-300 hover:scale-105">
            <Share2 className="w-3 h-3" />
            Share my progress
          </button>
        </div>

        {/* Premium Footer Note */}
        <div className="mt-10 pt-6 text-center">
          <p className="text-[9px] font-lato text-[#A99285]/40 tracking-wider uppercase flex items-center justify-center gap-2">
            <Sparkles className="w-2 h-2" />
            Another day of transformation complete
            <Sparkles className="w-2 h-2" />
          </p>
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes confetti {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 1;
          }
          100% {
            transform: translateY(100vh) rotate(720deg);
            opacity: 0;
          }
        }
        .animate-confetti {
          animation: confetti linear forwards;
          position: absolute;
        }
      `}</style>
    </div>
  )
}