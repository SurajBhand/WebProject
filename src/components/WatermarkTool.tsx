'use client'

import { useState, useRef, useCallback, useMemo } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Slider } from '@/components/ui/slider'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Type, Image as ImageIcon, Download, RotateCcw } from 'lucide-react'

interface WatermarkSettings {
  text: string
  fontSize: number
  opacity: number
  color: string
  position: string
  rotation: number
  imageWatermark: string | null
}

export default function WatermarkTool() {
  const [image, setImage] = useState<string | null>(null)
  const [settings, setSettings] = useState<WatermarkSettings>({
    text: 'WeboX',
    fontSize: 24,
    opacity: 50,
    color: '#ffffff',
    position: 'bottom-right',
    rotation: 0,
    imageWatermark: null
  })
  const [activeTab, setActiveTab] = useState('text')
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const watermarkInputRef = useRef<HTMLInputElement>(null)

  const positions = useMemo(() => [
    { value: 'top-left', label: 'Top Left' },
    { value: 'top-center', label: 'Top Center' },
    { value: 'top-right', label: 'Top Right' },
    { value: 'center-left', label: 'Center Left' },
    { value: 'center', label: 'Center' },
    { value: 'center-right', label: 'Center Right' },
    { value: 'bottom-left', label: 'Bottom Left' },
    { value: 'bottom-center', label: 'Bottom Center' },
    { value: 'bottom-right', label: 'Bottom Right' }
  ], [])

  const getPosition = useCallback((canvas: HTMLCanvasElement, textWidth: number, textHeight: number) => {
    const { width, height } = canvas
    const padding = 20

    switch (settings.position) {
      case 'top-left': return { x: padding, y: padding + textHeight }
      case 'top-center': return { x: (width - textWidth) / 2, y: padding + textHeight }
      case 'top-right': return { x: width - textWidth - padding, y: padding + textHeight }
      case 'center-left': return { x: padding, y: (height + textHeight) / 2 }
      case 'center': return { x: (width - textWidth) / 2, y: (height + textHeight) / 2 }
      case 'center-right': return { x: width - textWidth - padding, y: (height + textHeight) / 2 }
      case 'bottom-left': return { x: padding, y: height - padding }
      case 'bottom-center': return { x: (width - textWidth) / 2, y: height - padding }
      case 'bottom-right': return { x: width - textWidth - padding, y: height - padding }
      default: return { x: width - textWidth - padding, y: height - padding }
    }
  }, [settings.position])

  const drawWatermark = useCallback(() => {
    if (!image || !canvasRef.current) return

    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const img = new Image()
    img.onload = () => {
      canvas.width = img.width
      canvas.height = img.height
      ctx.drawImage(img, 0, 0)

      if (activeTab === 'text' && settings.text) {
        ctx.save()
        ctx.font = `${settings.fontSize}px Arial`
        ctx.fillStyle = settings.color
        ctx.globalAlpha = settings.opacity / 100

        const textMetrics = ctx.measureText(settings.text)
        const textWidth = textMetrics.width
        const textHeight = settings.fontSize
        const pos = getPosition(canvas, textWidth, textHeight)

        if (settings.rotation !== 0) {
          ctx.translate(pos.x + textWidth / 2, pos.y - textHeight / 2)
          ctx.rotate((settings.rotation * Math.PI) / 180)
          ctx.fillText(settings.text, -textWidth / 2, textHeight / 2)
        } else {
          ctx.fillText(settings.text, pos.x, pos.y)
        }
        ctx.restore()
      }

      if (activeTab === 'image' && settings.imageWatermark) {
        const watermarkImg = new Image()
        watermarkImg.onload = () => {
          ctx.save()
          ctx.globalAlpha = settings.opacity / 100

          const maxSize = Math.min(canvas.width, canvas.height) * 0.2
          const scale = Math.min(maxSize / watermarkImg.width, maxSize / watermarkImg.height)
          const scaledWidth = watermarkImg.width * scale
          const scaledHeight = watermarkImg.height * scale

          const pos = getPosition(canvas, scaledWidth, scaledHeight)

          if (settings.rotation !== 0) {
            ctx.translate(pos.x + scaledWidth / 2, pos.y - scaledHeight / 2)
            ctx.rotate((settings.rotation * Math.PI) / 180)
            ctx.drawImage(watermarkImg, -scaledWidth / 2, -scaledHeight / 2, scaledWidth, scaledHeight)
          } else {
            ctx.drawImage(watermarkImg, pos.x, pos.y - scaledHeight, scaledWidth, scaledHeight)
          }
          ctx.restore()
        }
        watermarkImg.src = settings.imageWatermark
      }
    }
    img.src = image
  }, [image, settings, activeTab, getPosition])

  const handleImageUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => setImage(e.target?.result as string)
      reader.readAsDataURL(file)
    }
  }, [])

  const handleWatermarkUpload = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const reader = new FileReader()
      reader.onload = (e) => setSettings(prev => ({ ...prev, imageWatermark: e.target?.result as string }))
      reader.readAsDataURL(file)
    }
  }, [])

  const downloadImage = useCallback(() => {
    if (!canvasRef.current) return
    const link = document.createElement('a')
    link.download = 'watermarked-image.png'
    link.href = canvasRef.current.toDataURL()
    link.click()
  }, [])

  const resetSettings = useCallback(() => {
    setSettings({
      text: 'WeboX',
      fontSize: 24,
      opacity: 50,
      color: '#ffffff',
      position: 'bottom-right',
      rotation: 0,
      imageWatermark: null
    })
  }, [])

  // Redraw when settings change
  React.useEffect(() => {
    drawWatermark()
  }, [drawWatermark])

  return (
    <div className="max-w-6xl mx-auto p-6 space-y-6">
      <div className="text-center">
        <h1 className="text-3xl font-bold mb-2">Watermark Tool</h1>
        <p className="text-muted-foreground">Add text or image watermarks to protect your images</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Controls */}
        <div className="lg:col-span-1 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Type className="w-5 h-5" />
                Watermark Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <Tabs value={activeTab} onValueChange={setActiveTab}>
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="text">Text</TabsTrigger>
                  <TabsTrigger value="image">Image</TabsTrigger>
                </TabsList>

                <TabsContent value="text" className="space-y-4">
                  <div>
                    <Label htmlFor="text">Watermark Text</Label>
                    <Input
                      id="text"
                      value={settings.text}
                      onChange={(e) => setSettings(prev => ({ ...prev, text: e.target.value }))}
                      placeholder="Enter watermark text"
                    />
                  </div>

                  <div>
                    <Label>Font Size: {settings.fontSize}px</Label>
                    <Slider
                      value={[settings.fontSize]}
                      onValueChange={([value]) => setSettings(prev => ({ ...prev, fontSize: value }))}
                      min={12}
                      max={100}
                      step={1}
                      className="mt-2"
                    />
                  </div>

                  <div>
                    <Label htmlFor="color">Text Color</Label>
                    <Input
                      id="color"
                      type="color"
                      value={settings.color}
                      onChange={(e) => setSettings(prev => ({ ...prev, color: e.target.value }))}
                      className="h-10"
                    />
                  </div>
                </TabsContent>

                <TabsContent value="image" className="space-y-4">
                  <div>
                    <Label>Watermark Image</Label>
                    <Button
                      onClick={() => watermarkInputRef.current?.click()}
                      variant="outline"
                      className="w-full mt-2"
                    >
                      <ImageIcon className="w-4 h-4 mr-2" />
                      Upload Watermark
                    </Button>
                    <input
                      ref={watermarkInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handleWatermarkUpload}
                      className="hidden"
                    />
                  </div>
                </TabsContent>
              </Tabs>

              <div>
                <Label>Position</Label>
                <Select value={settings.position} onValueChange={(value) => setSettings(prev => ({ ...prev, position: value }))}>
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {positions.map(pos => (
                      <SelectItem key={pos.value} value={pos.value}>
                        {pos.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label>Opacity: {settings.opacity}%</Label>
                <Slider
                  value={[settings.opacity]}
                  onValueChange={([value]) => setSettings(prev => ({ ...prev, opacity: value }))}
                  min={10}
                  max={100}
                  step={5}
                  className="mt-2"
                />
              </div>

              <div>
                <Label>Rotation: {settings.rotation}°</Label>
                <Slider
                  value={[settings.rotation]}
                  onValueChange={([value]) => setSettings(prev => ({ ...prev, rotation: value }))}
                  min={-45}
                  max={45}
                  step={1}
                  className="mt-2"
                />
              </div>

              <div className="flex gap-2">
                <Button onClick={resetSettings} variant="outline" size="sm" className="flex-1">
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
                <Button onClick={downloadImage} disabled={!image} className="flex-1">
                  <Download className="w-4 h-4 mr-2" />
                  Download
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Preview */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Preview</CardTitle>
            </CardHeader>
            <CardContent>
              {!image ? (
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
                  <ImageIcon className="w-12 h-12 mx-auto mb-4 text-gray-400" />
                  <p className="text-gray-500 mb-4">Upload an image to add watermark</p>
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
                  <div className="flex justify-center">
                    <canvas
                      ref={canvasRef}
                      className="max-w-full max-h-96 border rounded-lg shadow-sm"
                      style={{ objectFit: 'contain' }}
                    />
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