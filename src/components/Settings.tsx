'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Switch } from '@/components/ui/Switch';
import { Slider } from '@/components/ui/Slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/Select';
import { Label } from '@/components/ui/Label';
import { Input } from '@/components/ui/Input';
import { Separator } from '@/components/ui/Separator';
import { Badge } from '@/components/ui/Badge';
import { Save, RotateCcw, Download, Trash2 } from 'lucide-react';

interface Settings {
  // Quality Settings
  defaultQuality: number;
  autoOptimize: boolean;
  preserveMetadata: boolean;
  
  // Format Settings
  defaultFormat: string;
  enableWebP: boolean;
  enableAVIF: boolean;
  
  // Processing Settings
  maxFileSize: number;
  batchSize: number;
  autoDownload: boolean;
  
  // UI Settings
  showPreview: boolean;
  compactMode: boolean;
  
  // Advanced Settings
  enableGPUAcceleration: boolean;
  cacheResults: boolean;
  maxCacheSize: number;
}

const defaultSettings: Settings = {
  defaultQuality: 85,
  autoOptimize: true,
  preserveMetadata: false,
  defaultFormat: 'webp',
  enableWebP: true,
  enableAVIF: false,
  maxFileSize: 100,
  batchSize: 10,
  autoDownload: false,
  showPreview: true,
  compactMode: false,
  enableGPUAcceleration: true,
  cacheResults: true,
  maxCacheSize: 500
};

export default function Settings() {
  const [settings, setSettings] = useState<Settings>(defaultSettings);
  const [hasChanges, setHasChanges] = useState(false);
  const [cacheSize, setCacheSize] = useState(0);

  useEffect(() => {
    // Load settings from localStorage
    try {
      const savedSettings = localStorage.getItem('imageOptimizer_settings');
      if (savedSettings) {
        const parsed = JSON.parse(savedSettings);
        setSettings({ ...defaultSettings, ...parsed });
      }
    } catch (error) {
      console.error('Failed to load settings:', error);
      setSettings(defaultSettings);
    }

    // Calculate cache size
    const calculateCacheSize = () => {
      let totalSize = 0;
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const key = localStorage.key(i);
          if (key?.startsWith('imageOptimizer_cache_')) {
            const value = localStorage.getItem(key);
            if (value) {
              totalSize += new Blob([value]).size;
            }
          }
        }
      } catch (error) {
        console.error('Failed to calculate cache size:', error);
      }
      setCacheSize(totalSize);
    };

    calculateCacheSize();
  }, []);

  const updateSetting = <K extends keyof Settings>(key: K, value: Settings[K]) => {
    setSettings(prev => ({ ...prev, [key]: value }));
    setHasChanges(true);
  };

  const saveSettings = () => {
    try {
      localStorage.setItem('imageOptimizer_settings', JSON.stringify(settings));
      setHasChanges(false);
      // Show success message
      const event = new CustomEvent('settingsSaved', { detail: { success: true } });
      window.dispatchEvent(event);
    } catch (error) {
      console.error('Failed to save settings:', error);
      // Show error message
      const event = new CustomEvent('settingsSaved', { detail: { success: false, error } });
      window.dispatchEvent(event);
    }
  };

  const resetSettings = () => {
    setSettings(defaultSettings);
    setHasChanges(true);
  };

  const clearCache = () => {
    const keys = [];
    for (let i = 0; i < localStorage.length; i++) {
      const key = localStorage.key(i);
      if (key?.startsWith('imageOptimizer_cache_')) {
        keys.push(key);
      }
    }
    
    keys.forEach(key => localStorage.removeItem(key));
    setCacheSize(0);
  };

  const exportSettings = () => {
    const dataStr = JSON.stringify(settings, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    
    const link = document.createElement('a');
    link.href = url;
    link.download = 'image-optimizer-settings.json';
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

  return (
    <div className="space-y-6">
      {/* Quality Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Quality Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Default Quality: {settings.defaultQuality}%</Label>
            <Slider
              value={[settings.defaultQuality]}
              onValueChange={([value]) => updateSetting('defaultQuality', value)}
              min={10}
              max={100}
              step={5}
              className="w-full"
            />
            <div className="flex justify-between text-xs text-gray-500">
              <span>Smaller file</span>
              <span>Better quality</span>
            </div>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Auto-optimize images</Label>
              <p className="text-sm text-gray-500">
                Automatically apply optimization when uploading
              </p>
            </div>
            <Switch
              checked={settings.autoOptimize}
              onCheckedChange={(checked) => updateSetting('autoOptimize', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Preserve metadata</Label>
              <p className="text-sm text-gray-500">
                Keep EXIF data and other metadata
              </p>
            </div>
            <Switch
              checked={settings.preserveMetadata}
              onCheckedChange={(checked) => updateSetting('preserveMetadata', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Format Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Format Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Default Output Format</Label>
            <Select
              value={settings.defaultFormat}
              onValueChange={(value) => updateSetting('defaultFormat', value)}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="jpeg">JPEG</SelectItem>
                <SelectItem value="png">PNG</SelectItem>
                <SelectItem value="webp">WebP</SelectItem>
                <SelectItem value="avif">AVIF</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Enable WebP support</Label>
              <p className="text-sm text-gray-500">
                Modern format with excellent compression
              </p>
            </div>
            <Switch
              checked={settings.enableWebP}
              onCheckedChange={(checked) => updateSetting('enableWebP', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Enable AVIF support</Label>
              <p className="text-sm text-gray-500">
                Next-gen format with superior compression
              </p>
            </div>
            <Switch
              checked={settings.enableAVIF}
              onCheckedChange={(checked) => updateSetting('enableAVIF', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Processing Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Processing Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Maximum file size: {settings.maxFileSize} MB</Label>
            <Slider
              value={[settings.maxFileSize]}
              onValueChange={([value]) => updateSetting('maxFileSize', value)}
              min={10}
              max={500}
              step={10}
              className="w-full"
            />
          </div>

          <div className="space-y-2">
            <Label>Batch processing size: {settings.batchSize} files</Label>
            <Slider
              value={[settings.batchSize]}
              onValueChange={([value]) => updateSetting('batchSize', value)}
              min={1}
              max={50}
              step={1}
              className="w-full"
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Auto-download processed images</Label>
              <p className="text-sm text-gray-500">
                Automatically download when processing completes
              </p>
            </div>
            <Switch
              checked={settings.autoDownload}
              onCheckedChange={(checked) => updateSetting('autoDownload', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* UI Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Interface Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Show preview</Label>
              <p className="text-sm text-gray-500">
                Display before/after image comparison
              </p>
            </div>
            <Switch
              checked={settings.showPreview}
              onCheckedChange={(checked) => updateSetting('showPreview', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Compact mode</Label>
              <p className="text-sm text-gray-500">
                Use smaller UI elements
              </p>
            </div>
            <Switch
              checked={settings.compactMode}
              onCheckedChange={(checked) => updateSetting('compactMode', checked)}
            />
          </div>
        </CardContent>
      </Card>

      {/* Advanced Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Advanced Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>GPU acceleration</Label>
              <p className="text-sm text-gray-500">
                Use hardware acceleration when available
              </p>
            </div>
            <Switch
              checked={settings.enableGPUAcceleration}
              onCheckedChange={(checked) => updateSetting('enableGPUAcceleration', checked)}
            />
          </div>

          <div className="flex items-center justify-between">
            <div className="space-y-0.5">
              <Label>Cache results</Label>
              <p className="text-sm text-gray-500">
                Store processed images for faster access
              </p>
            </div>
            <Switch
              checked={settings.cacheResults}
              onCheckedChange={(checked) => updateSetting('cacheResults', checked)}
            />
          </div>

          {settings.cacheResults && (
            <div className="space-y-2">
              <Label>Maximum cache size: {settings.maxCacheSize} MB</Label>
              <Slider
                value={[settings.maxCacheSize]}
                onValueChange={([value]) => updateSetting('maxCacheSize', value)}
                min={50}
                max={2000}
                step={50}
                className="w-full"
              />
            </div>
          )}

          <Separator />

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <Label>Current cache size</Label>
              <Badge variant="outline">{formatFileSize(cacheSize)}</Badge>
            </div>
            <Button
              onClick={clearCache}
              variant="outline"
              size="sm"
              disabled={cacheSize === 0}
            >
              <Trash2 className="w-4 h-4 mr-2" />
              Clear Cache
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Actions */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-wrap gap-2">
            <Button
              onClick={saveSettings}
              disabled={!hasChanges}
            >
              <Save className="w-4 h-4 mr-2" />
              Save Settings
            </Button>

            <Button
              onClick={resetSettings}
              variant="outline"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset to Defaults
            </Button>

            <Button
              onClick={exportSettings}
              variant="outline"
            >
              <Download className="w-4 h-4 mr-2" />
              Export Settings
            </Button>
          </div>

          {hasChanges && (
            <p className="text-sm text-amber-600 mt-2">
              You have unsaved changes
            </p>
          )}
        </CardContent>
      </Card>
    </div>
  );
}