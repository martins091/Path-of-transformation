import type { Metadata } from 'next'
import AppNavigator from '@/components/app-navigator'

interface StudyDayPageProps {
  params: Promise<{
    dayId: string
  }>
}

export async function generateMetadata({ params }: StudyDayPageProps): Promise<Metadata> {
  const { dayId } = await params
  const formattedDay = dayId
    .replace(/-/g, ' ')
    .replace(/\b\w/g, (letter) => letter.toUpperCase())

  return {
    title: `${formattedDay} Study | The Path of Transformation`,
    description: 'Read the teaching, Scripture passages, anchor verses, and reflection prompts for this Bible study day.',
  }
}

export default async function StudyDayPage({ params }: StudyDayPageProps) {
  const { dayId } = await params

  return <AppNavigator initialScreen="day-study" dayId={dayId} />
}
