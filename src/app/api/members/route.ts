import { NextResponse } from 'next/server'
import { getAllMembers } from '@/features/members/services/members.service'

export async function GET() {
  try {
    const members = await getAllMembers()
    return NextResponse.json({ data: members })
  } catch {
    return NextResponse.json({ error: 'Không thể tải danh sách thành viên' }, { status: 500 })
  }
}
