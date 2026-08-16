import { NextRequest, NextResponse } from 'next/server'
import { uploadPhoto } from '@/features/gallery/services/cloudinary.service'

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData()
    const file = formData.get('file') as File | null
    const tripId = formData.get('tripId') as string | null

    if (!file || !tripId) {
      return NextResponse.json({ error: 'Thiếu file hoặc tripId' }, { status: 400 })
    }

    // Chuyển File → base64 để upload Cloudinary
    const buffer = await file.arrayBuffer()
    const base64 = `data:${file.type};base64,${Buffer.from(buffer).toString('base64')}`

    const result = await uploadPhoto(base64, tripId)
    return NextResponse.json({ data: result }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Upload thất bại' }, { status: 500 })
  }
}
