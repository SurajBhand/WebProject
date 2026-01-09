'use client'

import { useState, useCallback } from 'react'
import { Upload, Image, Settings, Sparkles, Zap, Check, X } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import UsageLimits from './UsageLimits'
import ProgressBar from './ProgressBar'
import { useToast } from './Toast'

interface ImagePreset {
  id: string
  name: string
  platform: string
  dimensions: string
  width: number
  height: number
  icon: string
}

const presets: ImagePreset[] = [
  // WhatsApp (Updated 2024)
  { id: 'whatsapp-dp', name: 'WhatsApp DP', platform: 'WhatsApp', dimensions: '640×640', width: 640, height: 640, icon: '💬' },
  { id: 'whatsapp-status', name: 'Status Story', platform: 'WhatsApp', dimensions: '1080×1920', width: 1080, height: 1920, icon: '📱' },
  
  // Instagram (Updated 2024)
  { id: 'instagram-post', name: 'Instagram Post', platform: 'Instagram', dimensions: '1080×1080', width: 1080, height: 1080, icon: '📸' },
  { id: 'instagram-story', name: 'Story', platform: 'Instagram', dimensions: '1080×1920', width: 1080, height: 1920, icon: '🎬' },
  { id: 'instagram-reel', name: 'Instagram Reel', platform: 'Instagram', dimensions: '1080×1920', width: 1080, height: 1920, icon: '🎥' },
  
  // LinkedIn (Updated 2024)
  { id: 'linkedin-post', name: 'LinkedIn Post', platform: 'LinkedIn', dimensions: '1200×627', width: 1200, height: 627, icon: '💼' },
  { id: 'linkedin-cover', name: 'LinkedIn Cover', platform: 'LinkedIn', dimensions: '1584×396', width: 1584, height: 396, icon: '🏢' },
  
  // X/Twitter (Updated 2024)
  { id: 'x-post', name: 'X Post', platform: 'X', dimensions: '1200×675', width: 1200, height: 675, icon: '𝕏' },
  { id: 'x-header', name: 'X Header', platform: 'X', dimensions: '1500×500', width: 1500, height: 500, icon: '🎨' },
  
  // TikTok (Updated 2024)
  { id: 'tiktok-video', name: 'TikTok Video', platform: 'TikTok', dimensions: '1080×1920', width: 1080, height: 1920, icon: '🎵' },
  
  // YouTube (Updated 2024)
  { id: 'youtube-thumbnail', name: 'YouTube Thumbnail', platform: 'YouTube', dimensions: '1280×720', width: 1280, height: 720, icon: '📺' },
  { id: 'youtube-banner', name: 'YouTube Banner', platform: 'YouTube', dimensions: '2560×1440', width: 2560, height: 1440, icon: '🎬' },
  
  // Facebook (Updated 2024)
  { id: 'facebook-post', name: 'Facebook Post', platform: 'Facebook', dimensions: '1200×630', width: 1200, height: 630, icon: '👥' },
  { id: 'facebook-cover', name: 'Facebook Cover', platform: 'Facebook', dimensions: '1200×315', width: 1200, height: 315, icon: '📘' },
  
  // Pinterest (Updated 2024)
  { id: 'pinterest-pin', name: 'Pinterest Pin', platform: 'Pinterest', dimensions: '1000×1500', width: 1000, height: 1500, icon: '📌' },
  
  // Snapchat (Added 2024)
  { id: 'snapchat-story', name: 'Snapchat Story', platform: 'Snapchat', dimensions: '1080×1920', width: 1080, height: 1920, icon: '👻' },
]

export default function ImageUploader() {
  const { addToast } = useToast()
  const [selectedFiles, setSelectedFiles] = useState<File[]>([])
  const [selectedPreset, setSelectedPreset] = useState<string>('instagram-post')
  const [customDimensions, setCustomDimensions] = useState({ width: '', height: '' })
  const [useCustom, setUseCustom] = useState(false)
  const [dragActive, setDragActive] = useState(false)
  const [isProcessing, setIsProcessing] = useState(false)
  const [previews, setPreviews] = useState<string[]>([])
  const [quality, setQuality] = useState(85)
  const [outputFormat, setOutputFormat] = useState('webp')
  const [optimizedImages, setOptimizedImages] = useState<string[]>([])
  const [isPro, setIsPro] = useState(false)
  const [processingProgress, setProcessingProgress] = useState(0)

  const totalSize = selectedFiles.reduce((sum, file) => sum + file.size, 0)
  
  // Usage tracking for free tier
  const [currentUsage, setCurrentUsage] = useState({
    filesProcessed: 7, // Example: user has processed 7 files this month
    totalSizeMB: 45.2, // Example: total size processed
    monthlyLimit: 10, // Free tier limit
    sizeLimit: 50 // 50MB limit for free tier
  })
  const [userPlan, setUserPlan] = useState<'free' | 'pro'>('free')

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === 'dragenter' || e.type === 'dragover') {
      setDragActive(true)
    } else if (e.type === 'dragleave') {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)
    
    if (e.dataTransfer.files) {
      const files = Array.from(e.dataTransfer.files).filter(file => file.type.startsWith('image/'))
      setSelectedFiles(files)
      
      // Create previews
      const newPreviews: string[] = []
      files.forEach(file => {
        const reader = new FileReader()
        reader.onload = (e) => {
          newPreviews.push(e.target?.result as string)
          if (newPreviews.length === files.length) {
            setPreviews(newPreviews)
          }
        }
        reader.readAsDataURL(file)
      })
    }
  }, [])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files) {
      const files = Array.from(e.target.files).filter(file => file.type.startsWith('image/'))
      const invalidFiles = Array.from(e.target.files).filter(file => !file.type.startsWith('image/'))
      
      if (invalidFiles.length > 0) {
        addToast({
          type: 'warning',
          title: 'Invalid Files Detected',
          message: `${invalidFiles.length} non-image file${invalidFiles.length > 1 ? 's' : ''} were skipped.`
        })
      }
      
      if (files.length > 0) {
        setSelectedFiles(files)
        addToast({
          type: 'success',
          title: 'Images Selected',
          message: `${files.length} image${files.length > 1 ? 's' : ''} ready for optimization.`
        })
        
        // Create previews
        const newPreviews: string[] = []
        files.forEach(file => {
          const reader = new FileReader()
          reader.onload = (e) => {
            newPreviews.push(e.target?.result as string)
            if (newPreviews.length === files.length) {
              setPreviews(newPreviews)
            }
          }
          reader.readAsDataURL(file)
        })
      }
    }
  }

  const handleOptimize = async () => {
    if (selectedFiles.length === 0) {
      addToast({
        type: 'warning',
        title: 'No Images Selected',
        message: 'Please select images to optimize first.'
      })
      return
    }
    
    // Check usage limits for free tier
    if (userPlan === 'free') {
      const newFilesCount = currentUsage.filesProcessed + selectedFiles.length
      const newSizeTotal = currentUsage.totalSizeMB + (selectedFiles.reduce((acc, file) => acc + file.size, 0) / (1024 * 1024))
      
      if (newFilesCount > currentUsage.monthlyLimit) {
        addToast({
          type: 'error',
          title: 'Monthly Limit Reached',
          message: 'Please upgrade to Pro for unlimited processing.'
        })
        return
      }
      
      if (newSizeTotal > currentUsage.sizeLimit) {
        addToast({
          type: 'error',
          title: 'File Size Limit Exceeded',
          message: 'Please upgrade to Pro for higher limits.'
        })
        return
      }
    }
    
    setIsProcessing(true)
    setProcessingProgress(0)
    
    addToast({
      type: 'info',
      title: 'Processing Started',
      message: `Optimizing ${selectedFiles.length} image${selectedFiles.length > 1 ? 's' : ''}...`
    })
    
    try {
      const formData = new FormData()
      selectedFiles.forEach(file => formData.append('images', file))
      
      // Add optimization settings
      formData.append('quality', quality.toString())
      formData.append('format', outputFormat)
      
      if (useCustom) {
        formData.append('width', customDimensions.width)
        formData.append('height', customDimensions.height)
      } else {
        const preset = presets.find(p => p.id === selectedPreset)
        if (preset) {
          formData.append('width', preset.width.toString())
          formData.append('height', preset.height.toString())
        }
      }
      
      const response = await fetch('/api/batch-optimize', {
        method: 'POST',
        body: formData
      })
      
      if (!response.ok) throw new Error('Optimization failed')
      
      const result = await response.json()
      setOptimizedImages(result.optimizedImages || [])
      
      // Update usage for free tier
      if (userPlan === 'free') {
        setCurrentUsage(prev => ({
          ...prev,
          filesProcessed: prev.filesProcessed + selectedFiles.length,
          totalSizeMB: prev.totalSizeMB + (selectedFiles.reduce((acc, file) => acc + file.size, 0) / (1024 * 1024))
        }))
      }
      
      addToast({
        type: 'success',
        title: 'Optimization Complete!',
        message: `Successfully optimized ${result.optimizedImages?.length || 0} image${result.optimizedImages?.length !== 1 ? 's' : ''}.`
      })
      
    } catch (error) {
      console.error('Optimization failed:', error)
      addToast({
        type: 'error',
        title: 'Optimization Failed',
        message: 'An error occurred while processing your images. Please try again.'
      })
    } finally {
      setIsProcessing(false)
      setProcessingProgress(0)
    }
  }

  const removeFile = () => {
    setSelectedFiles([])
    setPreviews([])
    setOptimizedImages([])
  }

  const downloadImages = () => {
    optimizedImages.forEach((image, index) => {
      const link = document.createElement('a')
      link.download = `optimized-${selectedFiles[index]?.name?.split('.')[0]}.${outputFormat}`
      link.href = image
      link.click()
    })
    
    addToast({
      type: 'success',
      title: 'Download Started',
      message: `Downloading ${optimizedImages.length} optimized image${optimizedImages.length > 1 ? 's' : ''}.`
    })
  }

  const handleUpgrade = () => {
    // Scroll to pricing section
    document.getElementById('pricing')?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <div className="max-w-6xl mx-auto space-y-8">
      {/* Upload Area */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className={`glass rounded-2xl p-8 text-center transition-all duration-300 hover:bg-white/15 ${
          dragActive ? 'bg-blue-500/20 border-blue-400/50 scale-105' : ''
        }`}
        onDragEnter={handleDrag}
        onDragLeave={handleDrag}
        onDragOver={handleDrag}
        onDrop={handleDrop}
      >
        <motion.div
          animate={dragActive ? { scale: 1.1 } : { scale: 1 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <Upload className="mx-auto h-16 w-16 text-blue-400 mb-6 animate-glow" />
          <div className="space-y-4">
            <h3 className="text-2xl font-semibold text-white">
              Drop your masterpiece here
            </h3>
            <p className="text-white/60 text-lg">
              or click to browse • JPG, PNG, HEIC, WebP • Up to 100MB
            </p>
          </div>
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={handleFileSelect}
            className="hidden"
            id="file-upload"
          />
          <label
            htmlFor="file-upload"
            className="mt-6 inline-flex items-center px-8 py-4 gradient-primary text-white font-semibold rounded-xl cursor-pointer transition-all duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <Sparkles className="mr-2 h-5 w-5" />
            Choose Image
          </label>
        </motion.div>
      </motion.div>

      <AnimatePresence>
        {selectedFiles.length > 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="glass rounded-2xl p-6"
          >
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold text-white text-lg">
                {selectedFiles.length} image{selectedFiles.length > 1 ? 's' : ''} selected
              </h4>
              <button
                onClick={removeFile}
                className="p-2 hover:bg-red-500/20 rounded-lg transition-colors"
              >
                <X className="h-5 w-5 text-red-400" />
              </button>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
              {previews.map((preview, index) => (
                <div key={index} className="relative">
                  <img 
                    src={preview} 
                    alt={`Preview ${index + 1}`} 
                    className="w-full h-20 object-cover rounded-lg border border-white/20"
                  />
                  <div className="absolute bottom-1 left-1 bg-black/50 text-white text-xs px-1 rounded">
                    {selectedFiles[index]?.name?.split('.')[0]?.substring(0, 8)}...
                  </div>
                </div>
              ))}
            </div>

          </motion.div>
        )}
      </AnimatePresence>

      {/* Platform Presets */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.2 }}
        className="glass rounded-2xl p-8"
      >
        <div className="flex items-center space-x-3 mb-8">
          <Settings className="h-6 w-6 text-purple-400" />
          <h3 className="text-2xl font-semibold text-white">Optimization Settings</h3>
        </div>

        <div className="space-y-8">
          <div>
            <motion.label 
              className="flex items-center space-x-3 cursor-pointer"
              whileHover={{ scale: 1.02 }}
            >
              <input
                type="radio"
                name="dimension-type"
                checked={!useCustom}
                onChange={() => setUseCustom(false)}
                className="w-5 h-5 text-blue-500 bg-transparent border-2 border-white/30 focus:ring-blue-500 focus:ring-2"
              />
              <span className="font-semibold text-white text-lg">Platform Presets</span>
            </motion.label>
            
            <AnimatePresence>
              {!useCustom && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4"
                >
                  {presets.map((preset, index) => (
                    <motion.label
                      key={preset.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className={`relative glass-dark rounded-xl p-4 cursor-pointer transition-all duration-300 hover:scale-105 border-2 ${
                        selectedPreset === preset.id
                          ? 'bg-blue-500/30 border-blue-400 shadow-lg shadow-blue-500/25 scale-105'
                          : 'border-white/10 hover:bg-white/10 hover:border-white/20'
                      }`}
                      whileHover={{ y: -2 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <input
                        type="radio"
                        name="preset"
                        value={preset.id}
                        checked={selectedPreset === preset.id}
                        onChange={(e) => setSelectedPreset(e.target.value)}
                        className="sr-only"
                      />
                      {selectedPreset === preset.id && (
                        <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                          <Check className="w-3 h-3 text-white" />
                        </div>
                      )}
                      <div className="text-center">
                        <div className="text-3xl mb-2">{preset.icon}</div>
                        <div className="font-semibold text-white">{preset.name}</div>
                        <div className="text-blue-300 text-sm font-mono font-bold">{preset.dimensions}</div>
                        <div className="text-white/50 text-xs mt-1">{preset.platform}</div>
                      </div>
                    </motion.label>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div>
            <motion.label 
              className="flex items-center space-x-3 cursor-pointer"
              whileHover={{ scale: 1.02 }}
            >
              <input
                type="radio"
                name="dimension-type"
                checked={useCustom}
                onChange={() => setUseCustom(true)}
                className="w-5 h-5 text-blue-500 bg-transparent border-2 border-white/30 focus:ring-blue-500 focus:ring-2"
              />
              <span className="font-semibold text-white text-lg">Custom Dimensions</span>
            </motion.label>
            
            <AnimatePresence>
              {useCustom && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-6 flex space-x-6"
                >
                  <div>
                    <label className="block text-sm font-medium text-white/80 mb-2">
                      Width (px)
                    </label>
                    <input
                      type="number"
                      value={customDimensions.width}
                      onChange={(e) => setCustomDimensions(prev => ({ ...prev, width: e.target.value }))}
                      className="w-32 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="1080"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-white/80 mb-2">
                      Height (px)
                    </label>
                    <input
                      type="number"
                      value={customDimensions.height}
                      onChange={(e) => setCustomDimensions(prev => ({ ...prev, height: e.target.value }))}
                      className="w-32 px-4 py-3 bg-white/10 border border-white/20 rounded-lg text-white placeholder-white/50 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="1080"
                    />
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>

        {/* Quality and Format Controls */}
        <div className="space-y-6 mt-8 p-6 bg-white/5 rounded-xl border border-white/10">
          <h4 className="text-lg font-semibold text-white mb-4">Quality & Format Settings</h4>
          
          <div>
            <label className="block text-sm font-medium text-white/80 mb-3">
              Quality: <span className="text-blue-400 font-bold">{quality}%</span>
            </label>
            <div className="relative">
              <input
                type="range"
                min="10"
                max="100"
                value={quality}
                onChange={(e) => setQuality(parseInt(e.target.value))}
                className="w-full h-3 bg-white/20 rounded-lg appearance-none cursor-pointer range-slider"
              />
              <div className="flex justify-between text-xs text-white/50 mt-1">
                <span>10%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-white/80 mb-3">
              Output Format
            </label>
            <div className="grid grid-cols-4 gap-3">
              {['webp', 'jpg', 'png', 'avif'].map((format) => (
                <label
                  key={format}
                  className={`relative glass-dark rounded-lg p-4 cursor-pointer transition-all duration-300 text-center border-2 ${
                    outputFormat === format
                      ? 'bg-blue-500/30 border-blue-400 shadow-lg shadow-blue-500/25 scale-105'
                      : 'border-white/10 hover:bg-white/10 hover:border-white/20'
                  }`}
                >
                  <input
                    type="radio"
                    name="format"
                    value={format}
                    checked={outputFormat === format}
                    onChange={(e) => setOutputFormat(e.target.value)}
                    className="sr-only"
                  />
                  {outputFormat === format && (
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                      <Check className="w-3 h-3 text-white" />
                    </div>
                  )}
                  <div className="font-bold text-white text-sm uppercase">{format}</div>
                  <div className="text-xs text-white/60 mt-1">
                    {format === 'webp' ? 'Best compression' : 
                     format === 'jpg' ? 'Universal support' : 
                     format === 'png' ? 'Transparency' : 
                     'Next-gen format'}
                  </div>
                </label>
              ))}
            </div>
          </div>
        </div>

        <AnimatePresence>
          {isProcessing && (
            <ProgressBar 
              current={processingProgress}
              total={selectedFiles.length}
              isVisible={true}
            />
          )}
        </AnimatePresence>

        <AnimatePresence>
          {selectedFiles.length > 0 && !isProcessing && optimizedImages.length === 0 && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 20 }}
              className="mt-8"
            >
              <motion.button
                onClick={handleOptimize}
                disabled={isProcessing}
                className="w-full gradient-success text-white py-4 px-6 rounded-xl font-semibold text-lg transition-all duration-300 hover:scale-105 hover:shadow-2xl disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100"
                whileHover={{ scale: isProcessing ? 1 : 1.02 }}
                whileTap={{ scale: isProcessing ? 1 : 0.98 }}
              >
                {isProcessing ? (
                  <div className="flex items-center justify-center space-x-3">
                    <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-white"></div>
                    <span>Optimizing {selectedFiles.length} image{selectedFiles.length > 1 ? 's' : ''}...</span>
                  </div>
                ) : (
                  <div className="flex items-center justify-center space-x-3">
                    <Zap className="h-6 w-6" />
                    <span>Optimize {selectedFiles.length} Image{selectedFiles.length > 1 ? 's' : ''}</span>
                  </div>
                )}
              </motion.button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Results Section */}
      <AnimatePresence>
        {optimizedImages.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            className="glass rounded-2xl p-8"
          >
            <div className="flex items-center space-x-3 mb-6">
              <Check className="h-6 w-6 text-green-400" />
              <h3 className="text-2xl font-semibold text-white">
                Optimization Complete! ({optimizedImages.length} image{optimizedImages.length > 1 ? 's' : ''})
              </h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {optimizedImages.map((optimized, index) => (
                <div key={index} className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-2">Before</h4>
                      <img 
                        src={previews[index]} 
                        alt={`Original ${index + 1}`} 
                        className="w-full h-32 object-cover rounded-lg border border-white/20"
                      />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white mb-2">After</h4>
                      <img 
                        src={optimized} 
                        alt={`Optimized ${index + 1}`} 
                        className="w-full h-32 object-cover rounded-lg border border-white/20"
                      />
                    </div>
                  </div>
                  <p className="text-xs text-white/60 text-center">
                    {selectedFiles[index]?.name}
                  </p>
                </div>
              ))}
            </div>
            
            <div className="mt-8 flex space-x-4">
              <button
                onClick={downloadImages}
                className="flex-1 gradient-primary text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300 hover:scale-105"
              >
                Download All Optimized Images
              </button>
              <button
                onClick={() => {
                  setOptimizedImages([])
                  setSelectedFiles([])
                  setPreviews([])
                }}
                className="px-6 py-3 bg-white/10 text-white rounded-xl font-semibold hover:bg-white/20 transition-colors"
              >
                Optimize More
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}