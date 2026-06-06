'use client'

import { ChevronLeft, Bookmark, Copy, Share2, BookOpen, Sparkles, CheckCircle, Clock, Heart, MessageSquare, ArrowRight } from 'lucide-react'
import { useState } from 'react'

interface DayStudyNightScreenProps {
  onBack?: () => void
  onComplete?: () => void
}

export default function DayStudyNightScreen({ onBack, onComplete }: DayStudyNightScreenProps) {
  const [savedVerses, setSavedVerses] = useState<number[]>([])
  const [reflections, setReflections] = useState<string[]>(['', '', ''])
  const [isHovering, setIsHovering] = useState(false)

  const toggleSaveVerse = (index: number) => {
    setSavedVerses(prev => 
      prev.includes(index) ? prev.filter(i => i !== index) : [...prev, index]
    )
  }

  const updateReflection = (index: number, value: string) => {
    const newReflections = [...reflections]
    newReflections[index] = value
    setReflections(newReflections)
  }

  const allReflectionsFilled = reflections.every(r => r.trim().length > 0)

  const verses = [
    { reference: 'HEBREWS 4:12', text: 'For the word of God is living and powerful, and sharper than any two-edged sword, piercing even to the division of soul and spirit, and of joints and marrow, and is a discerner of the thoughts and intents of the heart.' },
    { reference: 'PSALM 119:105', text: 'Your word is a lamp to my feet and a light to my path.' },
    { reference: 'ISAIAH 55:11', text: 'So shall My word be that goes forth from My mouth; It shall not return to Me void, But it shall accomplish what I please, And it shall prosper in the thing for which I sent it.' },
    { reference: '2 TIMOTHY 3:16', text: 'All Scripture is given by inspiration of God, and is profitable for doctrine, for reproof, for correction, for instruction in righteousness.' },
    { reference: 'DEUTERONOMY 8:3', text: 'Man shall not live by bread alone; but man lives by every word that proceeds from the mouth of the LORD.' },
  ]

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#0A0705] to-[#16100C] overflow-hidden">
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
        className="absolute inset-0 opacity-[0.015] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4A574' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Fixed Header */}
      <div className="fixed top-0 left-0 right-0 z-20 bg-[#0A0705]/80 backdrop-blur-xl border-b border-[#D4A574]/20">
        <div className="flex justify-between items-center h-14 px-4 max-w-4xl mx-auto">
          <button 
            onClick={onBack} 
            className="group flex items-center justify-center w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5 text-[#D4A574] group-hover:-translate-x-0.5 transition-transform" />
          </button>
          
          <div className="flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-[#FFB703]" />
            <span className="font-libre-baskerville font-bold text-[10px] tracking-[2px] text-[#D4A574] uppercase">DAY 47 · WEEK 7</span>
          </div>
          
          <button className="group w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 transition-all duration-300">
            <Bookmark className="w-4 h-4 text-[#D4A574] group-hover:text-[#FFB703] transition-colors" />
          </button>
        </div>
      </div>

      {/* Scrollable Content */}
      <div className="pt-20 pb-36 px-5 max-w-3xl mx-auto">
        {/* Section Tag */}
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#D4A574]/10 border border-[#D4A574]/20 mb-4">
          <Sparkles className="w-3 h-3 text-[#FFB703]" />
          <span className="font-libre-baskerville font-bold text-[10px] tracking-[1px] text-[#D4A574] uppercase">Principles of the Kingdom</span>
        </div>

        {/* Topic Heading */}
        <h1 className="font-cormorant text-3xl sm:text-4xl font-bold text-[#FDF8F5] leading-tight">
          The Authority of the Word in the Believer's Life
        </h1>

        {/* Time Estimate with Icon */}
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
        <div className="mt-6">
          <div className="flex items-center gap-2 mb-3">
            <BookOpen className="w-4 h-4 text-[#FFB703]" />
            <label className="font-libre-baskerville font-bold text-[11px] tracking-[2px] text-[#D4A574] uppercase">Teaching</label>
          </div>
          <div className="relative">
            <div className="absolute left-0 top-0 w-0.5 h-full bg-gradient-to-b from-[#D4A574] to-transparent opacity-30" />
            <p className="font-lato text-base leading-relaxed text-[#FDF8F5]/80 pl-4">
              There is no Christianity without the Word. The Word is not one of many instruments God uses to transform you — it is the principal one. When Jesus was tempted in the wilderness, He did not appeal to feelings, He did not appeal to His Sonship, He appealed to what is written. The believer who does not love the Word will not produce conviction; he will produce sentiment. Sentiment dies the moment difficulty visits. Conviction stands. Make the Word more honoured in your home than your phone, more present in your conversation than your complaints, more authoritative in your decisions than your preferences. The Word is the seed of your transformation.
            </p>
          </div>
        </div>

        {/* Narrative Passage Section - Premium Card */}
        <div className="mt-8">
          <div className="flex items-center gap-2 mb-3">
            <Heart className="w-4 h-4 text-[#E07A5F]" />
            <label className="font-libre-baskerville font-bold text-[11px] tracking-[2px] text-[#D4A574] uppercase">Narrative Passage</label>
          </div>
          <div className="relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#D4A574] to-[#FFB703] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur" />
            <div className="relative bg-gradient-to-br from-[#2A1E18] to-[#1A120C] rounded-xl p-5 border border-[#D4A574]/20">
              <div className="flex items-start gap-3">
                <BookOpen className="w-5 h-5 text-[#FFB703] flex-shrink-0 mt-0.5" />
                <div>
                  <p className="font-lato text-sm text-[#D4A574] mb-2">Open your Bible to read this passage in full.</p>
                  <div className="w-12 h-px bg-[#D4A574]/30 my-3" />
                  <p className="font-cormorant text-lg italic text-[#FDF8F5] leading-relaxed">
                    Luke 5:1-11 — Peter throws his nets at Jesus' command after a fruitless night.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Anchor Verses Section */}
        <div className="mt-8">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-4 h-4 text-[#FFB703]" />
            <label className="font-libre-baskerville font-bold text-[11px] tracking-[2px] text-[#D4A574] uppercase">Anchor Verses</label>
          </div>
          <p className="font-lato text-xs text-[#A99285] mb-4">Five verses that declare this truth. Meditate on each one.</p>

          <div className="space-y-4">
            {verses.map((verse, idx) => (
              <div 
                key={idx} 
                className="relative group bg-gradient-to-br from-[#2A1E18] to-[#1A120C] rounded-xl border border-[#D4A574]/20 p-5 transition-all duration-300 hover:border-[#D4A574]/40 hover:-translate-y-0.5"
              >
                <div className="absolute left-0 top-4 w-1 h-12 bg-gradient-to-b from-[#D4A574] to-[#FFB703] rounded-r-full" />
                <div className="pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="font-libre-baskerville font-bold text-xs text-[#D4A574] tracking-[1px]">
                      {verse.reference}
                    </div>
                    {savedVerses.includes(idx) && (
                      <CheckCircle className="w-4 h-4 text-[#34D399]" />
                    )}
                  </div>
                  <p className="font-cormorant text-base italic text-[#FDF8F5]/90 leading-relaxed">
                    "{verse.text}"
                  </p>
                  <div className="flex gap-4 mt-4">
                    <button 
                      onClick={() => toggleSaveVerse(idx)}
                      className="text-[#A99285] hover:text-[#D4A574] transition-all duration-300 hover:scale-110"
                    >
                      <Bookmark className={`w-4 h-4 ${savedVerses.includes(idx) ? 'fill-[#D4A574] text-[#D4A574]' : ''}`} />
                    </button>
                    <button className="text-[#A99285] hover:text-[#D4A574] transition-all duration-300 hover:scale-110">
                      <Copy className="w-4 h-4" />
                    </button>
                    <button className="text-[#A99285] hover:text-[#D4A574] transition-all duration-300 hover:scale-110">
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Reflection Section */}
        <div className="mt-8 mb-10">
          <div className="flex items-center gap-2 mb-3">
            <MessageSquare className="w-4 h-4 text-[#FFB703]" />
            <label className="font-libre-baskerville font-bold text-[11px] tracking-[2px] text-[#D4A574] uppercase">Reflection</label>
          </div>
          <p className="font-lato text-xs text-[#A99285] mb-4">These three questions appear every day. Answer them in writing.</p>

          <div className="space-y-6">
            {[
              "How is God calling you to trust Him today?",
              "What specific action will you take in response to this truth?",
              "Who can you share this insight with this week?"
            ].map((question, num) => (
              <div key={num} className="group">
                <div className="flex items-start gap-3 mb-2">
                  <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#D4A574] to-[#FFB703] flex items-center justify-center flex-shrink-0">
                    <span className="font-cinzel font-bold text-xs text-[#0A0705]">{num + 1}</span>
                  </div>
                  <p className="font-lato font-semibold text-[#FDF8F5]">{question}</p>
                </div>
                <div className="relative ml-9">
                  <textarea
                    value={reflections[num]}
                    onChange={(e) => updateReflection(num, e.target.value)}
                    placeholder="Write your response here..."
                    rows={3}
                    className="w-full bg-[#2A1E18] border border-[#D4A574]/20 rounded-xl px-4 py-3 font-lato text-sm text-[#FDF8F5] placeholder-[#A99285]/50 focus:outline-none focus:border-[#FFB703] focus:ring-1 focus:ring-[#FFB703]/30 transition-all duration-300 resize-none"
                  />
                  <div className="absolute bottom-2 right-3 text-[10px] text-[#A99285]/50">
                    {reflections[num].length} characters
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Fixed Bottom Bar - Premium */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#0A0705]/90 backdrop-blur-xl border-t border-[#D4A574]/20">
        <div className="max-w-3xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-10 h-10 rounded-full border-2 border-[#D4A574]/30 flex items-center justify-center">
                <div className="w-2 h-2 rounded-full bg-[#D4A574] animate-pulse" />
              </div>
              <div className="hidden sm:block">
                <p className="text-[10px] text-[#A99285] uppercase tracking-wider">Progress</p>
                <p className="text-xs text-[#D4A574] font-bold">{Math.round((savedVerses.length / verses.length) * 100 + (reflections.filter(r => r.length > 0).length / 3) * 100) / 2}%</p>
              </div>
            </div>
            
            <button
              onClick={onComplete}
              onMouseEnter={() => setIsHovering(true)}
              onMouseLeave={() => setIsHovering(false)}
              className={`group relative px-8 py-3 rounded-full font-lato font-bold text-sm uppercase tracking-wide transition-all duration-500 ${
                allReflectionsFilled
                  ? 'bg-gradient-to-r from-[#FFB703] to-[#FFD44D] text-[#0A0705] hover:shadow-2xl hover:shadow-[#FFB703]/30 hover:scale-105'
                  : 'bg-[#2A1E18] text-[#4A3022] cursor-not-allowed'
              }`}
              disabled={!allReflectionsFilled}
            >
              <span className="relative z-10 flex items-center gap-2">
                {allReflectionsFilled ? 'Mark Complete' : 'Complete Reflections First'}
                {allReflectionsFilled && <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${isHovering ? 'translate-x-1' : ''}`} />}
              </span>
              {allReflectionsFilled && (
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FFD44D] to-[#FFB703] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}