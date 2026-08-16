import { z } from 'zod'

export const CreateQuoteSchema = z.object({
  text: z.string().min(1, 'Câu nói không được trống'),
  authorId: z.string().min(1, 'Phải chọn người nói'),
  tripId: z.string().min(1, 'Phải chọn chuyến đi'),
})

export type CreateQuoteInput = z.infer<typeof CreateQuoteSchema>
