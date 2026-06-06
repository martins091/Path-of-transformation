'use client'

import { useState, useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { Home, Calendar, BookOpen, TrendingUp, User, Moon, Sun } from 'lucide-react'
import WelcomeOnboarding from '@/components/screens/onboarding/welcome-onboarding'
import HowItWorksScreen from '@/components/screens/onboarding/how-it-works'
import ShapeOfEveryDayScreen from '@/components/screens/onboarding/shape-of-every-day'
import BeginJourneyScreen from '@/components/screens/onboarding/begin-journey'
import SplashScreen from '@/components/screens/onboarding/splash-screen'
import HomeDashboard from '@/components/screens/main/home-dashboard'
import PlanOverviewScreen from '@/components/screens/main/plan-overview'
import ReflectionJournalScreen from '@/components/screens/main/reflection-journal'
import ProgressScreen from '@/components/screens/main/progress-screen'
import ProfileSettingsScreen from '@/components/screens/main/profile-settings'
import DayStudyScreen from '@/components/screens/study/day-study'
import DayStudyParchmentScreen from '@/components/screens/study/day-study-parchment'
import DayStudyNightScreen from '@/components/screens/study/day-study-night'
import VerseDetailScreen from '@/components/screens/study/verse-detail'
import DayCompleteScreen from '@/components/screens/study/day-complete'

type Screen = 'splash' | 'welcome' | 'how-it-works' | 'shape' | 'begin-journey' | 'home' | 'day-study' | 'day-study-parchment' | 'day-study-night' | 'verse-detail' | 'day-complete' | 'plan' | 'journal' | 'progress' | 'profile'

interface DayContent {
  dayNumber: number
  weekNumber: number
  sectionName: string
  principleName: string
  teaching: string
  narrativePassage: string
  narrativeReference: string
  anchorVerses: Array<{
    id: number
    reference: string
    text: string
  }>
  reflectionQuestions: string[]
}

const mockData: DayContent[] = [
  {
    dayNumber: 1,
    weekNumber: 1,
    sectionName: 'Knowing God Accurately',
    principleName: 'His Character - God Is Spirit',
    teaching: 'God is Spirit. This means He is not confined to physical form. He is not limited by space, time, or matter. His nature is fundamentally different from His creation. Understanding this helps us grasp that God can be everywhere at once, knows all things, and is not dependent on anything. As Spirit, God\'s existence is eternal and unchanging. He cannot be exhausted or depleted. His spiritual nature means He operates at a level far beyond our physical understanding, yet He chooses to reveal Himself to us through His Word and by His Spirit.',
    narrativePassage: 'John 4:1-26 - When Jesus met the woman at the well, He revealed Himself as the source of living water. This encounter shows how Jesus, as God incarnate, transcended cultural and social boundaries. He spoke to her about worshipping "in spirit and in truth," demonstrating that God\'s true nature is spiritual and cannot be contained by physical locations or traditions.',
    narrativeReference: 'John 4:1-26',
    anchorVerses: [
      { id: 1, reference: 'HEBREWS 4:12', text: 'For the word of God is living and powerful, and sharper than any two-edged sword, piercing even to the division of soul and spirit, and of joints and marrow, and is a discerner of the thoughts and intents of the heart.' },
      { id: 2, reference: 'JOHN 4:24', text: 'God is Spirit, and those who worship Him must worship in spirit and truth.' },
      { id: 3, reference: '1 CORINTHIANS 2:10', text: 'But God has revealed them to us through His Spirit. For the Spirit searches all things, yes, the deep things of God.' },
      { id: 4, reference: 'PSALM 139:7-8', text: 'Where can I go from Your Spirit? Or where can I flee from Your presence? If I ascend into heaven, You are there; If I make my bed in hell, behold, You are there.' },
      { id: 5, reference: '2 CORINTHIANS 3:17', text: 'Now the Lord is the Spirit; and where the Spirit of the Lord is, there is liberty.' },
    ],
    reflectionQuestions: [
      'What does it mean to you personally that God is Spirit and not confined to a physical form?',
      'How does understanding God\'s spiritual nature change the way you view His presence in your life?',
      'What part of your daily routine could be more intentionally focused on connecting with God spiritually?',
    ],
  },
  {
    dayNumber: 2,
    weekNumber: 1,
    sectionName: 'Knowing God Accurately',
    principleName: 'His Character - God Is Omniscient',
    teaching: 'God\'s omniscience means He knows all things - past, present, and future. He knows your thoughts before you speak them. He understands your circumstances completely. This knowledge is not like human knowledge that requires learning and discovery. God\'s knowledge is perfect, complete, and eternal. It is also never surprising to Him - nothing catches Him off guard. This should bring us comfort, knowing that God fully understands every situation we face and has already provided wisdom and grace for our journey.',
    narrativePassage: 'Psalm 139 - David expresses his amazement at God\'s omniscience. God knows when he sits down and when he rises up. God is familiar with all his ways.',
    narrativeReference: 'Psalm 139',
    anchorVerses: [
      { id: 1, reference: 'PSALM 139:1-2', text: 'O Lord, You have searched me and known me. You know my sitting down and my rising up; You understand my thought afar off.' },
      { id: 2, reference: 'ISAIAH 46:9-10', text: 'Remember the former things of old, for I am God, and there is no other; I am God, and there is none like Me, declaring the end from the beginning.' },
      { id: 3, reference: 'PROVERBS 15:3', text: 'The eyes of the Lord are in every place, keeping watch on the evil and the good.' },
      { id: 4, reference: 'JEREMIAH 29:11', text: 'For I know the thoughts that I think toward you, says the Lord, thoughts of peace and not of evil, to give you a future and a hope.' },
      { id: 5, reference: 'HEBREWS 4:13', text: 'And there is no creature hidden from His sight, but all things are naked and open to the eyes of Him to whom we must give account.' },
    ],
    reflectionQuestions: [
      'How does it feel knowing that God completely knows you - including your struggles, failures, and deepest thoughts?',
      'In what area of your life do you struggle most to trust that God knows what is best for you?',
      'How can you intentionally align your thoughts and plans with God\'s perfect knowledge today?',
    ],
  },
  {
    dayNumber: 3,
    weekNumber: 1,
    sectionName: 'Knowing God Accurately',
    principleName: 'His Character - God Is Eternal',
    teaching: 'God is eternal - He has no beginning and no end. He exists outside of time. While we experience time as a linear progression from past to future, God transcends time entirely. He is the same yesterday, today, and forever. His promises and character never change. This eternality means God\'s plans are not reactive or subject to the uncertainties of time. He is stable, dependable, and unchanging.',
    narrativePassage: 'Revelation 1:8 - Jesus declares, "I am the Alpha and the Omega, the Beginning and the End."',
    narrativeReference: 'Revelation 1:8',
    anchorVerses: [
      { id: 1, reference: 'REVELATION 1:8', text: 'I am the Alpha and the Omega, the Beginning and the End, says the Lord, who is and who was and who is to come, the Almighty.' },
      { id: 2, reference: 'PSALM 90:2', text: 'Before the mountains were brought forth, or ever You had formed the earth and the world, even from everlasting to everlasting, You are God.' },
      { id: 3, reference: 'MALACHI 3:6', text: 'For I am the Lord, I do not change; therefore you are not consumed, O sons of Jacob.' },
      { id: 4, reference: 'HEBREWS 13:8', text: 'Jesus Christ is the same yesterday, today, and forever.' },
      { id: 5, reference: '1 TIMOTHY 1:17', text: 'Now to the King eternal, immortal, invisible, to God who alone is wise, be honor and glory forever and ever. Amen.' },
    ],
    reflectionQuestions: [
      'What comfort does God\'s eternality bring to your temporary earthly struggles?',
      'How can understanding that God exists outside of time help you release anxiety about the future?',
      'What area of your life needs to be surrendered to God\'s eternal perspective?',
    ],
  },
]

interface AppNavigatorState {
  versesOpened: boolean[]
  reflectionAnswers: string[]
  reflectionsSubmitted: boolean
  currentVerseDetail?: {
    reference: string
    text: string
  }
}

const routeByScreen: Partial<Record<Screen, string>> = {
  welcome: '/welcome',
  'how-it-works': '/how-it-works',
  shape: '/shape-of-every-day',
  'begin-journey': '/begin-journey',
  home: '/dashboard',
  plan: '/plan',
  journal: '/journal',
  progress: '/progress',
  profile: '/profile',
}

const getDayIndexFromId = (dayId?: string) => {
  if (!dayId) return undefined

  const dayNumber = Number(dayId.replace(/^day-/, ''))
  if (!Number.isFinite(dayNumber) || dayNumber < 1) return undefined

  return dayNumber - 1
}

interface AppNavigatorProps {
  initialScreen?: Screen
  dayId?: string
}

interface StoredStudyProfile {
  name: string
  currentDayIndex: number
  streakCount: number
  longestStreak: number
  lastCompletedDay?: number
  lastActiveDate: string
}

const PROFILE_KEY = 'studyProfile'

const getStoredProfile = (): StoredStudyProfile | null => {
  const rawProfile = localStorage.getItem(PROFILE_KEY)
  if (!rawProfile) return null

  try {
    return JSON.parse(rawProfile) as StoredStudyProfile
  } catch {
    return null
  }
}

export default function AppNavigator({ initialScreen = 'welcome', dayId }: AppNavigatorProps) {
  const router = useRouter()
  const [showSplash, setShowSplash] = useState(false)
  const [currentScreen, setCurrentScreenState] = useState<Screen>(initialScreen)
  const [onboardingComplete, setOnboardingComplete] = useState(false)
  const [currentDayIndex, setCurrentDayIndex] = useState(0)
  const [darkMode, setDarkMode] = useState(false)
  const [streakCount, setStreakCount] = useState(0)
  const [userName, setUserName] = useState('Joshua')
  const [longestStreak, setLongestStreak] = useState(21)
  const [returningProfileName, setReturningProfileName] = useState('')
  const [studyState, setStudyState] = useState<AppNavigatorState>({
    versesOpened: [false, false, false, false, false],
    reflectionAnswers: ['', '', ''],
    reflectionsSubmitted: false,
  })

  useEffect(() => {
    const onboardingDone = localStorage.getItem('onboardingComplete')
    const savedDayIndex = localStorage.getItem('currentDayIndex')
    const savedStreak = localStorage.getItem('streakCount')
    const savedDarkMode = localStorage.getItem('darkMode')
    const savedUserName = localStorage.getItem('userName')
    const savedProfile = getStoredProfile()

    if (savedProfile) {
      setReturningProfileName(savedProfile.name)
    }

    if (onboardingDone) {
      setOnboardingComplete(true)
      if (initialScreen === 'welcome') setCurrentScreenState('home')
    }
    const routeDayIndex = getDayIndexFromId(dayId)
    if (routeDayIndex !== undefined) {
      setCurrentDayIndex(routeDayIndex)
    } else if (savedDayIndex) {
      setCurrentDayIndex(parseInt(savedDayIndex))
    } else if (savedProfile) {
      setCurrentDayIndex(savedProfile.currentDayIndex)
    }
    if (savedStreak) setStreakCount(parseInt(savedStreak))
    else if (savedProfile) setStreakCount(savedProfile.streakCount)
    if (savedProfile?.longestStreak) setLongestStreak(savedProfile.longestStreak)
    if (savedDarkMode) setDarkMode(JSON.parse(savedDarkMode))
    if (savedUserName) setUserName(savedUserName)
    else if (savedProfile) setUserName(savedProfile.name)
  }, [initialScreen, dayId])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', darkMode)
  }, [darkMode])

  useEffect(() => {
    setCurrentScreenState(initialScreen)
  }, [initialScreen, dayId])

  const setCurrentScreen = (screen: Screen, updateUrl = true) => {
    setCurrentScreenState(screen)
    const route = routeByScreen[screen]
    if (updateUrl && route) router.push(route)
  }

  const currentDay = mockData[currentDayIndex % mockData.length]

  const saveStudyProfile = (updates: Partial<StoredStudyProfile> = {}) => {
    const nextProfile: StoredStudyProfile = {
      name: userName,
      currentDayIndex,
      streakCount,
      longestStreak,
      lastActiveDate: new Date().toISOString(),
      ...updates,
    }
    localStorage.setItem(PROFILE_KEY, JSON.stringify(nextProfile))
    setReturningProfileName(nextProfile.name)
  }

  const handleCompleteOnboarding = (name: string) => {
    const savedProfile = getStoredProfile()
    const isReturningUser = savedProfile && savedProfile.name.trim().toLowerCase() === name.trim().toLowerCase()
    const restoredDayIndex = isReturningUser ? savedProfile.currentDayIndex : 0
    const restoredStreak = isReturningUser ? savedProfile.streakCount : 0
    const restoredLongestStreak = isReturningUser ? savedProfile.longestStreak : longestStreak

    localStorage.setItem('onboardingComplete', 'true')
    localStorage.setItem('userName', name)
    localStorage.setItem('currentDayIndex', restoredDayIndex.toString())
    localStorage.setItem('streakCount', restoredStreak.toString())
    setUserName(name)
    setCurrentDayIndex(restoredDayIndex)
    setStreakCount(restoredStreak)
    setLongestStreak(restoredLongestStreak)
    setOnboardingComplete(true)
    saveStudyProfile({
      name,
      currentDayIndex: restoredDayIndex,
      streakCount: restoredStreak,
      longestStreak: restoredLongestStreak,
    })
    setCurrentScreen('home')
  }

  const handleBeginStudy = () => {
    setStudyState({
      versesOpened: [false, false, false, false, false],
      reflectionAnswers: ['', '', ''],
      reflectionsSubmitted: false,
    })
    setCurrentScreen(darkMode ? 'day-study-night' : 'day-study', false)
    router.push(`/study/day-${currentDay.dayNumber}`)
  }

  const handleVerseClick = (verseId: number, verseReference: string, verseText: string) => {
    const newVersesOpened = [...studyState.versesOpened]
    newVersesOpened[verseId - 1] = true
    setStudyState({ ...studyState, versesOpened: newVersesOpened })
    setStudyState((prev) => ({
      ...prev,
      currentVerseDetail: { reference: verseReference, text: verseText },
    }))
    setCurrentScreen('verse-detail')
  }

  const handleReflectionChange = (index: number, value: string) => {
    const newAnswers = [...studyState.reflectionAnswers]
    newAnswers[index] = value
    setStudyState({ ...studyState, reflectionAnswers: newAnswers, reflectionsSubmitted: false })
  }

  const handleSubmitReflections = () => {
    const journalEntry = {
      dayNumber: currentDay.dayNumber,
      principleName: currentDay.principleName,
      answers: studyState.reflectionAnswers,
      submittedAt: new Date().toISOString(),
    }
    const savedEntries = JSON.parse(localStorage.getItem('journalEntries') || '[]')
    const nextEntries = [
      ...savedEntries.filter((entry: { dayNumber: number }) => entry.dayNumber !== currentDay.dayNumber),
      journalEntry,
    ]
    localStorage.setItem('journalEntries', JSON.stringify(nextEntries))
    setStudyState({ ...studyState, reflectionsSubmitted: true })
  }

  const isMarkCompleteEnabled = () => {
    const allVersesOpened = studyState.versesOpened.every((v) => v)
    return allVersesOpened && studyState.reflectionsSubmitted
  }

  const handleMarkComplete = () => {
    if (isMarkCompleteEnabled()) {
      const newStreak = streakCount + 1
      const nextDayIndex = currentDay.dayNumber
      setStreakCount(newStreak)
      if (newStreak > longestStreak) setLongestStreak(newStreak)
      localStorage.setItem('streakCount', newStreak.toString())
      localStorage.setItem('lastCompletedDay', currentDay.dayNumber.toString())
      localStorage.setItem('currentDayIndex', nextDayIndex.toString())
      saveStudyProfile({
        currentDayIndex: nextDayIndex,
        streakCount: newStreak,
        longestStreak: Math.max(longestStreak, newStreak),
        lastCompletedDay: currentDay.dayNumber,
      })
      setCurrentScreen('day-complete', false)
    }
  }

  const handleLogout = () => {
    localStorage.removeItem('onboardingComplete')
    localStorage.removeItem('userName')
    localStorage.removeItem('streakCount')
    localStorage.removeItem('currentDayIndex')
    localStorage.removeItem('lastCompletedDay')
    setOnboardingComplete(false)
    setCurrentDayIndex(0)
    setStreakCount(0)
    setUserName(returningProfileName || 'Joshua')
    setStudyState({
      versesOpened: [false, false, false, false, false],
      reflectionAnswers: ['', '', ''],
      reflectionsSubmitted: false,
    })
    setCurrentScreenState('welcome')
    router.replace('/welcome')
  }

  const handleSeeTomorrow = () => {
    const nextDayIndex = currentDayIndex + 1
    setCurrentDayIndex(nextDayIndex)
    localStorage.setItem('currentDayIndex', nextDayIndex.toString())
    saveStudyProfile({ currentDayIndex: nextDayIndex })
    setCurrentScreen(darkMode ? 'day-study-night' : 'day-study', false)
    router.push(`/study/day-${nextDayIndex + 1}`)
  }

  const handleTabChange = (tab: string) => {
    setCurrentScreen(tab as Screen)
  }

  const toggleDarkMode = () => {
    const nextMode = !darkMode
    setDarkMode(nextMode)
    localStorage.setItem('darkMode', JSON.stringify(nextMode))
  }

  const renderScreen = () => {
    switch (currentScreen) {
      case 'welcome':
        return <WelcomeOnboarding onNext={() => setCurrentScreen('how-it-works')} />
      case 'how-it-works':
        return <HowItWorksScreen onNext={() => setCurrentScreen('shape')} onBack={() => setCurrentScreen('welcome')} />
      case 'shape':
        return <ShapeOfEveryDayScreen onNext={() => setCurrentScreen('begin-journey')} onBack={() => setCurrentScreen('how-it-works')} />
      case 'begin-journey':
        return <BeginJourneyScreen initialName={returningProfileName} onNext={handleCompleteOnboarding} onBack={() => setCurrentScreen('shape')} />
      case 'home':
        return (
          <HomeDashboard
            onNavigateToDay={handleBeginStudy}
            onTabChange={handleTabChange}
            onOpenProfile={() => setCurrentScreen('profile')}
            userName={userName}
            dayNumber={currentDay.dayNumber}
            weekNumber={currentDay.weekNumber}
            sectionName={currentDay.sectionName}
            principleName={currentDay.principleName}
            streakCount={streakCount}
            daysCompleted={currentDayIndex}
          />
        )
      case 'day-study':
        return (
          <DayStudyScreen
            dayNumber={currentDay.dayNumber}
            weekNumber={currentDay.weekNumber}
            sectionName={currentDay.sectionName}
            principleName={currentDay.principleName}
            teaching={currentDay.teaching}
            narrativePassage={currentDay.narrativePassage}
            narrativeReference={currentDay.narrativeReference}
            anchorVerses={currentDay.anchorVerses}
            reflectionQuestions={currentDay.reflectionQuestions}
            versesOpened={studyState.versesOpened}
            reflectionAnswers={studyState.reflectionAnswers}
            reflectionsSubmitted={studyState.reflectionsSubmitted}
            onVerseClick={handleVerseClick}
            onReflectionChange={handleReflectionChange}
            onSubmitReflections={handleSubmitReflections}
            onMarkComplete={handleMarkComplete}
            isMarkCompleteEnabled={isMarkCompleteEnabled()}
            onBack={() => setCurrentScreen('home')}
          />
        )
      case 'day-study-night':
        return <DayStudyNightScreen onBack={() => setCurrentScreen('home')} onComplete={() => setCurrentScreen('day-complete')} />
      case 'verse-detail':
        return (
          <VerseDetailScreen
            verseReference={studyState.currentVerseDetail?.reference || ''}
            verseText={studyState.currentVerseDetail?.text || ''}
            onBack={() => setCurrentScreen(darkMode ? 'day-study-night' : 'day-study')}
          />
        )
      case 'day-complete':
        return (
          <DayCompleteScreen
            dayNumber={currentDay.dayNumber}
            streakCount={streakCount}
            onNext={handleSeeTomorrow}
            onHome={() => {
              const nextDayIndex = currentDay.dayNumber
              setCurrentDayIndex(nextDayIndex)
              localStorage.setItem('currentDayIndex', nextDayIndex.toString())
              saveStudyProfile({ currentDayIndex: nextDayIndex })
              setCurrentScreen('home')
            }}
          />
        )
      case 'day-study-parchment':
        return (
          <DayStudyParchmentScreen
            dayNumber={currentDay.dayNumber}
            weekNumber={Math.ceil(currentDay.dayNumber / 7)}
            sectionName={currentDay.sectionName}
            principleName={currentDay.principleName}
            teaching={currentDay.teaching}
            narrativePassage={currentDay.narrativePassage}
            narrativeReference={currentDay.narrativeReference}
            anchorVerses={currentDay.anchorVerses}
            reflectionQuestions={currentDay.reflectionQuestions}
            versesOpened={studyState.versesOpened}
            reflectionAnswers={studyState.reflectionAnswers}
            reflectionsSubmitted={studyState.reflectionsSubmitted}
            onVerseClick={handleVerseClick}
            onReflectionChange={handleReflectionChange}
            onSubmitReflections={handleSubmitReflections}
            onMarkComplete={handleMarkComplete}
            isMarkCompleteEnabled={isMarkCompleteEnabled()}
            onBack={() => setCurrentScreen('home')}
          />
        )
      case 'plan':
        return (
          <PlanOverviewScreen
            daysComplete={currentDayIndex + 1}
            onSelectDay={(day) => {
              setCurrentDayIndex(day - 1)
              setCurrentScreen('day-study', false)
              router.push(`/study/day-${day}`)
            }}
          />
        )
      case 'journal':
        return <ReflectionJournalScreen entries={[]} />
      case 'progress':
        return <ProgressScreen daysCompleted={currentDayIndex + 1} sectionsCompleted={Math.floor((currentDayIndex + 1) / 91)} versesRead={(currentDayIndex + 1) * 5} longestStreak={longestStreak} currentStreak={streakCount} />
      case 'profile':
        return (
          <ProfileSettingsScreen
            userName={userName}
            memberSince="25 March 2026"
            daysCompleted={currentDayIndex + 1}
            currentStreak={streakCount}
            versesRead={(currentDayIndex + 1) * 5}
            readingMode={darkMode ? 'night' : 'day'}
            onReadingModeChange={(mode) => {
              const nextMode = mode === 'night'
              setDarkMode(nextMode)
              localStorage.setItem('darkMode', JSON.stringify(nextMode))
            }}
            onLogout={handleLogout}
          />
        )
      default:
        return null
    }
  }

  if (showSplash) {
    return <SplashScreen onComplete={() => setShowSplash(false)} />
  }

  const isMainApp = ['home', 'plan', 'journal', 'progress', 'profile'].includes(currentScreen)
  const currentTab = currentScreen as 'home' | 'plan' | 'journal' | 'progress' | 'profile'

  const navItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'plan', label: 'Plan', icon: Calendar },
    { id: 'journal', label: 'Journal', icon: BookOpen },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'profile', label: 'Profile', icon: User },
  ]

  return (
    <div className={`study-app-shell relative min-h-screen bg-gradient-to-br from-[#FDF8F5] to-[#F5EDE6] ${darkMode ? 'dark-mode' : ''}`}>
      {renderScreen()}
      
      {isMainApp && (
        <>
          {/* Dark Mode Toggle Button */}
          <button
            onClick={toggleDarkMode}
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            className="fixed bottom-24 right-4 z-50 w-12 h-12 rounded-full bg-white/90 backdrop-blur-xl border border-[#D4A574]/20 shadow-lg flex items-center justify-center hover:scale-105 transition-all duration-300"
          >
            {darkMode ? (
              <Sun className="w-4 h-4 text-[#FFB703]" />
            ) : (
              <Moon className="w-4 h-4 text-[#D4A574]" />
            )}
          </button>

          {/* Premium Bottom Navigation */}
          <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-xl border-t border-[#D4A574]/20 pt-2 pb-5 z-40">
            <div className="flex justify-around items-center max-w-lg mx-auto">
              {navItems.map((item) => {
                const IconComponent = item.icon
                const isActive = currentTab === item.id
                
                return (
                  <button
                    key={item.id}
                    onClick={() => setCurrentScreen(item.id as Screen)}
                    className={`group flex flex-col items-center gap-1 transition-all duration-300 relative ${
                      isActive ? 'text-[#FFB703]' : 'text-[#A99285] hover:text-[#D4A574]'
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
                      {item.label}
                    </span>
                  </button>
                )
              })}
            </div>
          </nav>
        </>
      )}
    </div>
  )
}
