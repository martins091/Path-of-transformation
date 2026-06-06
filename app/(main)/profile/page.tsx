import type { Metadata } from 'next'
import AppNavigator from '@/components/app-navigator'

export const metadata: Metadata = {
  title: 'Profile | The Path of Transformation',
  description: 'Manage your Bible study profile and personal journey settings.',
}

export default function ProfilePage() {
  return <AppNavigator initialScreen="profile" />
}
