import React, { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { 
  Grid3X3, 
  Plus, 
  Download,
  Upload,
  Trash2,
  Move,
  RotateCw,
  Square
} from 'lucide-react';

interface CollageImage {
  id: string;
  file: File;
  url: string;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
}

interface CollageTemplate {
  id: string;
  name: string;
  layout: Array<{
    x: number;
    y: number;
    width: number;
    height: number;
  }>;
  canvasWidth: number;
  canvasHeight: number;
}

export default function CollageMaker() {
  const [images, setImages] = useState<CollageImage[]>([]);
  const [selectedTemplate, setSelectedTemplate] = useState<CollageTemplate | null>(null);
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  const templates: CollageTemplate[] = [
    {
      id: 'grid-2x2',
      name: '2x2 Grid',
      layout: [
        { x: 0, y: 0, width: 50, height: 50 },
        { x: 50, y: 0, width: 50, height: 50 },
        { x: 0, y: 50, width: 50, height: 50 },
        { x: 50, y: 50, width: 50, height: 50 }
      ],
      canvasWidth: 800,
      canvasHeight: 800
    },
    {
      id: 'grid-3x3',
      name: '3x3 Grid',
      layout: [
        { x: 0, y: 0, width: 33.33, height: 33.33 },
        { x: 33.33, y: 0, width: 33.33, height: 33.33 },
        { x: 66.66, y: 0, width: 33.33, height: 33.33 },
        { x: 0, y: 33.33, width: 33.33, height: 33.33 },
        { x: 33.33, y: 33.33, width: 33.33, height: 33.33 },
        { x: 66.66, y: 33.33, width: 33.33, height: 33.33 },
        { x: 0, y: 66.66, width: 33.33, height: 33.33 },
        { x: 33.33, y: 66.66, width: 33.33, height: 33.33 },
        { x: 66.66, y: 66.66, width: 33.33, height: 33.33 }
      ],
      canvasWidth: 900,
      canvasHeight: 900
    },
    {
      id: 'magazine',
      name: 'Magazine Style',
      layout: [
        { x: 0, y: 0, width: 60, height: 40 },
        { x: 60, y: 0, width: 40, height: 20 },
        { x: 60, y: 20, width: 40, height: 20 },
        { x: 0, y: 40, width: 30, height: 30 },
        { x: 30, y: 40, width: 30, height: 30 },
        { x: 60, y: 40, width: 40, height: 30 },
        { x: 0, y: 70, width: 100, height: 30 }
      ],
      canvasWidth: 1000,
      canvasHeight: 800
    },
    {
      id: 'polaroid',
      name: 'Polaroid Style',
      layout: [
        { x: 10, y: 10, width: 35, height: 35 },
        { x: 55, y: 5, width: 35, height: 35 },
        { x: 5, y: 55, width: 35, height: 35 },
        { x: 60, y: 60, width: 35, height: 35 }
      ],
      canvasWidth: 800,
      canvasHeight: 800
    }
  ];

  const handleFileSelect = (event: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(event.target.files || []);
    
    files.forEach((file, index) => {
      const reader = new FileReader();
      reader.onload = (e) => {
        const newImage: CollageImage = {
          id: `img-${Date.now()}-${index}`,
          file,
          url: e.target?.result as string,
          x: 10 + (index * 20),
          y: 10 + (index * 20),
          width: 200,
          height: 200,
          rotation: 0
        };
        setImages(prev => [...prev, newImage]);
      };
      reader.readAsDataURL(file);
    });
  };

  const applyTemplate = (template: CollageTemplate) => {
    setSelectedTemplate(template);
    
    // Auto-arrange existing images according to template
    const updatedImages = images.slice(0, template.layout.length).map((img, index) => {
      const layout = template.layout[index];
      return {
        ...img,
        x: (layout.x / 100) * template.canvasWidth,
        y: (layout.y / 100) * template.canvasHeight,
        width: (layout.width / 100) * template.canvasWidth,
        height: (layout.height / 100) * template.canvasHeight
      };
    });
    
    setImages(updatedImages);
  };

  const generateCollage = () => {
    if (!canvasRef.current || images.length === 0) return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const canvasWidth = selectedTemplate?.canvasWidth || 800;
    const canvasHeight = selectedTemplate?.canvasHeight || 800;
    
    canvas.width = canvasWidth;
    canvas.height = canvasHeight;

    // Clear canvas with white background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, canvasWidth, canvasHeight);

    // Draw each image
    images.forEach((collageImg) => {
      const img = new Image();
      img.onload = () => {
        ctx.save();
        
        // Apply rotation
        if (collageImg.rotation !== 0) {
          const centerX = collageImg.x + collageImg.width / 2;
          const centerY = collageImg.y + collageImg.height / 2;
          ctx.translate(centerX, centerY);
          ctx.rotate((collageImg.rotation * Math.PI) / 180);
          ctx.translate(-centerX, -centerY);
        }

        // Draw image
        ctx.drawImage(
          img,
          collageImg.x,
          collageImg.y,
          collageImg.width,
          collageImg.height
        );
        
        ctx.restore();
      };
      img.src = collageImg.url;
    });
  };

  const downloadCollage = () => {
    generateCollage();
    
    setTimeout(() => {
      if (!canvasRef.current) return;
      
      const link = document.createElement('a');
      link.download = 'collage.png';
      link.href = canvasRef.current.toDataURL();
      link.click();
    }, 1000);
  };

  const removeImage = (id: string) => {
    setImages(prev => prev.filter(img => img.id !== id));
    if (selectedImage === id) {
      setSelectedImage(null);
    }
  };

  const updateImageProperty = (id: string, property: keyof CollageImage, value: any) => {
    setImages(prev => prev.map(img => 
      img.id === id ? { ...img, [property]: value } : img
    ));
  };

  React.useEffect(() => {
    if (images.length > 0) {
      generateCollage();
    }
  }, [images, selectedTemplate]);

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Grid3X3 className="w-5 h-5" />
            Collage Maker
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-6">
            {/* File Upload */}
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
              <Upload className="w-12 h-12 mx-auto text-gray-400 mb-2" />
              <p className="text-gray-600 mb-4">Upload multiple images to create a collage</p>
              <Button onClick={() => fileInputRef.current?.click()}>
                <Plus className="w-4 h-4 mr-2" />
                Add Images
              </Button>
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                multiple
                onChange={handleFileSelect}
                className="hidden"
              />
            </div>

            {images.length > 0 && (
              <Tabs defaultValue="templates">
                <TabsList className="grid w-full grid-cols-3">
                  <TabsTrigger value="templates">Templates</TabsTrigger>
                  <TabsTrigger value="preview">Preview</TabsTrigger>
                  <TabsTrigger value="adjust">Adjust</TabsTrigger>
                </TabsList>
                
                <TabsContent value="templates" className="space-y-4">
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {templates.map((template) => (
                      <Card 
                        key={template.id} 
                        className={`cursor-pointer transition-colors ${
                          selectedTemplate?.id === template.id ? 'ring-2 ring-blue-500' : ''
                        }`}
                        onClick={() => applyTemplate(template)}
                      >
                        <CardContent className="p-4 text-center">
                          <Square className="w-8 h-8 mx-auto mb-2" />
                          <p className="text-sm font-medium">{template.name}</p>
                          <Badge variant="secondary" className="mt-1">
                            {template.layout.length} slots
                          </Badge>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
                
                <TabsContent value="preview" className="space-y-4">
                  <div className="border rounded-lg p-4 bg-gray-50">
                    <canvas 
                      ref={canvasRef}
                      className="max-w-full max-h-96 mx-auto border bg-white"
                    />
                  </div>
                  
                  <div className="flex gap-2">
                    <Button onClick={generateCollage} variant="outline">
                      Refresh Preview
                    </Button>
                    <Button onClick={downloadCollage} className="flex-1">
                      <Download className="w-4 h-4 mr-2" />
                      Download Collage
                    </Button>
                  </div>
                </TabsContent>
                
                <TabsContent value="adjust" className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {images.map((img) => (
                      <Card key={img.id} className={`${selectedImage === img.id ? 'ring-2 ring-blue-500' : ''}`}>
                        <CardContent className="p-4">
                          <img 
                            src={img.url} 
                            alt="Collage item"
                            className="w-full h-24 object-cover rounded mb-3 cursor-pointer"
                            onClick={() => setSelectedImage(img.id)}
                          />
                          
                          <div className="space-y-2">
                            <div className="flex gap-1">
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => updateImageProperty(img.id, 'rotation', img.rotation + 90)}
                              >
                                <RotateCw className="w-3 h-3" />
                              </Button>
                              <Button 
                                size="sm" 
                                variant="outline"
                                onClick={() => removeImage(img.id)}
                              >
                                <Trash2 className="w-3 h-3" />
                              </Button>
                            </div>
                            
                            <div className="text-xs space-y-1">
                              <div className="flex justify-between">
                                <span>Size:</span>
                                <span>{Math.round(img.width)}x{Math.round(img.height)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Position:</span>
                                <span>{Math.round(img.x)},{Math.round(img.y)}</span>
                              </div>
                              <div className="flex justify-between">
                                <span>Rotation:</span>
                                <span>{img.rotation}°</span>
                              </div>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>
              </Tabs>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}