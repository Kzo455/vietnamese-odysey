import { z } from 'zod'

export const DayLogSchema = z.object({
  date: z.coerce.date(),
  note: z.string().optional().default(''),
  photos: z.array(z.string().url()).optional().default([]),
})

export const CreateTripSchema = z.object({
  title: z.string().min(1, 'Tên chuyến đi không được trống'),
  location: z.string().min(1, 'Địa danh không được trống'),
  startDate: z.coerce.date(),
  endDate: z.coerce.date(),
  coordinates: z.object({
    lat: z.number().min(-90).max(90),
    lng: z.number().min(-180).max(180),
  }),
  members: z.array(z.string()).min(1, 'Phải có ít nhất 1 thành viên'),
  coverPhoto: z.string().url().optional(),
})

export const UpdateTripSchema = CreateTripSchema.partial()

export type CreateTripInput = z.infer<typeof CreateTripSchema>
export type UpdateTripInput = z.infer<typeof UpdateTripSchema>
