import type { Metadata } from 'next'
import AppNavigator from '@/components/app-navigator'

export const metadata: Metadata = {
  title: 'Progress | The Path of Transformation',
  description: 'Track Bible study completion, streaks, verses read, and growth milestones.',
}

export default function ProgressPage() {
  return <AppNavigator initialScreen="progress" />
}
