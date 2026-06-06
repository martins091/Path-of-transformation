'use client'

import { useState } from 'react'
import { Search, BookOpen, Calendar, Sparkles, Heart, ArrowRight, PenTool, Filter, X, Star } from 'lucide-react'

interface JournalEntry {
  id: number
  day: number
  date: string
  title: string
  content: string
  section: string
  isToday?: boolean
  reflection?: string
}

interface ReflectionJournalProps {
  entries?: JournalEntry[]
}

const defaultEntries: JournalEntry[] = [
  {
    id: 1,
    day: 47,
    date: 'Today',
    title: 'The Authority of the Word in the Believer\'s Life',
    content: 'Conviction stands where sentiment fails. I want the Word to be more present in my home than my phone, more present in my conversation than my complaints...',
    section: 'Principles',
    isToday: true,
    reflection: 'Today I realized that I often rely on feelings rather than the Word. I commit to memorizing Hebrews 4:12 this week.',
  },
  {
    id: 2,
    day: 46,
    date: '12 May 2026',
    title: 'Honour as a Currency of the Spirit',
    content: 'Honour positions us. I see how my conversation with my father is rooted in honour. When I honour, I unlock doors that skill cannot open...',
    section: 'Principles',
    reflection: 'I called my father today to express gratitude. The conversation was different - there was an openness.',
  },
  {
    id: 3,
    day: 45,
    date: '11 May 2026',
    title: 'Rest as an Act of Faith',
    content: 'The Sabbath was given to man. The man who refuses to rest does not believe that God is at work. Rest is not laziness; it is trust...',
    section: 'Principles',
    reflection: 'I struggled to rest today. But I realized my busyness is often rooted in fear, not faith.',
  },
  {
    id: 4,
    day: 44,
    date: '10 May 2026',
    title: 'The Inner Witness of the Spirit',
    content: 'God witnesses to our spirit that we are His children. This is not emotional hype but a deep knowing. The Spirit bears witness...',
    section: 'Principles',
    reflection: 'Ive been learning to distinguish between my own thoughts and the Spirit\'s witness.',
  },
]

const sections = ['All Entries', 'This Week', 'Principles', 'Angels', 'Destiny']

export default function ReflectionJournalScreen({ entries = defaultEntries }: ReflectionJournalProps) {
  const [activeFilter, setActiveFilter] = useState('All Entries')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedEntry, setSelectedEntry] = useState<JournalEntry | null>(null)

  const filteredEntries = entries.filter((entry) => {
    const matchesFilter = activeFilter === 'All Entries' || entry.section === activeFilter
    const matchesSearch = entry.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      entry.content.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesFilter && matchesSearch
  })

  const todayEntry = entries.find(e => e.isToday)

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
          <div className="max-w-4xl mx-auto px-5 py-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D4A574] to-[#FFB703] flex items-center justify-center">
                  <PenTool className="w-4 h-4 text-[#0A0705]" />
                </div>
                <h1 className="font-cormorant text-2xl font-bold">
                  <span className="bg-gradient-to-r from-[#D4A574] to-[#FFB703] bg-clip-text text-transparent">
                    My Journal
                  </span>
                </h1>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-3 h-3 text-[#FFB703]" />
                <span className="font-lato text-[10px] text-[#A99285] uppercase tracking-wider">Reflections</span>
              </div>
            </div>

            {/* Search Bar */}
            <div className="relative mb-4">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A99285]" />
              <input
                type="text"
                placeholder="Search your reflections..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3 bg-white border border-[#D4A574]/20 rounded-xl text-[#211612] placeholder-[#A99285]/60 focus:outline-none focus:border-[#FFB703] focus:ring-1 focus:ring-[#FFB703]/30 transition-all duration-300 font-lato text-sm"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-4 top-1/2 -translate-y-1/2"
                >
                  <X className="w-4 h-4 text-[#A99285] hover:text-[#D4A574] transition-colors" />
                </button>
              )}
            </div>

            {/* Filter Tabs */}
            <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
              {sections.map((section) => (
                <button
                  key={section}
                  onClick={() => setActiveFilter(section)}
                  className={`px-4 py-1.5 rounded-full text-xs font-lato whitespace-nowrap transition-all duration-300 ${
                    activeFilter === section
                      ? 'bg-gradient-to-r from-[#D4A574] to-[#FFB703] text-white shadow-md'
                      : 'bg-white/50 text-[#A99285] hover:bg-white border border-[#D4A574]/20'
                  }`}
                >
                  {section}
                </button>
              ))}
            </div>
          </div>
        </header>

        {/* Today's Reflection Highlight */}
        {todayEntry && !searchQuery && activeFilter === 'All Entries' && (
          <div className="max-w-4xl mx-auto px-5 pt-6 pb-2">
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-[#D4A574] to-[#FFB703] rounded-xl opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur" />
              <div className="relative bg-gradient-to-br from-[#1A120C] to-[#0F0B08] rounded-xl p-5 border border-[#D4A574]/20">
                <div className="flex items-center gap-2 mb-3">
                  <Heart className="w-4 h-4 text-[#E07A5F]" />
                  <span className="font-libre-baskerville text-[10px] font-bold text-[#D4A574] uppercase tracking-wider">Today's Reflection</span>
                  <span className="text-[10px] text-[#A99285]">· Day {todayEntry.day}</span>
                </div>
                <h3 className="font-cormorant text-xl font-bold text-[#FDF8F5] mb-2">{todayEntry.title}</h3>
                <p className="font-lato text-sm text-[#FDF8F5]/70 leading-relaxed line-clamp-2">
                  {todayEntry.reflection || todayEntry.content}
                </p>
                <button 
                  onClick={() => setSelectedEntry(todayEntry)}
                  className="mt-3 flex items-center gap-1 text-xs font-lato text-[#D4A574] hover:text-[#FFB703] transition-colors"
                >
                  <span>Read full reflection</span>
                  <ArrowRight className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Entries List */}
        <div className="max-w-4xl mx-auto px-5 py-4 pb-32">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <BookOpen className="w-4 h-4 text-[#D4A574]" />
              <span className="font-lato text-xs text-[#A99285] uppercase tracking-wider">
                {filteredEntries.length} {filteredEntries.length === 1 ? 'Entry' : 'Entries'}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <Filter className="w-3 h-3 text-[#A99285]" />
              <span className="font-lato text-[10px] text-[#A99285]">{activeFilter}</span>
            </div>
          </div>

          <div className="space-y-4">
            {filteredEntries.length > 0 ? (
              filteredEntries.map((entry) => (
                <div 
                  key={entry.id} 
                  className="group bg-white/90 backdrop-blur-sm rounded-xl border border-[#D4A574]/20 p-5 hover:border-[#D4A574]/40 hover:shadow-lg transition-all duration-300 cursor-pointer"
                  onClick={() => setSelectedEntry(entry)}
                >
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                        entry.isToday 
                          ? 'bg-gradient-to-br from-[#D4A574] to-[#FFB703]' 
                          : 'bg-[#D4A574]/10'
                      }`}>
                        <span className={`text-xs font-bold ${entry.isToday ? 'text-[#0A0705]' : 'text-[#D4A574]'}`}>
                          {entry.day}
                        </span>
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-libre-baskerville text-[10px] font-bold text-[#D4A574] uppercase tracking-wider">
                            DAY {entry.day}
                          </span>
                          {entry.isToday && (
                            <span className="text-[9px] px-1.5 py-0.5 rounded-full bg-[#FFB703]/20 text-[#FFB703] font-lato">Today</span>
                          )}
                        </div>
                        <div className="flex items-center gap-1 mt-0.5">
                          <Calendar className="w-3 h-3 text-[#A99285]" />
                          <span className="font-lato text-[10px] text-[#A99285]">{entry.date}</span>
                        </div>
                      </div>
                    </div>
                    <div className="px-2 py-1 rounded-full bg-[#D4A574]/10">
                      <span className="font-lato text-[9px] text-[#D4A574] uppercase tracking-wider">{entry.section}</span>
                    </div>
                  </div>

                  <h3 className="font-cormorant text-lg font-bold text-[#211612] mb-2 line-clamp-1">
                    {entry.title}
                  </h3>

                  <p className="font-lato text-sm text-[#6C584C] leading-relaxed line-clamp-2">
                    {entry.reflection || entry.content}
                  </p>

                  <div className="mt-3 flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="text-xs font-lato text-[#D4A574] hover:text-[#FFB703] transition-colors flex items-center gap-1">
                      <span>Read more</span>
                      <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                </div>
              ))
            ) : (
              <div className="text-center py-16">
                <div className="w-16 h-16 rounded-full bg-[#D4A574]/10 flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="w-8 h-8 text-[#D4A574]" />
                </div>
                <p className="font-cormorant text-xl text-[#211612] mb-2">No entries found</p>
                <p className="font-lato text-sm text-[#A99285]">Try adjusting your search or filter</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Entry Detail Modal */}
      {selectedEntry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-black/60 backdrop-blur-sm animate-fade-in" onClick={() => setSelectedEntry(null)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[85vh] overflow-y-auto border border-[#D4A574]/20 shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="sticky top-0 bg-white border-b border-[#D4A574]/20 px-6 py-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#D4A574] to-[#FFB703] flex items-center justify-center">
                  <PenTool className="w-4 h-4 text-[#0A0705]" />
                </div>
                <div>
                  <p className="font-libre-baskerville text-[10px] font-bold text-[#D4A574] uppercase tracking-wider">Day {selectedEntry.day}</p>
                  <p className="font-lato text-[10px] text-[#A99285]">{selectedEntry.date}</p>
                </div>
              </div>
              <button onClick={() => setSelectedEntry(null)} className="w-8 h-8 rounded-full bg-[#D4A574]/10 flex items-center justify-center hover:bg-[#D4A574]/20 transition-colors">
                <X className="w-4 h-4 text-[#A99285]" />
              </button>
            </div>
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Star className="w-4 h-4 text-[#FFB703]" />
                <span className="font-lato text-xs text-[#D4A574] uppercase tracking-wider">{selectedEntry.section}</span>
              </div>
              <h2 className="font-cormorant text-2xl font-bold text-[#211612] mb-4">{selectedEntry.title}</h2>
              <div className="prose prose-sm max-w-none">
                <p className="font-lato text-base text-[#211612]/80 leading-relaxed whitespace-pre-wrap">
                  {selectedEntry.reflection || selectedEntry.content}
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-[#D4A574]/10">
                <div className="flex items-center gap-2">
                  <Heart className="w-4 h-4 text-[#E07A5F]" />
                  <span className="font-lato text-xs text-[#A99285]">Personal reflection from Day {selectedEntry.day}</span>
                </div>
              </div>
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
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  )
}