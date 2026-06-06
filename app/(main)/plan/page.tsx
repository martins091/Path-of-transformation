import type { Metadata } from 'next'
import AppNavigator from '@/components/app-navigator'

export const metadata: Metadata = {
  title: 'Study Plan | The Path of Transformation',
  description: 'Explore the full Bible study plan and choose a day to study.',
}

export default function PlanPage() {
  return <AppNavigator initialScreen="plan" />
}
