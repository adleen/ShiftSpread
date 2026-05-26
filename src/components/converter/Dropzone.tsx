
'use client';

import React, { useCallback, useState } from 'react';
import { UploadCloud, FileText, CheckCircle2, AlertCircle } from 'lucide-react';
import { cn } from '@/lib/utils';

interface DropzoneProps {
  onFilesAdded: (files: File[]) => void;
  isProcessing?: boolean;
}

export const Dropzone = ({ onFilesAdded, isProcessing }: DropzoneProps) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  }, []);

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const droppedFiles = Array.from(e.dataTransfer.files).filter(
        (file) => file.type === 'text/csv' || file.name.endsWith('.csv')
      );
      if (droppedFiles.length > 0) {
        onFilesAdded(droppedFiles);
      }
    },
    [onFilesAdded]
  );

  const handleFileInput = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      if (e.target.files) {
        const selectedFiles = Array.from(e.target.files).filter(
          (file) => file.type === 'text/csv' || file.name.endsWith('.csv')
        );
        onFilesAdded(selectedFiles);
      }
    },
    [onFilesAdded]
  );

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={cn(
        'relative group cursor-pointer transition-all duration-300 ease-in-out',
        'border-2 border-dashed rounded-2xl p-12 text-center',
        'flex flex-col items-center justify-center gap-4',
        isDragging
          ? 'border-primary bg-primary/5 scale-[1.02]'
          : 'border-muted-foreground/20 hover:border-primary/50 hover:bg-muted/30',
        isProcessing && 'pointer-events-none opacity-80'
      )}
    >
      <input
        type="file"
        multiple
        accept=".csv"
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
        onChange={handleFileInput}
      />
      
      <div className={cn(
        "p-4 rounded-full bg-primary/10 transition-transform duration-300",
        isDragging ? "scale-110" : "group-hover:scale-105",
        isProcessing && "animate-pulse-violet"
      )}>
        <UploadCloud className="w-12 h-12 text-primary" />
      </div>

      <div className="space-y-2">
        <h3 className="text-2xl font-headline font-bold text-foreground">
          {isDragging ? "Release to convert" : "Drop CSV files here"}
        </h3>
        <p className="text-muted-foreground font-body">
          or click to browse your computer
        </p>
      </div>

      <div className="flex gap-4 mt-4 text-xs font-medium uppercase tracking-wider text-muted-foreground">
        <div className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
          <span>High Speed</span>
        </div>
        <div className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
          <span>Client Side</span>
        </div>
        <div className="flex items-center gap-1.5">
          <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
          <span>No Limits</span>
        </div>
      </div>
    </div>
  );
};
