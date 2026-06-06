import type { Metadata } from 'next'
import AppNavigator from '@/components/app-navigator'

export const metadata: Metadata = {
  title: 'Begin Journey | The Path of Transformation',
  description: 'Set up your personal Bible study journey and begin daily transformation.',
}

export default function BeginJourneyPage() {
  return <AppNavigator initialScreen="begin-journey" />
}
