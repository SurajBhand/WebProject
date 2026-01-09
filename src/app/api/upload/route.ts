import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const files = formData.getAll('files') as File[]
    
    if (!files || files.length === 0) {
      return NextResponse.json(
        { error: 'No files provided' },
        { status: 400 }
      )
    }

    // Validate file types
    const validTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/heic']
    const invalidFiles = files.filter(file => !validTypes.includes(file.type))
    
    if (invalidFiles.length > 0) {
      return NextResponse.json(
        { error: 'Invalid file types detected' },
        { status: 400 }
      )
    }

    // Process files (simplified - in production you'd save to storage)
    const processedFiles = await Promise.all(
      files.map(async (file, index) => {
        const buffer = await file.arrayBuffer()
        const base64 = Buffer.from(buffer).toString('base64')
        
        return {
          id: index,
          name: file.name,
          size: file.size,
          type: file.type,
          url: `data:${file.type};base64,${base64}`,
          uploadedAt: new Date().toISOString()
        }
      })
    )

    return NextResponse.json({
      success: true,
      files: processedFiles,
      message: `Successfully uploaded ${files.length} file${files.length > 1 ? 's' : ''}`
    })

  } catch (error) {
    console.error('Upload error:', error)
    return NextResponse.json(
      { error: 'Failed to upload files' },
      { status: 500 }
    )
  }
}