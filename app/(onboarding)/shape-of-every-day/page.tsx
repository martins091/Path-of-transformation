import type { Metadata } from 'next'
import AppNavigator from '@/components/app-navigator'

export const metadata: Metadata = {
  title: 'Shape of Every Day | The Path of Transformation',
  description: 'See the daily Bible study structure for teaching, Scripture, reflection, and prayer.',
}

export default function ShapeOfEveryDayPage() {
  return <AppNavigator initialScreen="shape" />
}
