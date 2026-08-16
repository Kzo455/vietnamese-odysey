import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IDayLog {
  date: Date
  note: string
  photos: string[] // Cloudinary URLs
}

export interface ITrip extends Document {
  title: string
  location: string
  startDate: Date
  endDate: Date
  coordinates: { lat: number; lng: number }
  stampNumber: number
  members: mongoose.Types.ObjectId[]
  dayLogs: IDayLog[]
  coverPhoto?: string
  createdAt: Date
  updatedAt: Date
}

const DayLogSchema = new Schema<IDayLog>({
  date: { type: Date, required: true },
  note: { type: String, default: '' },
  photos: [{ type: String }],
})

const TripSchema = new Schema<ITrip>(
  {
    title: { type: String, required: true, trim: true },
    location: { type: String, required: true },
    startDate: { type: Date, required: true },
    endDate: { type: Date, required: true },
    coordinates: {
      lat: { type: Number, required: true },
      lng: { type: Number, required: true },
    },
    stampNumber: { type: Number, required: true, unique: true },
    members: [{ type: Schema.Types.ObjectId, ref: 'Member' }],
    dayLogs: [DayLogSchema],
    coverPhoto: { type: String },
  },
  { timestamps: true }
)

const Trip: Model<ITrip> =
  mongoose.models.Trip ?? mongoose.model<ITrip>('Trip', TripSchema)

export default Trip
