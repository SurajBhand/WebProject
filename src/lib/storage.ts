// Local Storage Management for WeboX
export interface StoredImage {
  id: string
  name: string
  originalSize: number
  optimizedSize: number
  format: string
  timestamp: number
  dataUrl: string
  optimizedDataUrl?: string
}

export interface UserSettings {
  preferredFormat: string
  defaultQuality: number
  autoOptimize: boolean
  theme: 'dark' | 'light'
}

class LocalStorageManager {
  private readonly IMAGES_KEY = 'webox_images'
  private readonly SETTINGS_KEY = 'webox_settings'
  private readonly USAGE_KEY = 'webox_usage'

  // Image Management
  saveImage(image: StoredImage): void {
    try {
      const images = this.getImages()
      images.push(image)
      
      // Keep only last 50 images to prevent storage overflow
      if (images.length > 50) {
        images.splice(0, images.length - 50)
      }
      
      localStorage.setItem(this.IMAGES_KEY, JSON.stringify(images))
    } catch (error) {
      console.error('Failed to save image:', error)
    }
  }

  getImages(): StoredImage[] {
    try {
      const stored = localStorage.getItem(this.IMAGES_KEY)
      return stored ? JSON.parse(stored) : []
    } catch (error) {
      console.error('Failed to get images:', error)
      return []
    }
  }

  deleteImage(id: string): void {
    try {
      const images = this.getImages().filter(img => img.id !== id)
      localStorage.setItem(this.IMAGES_KEY, JSON.stringify(images))
    } catch (error) {
      console.error('Failed to delete image:', error)
    }
  }

  clearAllImages(): void {
    try {
      localStorage.removeItem(this.IMAGES_KEY)
    } catch (error) {
      console.error('Failed to clear images:', error)
    }
  }

  // Settings Management
  saveSettings(settings: UserSettings): void {
    try {
      localStorage.setItem(this.SETTINGS_KEY, JSON.stringify(settings))
    } catch (error) {
      console.error('Failed to save settings:', error)
    }
  }

  getSettings(): UserSettings {
    try {
      const stored = localStorage.getItem(this.SETTINGS_KEY)
      return stored ? JSON.parse(stored) : {
        preferredFormat: 'webp',
        defaultQuality: 85,
        autoOptimize: false,
        theme: 'dark'
      }
    } catch (error) {
      console.error('Failed to get settings:', error)
      return {
        preferredFormat: 'webp',
        defaultQuality: 85,
        autoOptimize: false,
        theme: 'dark'
      }
    }
  }

  // Usage Tracking
  updateUsage(filesProcessed: number, sizeProcessed: number): void {
    try {
      const currentMonth = new Date().getMonth()
      const currentYear = new Date().getFullYear()
      const usage = this.getUsage()
      
      // Reset if new month
      if (usage.month !== currentMonth || usage.year !== currentYear) {
        usage.filesProcessed = 0
        usage.totalSizeMB = 0
        usage.month = currentMonth
        usage.year = currentYear
      }
      
      usage.filesProcessed += filesProcessed
      usage.totalSizeMB += sizeProcessed
      
      localStorage.setItem(this.USAGE_KEY, JSON.stringify(usage))
    } catch (error) {
      console.error('Failed to update usage:', error)
    }
  }

  getUsage() {
    try {
      const stored = localStorage.getItem(this.USAGE_KEY)
      const currentMonth = new Date().getMonth()
      const currentYear = new Date().getFullYear()
      
      if (stored) {
        const usage = JSON.parse(stored)
        // Reset if new month
        if (usage.month !== currentMonth || usage.year !== currentYear) {
          return {
            filesProcessed: 0,
            totalSizeMB: 0,
            monthlyLimit: 10,
            sizeLimit: 50,
            month: currentMonth,
            year: currentYear
          }
        }
        return usage
      }
      
      return {
        filesProcessed: 0,
        totalSizeMB: 0,
        monthlyLimit: 10,
        sizeLimit: 50,
        month: currentMonth,
        year: currentYear
      }
    } catch (error) {
      console.error('Failed to get usage:', error)
      return {
        filesProcessed: 0,
        totalSizeMB: 0,
        monthlyLimit: 10,
        sizeLimit: 50,
        month: new Date().getMonth(),
        year: new Date().getFullYear()
      }
    }
  }

  // Storage Info
  getStorageInfo() {
    try {
      let totalSize = 0
      for (let key in localStorage) {
        if (localStorage.hasOwnProperty(key)) {
          totalSize += localStorage[key].length
        }
      }
      
      const totalSizeMB = (totalSize / (1024 * 1024)).toFixed(2)
      const maxSizeMB = 5 // Most browsers allow 5-10MB
      
      return {
        used: totalSizeMB,
        max: maxSizeMB,
        percentage: Math.round((parseFloat(totalSizeMB) / maxSizeMB) * 100)
      }
    } catch (error) {
      console.error('Failed to get storage info:', error)
      return { used: '0', max: '5', percentage: 0 }
    }
  }
}

export const storage = new LocalStorageManager()