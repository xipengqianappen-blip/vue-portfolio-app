export interface Project {
  id: number
  title: string
  description: string
  tags: string[]
  image: string
  link: string
  featured: boolean
}

export interface Stat {
  label: string
  value: string
  suffix?: string
  icon: string
}

export interface NavItem {
  name: string
  path: string
  icon: string
}

export interface Skill {
  name: string
  level: number
  color: string
  icon: string
}

export interface TimelineItem {
  year: string
  title: string
  description: string
  type: 'work' | 'education' | 'achievement'
}
