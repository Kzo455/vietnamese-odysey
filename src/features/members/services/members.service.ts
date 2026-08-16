import connectDB from '@/lib/db/mongoose'
import Member from '@/lib/db/models/Member.model'

export async function getAllMembers() {
  await connectDB()
  return Member.find({}).lean()
}

export async function updateMemberName(id: string, name: string) {
  await connectDB()
  const initial = name.slice(0, 1).toUpperCase()
  return Member.findByIdAndUpdate(id, { name, initial }, { new: true }).lean()
}
