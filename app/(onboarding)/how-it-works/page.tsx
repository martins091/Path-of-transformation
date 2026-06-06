import type { Metadata } from 'next'
import AppNavigator from '@/components/app-navigator'

export const metadata: Metadata = {
  title: 'How It Works | The Path of Transformation',
  description: 'Learn the rhythm of daily Bible teaching, anchor verses, and guided reflection.',
}

export default function HowItWorksPage() {
  return <AppNavigator initialScreen="how-it-works" />
}
