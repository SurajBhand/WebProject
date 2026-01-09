'use client';

import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Slider } from '@/components/ui/slider';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Upload, Download, RefreshCw, Info } from 'lucide-react';
import { useDropzone } from 'react-dropzone';

interface FormatOption {
  value: string;
  label: string;
  extension: string;
  description: string;
  supportsQuality: boolean;
}

const formatOptions: FormatOption[] = [
  {
    value: 'jpeg',
    label: 'JPEG',
    extension: '.jpg',
    description: 'Best for photos with many colors',
    supportsQuality: true
  },
  {
    value: 'png',
    label: 'PNG',
    extension: '.png',
    description: 'Best for images with transparency',
    supportsQuality: false
  },
  {
    value: 'webp',
    label: 'WebP',
    extension: '.webp',
    description: 'Modern format with excellent compression',
    supportsQuality: true
  },
  {
    value: 'avif',
    label: 'AVIF',
    extension: '.avif',
    description: 'Next-gen format with superior compression',
    supportsQuality: true
  }
];

interface ConversionResult {
  originalFile: File;
  convertedBlob: Blob;
  originalSize: number;
  convertedSize: number;
  format: string;
  quality: number;
}

export default function FormatConverter() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [targetFormat, setTargetFormat] = useState<string>('webp');
  const [quality, setQuality] = useState<number[]>([85]);
  const [isConverting, setIsConverting] = useState(false);
  const [result, setResult] = useState<ConversionResult | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string>('');

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      setSelectedFile(file);
      setResult(null);
      
      // Create preview URL
      const url = URL.createObjectURL(file);
      setPreviewUrl(url);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp', '.gif', '.bmp', '.tiff']
    },
    multiple: false
  });

  const convertImage = async () => {
    if (!selectedFile) return;

    setIsConverting(true);
    
    try {
      // Create canvas for conversion
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      const img = new Image();
      
      await new Promise((resolve, reject) => {
        img.onload = resolve;
        img.onerror = reject;
        img.src = URL.createObjectURL(selectedFile);
      });

      canvas.width = img.width;
      canvas.height = img.height;
      ctx?.drawImage(img, 0, 0);

      // Convert to target format
      const selectedFormat = formatOptions.find(f => f.value === targetFormat);
      const mimeType = `image/${targetFormat}`;
      const qualityValue = selectedFormat?.supportsQuality ? quality[0] / 100 : undefined;

      canvas.toBlob((blob) => {
        if (blob) {
          setResult({
            originalFile: selectedFile,
            convertedBlob: blob,
            originalSize: selectedFile.size,
            convertedSize: blob.size,
            format: targetFormat,
            quality: quality[0]
          });
        }
        setIsConverting(false);
      }, mimeType, qualityValue);

    } catch (error) {
      console.error('Conversion failed:', error);
      setIsConverting(false);
    }
  };

  const downloadConverted = () => {
    if (!result) return;

    const url = URL.createObjectURL(result.convertedBlob);
    const link = document.createElement('a');
    link.href = url;
    
    const selectedFormat = formatOptions.find(f => f.value === result.format);
    const baseName = result.originalFile.name.replace(/\.[^/.]+$/, '');
    link.download = `${baseName}${selectedFormat?.extension || '.jpg'}`;
    
    link.click();
    URL.revokeObjectURL(url);
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const selectedFormatOption = formatOptions.find(f => f.value === targetFormat);
  const compressionRatio = result ? 
    Math.round(((result.originalSize - result.convertedSize) / result.originalSize) * 100) : 0;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Format Converter</CardTitle>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Upload Area */}
          <div
            {...getRootProps()}
            className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
              isDragActive ? 'border-blue-500 bg-blue-50' : 'border-gray-300 hover:border-gray-400'
            }`}
          >
            <input {...getInputProps()} />
            <Upload className="mx-auto h-12 w-12 text-gray-400 mb-4" />
            <p className="text-lg font-medium text-gray-900 mb-2">
              {isDragActive ? 'Drop image here' : 'Drag & drop an image here'}
            </p>
            <p className="text-sm text-gray-500">
              or click to select a file
            </p>
          </div>

          {/* File Info */}
          {selectedFile && (
            <div className="p-4 bg-gray-50 rounded-lg">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-gray-900">{selectedFile.name}</p>
                  <p className="text-sm text-gray-500">
                    {formatFileSize(selectedFile.size)} • {selectedFile.type}
                  </p>
                </div>
                <Badge variant="outline">Original</Badge>
              </div>
            </div>
          )}

          {/* Conversion Settings */}
          {selectedFile && (
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="format">Target Format</Label>
                <Select value={targetFormat} onValueChange={setTargetFormat}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select format" />
                  </SelectTrigger>
                  <SelectContent>
                    {formatOptions.map((format) => (
                      <SelectItem key={format.value} value={format.value}>
                        <div className="flex flex-col">
                          <span>{format.label}</span>
                          <span className="text-xs text-gray-500">{format.description}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                
                {selectedFormatOption && (
                  <div className="flex items-center space-x-2 text-sm text-gray-600">
                    <Info className="w-4 h-4" />
                    <span>{selectedFormatOption.description}</span>
                  </div>
                )}
              </div>

              {/* Quality Slider */}
              {selectedFormatOption?.supportsQuality && (
                <div className="space-y-2">
                  <Label htmlFor="quality">Quality: {quality[0]}%</Label>
                  <Slider
                    id="quality"
                    min={10}
                    max={100}
                    step={5}
                    value={quality}
                    onValueChange={setQuality}
                    className="w-full"
                  />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>Smaller file</span>
                    <span>Better quality</span>
                  </div>
                </div>
              )}

              <Button 
                onClick={convertImage} 
                disabled={isConverting}
                className="w-full"
              >
                {isConverting ? (
                  <>
                    <RefreshCw className="w-4 h-4 mr-2 animate-spin" />
                    Converting...
                  </>
                ) : (
                  'Convert Image'
                )}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Preview */}
      {previewUrl && (
        <Card>
          <CardHeader>
            <CardTitle>Preview</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>Original</Label>
                <div className="border rounded-lg overflow-hidden">
                  <img 
                    src={previewUrl} 
                    alt="Original" 
                    className="w-full h-48 object-contain bg-gray-50"
                  />
                </div>
                {selectedFile && (
                  <p className="text-sm text-gray-500 text-center">
                    {formatFileSize(selectedFile.size)}
                  </p>
                )}
              </div>

              {result && (
                <div className="space-y-2">
                  <Label>Converted ({result.format.toUpperCase()})</Label>
                  <div className="border rounded-lg overflow-hidden">
                    <img 
                      src={URL.createObjectURL(result.convertedBlob)} 
                      alt="Converted" 
                      className="w-full h-48 object-contain bg-gray-50"
                    />
                  </div>
                  <div className="text-sm text-center space-y-1">
                    <p className="text-gray-500">
                      {formatFileSize(result.convertedSize)}
                    </p>
                    <p className={`font-medium ${compressionRatio > 0 ? 'text-green-600' : 'text-red-600'}`}>
                      {compressionRatio > 0 ? `${compressionRatio}% smaller` : `${Math.abs(compressionRatio)}% larger`}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Download */}
      {result && (
        <Card>
          <CardContent className="pt-6">
            <Button onClick={downloadConverted} className="w-full">
              <Download className="w-4 h-4 mr-2" />
              Download Converted Image
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}