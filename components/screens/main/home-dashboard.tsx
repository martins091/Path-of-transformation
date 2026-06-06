'use client'

import { useState } from 'react'
import { Bookmark, Copy, Share2, Home, Calendar, BookOpen, TrendingUp, User, Sparkles, Heart, Flame, Star, ArrowRight, CheckCircle } from 'lucide-react'

interface HomeDashboardProps {
  onNavigateToDay?: () => void
  onTabChange?: (tab: string) => void
  onOpenProfile?: () => void
  userName?: string
  dayNumber?: number
  weekNumber?: number
  sectionName?: string
  principleName?: string
  streakCount?: number
  daysCompleted?: number
}

const navigationTabs = [
  { id: 'home', label: 'Home', icon: Home },
  { id: 'plan', label: 'Plan', icon: Calendar },
  { id: 'journal', label: 'Journal', icon: BookOpen },
  { id: 'progress', label: 'Progress', icon: TrendingUp },
  { id: 'profile', label: 'Profile', icon: User },
]

export default function HomeDashboard({
  onNavigateToDay,
  onTabChange,
  onOpenProfile,
  userName = 'Friend',
  dayNumber = 1,
  weekNumber = 1,
  sectionName = 'Knowing God Accurately',
  principleName = 'His Character - God Is Spirit',
  streakCount = 0,
  daysCompleted = 0,
}: HomeDashboardProps) {
  const [activeTab, setActiveTab] = useState('home')
  const firstName = userName.trim().split(' ')[0] || 'Friend'
  const initials = userName
    .trim()
    .split(' ')
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join('') || 'U'
  const hour = new Date().getHours()
  const greeting = hour < 12 ? 'Good morning' : hour < 18 ? 'Good afternoon' : 'Good evening'

  const handleTabChange = (tabId: string) => {
    setActiveTab(tabId)
    onTabChange?.(tabId)
  }

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#FDF8F5] to-[#F5EDE6] overflow-hidden">
      {/* Premium Animated Background Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute w-[500px] h-[500px] rounded-full bg-[#D4A574] opacity-[0.04] blur-[120px] animate-pulse"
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
        <header className="bg-white/80 backdrop-blur-xl border-b border-[#D4A574]/20 sticky top-0 z-20">
          <div className="flex justify-between items-center px-5 py-4 max-w-6xl mx-auto">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D4A574] to-[#FFB703] flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-[#0A0705]" />
              </div>
              <span className="font-cormorant text-xl font-bold tracking-wide">
                <span className="bg-gradient-to-r from-[#D4A574] to-[#FFB703] bg-clip-text text-transparent">
                  Path of Transformation
                </span>
              </span>
            </div>
            <button
              onClick={onOpenProfile}
              aria-label="Open profile"
              className="w-10 h-10 rounded-full bg-gradient-to-br from-[#D4A574] to-[#FFB703] flex items-center justify-center text-[#0A0705] font-bold text-sm shadow-lg transition-transform hover:scale-105"
            >
              {initials}
            </button>
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="overflow-y-auto pb-28 max-w-6xl mx-auto px-5">
          {/* Greeting Section */}
          <section className="pt-6 pb-4">
            <div className="flex items-center gap-2 mb-1">
              <Heart className="w-4 h-4 text-[#E07A5F]" />
              <p className="font-lato text-sm text-[#A99285] tracking-wide">
                {greeting}, {firstName}.
              </p>
            </div>
            <h1 className="font-cormorant text-2xl italic text-[#D4A574]">
              His mercies are new this morning.
            </h1>
          </section>

          {/* Day Hero Card - Premium */}
          <section className="mb-8">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#D4A574] to-[#FFB703] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur" />
              <div className="relative bg-gradient-to-br from-[#1A120C] to-[#0F0B08] rounded-2xl p-6 border border-[#D4A574]/20 overflow-hidden">
                {/* Top Row */}
                <div className="flex justify-between items-center mb-4">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#FFB703]" />
                    <span className="font-libre-baskerville text-[11px] font-bold tracking-[2px] text-[#D4A574] uppercase">
                      DAY {dayNumber}
                    </span>
                  </div>
                  <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-[#D4A574]/10">
                    <Calendar className="w-3 h-3 text-[#D4A574]" />
                    <span className="font-lato text-[10px] text-[#A99285] uppercase">WEEK {weekNumber}</span>
                  </div>
                </div>

                {/* Divider */}
                <div className="h-px bg-gradient-to-r from-transparent via-[#D4A574] to-transparent my-3" />

                {/* Section Tag */}
                <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#D4A574]/10 border border-[#D4A574]/20 mb-3">
                  <Star className="w-3 h-3 text-[#FFB703]" />
                  <span className="font-libre-baskerville text-[9px] font-bold tracking-[1px] text-[#D4A574] uppercase">
                    {sectionName}
                  </span>
                </div>

                {/* Topic Heading */}
                <h2 className="font-cormorant text-2xl font-bold text-[#FDF8F5] leading-tight">
                  {principleName}
                </h2>

                {/* Progress Section */}
                <div className="mt-5">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-lato text-[11px] text-[#A99285] uppercase tracking-wide">Daily Progress</span>
                    <span className="font-lato text-[11px] font-bold text-[#D4A574]">13%</span>
                  </div>
                  <div className="h-1.5 bg-[#2A1E18] rounded-full overflow-hidden">
                    <div className="h-full w-[13%] bg-gradient-to-r from-[#D4A574] to-[#FFB703] rounded-full transition-all duration-500" />
                  </div>
                </div>

                {/* Bottom Row */}
                <div className="flex justify-between items-center mt-5 pt-3 border-t border-[#D4A574]/10">
                  <div className="flex items-center gap-1">
                    <ClockIcon className="w-3 h-3 text-[#A99285]" />
                    <span className="font-lato text-xs text-[#A99285]">Approx. 2 hours</span>
                  </div>
                  <button
                    onClick={onNavigateToDay}
                    className="group flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4A574]/10 hover:bg-[#D4A574]/20 transition-all duration-300"
                  >
                    <span className="font-lato text-xs font-bold text-[#D4A574] group-hover:text-[#FFB703] transition-colors">
                      Continue Study
                    </span>
                    <ArrowRight className="w-3 h-3 text-[#D4A574] group-hover:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Three Stat Tiles - Premium */}
          <section className="mb-8 grid grid-cols-3 gap-4">
            {/* Streak Tile */}
            <div className="relative group">
              <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-[#D4A574]/20 hover:border-[#D4A574]/40 transition-all duration-300 hover:-translate-y-0.5">
                <div className="flex items-center gap-2 mb-2">
                  <Flame className="w-4 h-4 text-[#FFB703]" />
                  <p className="font-libre-baskerville text-[10px] font-bold tracking-[1px] text-[#D4A574] uppercase">Streak</p>
                </div>
                <div className="flex items-baseline gap-1">
                  <span className="font-cormorant text-3xl font-bold text-[#FFB703]">{streakCount}</span>
                  <span className="font-lato text-xs text-[#A99285]">days</span>
                </div>
              </div>
            </div>

            {/* Completed Tile */}
            <div className="relative group">
              <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-[#D4A574]/20 hover:border-[#D4A574]/40 transition-all duration-300 hover:-translate-y-0.5">
                <div className="flex items-center gap-2 mb-2">
                  <CheckCircle className="w-4 h-4 text-[#34D399]" />
                  <p className="font-libre-baskerville text-[10px] font-bold tracking-[1px] text-[#D4A574] uppercase">Completed</p>
                </div>
                <div>
                  <span className="font-cormorant text-3xl font-bold text-[#D4A574]">{daysCompleted}</span>
                  <span className="font-lato text-xs text-[#A99285] ml-1">of 365</span>
                </div>
              </div>
            </div>

            {/* Section Tile */}
            <div className="relative group">
              <div className="bg-white/90 backdrop-blur-sm rounded-xl p-4 border border-[#D4A574]/20 hover:border-[#D4A574]/40 transition-all duration-300 hover:-translate-y-0.5">
                <div className="flex items-center gap-2 mb-2">
                  <BookOpen className="w-4 h-4 text-[#D4A574]" />
                  <p className="font-libre-baskerville text-[10px] font-bold tracking-[1px] text-[#D4A574] uppercase">Section</p>
                </div>
                <p className="font-lato text-sm font-semibold text-[#211612] leading-tight">
                  Kingdom<br />Principles
                </p>
              </div>
            </div>
          </section>

          {/* Today's Verse Section - Premium */}
          <section className="mb-10">
            <div className="flex items-center gap-2 mb-4">
              <Star className="w-4 h-4 text-[#FFB703]" />
              <h3 className="font-cormorant text-xl font-bold text-[#211612]">Today's Verse</h3>
            </div>
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#D4A574] to-[#FFB703] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur" />
              <div className="relative bg-white/90 backdrop-blur-sm rounded-xl border border-[#D4A574]/20 p-5">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-1 h-6 bg-gradient-to-b from-[#D4A574] to-[#FFB703] rounded-full" />
                  <p className="font-libre-baskerville text-[11px] font-bold text-[#D4A574] uppercase tracking-[1px]">
                    MATTHEW 6:33
                  </p>
                </div>
                <p className="font-cormorant text-lg italic text-[#211612] leading-relaxed mb-4">
                  "But seek first the kingdom of God and His righteousness, and all these things shall be added to you."
                </p>
                <div className="flex gap-4 pt-2 border-t border-[#D4A574]/10">
                  <button className="group flex items-center gap-1 text-[#A99285] hover:text-[#D4A574] transition-all duration-300">
                    <Bookmark className="w-4 h-4" />
                    <span className="text-xs font-lato">Save</span>
                  </button>
                  <button className="group flex items-center gap-1 text-[#A99285] hover:text-[#D4A574] transition-all duration-300">
                    <Copy className="w-4 h-4" />
                    <span className="text-xs font-lato">Copy</span>
                  </button>
                  <button className="group flex items-center gap-1 text-[#A99285] hover:text-[#D4A574] transition-all duration-300">
                    <Share2 className="w-4 h-4" />
                    <span className="text-xs font-lato">Share</span>
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>

        {/* Fixed Bottom Navigation - Premium */}
        <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-[#D4A574]/20 pt-2 pb-5 z-20">
          <div className="flex justify-around items-center max-w-lg mx-auto">
            {navigationTabs.map((tab) => {
              const IconComponent = tab.icon
              const isActive = activeTab === tab.id
              
              return (
                <button
                  key={tab.id}
                  onClick={() => handleTabChange(tab.id)}
                  className={`group flex flex-col items-center gap-1 transition-all duration-300 relative ${
                    isActive
                      ? 'text-[#FFB703]'
                      : 'text-[#A99285] hover:text-[#D4A574]'
                  }`}
                >
                  {isActive && (
                    <div className="absolute -top-2 left-1/2 transform -translate-x-1/2">
                      <div className="w-1 h-1 rounded-full bg-[#FFB703] shadow-lg" />
                    </div>
                  )}
                  <div className={`p-2 rounded-full transition-all duration-300 ${
                    isActive ? 'bg-[#D4A574]/10' : ''
                  }`}>
                    <IconComponent className={`w-5 h-5 transition-transform duration-300 group-hover:scale-110 ${
                      isActive ? 'text-[#FFB703]' : ''
                    }`} />
                  </div>
                  <span className={`font-lato text-[10px] tracking-wide transition-all duration-300 ${
                    isActive ? 'text-[#D4A574] font-bold' : ''
                  }`}>
                    {tab.label}
                  </span>
                </button>
              )
            })}
          </div>
        </nav>
      </div>
    </div>
  )
}

// Helper Clock Icon component
function ClockIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}
