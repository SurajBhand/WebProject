'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { Badge } from '@/components/ui/badge';
import { Play, Pause, Square, Clock, CheckCircle, XCircle } from 'lucide-react';

interface QueueItem {
  id: string;
  name: string;
  status: 'pending' | 'processing' | 'completed' | 'failed';
  progress: number;
  size: number;
  estimatedTime?: number;
}

interface QueueManagerProps {
  items: QueueItem[];
  onStart: () => void;
  onPause: () => void;
  onStop: () => void;
  isProcessing: boolean;
  isPaused: boolean;
}

export default function QueueManager({ 
  items, 
  onStart, 
  onPause, 
  onStop, 
  isProcessing, 
  isPaused 
}: QueueManagerProps) {
  const [totalProgress, setTotalProgress] = useState(0);

  useEffect(() => {
    if (items.length === 0) {
      setTotalProgress(0);
      return;
    }

    const completed = items.filter(item => item.status === 'completed').length;
    const processing = items.find(item => item.status === 'processing');
    
    let progress = (completed / items.length) * 100;
    
    if (processing) {
      progress += (processing.progress / items.length);
    }
    
    setTotalProgress(Math.min(progress, 100));
  }, [items]);

  const getStatusIcon = (status: QueueItem['status']) => {
    switch (status) {
      case 'pending':
        return <Clock className="w-4 h-4 text-gray-500" />;
      case 'processing':
        return <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />;
      case 'completed':
        return <CheckCircle className="w-4 h-4 text-green-500" />;
      case 'failed':
        return <XCircle className="w-4 h-4 text-red-500" />;
    }
  };

  const getStatusColor = (status: QueueItem['status']) => {
    switch (status) {
      case 'pending':
        return 'bg-gray-100 text-gray-800';
      case 'processing':
        return 'bg-blue-100 text-blue-800';
      case 'completed':
        return 'bg-green-100 text-green-800';
      case 'failed':
        return 'bg-red-100 text-red-800';
    }
  };

  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  const completedCount = items.filter(item => item.status === 'completed').length;
  const failedCount = items.filter(item => item.status === 'failed').length;
  const pendingCount = items.filter(item => item.status === 'pending').length;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>Processing Queue</span>
          <div className="flex items-center space-x-2">
            {!isProcessing ? (
              <Button onClick={onStart} size="sm" disabled={items.length === 0}>
                <Play className="w-4 h-4 mr-1" />
                Start
              </Button>
            ) : isPaused ? (
              <Button onClick={onStart} size="sm">
                <Play className="w-4 h-4 mr-1" />
                Resume
              </Button>
            ) : (
              <Button onClick={onPause} size="sm" variant="outline">
                <Pause className="w-4 h-4 mr-1" />
                Pause
              </Button>
            )}
            <Button onClick={onStop} size="sm" variant="outline" disabled={!isProcessing}>
              <Square className="w-4 h-4 mr-1" />
              Stop
            </Button>
          </div>
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        {/* Overall Progress */}
        {items.length > 0 && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Overall Progress</span>
              <span>{Math.round(totalProgress)}%</span>
            </div>
            <Progress value={totalProgress} className="w-full" />
            <div className="flex justify-between text-xs text-gray-500">
              <span>{completedCount} completed</span>
              <span>{failedCount} failed</span>
              <span>{pendingCount} pending</span>
            </div>
          </div>
        )}

        {/* Queue Items */}
        {items.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            No items in queue
          </div>
        ) : (
          <div className="space-y-2 max-h-64 overflow-y-auto">
            {items.map((item) => (
              <div key={item.id} className="flex items-center space-x-3 p-3 border rounded-lg">
                {getStatusIcon(item.status)}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <p className="text-sm font-medium text-gray-900 truncate">
                      {item.name}
                    </p>
                    <Badge className={getStatusColor(item.status)}>
                      {item.status}
                    </Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs text-gray-500">
                    <span>{formatFileSize(item.size)}</span>
                    {item.estimatedTime && item.status === 'processing' && (
                      <span>~{item.estimatedTime}s remaining</span>
                    )}
                  </div>
                  {item.status === 'processing' && (
                    <Progress value={item.progress} className="w-full h-1 mt-1" />
                  )}
                </div>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}