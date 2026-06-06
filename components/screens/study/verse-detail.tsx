'use client'

import { ChevronLeft, Share2, Bookmark, Copy, Sparkles, Heart, CheckCircle, ArrowRight } from 'lucide-react'
import { useState } from 'react'

interface VerseDetailScreenProps {
  verseReference: string
  verseText: string
  onBack?: () => void
}

export default function VerseDetailScreen({ verseReference, verseText, onBack }: VerseDetailScreenProps) {
  const [isBookmarked, setIsBookmarked] = useState(false)
  const [isCopied, setIsCopied] = useState(false)

  const handleBookmark = () => {
    setIsBookmarked(!isBookmarked)
    console.log('[Premium] Verse bookmarked:', !isBookmarked)
  }

  const handleCopy = async () => {
    await navigator.clipboard.writeText(`${verseReference}\n\n${verseText}`)
    setIsCopied(true)
    setTimeout(() => setIsCopied(false), 2000)
    console.log('[Premium] Verse copied to clipboard')
  }

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({
        title: `${verseReference} - Path of Transformation`,
        text: `${verseReference}\n\n${verseText}`,
      })
    }
  }

  // Extract chapter/verse number for watermark
  const chapterNumber = verseReference.match(/\d+/)?.[0] || '1'

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#0A0705] to-[#16100C] overflow-hidden flex flex-col">
      {/* Premium Animated Background Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute w-[500px] h-[500px] rounded-full bg-[#D4A574] opacity-[0.08] blur-[120px] animate-pulse"
          style={{ left: '50%', top: '40%', transform: 'translate(-50%, -50%)', animationDuration: '8s' }}
        />
        <div 
          className="absolute w-[400px] h-[400px] rounded-full bg-[#FFB703] opacity-[0.06] blur-[100px] animate-pulse"
          style={{ right: '-10%', bottom: '10%', animationDuration: '6s', animationDelay: '1s' }}
        />
        <div 
          className="absolute w-[350px] h-[350px] rounded-full bg-[#E07A5F] opacity-[0.05] blur-[100px] animate-pulse"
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

      {/* Large Watermark Numeral Behind Content */}
      <div className="absolute top-1/3 left-1/2 transform -translate-x-1/2 text-center z-0 pointer-events-none">
        <span 
          className="font-cormorant font-bold text-[180px] md:text-[280px] bg-gradient-to-r from-[#D4A574]/10 to-[#FFB703]/10 bg-clip-text text-transparent"
          style={{ textShadow: '0 0 40px rgba(212,165,116,0.1)' }}
        >
          {chapterNumber}
        </span>
      </div>

      {/* Fixed Header */}
      <header className="fixed top-0 left-0 right-0 z-20 bg-[#0A0705]/80 backdrop-blur-xl border-b border-[#D4A574]/20">
        <div className="flex items-center justify-between px-5 h-14 max-w-4xl mx-auto">
          <button 
            onClick={onBack} 
            className="group flex items-center justify-center w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 transition-all duration-300"
          >
            <ChevronLeft className="w-5 h-5 text-[#D4A574] group-hover:-translate-x-0.5 transition-transform" />
          </button>
          
          <div className="flex items-center gap-2">
            <Sparkles className="w-3 h-3 text-[#FFB703]" />
            <span className="font-libre-baskerville font-bold text-[10px] tracking-[2px] text-[#D4A574] uppercase">
              Verse Detail
            </span>
          </div>
          
          <button className="group w-8 h-8 rounded-full bg-white/5 hover:bg-white/10 transition-all duration-300">
            <Share2 className="w-4 h-4 text-[#D4A574] group-hover:text-[#FFB703] transition-colors" />
          </button>
        </div>
      </header>

      {/* Scrollable Content */}
      <div className="relative z-10 flex-1 overflow-y-auto pt-20 pb-36 px-6">
        <div className="max-w-2xl mx-auto flex flex-col items-center justify-center min-h-[calc(100vh-14rem)]">
          {/* Decorative Top Element */}
          <div className="flex items-center gap-2 mb-6">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-[#D4A574]/50" />
            <Heart className="w-3 h-3 text-[#E07A5F]" />
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-[#D4A574]/50" />
          </div>

          {/* Verse Reference with Premium Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#D4A574]/10 border border-[#D4A574]/20 mb-6">
            <Sparkles className="w-3 h-3 text-[#FFB703]" />
            <span className="font-libre-baskerville font-bold text-[11px] tracking-[1px] text-[#D4A574] uppercase">
              {verseReference}
            </span>
          </div>

          {/* Verse Text - Largest Premium Typography */}
          <div className="relative">
            <div className="absolute -left-8 -top-8 text-6xl text-[#D4A574]/20 font-serif">"</div>
            <p className="font-cormorant text-3xl md:text-4xl lg:text-5xl leading-relaxed text-[#FDF8F5] text-center max-w-lg mx-auto">
              {verseText}
            </p>
            <div className="absolute -right-8 -bottom-8 text-6xl text-[#D4A574]/20 font-serif">"</div>
          </div>

          {/* Attribution */}
          <div className="flex items-center gap-2 mt-8">
            <div className="w-8 h-px bg-[#D4A574]/30" />
            <p className="font-lato text-sm text-[#A99285]">Holy Bible</p>
            <div className="w-8 h-px bg-[#D4A574]/30" />
          </div>

          {/* Premium Divider */}
          <div className="relative my-10">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-[#D4A574] to-transparent" />
            <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
              <div className="w-2 h-2 rounded-full bg-[#FFB703]" />
            </div>
          </div>

          {/* Reflection Prompt - Premium Card */}
          <div className="relative group max-w-md mx-auto">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-[#D4A574] to-[#FFB703] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur" />
            <div className="relative bg-[#2A1E18]/50 backdrop-blur-sm rounded-xl p-6 border border-[#D4A574]/20">
              <div className="flex items-center justify-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-[#FFB703]" />
                <span className="font-libre-baskerville text-[10px] tracking-[2px] text-[#D4A574] uppercase">Reflection</span>
              </div>
              <p className="font-lato italic text-sm text-[#FDF8F5]/70 text-center leading-relaxed">
                "What is the Holy Spirit inviting you to trust Him for today?"
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Bottom Action Buttons - Premium */}
      <div className="fixed bottom-0 left-0 right-0 bg-[#0A0705]/90 backdrop-blur-xl border-t border-[#D4A574]/20">
        <div className="max-w-2xl mx-auto px-8 py-4">
          <div className="flex justify-around items-center gap-4">
            {/* Save Verse Button */}
            <button
              onClick={handleBookmark}
              className="group flex flex-col items-center gap-2 transition-all duration-300 hover:scale-105"
            >
              <div className="w-12 h-12 rounded-full bg-[#D4A574]/10 flex items-center justify-center group-hover:bg-[#D4A574]/20 transition-all duration-300">
                <Bookmark className={`w-5 h-5 transition-all duration-300 ${
                  isBookmarked 
                    ? 'fill-[#FFB703] text-[#FFB703]' 
                    : 'text-[#D4A574] group-hover:text-[#FFB703]'
                }`} />
              </div>
              <span className="font-lato font-bold text-[10px] tracking-[1px] text-[#A99285] group-hover:text-[#D4A574] transition-colors uppercase">
                {isBookmarked ? 'Saved' : 'Save Verse'}
              </span>
            </button>

            {/* Copy Text Button */}
            <button
              onClick={handleCopy}
              className="group flex flex-col items-center gap-2 transition-all duration-300 hover:scale-105"
            >
              <div className="w-12 h-12 rounded-full bg-[#D4A574]/10 flex items-center justify-center group-hover:bg-[#D4A574]/20 transition-all duration-300">
                {isCopied ? (
                  <CheckCircle className="w-5 h-5 text-[#34D399]" />
                ) : (
                  <Copy className="w-5 h-5 text-[#D4A574] group-hover:text-[#FFB703] transition-colors" />
                )}
              </div>
              <span className="font-lato font-bold text-[10px] tracking-[1px] text-[#A99285] group-hover:text-[#D4A574] transition-colors uppercase">
                {isCopied ? 'Copied!' : 'Copy Text'}
              </span>
            </button>

            {/* Share Button */}
            <button
              onClick={handleShare}
              className="group flex flex-col items-center gap-2 transition-all duration-300 hover:scale-105"
            >
              <div className="w-12 h-12 rounded-full bg-[#D4A574]/10 flex items-center justify-center group-hover:bg-[#D4A574]/20 transition-all duration-300">
                <Share2 className="w-5 h-5 text-[#D4A574] group-hover:text-[#FFB703] transition-colors" />
              </div>
              <span className="font-lato font-bold text-[10px] tracking-[1px] text-[#A99285] group-hover:text-[#D4A574] transition-colors uppercase">
                Share
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Subtle Toast for Copy Feedback */}
      {isCopied && (
        <div className="fixed bottom-24 left-1/2 transform -translate-x-1/2 z-30 animate-fade-in-up">
          <div className="bg-gradient-to-r from-[#D4A574] to-[#FFB703] rounded-full px-4 py-2 shadow-lg">
            <span className="font-lato text-xs font-bold text-[#0A0705]">Copied to clipboard!</span>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translate(-50%, 20px);
          }
          to {
            opacity: 1;
            transform: translate(-50%, 0);
          }
        }
        .animate-fade-in-up {
          animation: fadeInUp 0.3s ease-out forwards;
        }
      `}</style>
    </div>
  )
}