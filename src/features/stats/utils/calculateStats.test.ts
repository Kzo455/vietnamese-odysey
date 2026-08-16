import { describe, it, expect } from 'vitest'
import { getDaysBetween, calculateStats } from './calculateStats'
import type { Trip } from '@/features/trips/types'
import type { Quote } from '@/features/quotes/types'

describe('getDaysBetween', () => {
  it('trả về 1 cho cùng ngày', () => {
    expect(getDaysBetween('2024-01-01', '2024-01-01')).toBe(1)
  })

  it('tính đúng số ngày giữa 2 mốc', () => {
    expect(getDaysBetween('2024-01-01', '2024-01-05')).toBe(5)
  })
})

describe('calculateStats', () => {
  const mockTrips: Trip[] = [
    {
      _id: '1',
      title: 'Đà Nẵng',
      location: 'Đà Nẵng',
      startDate: '2024-03-01',
      endDate: '2024-03-03',
      coordinates: { lat: 16.05, lng: 108.2 },
      stampNumber: 1,
      members: [],
      dayLogs: [],
      createdAt: '',
      updatedAt: '',
    },
    {
      _id: '2',
      title: 'Hội An',
      location: 'Hội An',
      startDate: '2024-05-10',
      endDate: '2024-05-12',
      coordinates: { lat: 15.88, lng: 108.33 },
      stampNumber: 2,
      members: [],
      dayLogs: [],
      createdAt: '',
      updatedAt: '',
    },
  ]

  const mockQuotes: Quote[] = [
    {
      _id: 'q1',
      text: 'Đi thôi!',
      author: { _id: 'm1', name: 'Nam', initial: 'N', color: '#6366f1' },
      trip: { _id: '1', title: 'Đà Nẵng', location: 'Đà Nẵng' },
      createdAt: '',
    },
  ]

  it('đếm đúng số chuyến đi', () => {
    expect(calculateStats(mockTrips, mockQuotes).totalTrips).toBe(2)
  })

  it('đếm đúng số địa danh unique', () => {
    expect(calculateStats(mockTrips, mockQuotes).totalLocations).toBe(2)
  })

  it('tính tổng số ngày bên nhau', () => {
    // Đà Nẵng: 3 ngày, Hội An: 3 ngày → 6
    expect(calculateStats(mockTrips, mockQuotes).totalDaysTogether).toBe(6)
  })

  it('đếm đúng số câu nói', () => {
    expect(calculateStats(mockTrips, mockQuotes).totalQuotes).toBe(1)
  })
})
