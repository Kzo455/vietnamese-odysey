export interface DayLog {
  _id: string
  date: string
  note: string
  photos: string[]
}

export interface Trip {
  _id: string
  title: string
  location: string
  startDate: string
  endDate: string
  coordinates: { lat: number; lng: number }
  stampNumber: number
  members: string[] // Member IDs
  dayLogs: DayLog[]
  coverPhoto?: string
  createdAt: string
  updatedAt: string
}
