'use client'

import { useState } from 'react'
import { ChevronLeft, Bookmark, Copy, Share2, BookOpen, Sparkles, CheckCircle, Clock, Heart, MessageSquare, ArrowRight, Star, Trophy } from 'lucide-react'

interface Verse {
  id: number
  reference: string
  text: string
}

interface DayStudyScreenProps {
  dayNumber: number
  weekNumber: number
  sectionName: string
  principleName: string
  teaching: string
  narrativePassage: string
  narrativeReference: string
  anchorVerses: Verse[]
  reflectionQuestions: string[]
  versesOpened: boolean[]
  reflectionAnswers: string[]
  reflectionsSubmitted: boolean
  onVerseClick: (verseId: number, reference: string, text: string) => void
  onReflectionChange: (index: number, value: string) => void
  onSubmitReflections: () => void
  onMarkComplete: () => void
  isMarkCompleteEnabled: boolean
  onBack?: () => void
}

export default function DayStudyScreen({
  dayNumber,
  weekNumber,
  sectionName,
  principleName,
  teaching,
  narrativePassage,
  narrativeReference,
  anchorVerses,
  reflectionQuestions,
  versesOpened,
  reflectionAnswers,
  reflectionsSubmitted,
  onVerseClick,
  onReflectionChange,
  onSubmitReflections,
  onMarkComplete,
  isMarkCompleteEnabled,
  onBack,
}: DayStudyScreenProps) {
  const [savedVerses, setSavedVerses] = useState<number[]>([])
  const [hoveredVerse, setHoveredVerse] = useState<number | null>(null)

  const toggleVerse = (verseId: number, reference: string, text: string) => {
    onVerseClick(verseId, reference, text)
  }

  const toggleSaveVerse = (verseId: number, e: React.MouseEvent) => {
    e.stopPropagation()
    setSavedVerses(prev => 
      prev.includes(verseId) ? prev.filter(id => id !== verseId) : [...prev, verseId]
    )
  }

  const handleReflectionChange = (index: number, value: string) => {
    onReflectionChange(index, value)
  }

  const allReflectionsReady = reflectionAnswers.every((answer) => answer.trim().length >= 10)
  const completedCount = versesOpened.filter(Boolean).length + (reflectionsSubmitted ? 3 : reflectionAnswers.filter(a => a.length > 10).length)
  const progressPercent = Math.round((completedCount / 8) * 100)
  const nextStepText = !versesOpened.every(Boolean)
    ? 'Next: tap each anchor verse to read it closely.'
    : !allReflectionsReady
      ? 'Next: answer all 3 reflection questions.'
      : !reflectionsSubmitted
        ? 'Next: submit your reflections.'
        : 'You are ready to mark today complete.'

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#FDF8F5] to-[#F5EDE6] overflow-hidden">
      {/* Premium Animated Background Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute w-[500px] h-[500px] rounded-full bg-[#D4A574] opacity-[0.06] blur-[120px] animate-pulse"
          style={{ left: '20%', top: '30%', animationDuration: '8s' }}
        />
        <div 
          className="absolute w-[400px] h-[400px] rounded-full bg-[#FFB703] opacity-[0.05] blur-[100px] animate-pulse"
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

      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 bg-[#FDF8F5]/90 backdrop-blur-xl border-b border-[#D4A574]/20 z-20">
        <div className="flex items-center justify-between px-5 h-14 max-w-4xl mx-auto">
          <button 
            onClick={onBack} 
            className="group flex items-center justify-center w-8 h-8 rounded-full bg-[#D4A574]/10 hover:bg-[#D4A574]/20 transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5 text-[#D4A574] group-hover:-translate-x-0.5 transition-transform" />
          </button>
          
          <div className="flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-[#FFB703]" />
            <span className="font-libre-baskerville font-bold text-[10px] tracking-[2px] text-[#D4A574] uppercase">
              DAY {dayNumber} · WEEK {weekNumber}
            </span>
          </div>
          
          <button className="group w-8 h-8 rounded-full bg-[#D4A574]/10 hover:bg-[#D4A574]/20 transition-all duration-300">
            <Bookmark className="w-4 h-4 text-[#D4A574] group-hover:text-[#FFB703] transition-colors" />
          </button>
        </div>
      </header>

      {/* Scrollable Content */}
      <div className="pt-20 pb-32 px-5 max-w-3xl mx-auto">
        {/* Section Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#D4A574]/10 border border-[#D4A574]/20 mb-4">
          <Sparkles className="w-3 h-3 text-[#FFB703]" />
          <span className="font-libre-baskerville font-bold text-[10px] tracking-[1px] text-[#D4A574] uppercase">{sectionName}</span>
        </div>

        {/* Topic Heading */}
        <h1 className="font-cormorant text-3xl sm:text-4xl font-bold text-[#211612] leading-tight">
          {principleName}
        </h1>

        {/* Time Estimate */}
        <div className="flex items-center gap-2 mt-3">
          <Clock className="w-4 h-4 text-[#A99285]" />
          <p className="font-lato text-sm text-[#A99285]">Approx. 2 hours of study</p>
        </div>

        {/* Premium Divider */}
        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full h-px bg-gradient-to-r from-transparent via-[#D4A574] to-transparent" />
          </div>
          <div className="relative flex justify-center">
            <div className="w-2 h-2 rounded-full bg-[#FFB703]" />
          </div>
        </div>

        {/* Teaching Section */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-4 h-4 text-[#FFB703]" />
            <h2 className="font-libre-baskerville font-bold text-[11px] tracking-[2px] text-[#D4A574] uppercase">Teaching</h2>
          </div>
          <div className="relative">
            <div className="absolute left-0 top-0 w-0.5 h-full bg-gradient-to-b from-[#D4A574] to-transparent opacity-30" />
            <p className="font-lato text-base leading-relaxed text-[#211612]/85 pl-4">{teaching}</p>
          </div>
        </section>

        {/* Narrative Passage Section */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-4 h-4 text-[#E07A5F]" />
            <h2 className="font-libre-baskerville font-bold text-[11px] tracking-[2px] text-[#D4A574] uppercase">Narrative Passage</h2>
          </div>
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#D4A574] to-[#FFB703] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur" />
            <div className="relative bg-gradient-to-br from-white to-[#F9F7F4] rounded-xl p-5 border border-[#D4A574]/20">
              <div className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-[#FFB703] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-lato text-sm text-[#D4A574] mb-2">Open your Bible to read this passage in full.</p>
                  <div className="w-12 h-px bg-[#D4A574]/30 my-3" />
                  <p className="font-cormorant text-lg italic text-[#211612] leading-relaxed">
                    {narrativeReference} — {narrativePassage}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Anchor Verses Section */}
        <section className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Star className="w-4 h-4 text-[#FFB703]" />
            <h2 className="font-libre-baskerville font-bold text-[11px] tracking-[2px] text-[#D4A574] uppercase">Anchor Verses</h2>
          </div>
          <p className="font-lato text-xs text-[#A99285] mb-4">Five verses that declare this truth. Meditate on each one.</p>

          <div className="space-y-4">
            {anchorVerses.map((verse) => {
              const isOpened = versesOpened[verse.id - 1]
              const isSaved = savedVerses.includes(verse.id)
              
              return (
                <div
                  key={verse.id}
                  onMouseEnter={() => setHoveredVerse(verse.id)}
                  onMouseLeave={() => setHoveredVerse(null)}
                  className={`relative group bg-white rounded-xl border transition-all duration-300 cursor-pointer ${
                    isOpened 
                      ? 'border-[#D4A574] shadow-lg' 
                      : 'border-[#E5DDD0] hover:border-[#D4A574]/50 hover:shadow-md'
                  }`}
                  onClick={() => toggleVerse(verse.id, verse.reference, verse.text)}
                >
                  <div className="absolute left-0 top-4 w-1 h-12 bg-gradient-to-b from-[#D4A574] to-[#FFB703] rounded-r-full" />
                  <div className="p-5 pl-6">
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <p className="font-libre-baskerville font-bold text-xs text-[#D4A574] tracking-[1px]">
                          {verse.reference}
                        </p>
                        {isOpened && (
                          <CheckCircle className="w-3.5 h-3.5 text-[#34D399]" />
                        )}
                      </div>
                      <button
                        onClick={(e) => toggleSaveVerse(verse.id, e)}
                        aria-label={isSaved ? `Remove ${verse.reference} from saved verses` : `Save ${verse.reference}`}
                        className="text-[#A99285] hover:text-[#D4A574] transition-all duration-300"
                      >
                        <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-[#D4A574] text-[#D4A574]' : ''}`} />
                      </button>
                    </div>
                    <p className="font-cormorant text-base italic text-[#211612]/85 leading-relaxed mb-3">
                      "{verse.text}"
                    </p>
                    <div className="flex gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <button className="text-[#A99285] hover:text-[#D4A574] transition-all duration-300">
                        <Copy className="w-4 h-4" />
                      </button>
                      <button className="text-[#A99285] hover:text-[#D4A574] transition-all duration-300">
                        <Share2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>

        {/* Reflection Section */}
        <section className="mb-10">
          <div className="flex items-center gap-2 mb-2">
            <MessageSquare className="w-4 h-4 text-[#FFB703]" />
            <h2 className="font-libre-baskerville font-bold text-[11px] tracking-[2px] text-[#D4A574] uppercase">Reflection</h2>
          </div>
          <p className="font-lato text-xs text-[#A99285] mb-4">
            Write your answers, then submit them. After submission you can mark the day complete.
          </p>

          <div className="space-y-6">
            {reflectionQuestions.map((question, index) => (
              <div key={index} className="group">
                <div className="flex items-start gap-3 mb-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#D4A574] to-[#FFB703] flex items-center justify-center flex-shrink-0">
                    <span className="font-cinzel font-bold text-xs text-[#0A0705]">{index + 1}</span>
                  </div>
                  <p className="font-lato font-semibold text-sm text-[#211612] pt-0.5">{question}</p>
                </div>
                <textarea
                  value={reflectionAnswers[index]}
                  onChange={(e) => handleReflectionChange(index, e.target.value)}
                  disabled={reflectionsSubmitted}
                  rows={3}
                  placeholder="Write your response here..."
                  className="w-full ml-9 bg-white border border-[#E5DDD0] rounded-xl px-4 py-3 font-lato text-sm text-[#211612] placeholder-[#A99285]/50 focus:outline-none focus:border-[#FFB703] focus:ring-1 focus:ring-[#FFB703]/30 transition-all duration-300 resize-none disabled:opacity-80"
                />
                {reflectionsSubmitted ? (
                  <div className="ml-9 mt-1 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-[#34D399]" />
                    <span className="text-[10px] font-lato text-[#A99285]">Submitted</span>
                  </div>
                ) : reflectionAnswers[index]?.length > 10 && (
                  <div className="ml-9 mt-1 flex items-center gap-1">
                    <CheckCircle className="w-3 h-3 text-[#34D399]" />
                    <span className="text-[10px] font-lato text-[#A99285]">Ready to submit</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="ml-0 sm:ml-9 mt-6 rounded-2xl border border-[#D4A574]/20 bg-white/85 p-4">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="font-lato text-sm font-bold text-[#211612]">
                  {reflectionsSubmitted ? 'Reflections submitted' : 'Submit your reflections'}
                </p>
                <p className="font-lato text-xs text-[#A99285]">
                  {reflectionsSubmitted
                    ? 'Your answers are saved. You can now finish today.'
                    : 'This saves your answers and unlocks Mark Day Complete.'}
                </p>
              </div>
              <button
                onClick={onSubmitReflections}
                disabled={!allReflectionsReady || reflectionsSubmitted}
                className={`rounded-full px-5 py-3 font-lato text-xs font-bold uppercase tracking-wide transition-all ${
                  allReflectionsReady && !reflectionsSubmitted
                    ? 'bg-gradient-to-r from-[#FFB703] to-[#FFD44D] text-[#0A0705] hover:shadow-lg'
                    : 'bg-[#E5DDD0] text-[#A99285] cursor-not-allowed'
                }`}
              >
                {reflectionsSubmitted ? 'Submitted' : 'Submit Reflections'}
              </button>
            </div>
          </div>
        </section>
      </div>

      {/* Fixed Bottom Bar - Premium */}
      <div className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-[#D4A574]/20">
        <div className="max-w-3xl mx-auto px-5 py-4">
          <div className="flex items-center gap-4">
            {/* Progress Circle */}
            <div className="relative w-12 h-12">
              <svg className="w-full h-full transform -rotate-90" viewBox="0 0 40 40">
                <circle
                  cx="20"
                  cy="20"
                  r="18"
                  fill="none"
                  stroke="#E5DDD0"
                  strokeWidth="2.5"
                />
                <circle
                  cx="20"
                  cy="20"
                  r="18"
                  fill="none"
                  stroke="url(#gradient)"
                  strokeWidth="2.5"
                  strokeDasharray={`${(progressPercent / 100) * 113} 113`}
                  strokeLinecap="round"
                  className="transition-all duration-500"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#D4A574" />
                    <stop offset="100%" stopColor="#FFB703" />
                  </linearGradient>
                </defs>
              </svg>
              <span className="absolute inset-0 flex items-center justify-center font-lato text-xs font-bold text-[#D4A574]">
                {progressPercent}%
              </span>
            </div>

            {/* Progress Text */}
            <div className="flex-1">
              <p className="font-lato text-xs text-[#A99285] uppercase tracking-wider">Daily Progress</p>
              <p className="font-lato text-[10px] text-[#A99285]">{completedCount} of 8 completed</p>
              <p className="font-lato text-[11px] font-semibold text-[#D4A574]">{nextStepText}</p>
            </div>

            {/* Mark Complete Button */}
            <button
              onClick={onMarkComplete}
              disabled={!isMarkCompleteEnabled}
              className={`group relative px-6 py-3 rounded-full font-lato font-bold text-sm uppercase tracking-wide transition-all duration-500 ${
                isMarkCompleteEnabled
                  ? 'bg-gradient-to-r from-[#FFB703] to-[#FFD44D] text-[#0A0705] hover:shadow-2xl hover:shadow-[#FFB703]/30 hover:scale-105'
                  : 'bg-[#E5DDD0] text-[#A99285] cursor-not-allowed'
              }`}
            >
              <span className="relative z-10 flex items-center gap-2">
                {isMarkCompleteEnabled ? 'Mark Day Complete' : reflectionsSubmitted ? 'Open All Verses' : 'Submit First'}
                {isMarkCompleteEnabled && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
