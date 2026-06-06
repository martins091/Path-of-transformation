'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { ArrowRight, BookOpen, Compass, Sparkles, User } from 'lucide-react'

export default function LandingPage() {
  const router = useRouter()
  const [hasStarted, setHasStarted] = useState(false)
  const [firstName, setFirstName] = useState('')
  const [nextDay, setNextDay] = useState(1)

  useEffect(() => {
    const onboardingComplete = localStorage.getItem('onboardingComplete')
    const savedName = localStorage.getItem('userName')
    const savedDayIndex = Number(localStorage.getItem('currentDayIndex') || '0')

    setHasStarted(Boolean(onboardingComplete))
    setFirstName(savedName?.split(' ')[0] || '')
    setNextDay(Math.max(savedDayIndex + 1, 1))
  }, [])

  const beginPath = hasStarted ? '/dashboard' : '/welcome'

  return (
    <main className="min-h-screen bg-[#080503] text-[#FDF8F5]">
      <section className="relative min-h-[92vh] overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url("/path-of-transformation-hero.png")' }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-black/35 to-[#080503]" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/20 to-black/20" />

        <div className="relative z-10 mx-auto flex min-h-[92vh] max-w-6xl flex-col px-5 py-6 sm:px-8">
          <header className="flex items-center justify-between">
            <button
              onClick={() => router.push('/')}
              className="flex items-center gap-2"
              aria-label="Path of Transformation home"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A574]/40 bg-black/30 backdrop-blur">
                <Sparkles className="h-5 w-5 text-[#FFB703]" />
              </span>
              <span className="font-cormorant text-xl font-bold text-[#F7D28A]">
                Path of Transformation
              </span>
            </button>

            <button
              onClick={() => router.push(hasStarted ? '/profile' : '/begin-journey')}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4A574]/40 bg-black/35 text-[#F7D28A] backdrop-blur transition hover:bg-[#D4A574]/15"
              aria-label={hasStarted ? 'Open profile' : 'Create profile'}
            >
              <User className="h-5 w-5" />
            </button>
          </header>

          <div className="flex flex-1 items-end pb-12 pt-20 sm:items-center sm:pb-0">
            <div className="max-w-2xl">
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-[#D4A574]/35 bg-black/35 px-4 py-2 backdrop-blur">
                <Compass className="h-4 w-4 text-[#FFB703]" />
                <span className="font-lato text-xs font-bold uppercase tracking-[2px] text-[#F7D28A]">
                  A Daily Walk With The Holy Spirit
                </span>
              </div>

              <h1 className="font-cormorant text-5xl font-bold leading-[0.95] text-white sm:text-7xl">
                Welcome to the Journey of Transformation
              </h1>

              <p className="mt-5 max-w-xl font-lato text-base leading-7 text-white/82 sm:text-lg">
                Meet God in Scripture each day. Read, reflect, pray, and let the Holy Spirit shape your heart one step at a time.
              </p>

              {hasStarted && (
                <p className="mt-4 font-lato text-sm font-semibold text-[#F7D28A]">
                  Welcome back{firstName ? `, ${firstName}` : ''}. Your next study is Day {nextDay}.
                </p>
              )}

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <button
                  onClick={() => router.push(beginPath)}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#FFB703] to-[#FFD56A] px-7 py-4 font-lato text-sm font-bold uppercase tracking-wide text-[#0A0705] shadow-2xl shadow-[#FFB703]/20 transition hover:scale-[1.02]"
                >
                  {hasStarted ? `Continue Day ${nextDay}` : 'Begin The Journey'}
                  <ArrowRight className="h-4 w-4 transition group-hover:translate-x-1" />
                </button>

                <button
                  onClick={() => router.push('/plan')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#D4A574]/45 bg-black/35 px-7 py-4 font-lato text-sm font-bold uppercase tracking-wide text-[#F7D28A] backdrop-blur transition hover:bg-[#D4A574]/15"
                >
                  <BookOpen className="h-4 w-4" />
                  View Study Plan
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-4 px-5 pb-10 sm:grid-cols-3 sm:px-8">
        {[
          ['Read', 'Receive a daily teaching and Scripture passage.'],
          ['Reflect', 'Answer guided questions and save your reflections.'],
          ['Continue', 'Return to the next day of your plan whenever you come back.'],
        ].map(([title, body]) => (
          <div key={title} className="border-t border-[#D4A574]/25 py-5">
            <h2 className="font-cormorant text-2xl font-bold text-[#F7D28A]">{title}</h2>
            <p className="mt-2 font-lato text-sm leading-6 text-white/68">{body}</p>
          </div>
        ))}
      </section>
    </main>
  )
}
