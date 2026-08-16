export interface MapMarker {
  tripId: string
  stampNumber: number
  coordinates: { lat: number; lng: number }
  title: string
  location: string
}

export type MapMode = 'view' | 'add'
