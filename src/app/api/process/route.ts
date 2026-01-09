import { NextRequest, NextResponse } from 'next/server'
import sharp from 'sharp'
import { writeFile, mkdir } from 'fs/promises'
import path from 'path'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const file = formData.get('file') as File
    const options = JSON.parse(formData.get('options') as string || '{}')

    if (!file) {
      return NextResponse.json({ error: 'No file provided' }, { status: 400 })
    }

    // Convert file to buffer
    const buffer = Buffer.from(await file.arrayBuffer())
    
    // Process image with Sharp (optimized)
    let processedImage = sharp(buffer, {
      failOnError: false,
      limitInputPixels: false
    })

    // Get original metadata for optimization
    const metadata = await processedImage.metadata()
    
    // Apply resizing if dimensions are provided
    if (options.width || options.height) {
      processedImage = processedImage.resize(options.width, options.height, {
        fit: options.fit || 'cover',
        position: 'center',
        withoutEnlargement: true
      })
    }

    // Apply format and quality with optimizations
    let outputBuffer: Buffer
    const quality = Math.min(Math.max(options.quality || 80, 10), 100)
    
    switch (options.format) {
      case 'jpeg':
        outputBuffer = await processedImage
          .jpeg({ 
            quality,
            mozjpeg: true,
            progressive: true
          })
          .toBuffer()
        break
      case 'png':
        outputBuffer = await processedImage
          .png({ 
            quality,
            compressionLevel: 9,
            adaptiveFiltering: true
          })
          .toBuffer()
        break
      case 'webp':
        outputBuffer = await processedImage
          .webp({ 
            quality,
            effort: 6,
            smartSubsample: true
          })
          .toBuffer()
        break
      case 'avif':
        outputBuffer = await processedImage
          .avif({ 
            quality: Math.max(quality - 10, 10),
            effort: 4
          })
          .toBuffer()
        break
      default:
        outputBuffer = await processedImage
          .webp({ quality, effort: 6 })
          .toBuffer()
    }

    // Calculate compression stats
    const originalSize = buffer.length
    const compressedSize = outputBuffer.length
    const compressionRatio = Math.round((1 - compressedSize / originalSize) * 100)

    // Return processed image with stats
    return new NextResponse(outputBuffer, {
      headers: {
        'Content-Type': `image/${options.format || 'webp'}`,
        'Content-Disposition': `attachment; filename="optimized-${file.name}"`,
        'X-Original-Size': originalSize.toString(),
        'X-Compressed-Size': compressedSize.toString(),
        'X-Compression-Ratio': compressionRatio.toString()
      }
    })

  } catch (error) {
    console.error('Image processing error:', error)
    return NextResponse.json({ 
      error: 'Failed to process image',
      details: error instanceof Error ? error.message : 'Unknown error'
    }, { status: 500 })
  }
}