import cloudinary from '@/lib/cloudinary'

export interface UploadResult {
  url: string
  publicId: string
  width: number
  height: number
}

/**
 * Upload ảnh lên Cloudinary vào folder "vietnamese-odyssey"
 * @param file - Buffer hoặc base64 string
 * @param tripId - Để tổ chức ảnh theo chuyến đi
 */
export async function uploadPhoto(file: string, tripId: string): Promise<UploadResult> {
  const result = await cloudinary.uploader.upload(file, {
    folder: `vietnamese-odyssey/${tripId}`,
    resource_type: 'image',
  })

  return {
    url: result.secure_url,
    publicId: result.public_id,
    width: result.width,
    height: result.height,
  }
}

export async function deletePhoto(publicId: string): Promise<void> {
  await cloudinary.uploader.destroy(publicId)
}
