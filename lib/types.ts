export type UserRole = 'student' | 'admin'

export interface NavItem {
  label: string
  href: string
  icon: string
  activeIcon?: string
}

export interface Course {
  id: string
  title: string
  category: string
  level: string
  instructor: string
  instructorImage: string
  thumbnailUrl: string
  progress?: number
  totalLessons: number
  completedLessons: number
  status?: 'active' | 'new'
}

export interface SparkBar {
  height: string
  color?: string
}

export interface MetricCardData {
  icon: string
  iconBg: string
  iconColor: string
  badgeText: string
  badgeStyle: string
  label: string
  value: string
  sparkBars: SparkBar[]
  showTrendIcon?: boolean
}
