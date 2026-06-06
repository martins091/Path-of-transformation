'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { ChevronRight, Moon, Sun, Bell, Calendar, BookOpen, Users, Heart, Sparkles, Star, Trophy, Settings, LogOut, Crown, Flame, CheckCircle } from 'lucide-react'

interface ProfileSettingsProps {
  userName?: string
  memberSince?: string
  daysCompleted?: number
  currentStreak?: number
  versesRead?: number
  readingMode?: 'day' | 'night'
  onReadingModeChange?: (mode: 'day' | 'night') => void
  onLogout?: () => void
}

export default function ProfileSettingsScreen({
  userName = 'Joshua S.',
  memberSince = '25 March 2026',
  daysCompleted = 47,
  currentStreak = 12,
  versesRead = 235,
  readingMode: readingModeProp,
  onReadingModeChange,
  onLogout,
}: ProfileSettingsProps) {
  const router = useRouter()
  const [localReadingMode, setLocalReadingMode] = useState<'day' | 'night'>('night')
  const [reminderTime, setReminderTime] = useState('6:00 AM')
  const [notificationType, setNotificationType] = useState('Both')
  const [fontSize, setFontSize] = useState('Standard')
  const [showLogoutModal, setShowLogoutModal] = useState(false)
  const readingMode = readingModeProp ?? localReadingMode

  const handleReadingModeChange = (mode: 'day' | 'night') => {
    setLocalReadingMode(mode)
    onReadingModeChange?.(mode)
  }

  const handleSignOut = () => {
    // Clear onboarding status from localStorage
    localStorage.removeItem('onboardingComplete')
    localStorage.removeItem('userName')
    localStorage.removeItem('currentDayIndex')
    localStorage.removeItem('streakCount')
    localStorage.removeItem('darkMode')
    
    // Call optional onLogout callback if provided
    if (onLogout) {
      onLogout()
    }
    
    // Redirect to home page (/)
    router.push('/')
  }

  const greeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return 'Good morning'
    if (hour < 18) return 'Good afternoon'
    return 'Good evening'
  }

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
                  <User className="w-4 h-4 text-[#0A0705]" />
                </div>
                <h1 className="font-cormorant text-2xl font-bold">
                  <span className="bg-gradient-to-r from-[#D4A574] to-[#FFB703] bg-clip-text text-transparent">
                    Profile
                  </span>
                </h1>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-[#FFB703]" />
                <span className="font-lato text-[10px] text-[#A99285] uppercase tracking-wider">Personal Journey</span>
              </div>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="max-w-4xl mx-auto px-5 py-6 pb-32">
          {/* Greeting */}
          <div className="mb-2">
            <p className="font-lato text-sm text-[#A99285]">{greeting()},</p>
          </div>

          {/* Premium Profile Card */}
          <div className="relative group mb-8">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#D4A574] to-[#FFB703] rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur" />
            <div className="relative bg-gradient-to-br from-[#1A120C] to-[#0F0B08] rounded-2xl p-6 border border-[#D4A574]/20">
              {/* Avatar with Crown */}
              <div className="relative">
                <div className="absolute -top-2 -right-2 z-10">
                  <Crown className="w-4 h-4 text-[#FFB703]" />
                </div>
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-[#D4A574] to-[#FFB703] flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <span className="font-cormorant text-3xl font-bold text-[#0A0705]">
                    {userName.charAt(0)}{userName.split(' ')[1]?.charAt(0) || userName.charAt(1)}
                  </span>
                </div>
              </div>

              <h2 className="font-cormorant text-2xl font-bold text-[#FDF8F5] text-center mb-1">
                {userName}
              </h2>
              <p className="font-lato text-xs text-[#A99285] text-center mb-6">
                Member since {memberSince}
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-[#D4A574]/20">
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <BookOpen className="w-3 h-3 text-[#D4A574]" />
                    <p className="font-libre-baskerville text-[10px] text-[#A99285] uppercase tracking-wider">DAYS</p>
                  </div>
                  <p className="font-cormorant text-3xl font-bold text-[#FFB703]">{daysCompleted}</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Flame className="w-3 h-3 text-[#E07A5F]" />
                    <p className="font-libre-baskerville text-[10px] text-[#A99285] uppercase tracking-wider">STREAK</p>
                  </div>
                  <p className="font-cormorant text-3xl font-bold text-[#FDF8F5]">{currentStreak}</p>
                </div>
                <div className="text-center">
                  <div className="flex items-center justify-center gap-1 mb-1">
                    <Heart className="w-3 h-3 text-[#E07A5F]" />
                    <p className="font-libre-baskerville text-[10px] text-[#A99285] uppercase tracking-wider">VERSES</p>
                  </div>
                  <p className="font-cormorant text-3xl font-bold text-[#D4A574]">{versesRead}</p>
                </div>
              </div>

              {/* Achievement Badge */}
              <div className="mt-4 pt-3 border-t border-[#D4A574]/20">
                <div className="flex items-center justify-center gap-2">
                  <Trophy className="w-3 h-3 text-[#FFB703]" />
                  <span className="font-lato text-[10px] text-[#A99285] uppercase tracking-wider">
                    {daysCompleted >= 100 ? 'Dedicated Scholar' : daysCompleted >= 50 ? 'Faithful Seeker' : 'Emerging Disciple'}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Study Preferences Section */}
          <div className="space-y-4 mb-8">
            <div className="flex items-center gap-2 mb-2">
              <Settings className="w-4 h-4 text-[#FFB703]" />
              <h3 className="font-cormorant text-xl font-bold text-[#211612]">Study Preferences</h3>
            </div>

            {/* Daily Reminder */}
            <div className="group bg-white/90 backdrop-blur-sm rounded-xl border border-[#D4A574]/20 p-4 hover:border-[#D4A574]/40 transition-all duration-300">
              <label className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="w-4 h-4 text-[#D4A574]" />
                  <span className="font-lato text-sm text-[#211612]">Daily reminder time</span>
                </div>
                <select
                  value={reminderTime}
                  onChange={(e) => setReminderTime(e.target.value)}
                  className="bg-[#F5F3F0] border border-[#D4A574]/30 rounded-lg px-3 py-1.5 text-sm font-lato text-[#211612] focus:outline-none focus:border-[#FFB703] focus:ring-1 focus:ring-[#FFB703]/30 transition-all"
                >
                  <option>6:00 AM</option>
                  <option>7:00 AM</option>
                  <option>8:00 AM</option>
                  <option>9:00 AM</option>
                </select>
              </label>
            </div>

            {/* Notification Type */}
            <div className="group bg-white/90 backdrop-blur-sm rounded-xl border border-[#D4A574]/20 p-4 hover:border-[#D4A574]/40 transition-all duration-300">
              <label className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Bell className="w-4 h-4 text-[#D4A574]" />
                  <span className="font-lato text-sm text-[#211612]">Notification type</span>
                </div>
                <select
                  value={notificationType}
                  onChange={(e) => setNotificationType(e.target.value)}
                  className="bg-[#F5F3F0] border border-[#D4A574]/30 rounded-lg px-3 py-1.5 text-sm font-lato text-[#211612] focus:outline-none focus:border-[#FFB703] focus:ring-1 focus:ring-[#FFB703]/30 transition-all"
                >
                  <option>Both</option>
                  <option>Push Only</option>
                  <option>Email Only</option>
                  <option>None</option>
                </select>
              </label>
            </div>

            {/* Reading Mode */}
            <div className="group bg-white/90 backdrop-blur-sm rounded-xl border border-[#D4A574]/20 p-4 hover:border-[#D4A574]/40 transition-all duration-300">
              <label className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  {readingMode === 'night' ? (
                    <Moon className="w-4 h-4 text-[#D4A574]" />
                  ) : (
                    <Sun className="w-4 h-4 text-[#D4A574]" />
                  )}
                  <span className="font-lato text-sm text-[#211612]">Reading mode</span>
                </div>
                <select
                  value={readingMode}
                  onChange={(e) => handleReadingModeChange(e.target.value as 'day' | 'night')}
                  className="bg-[#F5F3F0] border border-[#D4A574]/30 rounded-lg px-3 py-1.5 text-sm font-lato text-[#211612] focus:outline-none focus:border-[#FFB703] focus:ring-1 focus:ring-[#FFB703]/30 transition-all"
                >
                  <option value="night">Night Study (Dark)</option>
                  <option value="day">Parchment Mode (Light)</option>
                </select>
              </label>
            </div>

            {/* Font Size */}
            <div className="group bg-white/90 backdrop-blur-sm rounded-xl border border-[#D4A574]/20 p-4 hover:border-[#D4A574]/40 transition-all duration-300">
              <label className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="text-sm">Aa</span>
                  <span className="font-lato text-sm text-[#211612]">Font size</span>
                </div>
                <select
                  value={fontSize}
                  onChange={(e) => setFontSize(e.target.value)}
                  className="bg-[#F5F3F0] border border-[#D4A574]/30 rounded-lg px-3 py-1.5 text-sm font-lato text-[#211612] focus:outline-none focus:border-[#FFB703] focus:ring-1 focus:ring-[#FFB703]/30 transition-all"
                >
                  <option>Small</option>
                  <option>Standard</option>
                  <option>Large</option>
                </select>
              </label>
            </div>
          </div>

          {/* About Section */}
          <div className="space-y-3">
            <div className="flex items-center gap-2 mb-2">
              <Heart className="w-4 h-4 text-[#E07A5F]" />
              <h3 className="font-cormorant text-xl font-bold text-[#211612]">About</h3>
            </div>

            <button className="w-full group bg-white/90 backdrop-blur-sm rounded-xl border border-[#D4A574]/20 p-4 flex items-center justify-between hover:border-[#D4A574]/40 transition-all duration-300">
              <span className="font-lato text-sm text-[#211612]">About the Plan</span>
              <ChevronRight className="w-4 h-4 text-[#A99285] group-hover:text-[#D4A574] group-hover:translate-x-0.5 transition-all" />
            </button>

            <div className="bg-white/90 backdrop-blur-sm rounded-xl border border-[#D4A574]/20 p-4">
              <div className="flex items-center justify-between">
                <span className="font-lato text-sm text-[#211612]">Source Material</span>
                <div className="flex items-center gap-2">
                  <Users className="w-3 h-3 text-[#D4A574]" />
                  <span className="font-lato text-xs text-[#A99285]">Koinonia · Selman</span>
                </div>
              </div>
            </div>

            <button className="w-full group bg-white/90 backdrop-blur-sm rounded-xl border border-[#D4A574]/20 p-4 flex items-center justify-between hover:border-[#D4A574]/40 transition-all duration-300">
              <span className="font-lato text-sm text-[#211612]">Terms and Privacy</span>
              <ChevronRight className="w-4 h-4 text-[#A99285] group-hover:text-[#D4A574] group-hover:translate-x-0.5 transition-all" />
            </button>

            <div className="bg-white/90 backdrop-blur-sm rounded-xl border border-[#D4A574]/20 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-lato text-[10px] text-[#A99285] uppercase tracking-wider mb-1">Version</p>
                  <p className="font-lato font-semibold text-[#211612]">2.0.0</p>
                </div>
                <div className="flex items-center gap-1">
                  <Sparkles className="w-3 h-3 text-[#FFB703]" />
                  <span className="font-lato text-[10px] text-[#D4A574]">Latest</span>
                </div>
              </div>
            </div>

            {/* Logout Button */}
            <button 
              onClick={() => setShowLogoutModal(true)}
              className="w-full group bg-white/90 backdrop-blur-sm rounded-xl border border-[#E07A5F]/30 p-4 flex items-center justify-center gap-2 hover:border-[#E07A5F]/60 hover:bg-[#E07A5F]/5 transition-all duration-300"
            >
              <LogOut className="w-4 h-4 text-[#E07A5F]" />
              <span className="font-lato text-sm text-[#E07A5F]">Sign Out</span>
            </button>
          </div>

          {/* Premium Footer Note */}
          <div className="mt-8 text-center">
            <p className="text-[9px] font-lato text-[#A99285]/50 tracking-wider uppercase flex items-center justify-center gap-2">
              <Sparkles className="w-2 h-2" />
              Walking the path of transformation
              <Sparkles className="w-2 h-2" />
            </p>
          </div>
        </div>
      </div>

      {/* Logout Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/50 backdrop-blur-sm animate-fade-in">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full border border-[#D4A574]/20 shadow-2xl">
            <div className="text-center mb-4">
              <div className="w-12 h-12 rounded-full bg-[#E07A5F]/10 flex items-center justify-center mx-auto mb-3">
                <LogOut className="w-6 h-6 text-[#E07A5F]" />
              </div>
              <h3 className="font-cormorant text-xl font-bold text-[#211612] mb-2">Sign Out?</h3>
              <p className="font-lato text-sm text-[#A99285]">Are you sure you want to sign out of your account?</p>
            </div>
            <div className="flex gap-3">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="flex-1 px-4 py-2 rounded-lg border border-[#D4A574]/30 font-lato text-sm text-[#211612] hover:bg-[#D4A574]/5 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleSignOut}
                className="flex-1 px-4 py-2 rounded-lg bg-gradient-to-r from-[#E07A5F] to-[#D4A574] text-white font-lato text-sm font-bold hover:shadow-lg transition-all"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }
        .animate-fade-in {
          animation: fadeIn 0.2s ease-out forwards;
        }
      `}</style>
    </div>
  )
}

// Helper User Icon component
function User(props: React.SVGProps<SVGSVGElement>) {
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
      <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
      <circle cx="12" cy="7" r="4" />
    </svg>
  )
}