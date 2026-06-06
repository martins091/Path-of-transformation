'use client'

import { useState } from 'react'
import { ChevronDown, Calendar, CheckCircle, Target, Sparkles, Star, Trophy, ArrowRight, BookOpen } from 'lucide-react'

interface PlanOverviewProps {
  daysComplete: number
  onSelectDay: (day: number) => void
}

const sections = [
  {
    id: 1,
    title: 'Part One — Principles of the Kingdom',
    days: 110,
    startDay: 1,
    color: '#D4A574',
    gradientFrom: '#D4A574',
    gradientTo: '#FFB703',
  },
  {
    id: 2,
    title: 'Part Two — The Ministry of Angels',
    days: 90,
    startDay: 111,
    color: '#E07A5F',
    gradientFrom: '#E07A5F',
    gradientTo: '#FFB703',
  },
  {
    id: 3,
    title: 'Part Three — The Church',
    days: 85,
    startDay: 201,
    color: '#34D399',
    gradientFrom: '#34D399',
    gradientTo: '#D4A574',
  },
  {
    id: 4,
    title: 'Part Four — The Believer\'s Authority',
    days: 80,
    startDay: 286,
    color: '#8B5A2B',
    gradientFrom: '#8B5A2B',
    gradientTo: '#D4A574',
  },
]

export default function PlanOverviewScreen({ daysComplete, onSelectDay }: PlanOverviewProps) {
  const [expandedSection, setExpandedSection] = useState<number | null>(1)
  const [hoveredDay, setHoveredDay] = useState<number | null>(null)
  const [showAllDays, setShowAllDays] = useState<Record<number, boolean>>({})

  const totalDays = 365
  const daysRemaining = totalDays - daysComplete
  const progressPercent = Math.round((daysComplete / totalDays) * 100)
  const nextStudyDay = Math.min(daysComplete + 1, totalDays)

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#FDF8F5] to-[#F5EDE6] overflow-hidden">
      {/* Premium Animated Background Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute w-[500px] h-[500px] rounded-full bg-[#D4A574] opacity-[0.05] blur-[120px] animate-pulse"
          style={{ left: '20%', top: '30%', animationDuration: '8s' }}
        />
        <div 
          className="absolute w-[400px] h-[400px] rounded-full bg-[#FFB703] opacity-[0.04] blur-[100px] animate-pulse"
          style={{ right: '-10%', bottom: '20%', animationDuration: '6s', animationDelay: '1s' }}
        />
      </div>

      {/* Premium Subtle Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.02] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4A574' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Main Content */}
      <div className="relative z-10">
        {/* Header */}
        <header className="sticky top-0 bg-white/80 backdrop-blur-xl border-b border-[#D4A574]/20 z-20">
          <div className="max-w-6xl mx-auto px-5 py-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D4A574] to-[#FFB703] flex items-center justify-center">
                <Calendar className="w-4 h-4 text-[#0A0705]" />
              </div>
              <h1 className="font-cormorant text-2xl font-bold">
                <span className="bg-gradient-to-r from-[#D4A574] to-[#FFB703] bg-clip-text text-transparent">
                  My Plan
                </span>
              </h1>
              <Sparkles className="w-3 h-3 text-[#FFB703] ml-2" />
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-5 py-6 pb-32">
          {/* Premium Progress Summary Card */}
          <div className="relative group mb-10">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#D4A574] to-[#FFB703] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur" />
            <div className="relative bg-gradient-to-br from-[#1A120C] to-[#0F0B08] rounded-2xl p-6 border border-[#D4A574]/20">
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2">
                  <Trophy className="w-5 h-5 text-[#FFB703]" />
                  <span className="font-libre-baskerville text-[10px] tracking-[2px] text-[#D4A574] uppercase">Your Journey Progress</span>
                </div>
                <div className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#D4A574]" />
                  <span className="font-cormorant text-2xl font-bold text-[#FDF8F5]">{progressPercent}%</span>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4 mb-5">
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-[#D4A574]/20">
                  <div className="flex items-center gap-2 mb-2">
                    <CheckCircle className="w-4 h-4 text-[#34D399]" />
                    <p className="font-lato text-[10px] text-[#A99285] uppercase tracking-wider">Days Complete</p>
                  </div>
                  <p className="font-cormorant text-3xl font-bold text-[#FDF8F5]">{daysComplete}</p>
                  <p className="font-lato text-[10px] text-[#A99285] mt-1">of {totalDays} days</p>
                </div>

                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-[#D4A574]/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Target className="w-4 h-4 text-[#FFB703]" />
                    <p className="font-lato text-[10px] text-[#A99285] uppercase tracking-wider">Days Remaining</p>
                  </div>
                  <p className="font-cormorant text-3xl font-bold text-[#FFB703]">{daysRemaining}</p>
                  <p className="font-lato text-[10px] text-[#A99285] mt-1">continue the journey</p>
                </div>
              </div>

              {/* Progress Bar */}
              <div>
                <div className="flex justify-between text-[10px] text-[#A99285] mb-2">
                  <span>Journey Started</span>
                  <span>Halfway</span>
                  <span>Completion</span>
                </div>
                <div className="w-full h-2.5 bg-[#2A1E18] rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-[#D4A574] to-[#FFB703] rounded-full transition-all duration-700 ease-out relative"
                    style={{ width: `${progressPercent}%` }}
                  >
                    <div className="absolute right-0 top-1/2 transform translate-y-1/2 w-2 h-2 bg-white rounded-full" />
                  </div>
                </div>
              </div>

              <button
                onClick={() => onSelectDay(nextStudyDay)}
                className="mt-6 w-full flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#FFB703] to-[#FFD44D] px-5 py-4 font-lato text-sm font-bold uppercase tracking-wide text-[#0A0705] transition-all duration-300 hover:shadow-xl hover:shadow-[#FFB703]/20"
              >
                Continue with Day {nextStudyDay}
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Sections Accordion - Premium */}
          <div className="space-y-4">
            {sections.map((section) => (
              <div 
                key={section.id} 
                className="relative group border border-[#D4A574]/20 rounded-xl overflow-hidden bg-white/80 backdrop-blur-sm hover:border-[#D4A574]/40 transition-all duration-300"
              >
                {/* Section Header */}
                <button
                  onClick={() => setExpandedSection(expandedSection === section.id ? null : section.id)}
                  className="w-full flex items-center justify-between p-5 hover:bg-[#D4A574]/5 transition-colors duration-300"
                >
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2 mb-2">
                      <div 
                        className="w-2 h-6 rounded-full" 
                        style={{ background: `linear-gradient(135deg, ${section.gradientFrom}, ${section.gradientTo})` }}
                      />
                      <h3 className="font-cormorant text-lg font-semibold text-[#211612]">
                        {section.title}
                      </h3>
                    </div>
                    <div className="flex items-center gap-3 ml-3">
                      <div className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-[#A99285]" />
                        <p className="font-lato text-xs text-[#A99285]">{section.days} Days</p>
                      </div>
                      <div className="w-1 h-1 rounded-full bg-[#A99285]" />
                      <div className="flex items-center gap-1">
                        <BookOpen className="w-3 h-3 text-[#A99285]" />
                        <p className="font-lato text-xs text-[#A99285]">Days {section.startDay}–{section.startDay + section.days - 1}</p>
                      </div>
                    </div>
                  </div>
                  <div className={`transition-all duration-300 transform ${expandedSection === section.id ? 'rotate-180' : ''}`}>
                    <ChevronDown className="w-5 h-5 text-[#D4A574]" />
                  </div>
                </button>

                {/* Section Days Grid */}
                {expandedSection === section.id && (
                  <div className="border-t border-[#D4A574]/10 bg-gradient-to-b from-[#FAFAF8] to-white p-5">
                    <div className="grid grid-cols-7 sm:grid-cols-10 md:grid-cols-14 gap-2 mb-4">
                      {Array.from({ length: showAllDays[section.id] ? section.days : Math.min(42, section.days) }).map((_, i) => {
                        const dayNum = section.startDay + i
                        const isComplete = dayNum <= daysComplete
                        const isCurrent = dayNum === daysComplete + 1
                        const isHovered = hoveredDay === dayNum
                        
                        return (
                          <button
                            key={i}
                            onClick={() => onSelectDay(dayNum)}
                            onMouseEnter={() => setHoveredDay(dayNum)}
                            onMouseLeave={() => setHoveredDay(null)}
                            className={`relative aspect-square rounded-lg flex items-center justify-center text-xs font-bold transition-all duration-300 ${
                              isComplete
                                ? `text-white shadow-md`
                                : isCurrent
                                ? 'bg-gradient-to-r from-[#D4A574] to-[#FFB703] text-white shadow-lg scale-105'
                                : 'bg-white border border-[#E5DDD0] text-[#A99285] hover:border-[#D4A574] hover:shadow-md'
                            }`}
                            style={isComplete ? { background: `linear-gradient(135deg, ${section.gradientFrom}, ${section.gradientTo})` } : {}}
                          >
                            {dayNum}
                            {isComplete && (
                              <div className="absolute -top-1 -right-1">
                                <CheckCircle className="w-3 h-3 text-white" />
                              </div>
                            )}
                            {isCurrent && (
                              <div className="absolute -top-1 -right-1">
                                <Sparkles className="w-3 h-3 text-[#FFB703]" />
                              </div>
                            )}
                          </button>
                        )
                      })}
                    </div>
                    
                    {section.days > 42 && (
                      <div className="flex items-center justify-between mt-3 pt-3 border-t border-[#D4A574]/10">
                        <p className="font-lato text-xs text-[#A99285]">
                          {showAllDays[section.id]
                            ? `Showing all ${section.days} days`
                            : `Showing days ${section.startDay}-${Math.min(section.startDay + 41, section.startDay + section.days - 1)} of ${section.days}`}
                        </p>
                        <button
                          onClick={() => setShowAllDays((prev) => ({ ...prev, [section.id]: !prev[section.id] }))}
                          className="flex items-center gap-1 text-xs font-lato text-[#D4A574] hover:text-[#FFB703] transition-colors"
                        >
                          <span>{showAllDays[section.id] ? 'Show fewer days' : `View all ${section.days} days`}</span>
                          <ArrowRight className={`w-3 h-3 transition-transform ${showAllDays[section.id] ? 'rotate-90' : ''}`} />
                        </button>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Premium Encouragement Card */}
          <div className="mt-8 p-5 rounded-xl bg-gradient-to-r from-[#D4A574]/10 to-[#FFB703]/10 border border-[#D4A574]/20 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Star className="w-4 h-4 text-[#FFB703]" />
              <span className="font-libre-baskerville text-[10px] tracking-[2px] text-[#D4A574] uppercase">Keep Going</span>
            </div>
            <p className="font-lato text-sm text-[#211612]/70">
              You're making amazing progress. Every day brings you closer to transformation.
            </p>
            <div className="flex items-center justify-center gap-1 mt-3">
              <Sparkles className="w-3 h-3 text-[#D4A574]" />
              <span className="text-xs font-lato text-[#A99285]">"{progressPercent}% complete — keep the faith"</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
