import type { Metadata } from 'next'
import AppNavigator from '@/components/app-navigator'

export const metadata: Metadata = {
  title: 'Welcome | The Path of Transformation',
  description: 'Begin a sacred Bible study journey through Scripture and reflection.',
}

export default function WelcomePage() {
  return <AppNavigator initialScreen="welcome" />
}
