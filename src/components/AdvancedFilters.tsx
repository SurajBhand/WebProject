import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Palette, 
  Sun, 
  Contrast, 
  Droplets,
  Zap,
  Eye,
  Download,
  Upload,
  RotateCw,
  Crop
} from 'lucide-react';

interface FilterSettings {
  brightness: number;
  contrast: number;
  saturation: number;
  hue: number;
  blur: number;
  sepia: number;
  grayscale: number;
  invert: number;
  opacity: number;
  rotation: number;
}

export default function AdvancedFilters() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [preview, setPreview] = useState<string>('');
  const [processedPreview, setProcessedPreview] = useState<string>('');
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const [filters, setFilters] = useState<FilterSettings>({
    brightness: 100,
    contrast: 100,
    saturation: 100,
    hue: 0,
    blur: 0,
    sepia: 0,
    grayscale: 0,
    invert: 0,
    opacity: 100,
    rotation: 0
  });

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setSelectedFile(file);
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        setPreview(result);
        setProcessedPreview(result);
      };
      reader.readAsDataURL(file);
    }
  };

  const applyFilters = () => {
    if (!preview || !canvasRef.current) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.onload = () => {
      canvas.width = img.width;
      canvas.height = img.height;

      // Apply rotation
      if (filters.rotation !== 0) {
        ctx.save();
        ctx.translate(canvas.width / 2, canvas.height / 2);
        ctx.rotate((filters.rotation * Math.PI) / 180);
        ctx.translate(-canvas.width / 2, -canvas.height / 2);
      }

      // Apply CSS filters
      ctx.filter = `
        brightness(${filters.brightness}%)
        contrast(${filters.contrast}%)
        saturate(${filters.saturation}%)
        hue-rotate(${filters.hue}deg)
        blur(${filters.blur}px)
        sepia(${filters.sepia}%)
        grayscale(${filters.grayscale}%)
        invert(${filters.invert}%)
        opacity(${filters.opacity}%)
      `;

      ctx.drawImage(img, 0, 0);
      
      if (filters.rotation !== 0) {
        ctx.restore();
      }

      const processedDataUrl = canvas.toDataURL('image/png');
      setProcessedPreview(processedDataUrl);
    };
    img.src = preview;
  };

  const resetFilters = () => {
    setFilters({
      brightness: 100,
      contrast: 100,
      saturation: 100,
      hue: 0,
      blur: 0,
      sepia: 0,
      grayscale: 0,
      invert: 0,
      opacity: 100,
      rotation: 0
    });
    setProcessedPreview(preview);
  };

  const downloadImage = () => {
    if (!canvasRef.current) return;
    
    const link = document.createElement('a');
    link.download = `filtered-${selectedFile?.name || 'image.png'}`;
    link.href = canvasRef.current.toDataURL();
    link.click();
  };

  React.useEffect(() => {
    if (preview) {
      applyFilters();
    }
  }, [filters, preview]);

  const presets = [
    { name: 'Vintage', filters: { brightness: 110, contrast: 120, saturation: 80, sepia: 30, hue: 0, blur: 0, grayscale: 0, invert: 0, opacity: 100, rotation: 0 } },
    { name: 'B&W', filters: { brightness: 100, contrast: 110, saturation: 0, sepia: 0, hue: 0, blur: 0, grayscale: 100, invert: 0, opacity: 100, rotation: 0 } },
    { name: 'Warm', filters: { brightness: 105, contrast: 105, saturation: 120, sepia: 20, hue: 15, blur: 0, grayscale: 0, invert: 0, opacity: 100, rotation: 0 } },
    { name: 'Cool', filters: { brightness: 95, contrast: 110, saturation: 110, sepia: 0, hue: -15, blur: 0, grayscale: 0, invert: 0, opacity: 100, rotation: 0 } },
    { name: 'High Contrast', filters: { brightness: 100, contrast: 150, saturation: 120, sepia: 0, hue: 0, blur: 0, grayscale: 0, invert: 0, opacity: 100, rotation: 0 } },
    { name: 'Soft', filters: { brightness: 110, contrast: 90, saturation: 90, sepia: 10, hue: 0, blur: 1, grayscale: 0, invert: 0, opacity: 100, rotation: 0 } }
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Palette className="w-5 h-5" />
            Advanced Image Filters
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* File Upload */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              {preview ? (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <p className="text-sm font-medium mb-2">Original</p>
                      <img src={preview} alt="Original" className="max-w-full max-h-48 mx-auto rounded-lg" />
                    </div>
                    <div>
                      <p className="text-sm font-medium mb-2">Filtered</p>
                      <img src={processedPreview} alt="Filtered" className="max-w-full max-h-48 mx-auto rounded-lg" />
                    </div>
                  </div>
                  <Button variant="outline" onClick={() => fileInputRef.current?.click()}>
                    <Upload className="w-4 h-4 mr-2" />
                    Change Image
                  </Button>
                </div>
              ) : (
                <div className="space-y-2">
                  <Upload className="w-12 h-12 mx-auto text-gray-400" />
                  <p className="text-gray-600">Upload an image to apply filters</p>
                  <Button onClick={() => fileInputRef.current?.click()}>
                    Select Image
                  </Button>
                </div>
              )}
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>

            {selectedFile && (
              <Tabs defaultValue="presets">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="presets">Quick Presets</TabsTrigger>
                  <TabsTrigger value="manual">Manual Controls</TabsTrigger>
                </TabsList>
                
                <TabsContent value="presets" className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                    {presets.map((preset) => (
                      <Button
                        key={preset.name}
                        variant="outline"
                        onClick={() => setFilters(preset.filters)}
                        className="h-auto p-3"
                      >
                        {preset.name}
                      </Button>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="manual" className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <Sun className="w-4 h-4" />
                          Brightness: {filters.brightness}%
                        </Label>
                        <Slider
                          value={[filters.brightness]}
                          onValueChange={([value]) => setFilters(prev => ({ ...prev, brightness: value }))}
                          max={200}
                          min={0}
                          step={1}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <Contrast className="w-4 h-4" />
                          Contrast: {filters.contrast}%
                        </Label>
                        <Slider
                          value={[filters.contrast]}
                          onValueChange={([value]) => setFilters(prev => ({ ...prev, contrast: value }))}
                          max={200}
                          min={0}
                          step={1}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <Droplets className="w-4 h-4" />
                          Saturation: {filters.saturation}%
                        </Label>
                        <Slider
                          value={[filters.saturation]}
                          onValueChange={([value]) => setFilters(prev => ({ ...prev, saturation: value }))}
                          max={200}
                          min={0}
                          step={1}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Hue: {filters.hue}°</Label>
                        <Slider
                          value={[filters.hue]}
                          onValueChange={([value]) => setFilters(prev => ({ ...prev, hue: value }))}
                          max={360}
                          min={-360}
                          step={1}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Blur: {filters.blur}px</Label>
                        <Slider
                          value={[filters.blur]}
                          onValueChange={([value]) => setFilters(prev => ({ ...prev, blur: value }))}
                          max={10}
                          min={0}
                          step={0.1}
                        />
                      </div>
                    </div>
                    
                    <div className="space-y-4">
                      <div className="space-y-2">
                        <Label>Sepia: {filters.sepia}%</Label>
                        <Slider
                          value={[filters.sepia]}
                          onValueChange={([value]) => setFilters(prev => ({ ...prev, sepia: value }))}
                          max={100}
                          min={0}
                          step={1}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Grayscale: {filters.grayscale}%</Label>
                        <Slider
                          value={[filters.grayscale]}
                          onValueChange={([value]) => setFilters(prev => ({ ...prev, grayscale: value }))}
                          max={100}
                          min={0}
                          step={1}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label>Invert: {filters.invert}%</Label>
                        <Slider
                          value={[filters.invert]}
                          onValueChange={([value]) => setFilters(prev => ({ ...prev, invert: value }))}
                          max={100}
                          min={0}
                          step={1}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <Eye className="w-4 h-4" />
                          Opacity: {filters.opacity}%
                        </Label>
                        <Slider
                          value={[filters.opacity]}
                          onValueChange={([value]) => setFilters(prev => ({ ...prev, opacity: value }))}
                          max={100}
                          min={0}
                          step={1}
                        />
                      </div>
                      
                      <div className="space-y-2">
                        <Label className="flex items-center gap-2">
                          <RotateCw className="w-4 h-4" />
                          Rotation: {filters.rotation}°
                        </Label>
                        <Slider
                          value={[filters.rotation]}
                          onValueChange={([value]) => setFilters(prev => ({ ...prev, rotation: value }))}
                          max={360}
                          min={-360}
                          step={1}
                        />
                      </div>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            )}

            {selectedFile && (
              <div className="flex gap-2">
                <Button onClick={resetFilters} variant="outline">
                  Reset
                </Button>
                <Button onClick={downloadImage} className="flex-1">
                  <Download className="w-4 h-4 mr-2" />
                  Download Filtered Image
                </Button>
              </div>
            )}
          </div>
        </CardContent>
      </Card>
      
      <canvas ref={canvasRef} className="hidden" />
    </div>
  );
}