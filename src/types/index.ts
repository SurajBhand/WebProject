export interface ImagePreset {
  name: string
  platform: 'whatsapp' | 'instagram' | 'linkedin'
  type: 'dp' | 'status' | 'post' | 'story'
  width: number
  height: number
  quality: number
  format: 'jpeg' | 'png' | 'webp'
}

export interface ProcessingOptions {
  preset: ImagePreset
  removeExif: boolean
  quality?: number
}

export interface ProcessedImage {
  buffer: Buffer
  originalSize: number
  compressedSize: number
  format: string
  width: number
  height: number
}