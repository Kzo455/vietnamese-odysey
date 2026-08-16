import { NextRequest, NextResponse } from 'next/server'
import { getTripById, updateTrip, deleteTrip } from '@/features/trips/services/trips.service'
import { UpdateTripSchema } from '@/lib/validations/trip.schema'

export async function GET(_: NextRequest, { params }: { params: Promise<{ tripId: string }> }) {
  const { tripId } = await params
  try {
    const trip = await getTripById(tripId)
    if (!trip) return NextResponse.json({ error: 'Không tìm thấy chuyến đi' }, { status: 404 })
    return NextResponse.json({ data: trip })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ tripId: string }> }) {
  const { tripId } = await params
  try {
    const body = await req.json()
    const parsed = UpdateTripSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
    }
    const trip = await updateTrip(tripId, parsed.data)
    return NextResponse.json({ data: trip })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}

export async function DELETE(_: NextRequest, { params }: { params: Promise<{ tripId: string }> }) {
  const { tripId } = await params
  try {
    await deleteTrip(tripId)
    return NextResponse.json({ success: true })
  } catch {
    return NextResponse.json({ error: 'Server error' }, { status: 500 })
  }
}
