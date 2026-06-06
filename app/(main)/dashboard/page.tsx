import type { Metadata } from 'next'
import AppNavigator from '@/components/app-navigator'

export const metadata: Metadata = {
  title: 'Dashboard | The Path of Transformation',
  description: 'Continue your daily Bible study and track your spiritual growth.',
}

export default function DashboardPage() {
  return <AppNavigator initialScreen="home" />
}
