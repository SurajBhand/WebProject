export const downloadFile = (blob: Blob, filename: string): void => {
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
};

export const downloadZip = async (files: { name: string; blob: Blob }[]): Promise<void> => {
  // Simple implementation - in production, use JSZip library
  if (files.length === 1) {
    downloadFile(files[0].blob, files[0].name);
    return;
  }
  
  // For multiple files, download individually for now
  files.forEach((file, index) => {
    setTimeout(() => {
      downloadFile(file.blob, file.name);
    }, index * 100);
  });
};

export const generateFilename = (originalName: string, suffix: string = 'optimized'): string => {
  const lastDot = originalName.lastIndexOf('.');
  const name = originalName.substring(0, lastDot);
  const ext = originalName.substring(lastDot);
  return `${name}_${suffix}${ext}`;
};

export const readFileAsArrayBuffer = (file: File): Promise<ArrayBuffer> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(reader.result as ArrayBuffer);
    reader.onerror = reject;
    reader.readAsArrayBuffer(file);
  });
};