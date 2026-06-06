'use client'

import { Award, Trophy, Flame, BookOpen, Calendar, Star, Sparkles, CheckCircle, Target, TrendingUp, Crown, Medal, Zap } from 'lucide-react'
import { useState } from 'react'

interface ProgressScreenProps {
  daysCompleted?: number
  sectionsCompleted?: number
  versesRead?: number
  longestStreak?: number
  currentStreak?: number
}

const achievements = [
  { id: 1, name: 'FIRST STEP', description: 'Day 1 complete', earned: true, icon: '🎯', date: 'Mar 25, 2026' },
  { id: 2, name: 'SEVEN DAYS', description: '7-day streak', earned: true, icon: '📈', date: 'Mar 31, 2026' },
  { id: 3, name: 'ONE MONTH', description: '30 days', earned: true, icon: '📅', date: 'Apr 23, 2026' },
  { id: 4, name: 'FAITH FINISH', description: 'Principle 1 complete', earned: false, icon: '🏆', date: null },
  { id: 5, name: 'CENTURY', description: '100 days complete', earned: false, icon: '💯', date: null },
  { id: 6, name: 'COMPLETION', description: 'All 365 days', earned: false, icon: '✨', date: null },
]

export default function ProgressScreen({
  daysCompleted = 47,
  sectionsCompleted = 1,
  versesRead = 235,
  longestStreak = 21,
  currentStreak = 12,
}: ProgressScreenProps) {
  const [selectedAchievement, setSelectedAchievement] = useState<number | null>(null)
  const totalDays = 365
  const completionPercent = Math.round((daysCompleted / totalDays) * 100)
  const sectionsTotal = 10
  const sectionsPercent = Math.round((sectionsCompleted / sectionsTotal) * 100)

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
        <div 
          className="absolute w-[350px] h-[350px] rounded-full bg-[#E07A5F] opacity-[0.04] blur-[100px] animate-pulse"
          style={{ left: '-10%', top: '70%', animationDuration: '7s', animationDelay: '2s' }}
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
          <div className="max-w-4xl mx-auto px-5 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D4A574] to-[#FFB703] flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-[#0A0705]" />
                </div>
                <h1 className="font-cormorant text-2xl font-bold">
                  <span className="bg-gradient-to-r from-[#D4A574] to-[#FFB703] bg-clip-text text-transparent">
                    My Progress
                  </span>
                </h1>
              </div>
              <div className="flex items-center gap-2">
                <Trophy className="w-4 h-4 text-[#FFB703]" />
                <span className="font-lato text-[10px] text-[#A99285] uppercase tracking-wider">Achievement Tracker</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-5 py-6 pb-32">
          {/* Main Stats - Premium Card */}
          <div className="relative group mb-8">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#D4A574] to-[#FFB703] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur" />
            <div className="relative bg-gradient-to-br from-[#1A120C] to-[#0F0B08] rounded-2xl p-6 border border-[#D4A574]/20">
              {/* Days Completed Section */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Calendar className="w-5 h-5 text-[#D4A574]" />
                    <h3 className="font-libre-baskerville text-[11px] font-bold text-[#D4A574] uppercase tracking-wider">
                      Days Completed
                    </h3>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <span className="font-cormorant text-4xl font-bold text-[#FFB703]">{daysCompleted}</span>
                    <span className="font-lato text-sm text-[#A99285]">/ {totalDays}</span>
                  </div>
                </div>
                <div className="relative">
                  <div className="w-full h-3 bg-[#2A1E18] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-[#D4A574] to-[#FFB703] rounded-full transition-all duration-700 ease-out relative"
                      style={{ width: `${completionPercent}%` }}
                    >
                      <div className="absolute right-0 top-1/2 transform -translate-y-1/2 w-3 h-3 bg-white rounded-full shadow-lg" />
                    </div>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="font-lato text-[10px] text-[#A99285]">Start</span>
                    <span className="font-lato text-[10px] text-[#A99285]">Halfway</span>
                    <span className="font-lato text-[10px] text-[#A99285]">Completion</span>
                  </div>
                </div>
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-[#D4A574]/20">
                  <div className="flex items-center gap-2 mb-2">
                    <BookOpen className="w-4 h-4 text-[#D4A574]" />
                    <p className="font-lato text-[10px] text-[#A99285] uppercase tracking-wider">Sections Done</p>
                  </div>
                  <p className="font-cormorant text-3xl font-bold text-[#FDF8F5]">{sectionsCompleted}</p>
                  <div className="mt-2">
                    <div className="w-full h-1.5 bg-[#2A1E18] rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-[#D4A574] to-[#FFB703] rounded-full transition-all"
                        style={{ width: `${sectionsPercent}%` }}
                      />
                    </div>
                    <p className="font-lato text-[10px] text-[#A99285] mt-1">of {sectionsTotal} sections</p>
                  </div>
                </div>

                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-[#D4A574]/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Star className="w-4 h-4 text-[#FFB703]" />
                    <p className="font-lato text-[10px] text-[#A99285] uppercase tracking-wider">Verses Read</p>
                  </div>
                  <p className="font-cormorant text-3xl font-bold text-[#FFB703]">{versesRead}</p>
                  <p className="font-lato text-[10px] text-[#A99285] mt-1">anchor verses memorized</p>
                </div>

                <div className="bg-white/5 backdrop-blur-sm rounded-xl p-4 border border-[#D4A574]/20">
                  <div className="flex items-center gap-2 mb-2">
                    <Medal className="w-4 h-4 text-[#D4A574]" />
                    <p className="font-lato text-[10px] text-[#A99285] uppercase tracking-wider">Longest Streak</p>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <Flame className="w-5 h-5 text-[#E07A5F]" />
                    <p className="font-cormorant text-3xl font-bold text-[#FDF8F5]">{longestStreak}</p>
                    <p className="font-lato text-xs text-[#A99285]">days</p>
                  </div>
                </div>

                <div className="bg-gradient-to-br from-[#D4A574]/20 to-[#FFB703]/20 rounded-xl p-4 border border-[#FFB703]/30">
                  <div className="flex items-center gap-2 mb-2">
                    <Zap className="w-4 h-4 text-[#FFB703]" />
                    <p className="font-lato text-[10px] text-[#FFB703] uppercase tracking-wider font-bold">Current Streak</p>
                  </div>
                  <div className="flex items-baseline gap-1">
                    <Flame className="w-5 h-5 text-[#FFB703] animate-pulse" />
                    <p className="font-cormorant text-3xl font-bold text-[#FFB703]">{currentStreak}</p>
                    <p className="font-lato text-xs text-[#A99285]">days</p>
                  </div>
                  <p className="font-lato text-[10px] text-[#A99285] mt-1">Keep the momentum!</p>
                </div>
              </div>
            </div>
          </div>

          {/* Streak Hero Message - Premium */}
          <div className="relative group mb-8">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#D4A574] to-[#FFB703] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur" />
            <div className="relative bg-gradient-to-r from-[#D4A574]/10 to-[#FFB703]/10 rounded-xl p-5 border border-[#D4A574]/20">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-[#FFB703]/20 flex items-center justify-center">
                  <Flame className="w-6 h-6 text-[#FFB703]" />
                </div>
                <div>
                  <p className="font-libre-baskerville text-[10px] font-bold text-[#D4A574] uppercase tracking-wider">Day Streak</p>
                  <p className="font-cormorant text-lg text-[#211612]">
                    You have studied <span className="font-bold text-[#FFB703]">{currentStreak} consecutive days</span>. Keep going!
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Achievements Section - Premium */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Award className="w-5 h-5 text-[#FFB703]" />
              <h2 className="font-cormorant text-2xl font-bold text-[#211612]">Achievements</h2>
              <div className="flex-1 h-px bg-gradient-to-r from-[#D4A574]/30 to-transparent" />
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {achievements.map((achievement) => (
                <div
                  key={achievement.id}
                  onMouseEnter={() => setSelectedAchievement(achievement.id)}
                  onMouseLeave={() => setSelectedAchievement(null)}
                  className={`relative group cursor-pointer transition-all duration-300 ${
                    achievement.earned
                      ? 'transform hover:-translate-y-1'
                      : 'opacity-50'
                  }`}
                >
                  <div className={`rounded-xl p-4 text-center transition-all duration-300 ${
                    achievement.earned
                      ? 'bg-gradient-to-br from-white to-[#FDF8F5] border border-[#D4A574]/30 shadow-lg'
                      : 'bg-white/50 border border-[#E5DDD0]'
                  }`}>
                    {/* Earned Badge */}
                    {achievement.earned && (
                      <div className="absolute -top-2 -right-2">
                        <CheckCircle className="w-5 h-5 text-[#34D399] fill-white" />
                      </div>
                    )}
                    
                    {/* Icon */}
                    <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 ${
                      achievement.earned
                        ? 'bg-gradient-to-br from-[#D4A574] to-[#FFB703]'
                        : 'bg-[#E5DDD0]'
                    }`}>
                      <span className="text-2xl">{achievement.icon}</span>
                    </div>
                    
                    {/* Title */}
                    <h3 className={`font-libre-baskerville text-[11px] font-bold tracking-wider mb-1 ${
                      achievement.earned ? 'text-[#D4A574]' : 'text-[#A99285]'
                    }`}>
                      {achievement.name}
                    </h3>
                    
                    {/* Description */}
                    <p className="font-lato text-[10px] text-[#A99285]">{achievement.description}</p>
                    
                    {/* Date Earned */}
                    {achievement.date && (
                      <p className="font-lato text-[9px] text-[#34D399] mt-2">{achievement.date}</p>
                    )}
                    
                    {/* Lock Icon for Unearned */}
                    {!achievement.earned && (
                      <div className="mt-2">
                        <div className="w-6 h-6 mx-auto rounded-full bg-[#E5DDD0] flex items-center justify-center">
                          <span className="text-[10px]">🔒</span>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Hover Tooltip */}
                  {selectedAchievement === achievement.id && !achievement.earned && (
                    <div className="absolute -top-10 left-1/2 transform -translate-x-1/2 whitespace-nowrap bg-[#211612] text-white text-[10px] px-2 py-1 rounded-full">
                      Complete {achievement.description.toLowerCase()} to unlock
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Next Milestone Card */}
          <div className="mt-8 p-5 rounded-xl bg-gradient-to-r from-[#D4A574]/5 to-[#FFB703]/5 border border-[#D4A574]/20">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-[#FFB703]/20 flex items-center justify-center">
                <Target className="w-5 h-5 text-[#FFB703]" />
              </div>
              <div className="flex-1">
                <p className="font-libre-baskerville text-[10px] font-bold text-[#D4A574] uppercase tracking-wider">Next Milestone</p>
                <p className="font-lato text-sm text-[#211612]">{100 - daysCompleted} more days until Century Achievement</p>
              </div>
              <div className="text-right">
                <p className="font-cormorant text-2xl font-bold text-[#D4A574]">{100 - daysCompleted}</p>
                <p className="font-lato text-[10px] text-[#A99285]">days to go</p>
              </div>
            </div>
          </div>

          {/* Premium Footer Note */}
          <div className="mt-8 text-center">
            <p className="text-[9px] font-lato text-[#A99285]/50 tracking-wider uppercase flex items-center justify-center gap-2">
              <Sparkles className="w-2 h-2" />
              Every step brings transformation
              <Sparkles className="w-2 h-2" />
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}