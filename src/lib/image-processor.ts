import sharp from 'sharp';
import { promises as fs } from 'fs';
import path from 'path';

export interface ProcessOptions {
  quality?: number;
  format?: 'jpeg' | 'png' | 'webp' | 'avif';
  width?: number;
  height?: number;
  fit?: 'cover' | 'contain' | 'fill' | 'inside' | 'outside';
  platform?: string;
  filters?: ImageFilter[];
  watermark?: WatermarkOptions;
}

export interface ImageFilter {
  type: 'blur' | 'sharpen' | 'grayscale' | 'sepia' | 'negative' | 'brightness' | 'contrast' | 'saturation';
  value?: number;
}

export interface WatermarkOptions {
  text?: string;
  image?: string;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
  opacity?: number;
}

const PLATFORM_SIZES = {
  INSTAGRAM_POST: { width: 1080, height: 1080 },
  INSTAGRAM_STORY: { width: 1080, height: 1920 },
  FACEBOOK_POST: { width: 1200, height: 630 },
  TWITTER_POST: { width: 1200, height: 675 },
  LINKEDIN_POST: { width: 1200, height: 627 },
  YOUTUBE_THUMBNAIL: { width: 1280, height: 720 },
  WEB_STANDARD: { width: 1920, height: 1080 },
};

export class ImageProcessor {
  private uploadDir: string;

  constructor(uploadDir = './public/uploads') {
    this.uploadDir = uploadDir;
  }

  async processImage(inputPath: string, options: ProcessOptions): Promise<{ path: string; size: number; metadata: any }> {
    const image = sharp(inputPath);
    const metadata = await image.metadata();

    // Apply platform-specific sizing
    if (options.platform && PLATFORM_SIZES[options.platform as keyof typeof PLATFORM_SIZES]) {
      const size = PLATFORM_SIZES[options.platform as keyof typeof PLATFORM_SIZES];
      options.width = size.width;
      options.height = size.height;
      options.fit = 'cover';
    }

    // Resize
    if (options.width || options.height) {
      image.resize(options.width, options.height, { fit: options.fit || 'cover' });
    }

    // Apply filters
    if (options.filters) {
      for (const filter of options.filters) {
        await this.applyFilter(image, filter);
      }
    }

    // Apply watermark
    if (options.watermark) {
      await this.applyWatermark(image, options.watermark, metadata);
    }

    // Format and quality
    const format = options.format || 'webp';
    const quality = options.quality || 80;

    switch (format) {
      case 'jpeg':
        image.jpeg({ quality, mozjpeg: true });
        break;
      case 'png':
        image.png({ quality, compressionLevel: 9 });
        break;
      case 'webp':
        image.webp({ quality });
        break;
      case 'avif':
        image.avif({ quality });
        break;
    }

    const outputPath = inputPath.replace(/\.[^.]+$/, `.optimized.${format}`);
    await image.toFile(outputPath);

    const stats = await fs.stat(outputPath);
    const newMetadata = await sharp(outputPath).metadata();

    return {
      path: outputPath,
      size: stats.size,
      metadata: newMetadata,
    };
  }

  private async applyFilter(image: sharp.Sharp, filter: ImageFilter): Promise<void> {
    switch (filter.type) {
      case 'blur':
        image.blur(filter.value || 5);
        break;
      case 'sharpen':
        image.sharpen(filter.value || 1);
        break;
      case 'grayscale':
        image.grayscale();
        break;
      case 'sepia':
        image.tint({ r: 112, g: 66, b: 20 });
        break;
      case 'negative':
        image.negate();
        break;
      case 'brightness':
        image.modulate({ brightness: filter.value || 1 });
        break;
      case 'contrast':
        image.linear(filter.value || 1, 0);
        break;
      case 'saturation':
        image.modulate({ saturation: filter.value || 1 });
        break;
    }
  }

  private async applyWatermark(image: sharp.Sharp, watermark: WatermarkOptions, metadata: any): Promise<void> {
    if (watermark.text) {
      const svg = this.createTextWatermark(watermark.text, metadata.width, metadata.height, watermark.position, watermark.opacity);
      image.composite([{ input: Buffer.from(svg), gravity: this.getGravity(watermark.position) }]);
    }
  }

  private createTextWatermark(text: string, width: number, height: number, position?: string, opacity = 0.5): string {
    return `
      <svg width="${width}" height="${height}">
        <text x="50%" y="95%" font-family="Arial" font-size="24" fill="white" opacity="${opacity}" text-anchor="middle">
          ${text}
        </text>
      </svg>
    `;
  }

  private getGravity(position?: string): string {
    const gravityMap: Record<string, string> = {
      'top-left': 'northwest',
      'top-right': 'northeast',
      'bottom-left': 'southwest',
      'bottom-right': 'southeast',
      'center': 'center',
    };
    return gravityMap[position || 'bottom-right'] || 'southeast';
  }

  async batchProcess(files: string[], options: ProcessOptions): Promise<Array<{ path: string; size: number }>> {
    return Promise.all(files.map(file => this.processImage(file, options)));
  }

  async createThumbnail(inputPath: string, size = 200): Promise<string> {
    const outputPath = inputPath.replace(/\.[^.]+$/, `.thumb.webp`);
    await sharp(inputPath).resize(size, size, { fit: 'cover' }).webp({ quality: 70 }).toFile(outputPath);
    return outputPath;
  }

  async getMetadata(inputPath: string) {
    return sharp(inputPath).metadata();
  }

  async compressImage(inputPath: string, targetSizeKB: number): Promise<string> {
    let quality = 80;
    let outputPath = inputPath.replace(/\.[^.]+$/, `.compressed.webp`);
    
    while (quality > 10) {
      await sharp(inputPath).webp({ quality }).toFile(outputPath);
      const stats = await fs.stat(outputPath);
      
      if (stats.size <= targetSizeKB * 1024) break;
      quality -= 10;
    }
    
    return outputPath;
  }
}

export const imageProcessor = new ImageProcessor();

// Export function for API routes
export async function processImage(buffer: Buffer, options: ProcessOptions): Promise<Buffer> {
  const tempPath = `/tmp/temp-${Date.now()}.jpg`;
  await fs.writeFile(tempPath, buffer);
  
  const result = await imageProcessor.processImage(tempPath, options);
  const processedBuffer = await fs.readFile(result.path);
  
  // Cleanup temp files
  await fs.unlink(tempPath).catch(() => {});
  await fs.unlink(result.path).catch(() => {});
  
  return processedBuffer;
}
