'use client'

import { useState, useRef, useCallback } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Slider } from '@/components/ui/slider'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { 
  Upload, 
  Download, 
  Scissors, 
  Eraser, 
  Brush, 
  RotateCcw, 
  Wand2,
  Loader2
} from 'lucide-react'

interface BackgroundRemoverState {
  originalImage: string | null
  processedImage: string | null
  isProcessing: boolean
  brushSize: number
  tolerance: number
  mode: 'auto' | 'manual'
}

export default function BackgroundRemover() {
  const [state, setState] = useState<BackgroundRemoverState>({
    originalImage: null,
    processedImage: null,
    isProcessing: false,
    brushSize: 20,
    tolerance: 10,
    mode: 'auto'
  })

  const fileInputRef = useRef<HTMLInputElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const originalCanvasRef = useRef<HTMLCanvasElement>(null)
  const [isDrawing, setIsDrawing] = useState(false)
  const [tool, setTool] = useState<'erase' | 'restore'>('erase')

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (e) => {
      const imageUrl = e.target?.result as string
      setState(prev => ({
        ...prev,
        originalImage: imageUrl,
        processedImage: null
      }))
      
      // Load image to canvas
      const img = new Image()
      img.onload = () => {
        if (originalCanvasRef.current) {
          const canvas = originalCanvasRef.current
          const ctx = canvas.getContext('2d')
          if (ctx) {
            canvas.width = img.width
            canvas.height = img.height
            ctx.drawImage(img, 0, 0)
          }
        }
      }
      img.src = imageUrl
    }
    reader.readAsDataURL(file)
  }, [])

  const removeBackgroundAuto = useCallback(async () => {
    if (!state.originalImage) return

    setState(prev => ({ ...prev, isProcessing: true }))

    try {
      // Simulate basic background removal using edge detection
      await new Promise(resolve => setTimeout(resolve, 2000))
      
      // Basic edge detection effect
      if (originalCanvasRef.current && canvasRef.current) {
        const originalCanvas = originalCanvasRef.current
        const canvas = canvasRef.current
        const ctx = canvas.getContext('2d')
        const originalCtx = originalCanvas.getContext('2d')
        
        if (ctx && originalCtx) {
          canvas.width = originalCanvas.width
          canvas.height = originalCanvas.height
          
          const imageData = originalCtx.getImageData(0, 0, originalCanvas.width, originalCanvas.height)
          const data = imageData.data
          
          // Basic background removal using color threshold
          for (let i = 0; i < data.length; i += 4) {
            const r = data[i]
            const g = data[i + 1]
            const b = data[i + 2]
            
            // Remove white/light backgrounds
            if (r > 200 && g > 200 && b > 200) {
              data[i + 3] = 0 // Make transparent
            }
          }
          
          ctx.putImageData(imageData, 0, 0)
          setState(prev => ({ ...prev, processedImage: canvas.toDataURL() }))
        }
      }
    } catch (error) {
      console.error('Background removal failed:', error)
    } finally {
      setState(prev => ({ ...prev, isProcessing: false }))
    }
  }, [state.originalImage])

  const startDrawing = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    setIsDrawing(true)
    draw(e)
  }, [])

  const draw = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!isDrawing || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const rect = canvas.getBoundingClientRect()
    const x = e.clientX - rect.left
    const y = e.clientY - rect.top

    ctx.globalCompositeOperation = tool === 'erase' ? 'destination-out' : 'source-over'
    ctx.beginPath()
    ctx.arc(x, y, state.brushSize / 2, 0, 2 * Math.PI)
    
    if (tool === 'restore' && originalCanvasRef.current) {
      const originalCtx = originalCanvasRef.current.getContext('2d')
      if (originalCtx) {
        const imageData = originalCtx.getImageData(
          x - state.brushSize / 2, 
          y - state.brushSize / 2, 
          state.brushSize, 
          state.brushSize
        )
        ctx.putImageData(imageData, x - state.brushSize / 2, y - state.brushSize / 2)
      }
    } else {
      ctx.fill()
    }
  }, [isDrawing, tool, state.brushSize])

  const stopDrawing = useCallback(() => {
    setIsDrawing(false)
  }, [])

  const resetImage = useCallback(() => {
    if (originalCanvasRef.current && canvasRef.current) {
      const originalCanvas = originalCanvasRef.current
      const canvas = canvasRef.current
      const ctx = canvas.getContext('2d')
      const originalCtx = originalCanvas.getContext('2d')
      
      if (ctx && originalCtx) {
        canvas.width = originalCanvas.width
        canvas.height = originalCanvas.height
        ctx.drawImage(originalCanvas, 0, 0)
        setState(prev => ({ ...prev, processedImage: canvas.toDataURL() }))
      }
    }
  }, [])

  const downloadImage = useCallback(() => {
    if (!canvasRef.current) return
    
    const link = document.createElement('a')
    link.download = 'background-removed.png'
    link.href = canvasRef.current.toDataURL('image/png')
    link.click()
  }, [])

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Background Remover</h1>
        <p className="text-muted-foreground">Remove backgrounds from your images using basic edge detection or manual editing</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Controls */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Scissors className="w-5 h-5" />
                Tools
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Tabs value={state.mode} onValueChange={(value) => setState(prev => ({ ...prev, mode: value as 'auto' | 'manual' }))}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="auto">Auto</TabsTrigger>
                  <TabsTrigger value="manual">Manual</TabsTrigger>
                </TabsList>

                <TabsContent value="auto" className="space-y-4">
                  <Button 
                    onClick={removeBackgroundAuto}
                    disabled={!state.originalImage || state.isProcessing}
                    className="w-full"
                  >
                    {state.isProcessing ? (
                      <>
                        <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Wand2 className="w-4 h-4 mr-2" />
                        Remove Background
                      </>
                    )}
                  </Button>

                  <div>
                    <Label>Tolerance: {state.tolerance}%</Label>
                    <Slider
                      value={[state.tolerance]}
                      onValueChange={([value]) => setState(prev => ({ ...prev, tolerance: value }))}
                      min={1}
                      max={50}
                      step={1}
                      className="mt-2"
                    />
                  </div>
                </TabsContent>

                <TabsContent value="manual" className="space-y-4">
                  <div className="grid grid-cols-2 gap-2">
                    <Button
                      variant={tool === 'erase' ? 'default' : 'outline'}
                      onClick={() => setTool('erase')}
                      size="sm"
                    >
                      <Eraser className="w-4 h-4 mr-1" />
                      Erase
                    </Button>
                    <Button
                      variant={tool === 'restore' ? 'default' : 'outline'}
                      onClick={() => setTool('restore')}
                      size="sm"
                    >
                      <Brush className="w-4 h-4 mr-1" />
                      Restore
                    </Button>
                  </div>

                  <div>
                    <Label>Brush Size: {state.brushSize}px</Label>
                    <Slider
                      value={[state.brushSize]}
                      onValueChange={([value]) => setState(prev => ({ ...prev, brushSize: value }))}
                      min={5}
                      max={100}
                      step={5}
                      className="mt-2"
                    />
                  </div>
                </TabsContent>
              </Tabs>

              <div className="flex gap-2">
                <Button onClick={resetImage} variant="outline" size="sm" className="flex-1">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
                <Button 
                  onClick={downloadImage} 
                  disabled={!state.processedImage}
                  size="sm"
                  className="flex-1"
                >
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Preview */}
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
            </CardHeader>
            <CardContent>
              {!state.originalImage ? (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
                  <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-500 mb-4">Upload an image to remove background</p>
                  <Button onClick={() => fileInputRef.current?.click()}>
                    Upload Image
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                  />
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {/* Original */}
                    <div>
                      <h3 className="text-sm font-medium mb-2">Original</h3>
                      <div className="border rounded-lg overflow-hidden bg-gray-50">
                        <canvas
                          ref={originalCanvasRef}
                          className="max-w-full h-auto"
                          style={{ maxHeight: '300px', objectFit: 'contain' }}
                        />
                      </div>
                    </div>

                    {/* Processed */}
                    <div>
                      <h3 className="text-sm font-medium mb-2">Basic Processing</h3>
                      <div className="border rounded-lg overflow-hidden bg-transparent bg-[linear-gradient(45deg,#f0f0f0_25%,transparent_25%),linear-gradient(-45deg,#f0f0f0_25%,transparent_25%),linear-gradient(45deg,transparent_75%,#f0f0f0_75%),linear-gradient(-45deg,transparent_75%,#f0f0f0_75%)] bg-[length:20px_20px] bg-[0_0,0_10px,10px_-10px,-10px_0px]">
                        <canvas
                          ref={canvasRef}
                          className="max-w-full h-auto cursor-crosshair"
                          style={{ maxHeight: '300px', objectFit: 'contain' }}
                          onMouseDown={state.mode === 'manual' ? startDrawing : undefined}
                          onMouseMove={state.mode === 'manual' ? draw : undefined}
                          onMouseUp={state.mode === 'manual' ? stopDrawing : undefined}
                          onMouseLeave={state.mode === 'manual' ? stopDrawing : undefined}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <Button onClick={() => fileInputRef.current?.click()} variant="outline">
                      Change Image
                    </Button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}