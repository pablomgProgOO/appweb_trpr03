export interface Bug {
  id: number
  user_id: string
  title: string
  type: string
  platform: string
  description: string
  priority: 'bas' | 'moyen' | 'haut'
  status: 'open' | 'resolved' | 'closed'
  isBlocking: boolean
  visibility: 'public' | 'private'
  screenshotUrl?: string
  reporter: string
  createdAt: string
}

export interface Tester {
  id: number
  name: string
  email: string
}
