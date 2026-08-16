import { NextRequest, NextResponse } from 'next/server'
import { getAllQuotes, createQuote } from '@/features/quotes/services/quotes.service'
import { CreateQuoteSchema } from '@/lib/validations/quote.schema'

export async function GET() {
  try {
    const quotes = await getAllQuotes()
    return NextResponse.json({ data: quotes })
  } catch {
    return NextResponse.json({ error: 'Không thể tải câu nói' }, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    const parsed = CreateQuoteSchema.safeParse(body)
    if (!parsed.success) {
      return NextResponse.json({ error: parsed.error.flatten() }, { status: 400 })
    }
    const quote = await createQuote(parsed.data)
    return NextResponse.json({ data: quote }, { status: 201 })
  } catch {
    return NextResponse.json({ error: 'Không thể lưu câu nói' }, { status: 500 })
  }
}
