import type { Trip } from '@/features/trips/types'
import type { Quote } from '@/features/quotes/types'

export interface AppStats {
  totalTrips: number
  totalLocations: number
  totalDaysTogether: number
  totalQuotes: number
}

/**
 * Tính số ngày giữa 2 mốc thời gian (inclusive)
 */
export function getDaysBetween(start: string, end: string): number {
  const msPerDay = 1000 * 60 * 60 * 24
  const diff = new Date(end).getTime() - new Date(start).getTime()
  return Math.max(1, Math.ceil(diff / msPerDay) + 1)
}

/**
 * Tổng hợp thống kê từ danh sách trips và quotes
 */
export function calculateStats(trips: Trip[], quotes: Quote[]): AppStats {
  const uniqueLocations = new Set(trips.map((t) => t.location.toLowerCase().trim()))
  const totalDaysTogether = trips.reduce(
    (sum, t) => sum + getDaysBetween(t.startDate, t.endDate),
    0
  )

  return {
    totalTrips: trips.length,
    totalLocations: uniqueLocations.size,
    totalDaysTogether,
    totalQuotes: quotes.length,
  }
}
