import connectDB from '@/lib/db/mongoose'
import Trip, { ITrip } from '@/lib/db/models/Trip.model'
import type { CreateTripInput, UpdateTripInput } from '@/lib/validations/trip.schema'

export async function getAllTrips(): Promise<ITrip[]> {
  await connectDB()
  return Trip.find({}).sort({ stampNumber: 1 }).lean()
}

export async function getTripById(id: string): Promise<ITrip | null> {
  await connectDB()
  return Trip.findById(id).populate('members').lean()
}

export async function createTrip(data: CreateTripInput): Promise<ITrip> {
  await connectDB()
  const count = await Trip.countDocuments()
  return Trip.create({ ...data, stampNumber: count + 1 })
}

export async function updateTrip(id: string, data: UpdateTripInput): Promise<ITrip | null> {
  await connectDB()
  return Trip.findByIdAndUpdate(id, data, { new: true }).lean()
}

export async function deleteTrip(id: string): Promise<void> {
  await connectDB()
  await Trip.findByIdAndDelete(id)
}
