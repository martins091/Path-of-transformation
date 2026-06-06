'use client'

import { useEffect, useState } from 'react'
import { Sparkles, Heart, Star, Compass, BookOpen } from 'lucide-react'

interface SplashScreenProps {
  onComplete?: () => void
}

export default function SplashScreen({ onComplete }: SplashScreenProps) {
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    // Animated progress bar
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval)
          return 100
        }
        return prev + 2
      })
    }, 45)

    const timer = setTimeout(() => {
      onComplete?.()
    }, 2500)

    return () => {
      clearTimeout(timer)
      clearInterval(interval)
    }
  }, [onComplete])

  return (
    <div className="fixed inset-0 z-50 flex flex-col items-center justify-center overflow-hidden">
      {/* Premium Animated Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#1A0F0A] via-[#2D1A12] to-[#0F0805]" />
      
      {/* Animated Radial Glow Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute w-[600px] h-[600px] rounded-full bg-[#D4A574] opacity-[0.08] blur-[120px] animate-pulse"
          style={{
            left: '50%',
            top: '50%',
            transform: 'translate(-50%, -50%)',
            animationDuration: '4s',
          }}
        />
        <div 
          className="absolute w-[400px] h-[400px] rounded-full bg-[#FFB703] opacity-[0.06] blur-[100px] animate-pulse"
          style={{
            right: '-10%',
            top: '20%',
            animationDuration: '5s',
            animationDelay: '1s',
          }}
        />
        <div 
          className="absolute w-[350px] h-[350px] rounded-full bg-[#E07A5F] opacity-[0.05] blur-[100px] animate-pulse"
          style={{
            left: '-10%',
            bottom: '10%',
            animationDuration: '6s',
            animationDelay: '2s',
          }}
        />
      </div>

      {/* Premium Subtle Pattern Overlay */}
      <div 
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4A574' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Main Content Container */}
      <div className="relative z-10 flex flex-col items-center justify-center gap-8 px-6">
        {/* Animated Logo Icon */}
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-[#D4A574]/20 blur-xl animate-ping" style={{ animationDuration: '2s' }} />
          <div className="relative w-24 h-24 rounded-full bg-gradient-to-br from-[#D4A574]/20 to-[#FFB703]/10 border border-[#D4A574]/30 flex items-center justify-center backdrop-blur-sm">
            <Compass className="w-12 h-12 text-[#FFB703] animate-pulse" style={{ animationDuration: '1.5s' }} />
          </div>
        </div>

        {/* Premium Title Section */}
        <div className="text-center space-y-3 animate-fade-in-up">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Sparkles className="w-4 h-4 text-[#FFB703] animate-pulse" />
            <span className="text-[10px] tracking-[4px] text-[#D4A574] uppercase font-libre-baskerville">
              Welcome to
            </span>
            <Sparkles className="w-4 h-4 text-[#FFB703] animate-pulse" style={{ animationDelay: '0.5s' }} />
          </div>
          
          <h1 className="font-cormorant text-5xl sm:text-6xl font-bold text-[#FDF8F5] tracking-wide leading-tight">
            THE PATH OF
            <br />
            <span className="bg-gradient-to-r from-[#D4A574] via-[#FFB703] to-[#D4A574] bg-clip-text text-transparent animate-gradient">
              Transformation
            </span>
          </h1>
          
          <div className="flex items-center justify-center gap-3 mt-2">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-[#D4A574]" />
            <p className="font-lato text-xs tracking-[3px] text-[#C9B8A8] uppercase">
              Scripture Study Plan
            </p>
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-[#D4A574]" />
          </div>
        </div>

        {/* Decorative Verse */}
        <div className="relative max-w-sm mx-auto text-center mt-4">
          <div className="absolute left-0 top-0 text-3xl text-[#D4A574]/20">"</div>
          <p className="font-libre-baskerville text-base italic text-[#D4A574] px-6 leading-relaxed">
            Be transformed by the renewal of your mind
          </p>
          <div className="absolute right-0 bottom-0 text-3xl text-[#D4A574]/20">"</div>
        </div>
        <p className="text-xs font-lato text-[#A99285] mt-1">Romans 12:2</p>

        {/* Premium Tagline with Heart */}
        <div className="flex items-center gap-2 mt-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-[#D4A574]/20">
          <Heart className="w-3 h-3 text-[#E07A5F] animate-pulse" />
          <span className="font-lato text-xs text-[#FDF8F5]/70 tracking-wide">
            A sanctuary, not a social media feed
          </span>
          <Heart className="w-3 h-3 text-[#E07A5F] animate-pulse" style={{ animationDelay: '0.3s' }} />
        </div>

        {/* Premium Loading Indicator with Progress Bar */}
        <div className="mt-12 w-64 space-y-3">
          <div className="flex justify-center gap-2">
            <div 
              className="w-2 h-2 rounded-full bg-[#FFB703] animate-bounce" 
              style={{ animationDelay: '0s', animationDuration: '1s' }}
            />
            <div 
              className="w-2 h-2 rounded-full bg-[#D4A574] animate-bounce" 
              style={{ animationDelay: '0.2s', animationDuration: '1s' }}
            />
            <div 
              className="w-2 h-2 rounded-full bg-[#E07A5F] animate-bounce" 
              style={{ animationDelay: '0.4s', animationDuration: '1s' }}
            />
            <div 
              className="w-2 h-2 rounded-full bg-[#FFB703] animate-bounce" 
              style={{ animationDelay: '0.6s', animationDuration: '1s' }}
            />
            <div 
              className="w-2 h-2 rounded-full bg-[#D4A574] animate-bounce" 
              style={{ animationDelay: '0.8s', animationDuration: '1s' }}
            />
          </div>
          
          {/* Premium Progress Bar */}
          <div className="relative w-full h-[2px] bg-[#D4A574]/20 rounded-full overflow-hidden">
            <div 
              className="absolute left-0 top-0 h-full bg-gradient-to-r from-[#D4A574] via-[#FFB703] to-[#D4A574] rounded-full transition-all duration-75 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          
          <p className="text-[9px] text-center font-lato text-[#A99285]/60 tracking-wider uppercase">
            Preparing your sanctuary
          </p>
        </div>

        {/* Decorative Bottom Border */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-1">
          <Star className="w-2 h-2 text-[#D4A574]/40" />
          <Star className="w-2 h-2 text-[#D4A574]/40" />
          <Star className="w-2 h-2 text-[#D4A574]/60" />
          <Star className="w-2 h-2 text-[#D4A574]/40" />
          <Star className="w-2 h-2 text-[#D4A574]/40" />
        </div>
      </div>

      {/* CSS Animations */}
      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        @keyframes gradient {
          0% {
            background-position: 0% 50%;
          }
          50% {
            background-position: 100% 50%;
          }
          100% {
            background-position: 0% 50%;
          }
        }
        
        .animate-fade-in-up {
          animation: fadeInUp 0.8s ease-out forwards;
        }
        
        .animate-gradient {
          background-size: 200% auto;
          animation: gradient 3s linear infinite;
        }
      `}</style>
    </div>
  )
}