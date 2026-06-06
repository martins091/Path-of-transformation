'use client'

import { useState, useEffect } from 'react'
import { ArrowRight, Sparkles, User, Calendar, Star, ChevronRight, ChevronLeft, Heart } from 'lucide-react'

interface BeginJourneyScreenProps {
  onNext?: (name: string) => void
  onBack?: () => void
  initialName?: string
}

export default function BeginJourneyScreen({ onNext, onBack, initialName = '' }: BeginJourneyScreenProps) {
  const [name, setName] = useState(initialName)
  const [startFrom, setStartFrom] = useState<'day1' | 'current'>('day1')
  const [isHovering, setIsHovering] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  useEffect(() => {
    if (initialName && !name) setName(initialName)
  }, [initialName, name])

  const handleBegin = () => {
    console.log('[Premium] Journey started:', { name, startFrom })
    onNext?.(name.trim())
  }

  const isValid = name.trim().length > 0

  return (
    <div className="relative min-h-screen bg-[#0A0705] overflow-hidden">
      {/* Premium Animated Gradient Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute w-[500px] h-[500px] rounded-full bg-[#D4A574] opacity-[0.06] blur-[100px] animate-pulse"
          style={{
            left: '50%',
            top: '40%',
            transform: 'translate(-50%, -50%)',
            animationDuration: '8s',
          }}
        />
        <div 
          className="absolute w-[400px] h-[400px] rounded-full bg-[#FFB703] opacity-[0.05] blur-[100px] animate-pulse"
          style={{
            right: '-10%',
            bottom: '-5%',
            animationDuration: '6s',
            animationDelay: '1s',
          }}
        />
        <div 
          className="absolute w-[300px] h-[300px] rounded-full bg-[#E07A5F] opacity-[0.04] blur-[100px] animate-pulse"
          style={{
            left: '-10%',
            top: '70%',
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

      {/* Main Container */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="w-full max-w-2xl mx-auto">
          {/* Top Navigation */}
          <div className="flex items-center justify-between mb-8 px-2">
            {onBack && (
              <button
                onClick={onBack}
                className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-all duration-300"
              >
                <ChevronLeft className="w-4 h-4 text-[#D4A574] group-hover:-translate-x-0.5 transition-transform" />
                <span className="text-sm font-lato text-[#FDF8F5]/70">Back</span>
              </button>
            )}
            
            {/* Premium Logo/Badge */}
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#D4A574]/10 to-[#FFB703]/10 backdrop-blur-sm border border-[#D4A574]/20">
              <Heart className="w-3.5 h-3.5 text-[#FFB703]" />
              <span className="text-xs font-lato tracking-wide text-[#D4A574]">BEGIN JOURNEY</span>
            </div>
            
            <div className="w-20" />
          </div>

          {/* Main Content Card */}
          <div className="relative">
            {/* Decorative Corner Elements */}
            <div className="absolute -top-4 -left-4 w-20 h-20 border-l-2 border-t-2 border-[#D4A574]/20 rounded-tl-2xl" />
            <div className="absolute -bottom-4 -right-4 w-20 h-20 border-r-2 border-b-2 border-[#D4A574]/20 rounded-br-2xl" />

            <div className="bg-gradient-to-br from-[#1A120C] to-[#120D09] backdrop-blur-sm rounded-3xl border border-[#D4A574]/20 p-8 md:p-10 shadow-2xl">
              {/* Icon with Animation */}
              <div className="flex justify-center mb-6">
                <div className="relative">
                  <div className="absolute inset-0 rounded-full bg-[#D4A574]/20 blur-xl animate-pulse" />
                  <div className="relative w-20 h-20 rounded-full bg-gradient-to-br from-[#D4A574]/20 to-[#FFB703]/10 flex items-center justify-center border border-[#D4A574]/30">
                    <Sparkles className="w-8 h-8 text-[#FFB703]" />
                  </div>
                </div>
              </div>

              {/* Section Header */}
              <div className="text-center mb-8">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4A574]/10 border border-[#D4A574]/20 mb-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#FFB703] animate-pulse" />
                  <span className="text-[10px] tracking-[3px] text-[#D4A574] uppercase font-libre-baskerville">
                    Your Journey Begins
                  </span>
                </div>
                
                <h1 className="font-cormorant text-4xl sm:text-5xl font-bold text-[#FDF8F5] leading-tight mb-3">
                  What shall we
                  <br />
                  <span className="bg-gradient-to-r from-[#D4A574] via-[#FFB703] to-[#D4A574] bg-clip-text text-transparent">
                    call you?
                  </span>
                </h1>
                
                <p className="font-lato text-base text-[#FDF8F5]/60 max-w-md mx-auto">
                  We will greet you by name each day as you begin your study.
                </p>
              </div>

              {/* Name Input Field */}
              <div className="max-w-sm mx-auto mb-8">
                <div className={`relative transition-all duration-300 ${isFocused ? 'transform scale-[1.02]' : ''}`}>
                  <div className={`absolute inset-0 rounded-xl bg-gradient-to-r from-[#D4A574] to-[#FFB703] transition-opacity duration-300 ${isFocused ? 'opacity-100' : 'opacity-0'}`} style={{ padding: '1.5px' }} />
                  <div className="relative">
                    <div className="absolute left-4 top-1/2 -translate-y-1/2">
                      <User className={`w-5 h-5 transition-colors duration-300 ${isFocused ? 'text-[#FFB703]' : 'text-[#4A3022]'}`} />
                    </div>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      onFocus={() => setIsFocused(true)}
                      onBlur={() => setIsFocused(false)}
                      placeholder="Your first name"
                      className="w-full h-14 bg-[#2A1E18] rounded-xl pl-11 pr-4 font-lato text-base text-[#FDF8F5] placeholder-[#4A3022] outline-none transition-all duration-300 border border-[#4A3022] focus:border-transparent"
                    />
                  </div>
                </div>
                
                {/* Character counter */}
                {name.length > 0 && (
                  <div className="text-right mt-2">
                    <span className="text-[10px] font-lato text-[#A99285]/50">
                      {name.length} characters
                    </span>
                  </div>
                )}
              </div>

              {/* Start From Selection */}
              <div className="max-w-sm mx-auto mb-10">
                <div className="text-center mb-4">
                  <div className="inline-flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-[#D4A574]" />
                    <span className="text-xs font-lato font-bold text-[#FB8500] uppercase tracking-wider">
                      Choose Your Starting Point
                    </span>
                  </div>
                </div>
                
                <div className="grid grid-cols-2 gap-3">
                  <button
                    onClick={() => setStartFrom('day1')}
                    className={`group relative px-6 py-4 rounded-xl font-lato font-bold text-sm transition-all duration-300 overflow-hidden ${
                      startFrom === 'day1'
                        ? 'bg-gradient-to-r from-[#FFB703] to-[#FFD44D] text-[#0A0705] shadow-lg shadow-[#FFB703]/20'
                        : 'bg-[#2A1E18] border border-[#4A3022] text-[#FDF8F5] hover:border-[#D4A574] hover:bg-[#2A1E18]/80'
                    }`}
                  >
                    <span className="relative z-10 flex flex-col items-center gap-1">
                      <span className="text-lg font-bold">Day 1</span>
                      <span className="text-xs opacity-80">Begin at the start</span>
                    </span>
                    {startFrom === 'day1' && (
                      <div className="absolute inset-0 bg-gradient-to-r from-[#FFD44D] to-[#FFB703] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    )}
                  </button>
                  
                  <button
                    onClick={() => setStartFrom('current')}
                    className={`group relative px-6 py-4 rounded-xl font-lato font-bold text-sm transition-all duration-300 overflow-hidden ${
                      startFrom === 'current'
                        ? 'bg-gradient-to-r from-[#FFB703] to-[#FFD44D] text-[#0A0705] shadow-lg shadow-[#FFB703]/20'
                        : 'bg-[#2A1E18] border border-[#4A3022] text-[#FDF8F5] hover:border-[#D4A574] hover:bg-[#2A1E18]/80'
                    }`}
                  >
                    <span className="relative z-10 flex flex-col items-center gap-1">
                      <span className="text-lg font-bold">Current Day</span>
                      <span className="text-xs opacity-80">Today's lesson</span>
                    </span>
                    {startFrom === 'current' && (
                      <div className="absolute inset-0 bg-gradient-to-r from-[#FFD44D] to-[#FFB703] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    )}
                  </button>
                </div>
              </div>

              {/* Begin Button */}
              <div className="flex justify-center mb-8">
                <button
                  onClick={handleBegin}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  disabled={!isValid}
                  className={`group relative px-10 py-4 rounded-full font-lato font-bold text-base uppercase tracking-wide transition-all duration-500 ${
                    isValid
                      ? 'bg-gradient-to-r from-[#FFB703] to-[#FFD44D] text-[#0A0705] hover:shadow-2xl hover:shadow-[#FFB703]/30 hover:scale-105 cursor-pointer'
                      : 'bg-[#2A1E18] text-[#4A3022] cursor-not-allowed'
                  }`}
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Begin My Journey
                    <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${isHovering && isValid ? 'translate-x-1' : ''}`} />
                  </span>
                  {isValid && (
                    <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FFD44D] to-[#FFB703] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  )}
                </button>
              </div>

              {/* Premium Pagination Dots */}
              <div className="flex justify-center items-center gap-3 mb-6">
                {[1, 2, 3, 4].map((dot) => (
                  <div
                    key={dot}
                    className={`transition-all duration-500 ${
                      dot === 4
                        ? 'w-10 h-2 bg-gradient-to-r from-[#D4A574] to-[#FFB703] rounded-full shadow-lg shadow-[#D4A574]/30'
                        : 'w-2 h-2 bg-[#4A3022] rounded-full'
                    }`}
                  />
                ))}
              </div>

              {/* Premium Footer Note */}
              <div className="text-center">
                <p className="text-[10px] font-lato text-[#A99285]/40 tracking-wider uppercase flex items-center justify-center gap-2">
                  <Star className="w-3 h-3" />
                  Join thousands in transformative daily study
                  <Star className="w-3 h-3" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
