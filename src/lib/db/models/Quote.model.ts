import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IQuote extends Document {
  text: string
  author: mongoose.Types.ObjectId // ref: Member
  trip: mongoose.Types.ObjectId   // ref: Trip
  createdAt: Date
  updatedAt: Date
}

const QuoteSchema = new Schema<IQuote>(
  {
    text: { type: String, required: true, trim: true },
    author: { type: Schema.Types.ObjectId, ref: 'Member', required: true },
    trip: { type: Schema.Types.ObjectId, ref: 'Trip', required: true },
  },
  { timestamps: true }
)

const Quote: Model<IQuote> =
  mongoose.models.Quote ?? mongoose.model<IQuote>('Quote', QuoteSchema)

export default Quote
