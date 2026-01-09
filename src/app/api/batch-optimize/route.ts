import { NextRequest, NextResponse } from 'next/server'
import sharp from 'sharp'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const files = formData.getAll('files') as File[]
    const options = JSON.parse(formData.get('options') as string || '{}')

    if (!files || files.length === 0) {
      return NextResponse.json({ error: 'No files provided' }, { status: 400 })
    }

    // Process images in parallel with concurrency limit
    const concurrencyLimit = 3
    const results = []
    
    for (let i = 0; i < files.length; i += concurrencyLimit) {
      const batch = files.slice(i, i + concurrencyLimit)
      const batchResults = await Promise.all(
        batch.map(async (file, index) => {
          try {
            const buffer = Buffer.from(await file.arrayBuffer())
            
            let processedImage = sharp(buffer, {
              failOnError: false,
              limitInputPixels: false
            })

            // Apply resizing if dimensions are provided
            if (options.width || options.height) {
              processedImage = processedImage.resize(options.width, options.height, {
                fit: options.fit || 'cover',
                position: 'center',
                withoutEnlargement: true
              })
            }

            // Apply format and quality
            const quality = Math.min(Math.max(options.quality || 80, 10), 100)
            let outputBuffer: Buffer

            switch (options.format) {
              case 'jpeg':
                outputBuffer = await processedImage
                  .jpeg({ quality, mozjpeg: true, progressive: true })
                  .toBuffer()
                break
              case 'png':
                outputBuffer = await processedImage
                  .png({ quality, compressionLevel: 9 })
                  .toBuffer()
                break
              case 'webp':
                outputBuffer = await processedImage
                  .webp({ quality, effort: 6 })
                  .toBuffer()
                break
              case 'avif':
                outputBuffer = await processedImage
                  .avif({ quality: Math.max(quality - 10, 10), effort: 4 })
                  .toBuffer()
                break
              default:
                outputBuffer = await processedImage
                  .webp({ quality, effort: 6 })
                  .toBuffer()
            }

            const originalSize = buffer.length
            const compressedSize = outputBuffer.length
            const compressionRatio = Math.round((1 - compressedSize / originalSize) * 100)

            return {
              success: true,
              filename: file.name,
              originalSize,
              compressedSize,
              compressionRatio,
              data: outputBuffer.toString('base64'),
              format: options.format || 'webp'
            }
          } catch (error) {
            return {
              success: false,
              filename: file.name,
              error: error instanceof Error ? error.message : 'Processing failed'
            }
          }
        })
      )
      results.push(...batchResults)
    }

    const successful = results.filter(r => r.success)
    const failed = results.filter(r => !r.success)

    return NextResponse.json({
      success: true,
      processed: successful.length,
      failed: failed.length,
      results: successful,
      errors: failed,
      totalSavings: successful.reduce((acc, r) => acc + (r.originalSize - r.compressedSize), 0)
    })

  } catch (error) {
    console.error('Batch processing error:', error)
    return NextResponse.json({ 
      error: 'Failed to process images',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}