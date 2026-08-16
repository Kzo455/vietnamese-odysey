export interface GalleryPhoto {
  url: string
  publicId: string
  tripId: string
  tripTitle: string
  width: number
  height: number
}

export interface MosaicCell {
  photo: GalleryPhoto
  gridColumn: string
  gridRow: string
}
