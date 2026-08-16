import mongoose, { Schema, Document, Model } from 'mongoose'

export interface IMember extends Document {
  name: string
  initial: string // Chữ cái đầu để hiển thị avatar
  color: string  // Màu avatar (hex)
  createdAt: Date
  updatedAt: Date
}

const MemberSchema = new Schema<IMember>(
  {
    name: { type: String, required: true, trim: true },
    initial: { type: String, required: true, maxlength: 2 },
    color: { type: String, required: true, default: '#6366f1' },
  },
  { timestamps: true }
)

const Member: Model<IMember> =
  mongoose.models.Member ?? mongoose.model<IMember>('Member', MemberSchema)

export default Member
