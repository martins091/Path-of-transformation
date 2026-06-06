import type { Metadata } from 'next'
import AppNavigator from '@/components/app-navigator'

export const metadata: Metadata = {
  title: 'Journal | The Path of Transformation',
  description: 'Review your Bible study reflections and spiritual growth notes.',
}

export default function JournalPage() {
  return <AppNavigator initialScreen="journal" />
}
