import { NextRequest, NextResponse } from 'next/server';
import { processImage } from '@/lib/image-processor';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const files = formData.getAll('files') as File[];
    const options = JSON.parse(formData.get('options') as string || '{}');

    if (!files.length) {
      return NextResponse.json({ error: 'No files provided' }, { status: 400 });
    }

    const results = await Promise.all(
      files.map(async (file, index) => {
        try {
          const buffer = Buffer.from(await file.arrayBuffer());
          const processed = await processImage(buffer, options);
          return {
            index,
            success: true,
            filename: file.name,
            data: processed.toString('base64'),
          };
        } catch (error) {
          return {
            index,
            success: false,
            filename: file.name,
            error: 'Processing failed',
          };
        }
      })
    );

    return NextResponse.json({ results });
  } catch (error) {
    return NextResponse.json({ error: 'Batch processing failed' }, { status: 500 });
  }
}