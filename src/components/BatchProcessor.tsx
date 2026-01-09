'use client';

import React, { useState, useCallback } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Upload, X, Download, Play, Pause, RotateCcw } from 'lucide-react';
import { useDropzone } from 'react-dropzone';

interface BatchItem {
  id: string;
  file: File;
  status: 'pending' | 'processing' | 'completed' | 'error';
  progress: number;
  originalSize: number;
  optimizedSize?: number;
  optimizedUrl?: string;
  error?: string;
}

interface BatchProcessorProps {
  onProcess: (files: File[]) => Promise<void>;
}

export default function BatchProcessor({ onProcess }: BatchProcessorProps) {
  const [items, setItems] = useState<BatchItem[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const newItems: BatchItem[] = acceptedFiles.map(file => ({
      id: Math.random().toString(36).substr(2, 9),
      file,
      status: 'pending',
      progress: 0,
      originalSize: file.size,
    }));
    
    setItems(prev => [...prev, ...newItems]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.webp', '.gif']
    },
    multiple: true
  });

  const removeItem = (id: string) => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const clearAll = () => {
    setItems([]);
  };

  const startProcessing = async () => {
    setIsProcessing(true);
    setIsPaused(false);

    for (const item of items) {
      if (item.status === 'pending' && !isPaused) {
        setItems(prev => prev.map(i => 
          i.id === item.id ? { ...i, status: 'processing' } : i
        ));

        try {
          // Simulate processing with progress updates
          for (let progress = 0; progress <= 100; progress += 10) {
            if (isPaused) break;
            
            setItems(prev => prev.map(i => 
              i.id === item.id ? { ...i, progress } : i
            ));
            
            await new Promise(resolve => setTimeout(resolve, 200));
          }

          if (!isPaused) {
            setItems(prev => prev.map(i => 
              i.id === item.id ? { 
                ...i, 
                status: 'completed',
                progress: 100,
                optimizedSize: Math.floor(item.originalSize * 0.7),
                optimizedUrl: URL.createObjectURL(item.file)
              } : i
            ));
          }
        } catch (error) {
          setItems(prev => prev.map(i => 
            i.id === item.id ? { 
              ...i, 
              status: 'error',
              error: 'Processing failed'
            } : i
          ));
        }
      }
    }

    setIsProcessing(false);
  };

  const pauseProcessing = () => {
    setIsPaused(true);
  };

  const resumeProcessing = () => {
    setIsPaused(false);
    startProcessing();
  };

  const downloadAll = () => {
    const completedItems = items.filter(item => item.status === 'completed' && item.optimizedUrl);
    
    completedItems.forEach(item => {
      const link = document.createElement('a');
      link.href = item.optimizedUrl!;
      link.download = `optimized_${item.file.name}`;
      link.click();
    });
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const getStatusColor = (status: BatchItem['status']) => {
    switch (status) {
      case 'pending': return 'bg-gray-100 text-gray-800';
      case 'processing': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'error': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const totalItems = items.length;
  const completedItems = items.filter(item => item.status === 'completed').length;
  const errorItems = items.filter(item => item.status === 'error').length;
  const overallProgress = totalItems > 0 ? (completedItems / totalItems) * 100 : 0;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Batch Image Processor</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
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
              {isDragActive ? 'Drop images here' : 'Drag & drop images here'}
            </p>
            <p className="text-sm text-gray-500">
              or click to select multiple files
            </p>
          </div>

          {/* Controls */}
          {items.length > 0 && (
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                {!isProcessing ? (
                  <Button onClick={startProcessing} disabled={items.length === 0}>
                    <Play className="w-4 h-4 mr-2" />
                    Start Processing
                  </Button>
                ) : isPaused ? (
                  <Button onClick={resumeProcessing}>
                    <Play className="w-4 h-4 mr-2" />
                    Resume
                  </Button>
                ) : (
                  <Button onClick={pauseProcessing} variant="outline">
                    <Pause className="w-4 h-4 mr-2" />
                    Pause
                  </Button>
                )}
                
                <Button onClick={clearAll} variant="outline" disabled={isProcessing}>
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Clear All
                </Button>

                {completedItems > 0 && (
                  <Button onClick={downloadAll} variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Download All ({completedItems})
                  </Button>
                )}
              </div>

              <div className="text-sm text-gray-500">
                {totalItems} files • {completedItems} completed • {errorItems} errors
              </div>
            </div>
          )}

          {/* Overall Progress */}
          {isProcessing && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Overall Progress</span>
                <span>{Math.round(overallProgress)}%</span>
              </div>
              <Progress value={overallProgress} className="w-full" />
            </div>
          )}
        </CardContent>
      </Card>

      {/* Items List */}
      {items.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Processing Queue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {items.map((item) => (
                <div key={item.id} className="flex items-center space-x-4 p-3 border rounded-lg">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-2">
                      <p className="text-sm font-medium text-gray-900 truncate">
                        {item.file.name}
                      </p>
                      <div className="flex items-center space-x-2">
                        <Badge className={getStatusColor(item.status)}>
                          {item.status}
                        </Badge>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => removeItem(item.id)}
                          disabled={item.status === 'processing'}
                        >
                          <X className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between text-xs text-gray-500 mb-2">
                      <span>Original: {formatFileSize(item.originalSize)}</span>
                      {item.optimizedSize && (
                        <span>
                          Optimized: {formatFileSize(item.optimizedSize)} 
                          ({Math.round(((item.originalSize - item.optimizedSize) / item.originalSize) * 100)}% saved)
                        </span>
                      )}
                    </div>

                    {item.status === 'processing' && (
                      <Progress value={item.progress} className="w-full h-2" />
                    )}

                    {item.error && (
                      <p className="text-xs text-red-600 mt-1">{item.error}</p>
                    )}
                  </div>

                  {item.status === 'completed' && item.optimizedUrl && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        const link = document.createElement('a');
                        link.href = item.optimizedUrl!;
                        link.download = `optimized_${item.file.name}`;
                        link.click();
                      }}
                    >
                      <Download className="w-4 h-4" />
                    </Button>
                  )}
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}