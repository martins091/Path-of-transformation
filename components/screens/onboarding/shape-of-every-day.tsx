'use client'

import { useState } from 'react'
import { ChevronLeft, BookOpen, Anchor, MessageSquare, Moon, Sparkles, CheckCircle, ArrowRight, ScrollText, Star } from 'lucide-react'

interface ShapeOfEveryDayProps {
  onNext?: () => void
  onBack?: () => void
}

const features = [
  {
    id: 1,
    icon: BookOpen,
    title: 'Teaching',
    description: 'A deep theological paragraph on the day\'s principle, drawn from Scripture and proven ministry.',
    color: 'from-amber-500/20 to-orange-500/20',
    iconColor: '#FFB703',
  },
  {
    id: 2,
    icon: ScrollText,
    title: 'Narrative Passage',
    description: 'A Bible story or passage showing the truth in action. Read it in your Bible in full.',
    color: 'from-emerald-500/20 to-teal-500/20',
    iconColor: '#34D399',
  },
  {
    id: 3,
    icon: Anchor,
    title: '5 Anchor Verses',
    description: 'Five declarative verses that reveal the day\'s truth. Meditate on them one by one.',
    color: 'from-blue-500/20 to-cyan-500/20',
    iconColor: '#60A5FA',
  },
  {
    id: 4,
    icon: MessageSquare,
    title: '3 Reflection Questions',
    description: 'The same three questions every day, driving the Word into your specific life situation.',
    color: 'from-purple-500/20 to-pink-500/20',
    iconColor: '#A78BFA',
  },
  {
    id: 5,
    icon: Moon,
    title: 'Closing Prayer',
    description: 'Seal the study in prayer before you proceed with your day.',
    color: 'from-indigo-500/20 to-violet-500/20',
    iconColor: '#818CF8',
  },
]

export default function ShapeOfEveryDayScreen({ onNext, onBack }: ShapeOfEveryDayProps) {
  const [isHovering, setIsHovering] = useState(false)
  const [hoveredFeature, setHoveredFeature] = useState<number | null>(null)

  return (
    <div className="relative min-h-screen bg-gradient-to-br from-[#FDF8F5] to-[#F5EDE6] overflow-hidden">
      {/* Premium Animated Background Orbs */}
      <div className="absolute inset-0 pointer-events-none">
        <div 
          className="absolute w-[500px] h-[500px] rounded-full bg-[#FFB703] opacity-[0.08] blur-[100px] animate-pulse"
          style={{
            right: '-10%',
            top: '20%',
            animationDuration: '8s',
          }}
        />
        <div 
          className="absolute w-[400px] h-[400px] rounded-full bg-[#D4A574] opacity-[0.06] blur-[100px] animate-pulse"
          style={{
            left: '-10%',
            bottom: '10%',
            animationDuration: '6s',
            animationDelay: '1s',
          }}
        />
        <div 
          className="absolute w-[350px] h-[350px] rounded-full bg-[#34D399] opacity-[0.04] blur-[100px] animate-pulse"
          style={{
            right: '20%',
            bottom: '30%',
            animationDuration: '7s',
            animationDelay: '2s',
          }}
        />
      </div>

      {/* Premium Subtle Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23D4A574' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Main Container */}
      <div className="relative z-10 min-h-screen flex flex-col items-center justify-center px-4 py-8 sm:px-6 lg:px-8">
        <div className="w-full max-w-4xl mx-auto">
          {/* Top Navigation */}
          <div className="flex items-center justify-between mb-8 px-2">
            {onBack && (
              <button
                onClick={onBack}
                className="group flex items-center gap-2 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-[#D4A574]/20 hover:bg-white/80 transition-all duration-300 shadow-sm"
              >
                <ChevronLeft className="w-4 h-4 text-[#D4A574] group-hover:-translate-x-0.5 transition-transform" />
                <span className="text-sm font-lato text-[#211612]/70">Back</span>
              </button>
            )}
            
            {/* Premium Badge */}
            <div className="flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#FFB703]/10 to-[#D4A574]/10 backdrop-blur-sm border border-[#FFB703]/20">
              <Sparkles className="w-3.5 h-3.5 text-[#FFB703]" />
              <span className="text-xs font-lato tracking-wide text-[#D4A574] font-semibold">DAILY RHYTHM</span>
            </div>
            
            <div className="w-20" />
          </div>

          {/* Main Content Card */}
          <div className="relative">
            {/* Decorative Corner Elements */}
            <div className="absolute -top-4 -left-4 w-20 h-20 border-l-2 border-t-2 border-[#D4A574]/30 rounded-tl-2xl" />
            <div className="absolute -bottom-4 -right-4 w-20 h-20 border-r-2 border-b-2 border-[#D4A574]/30 rounded-br-2xl" />

            <div className="bg-white/90 backdrop-blur-sm rounded-3xl border border-[#D4A574]/20 p-8 md:p-10 shadow-2xl">
              {/* Header Section */}
              <div className="text-center mb-10">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#FFB703]/10 border border-[#FFB703]/20 mb-4">
                  <div className="w-1.5 h-1.5 rounded-full bg-[#FFB703] animate-pulse" />
                  <span className="text-[10px] tracking-[3px] text-[#D4A574] uppercase font-libre-baskerville font-bold">
                    Your Daily Structure
                  </span>
                </div>
                
                <h1 className="font-cormorant text-4xl sm:text-5xl md:text-6xl font-bold text-[#211612] leading-tight mb-3">
                  The Shape of
                  <br />
                  <span className="bg-gradient-to-r from-[#D4A574] via-[#FFB703] to-[#D4A574] bg-clip-text text-transparent">
                    Every Day
                  </span>
                </h1>
                
                <p className="font-lato text-base text-[#6C584C] max-w-2xl mx-auto">
                  A transformative daily rhythm designed to deepen your understanding and connection with Scripture.
                </p>
              </div>

              {/* Features Grid - Premium Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-12">
                {features.map((feature) => {
                  const IconComponent = feature.icon
                  const isHovered = hoveredFeature === feature.id
                  
                  return (
                    <div
                      key={feature.id}
                      className="group relative overflow-hidden rounded-2xl bg-gradient-to-br from-white to-[#FDF8F5] border border-[#D4A574]/20 p-5 transition-all duration-500 hover:shadow-xl hover:-translate-y-1 cursor-pointer"
                      onMouseEnter={() => setHoveredFeature(feature.id)}
                      onMouseLeave={() => setHoveredFeature(null)}
                    >
                      {/* Animated Gradient Background */}
                      <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                      
                      <div className="relative z-10 flex gap-4">
                        {/* Icon Container with Animation */}
                        <div className="relative">
                          <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${feature.color} blur-md opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                          <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-[#FFB703]/10 to-[#D4A574]/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                            <IconComponent 
                              className="w-6 h-6 transition-colors duration-300" 
                              style={{ color: isHovered ? feature.iconColor : '#D4A574' }}
                            />
                          </div>
                        </div>

                        {/* Text Content */}
                        <div className="flex-1">
                          <h3 className="font-lato font-bold text-lg text-[#211612] mb-2 group-hover:text-[#D4A574] transition-colors duration-300">
                            {feature.title}
                          </h3>
                          <p className="font-lato text-sm text-[#6C584C] leading-relaxed">
                            {feature.description}
                          </p>
                        </div>

                        {/* Decorative Checkmark on Hover */}
                        <div className={`absolute bottom-3 right-3 transition-all duration-300 transform ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-2'}`}>
                          <CheckCircle className="w-4 h-4 text-[#34D399]" />
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>

              {/* Motivational Quote */}
              <div className="max-w-lg mx-auto text-center mb-10">
                <div className="relative">
                  <div className="absolute left-1/2 top-0 transform -translate-x-1/2 -translate-y-3 text-4xl text-[#D4A574]/20">"</div>
                  <p className="font-libre-baskerville text-sm italic text-[#6C584C] px-6 py-3">
                    Let the word of Christ dwell in you richly
                  </p>
                  <div className="absolute right-1/2 bottom-0 transform translate-x-1/2 translate-y-3 text-4xl text-[#D4A574]/20">"</div>
                </div>
                <p className="text-xs font-lato text-[#A99285] mt-4">Colossians 3:16</p>
              </div>

              {/* Premium Pagination Dots */}
              <div className="flex justify-center items-center gap-3 mb-8">
                {[1, 2, 3, 4].map((dot) => (
                  <div
                    key={dot}
                    className={`transition-all duration-500 ${
                      dot === 3
                        ? 'w-10 h-2 bg-gradient-to-r from-[#D4A574] to-[#FFB703] rounded-full shadow-lg shadow-[#D4A574]/30'
                        : 'w-2 h-2 bg-[#D4A574]/30 rounded-full'
                    }`}
                  />
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col items-center gap-4">
                <button
                  onClick={onNext}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  className="group relative px-10 py-4 bg-gradient-to-r from-[#FFB703] to-[#FFD44D] rounded-full font-lato font-bold text-base uppercase tracking-wide transition-all duration-500 hover:shadow-2xl hover:shadow-[#FFB703]/30 hover:scale-105"
                >
                  <span className="relative z-10 flex items-center gap-2 text-[#0A0705]">
                    I Am Ready
                    <ArrowRight className={`w-4 h-4 transition-transform duration-300 ${isHovering ? 'translate-x-1' : ''}`} />
                  </span>
                  <div className="absolute inset-0 rounded-full bg-gradient-to-r from-[#FFD44D] to-[#FFB703] opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </button>
                
                <button
                  onClick={onBack}
                  className="px-6 py-2 font-lato text-sm text-[#A99285] hover:text-[#D4A574] transition-all duration-300 hover:scale-105"
                >
                  ← Back to overview
                </button>
              </div>

              {/* Premium Footer Note */}
              <div className="mt-8 pt-6 border-t border-[#D4A574]/10 text-center">
                <p className="text-[10px] font-lato text-[#A99285]/50 tracking-wider uppercase flex items-center justify-center gap-2">
                  <Sparkles className="w-3 h-3" />
                  A complete 2-hour immersive experience
                  <Sparkles className="w-3 h-3" />
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}