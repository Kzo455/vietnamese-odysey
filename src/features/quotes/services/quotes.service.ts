import connectDB from '@/lib/db/mongoose'
import Quote from '@/lib/db/models/Quote.model'
import type { CreateQuoteInput } from '@/lib/validations/quote.schema'

export async function getAllQuotes() {
  await connectDB()
  return Quote.find({}).populate('author').populate('trip', 'title location').sort({ createdAt: -1 }).lean()
}

export async function getQuotesByTrip(tripId: string) {
  await connectDB()
  return Quote.find({ trip: tripId }).populate('author').lean()
}

export async function createQuote(data: CreateQuoteInput) {
  await connectDB()
  return Quote.create({ text: data.text, author: data.authorId, trip: data.tripId })
}

export async function deleteQuote(id: string): Promise<void> {
  await connectDB()
  await Quote.findByIdAndDelete(id)
}
