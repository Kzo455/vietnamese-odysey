import { NextRequest, NextResponse } from 'next/server'
import { getAllTrips, createTrip } from '@/features/trips/services/trips.service'
import { CreateTripSchema } from '@/lib/validations/trip.schema'

export async function GET() {
  try {
    const trips = await getAllTrips()
    return NextResponse.json({ data: trips })
  } catch {
    return NextResponse.json({ error: 'Không thể tải danh sách chuyến đi' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = CreateTripSchema.safeParse(body)

    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
    }

    const trip = await createTrip(parsed.data)
    return NextResponse.json({ data: trip }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Không thể tạo chuyến đi' }, { status: 500 })
  }
}
