
'use client';

import React, { useState, useCallback } from 'react';
import { Dropzone } from '@/components/converter/Dropzone';
import { FileList } from '@/components/converter/FileList';
import { FileData, convertCsvToXlsx } from '@/lib/converter';
import { ShieldCheck, Zap, Download } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Toaster } from '@/components/ui/toaster';
import { useToast } from '@/hooks/use-toast';

export default function Home() {
  const [files, setFiles] = useState<FileData[]>([]);
  const { toast } = useToast();

  const handleFilesAdded = useCallback(async (newFiles: File[]) => {
    const fileEntries: FileData[] = newFiles.map((file) => ({
      id: Math.random().toString(36).substring(7),
      name: file.name.replace(/\.csv$/i, '.xlsx'),
      size: file.size,
      status: 'processing',
      progress: 0,
    }));

    setFiles((prev) => [...fileEntries, ...prev]);

    // Start converting each file
    fileEntries.forEach(async (entry, index) => {
      const sourceFile = newFiles[index];
      try {
        // Simulated progress steps for better UX
        updateFile(entry.id, { progress: 30 });
        
        const blob = await convertCsvToXlsx(sourceFile);
        
        updateFile(entry.id, {
          progress: 100,
          status: 'completed',
          blob: blob,
        });
      } catch (err) {
        updateFile(entry.id, {
          status: 'error',
          error: err instanceof Error ? err.message : 'Conversion failed',
        });
        toast({
          variant: 'destructive',
          title: 'Conversion Error',
          description: `Failed to convert ${sourceFile.name}`,
        });
      }
    });
  }, [toast]);

  const updateFile = (id: string, updates: Partial<FileData>) => {
    setFiles((prev) =>
      prev.map((f) => (f.id === id ? { ...f, ...updates } : f))
    );
  };

  const removeFile = (id: string) => {
    setFiles((prev) => prev.filter((f) => f.id !== id));
  };

  const downloadFile = (file: FileData) => {
    if (!file.blob) return;
    const url = URL.createObjectURL(file.blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = file.name;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const downloadAll = () => {
    files.filter(f => f.status === 'completed').forEach(downloadFile);
  };

  const hasCompletedFiles = files.some(f => f.status === 'completed');

  return (
    <main className="min-h-screen bg-background relative overflow-hidden selection:bg-primary/20 selection:text-primary">
      {/* Abstract Background Accents */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary/5 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-secondary/5 rounded-full blur-[120px] pointer-events-none" />

      <div className="container mx-auto max-w-4xl px-6 py-12 md:py-24 flex flex-col items-center">
        {/* Header Section */}
        <div className="text-center space-y-4 mb-16 animate-in fade-in slide-in-from-top-4 duration-700">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest mb-4">
            <Zap className="w-3 h-3 fill-current" />
            <span>Instant Client-Side Transformation</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-headline font-bold text-foreground tracking-tight leading-tight">
            Shift<span className="text-primary">Spread</span>
          </h1>
          <p className="text-lg md:text-xl text-muted-foreground font-body max-w-2xl mx-auto">
            The fastest way to transform CSV data into professional Excel workbooks. 
            Secure, anonymous, and entirely in your browser.
          </p>
        </div>

        {/* Converter Workspace */}
        <div className="w-full bg-card/30 backdrop-blur-xl border border-white/5 rounded-3xl p-6 md:p-10 shadow-2xl relative">
          <Dropzone onFilesAdded={handleFilesAdded} />
          
          <FileList 
            files={files} 
            onRemove={removeFile} 
            onDownload={downloadFile} 
          />

          {hasCompletedFiles && (
            <div className="flex justify-center mt-8 pt-6 border-t border-white/5">
              <Button 
                onClick={downloadAll}
                className="bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl px-8 py-6 text-lg font-headline font-semibold shadow-lg shadow-primary/20 group transition-all"
              >
                <Download className="w-5 h-5 mr-2 group-hover:-translate-y-1 transition-transform" />
                Download All Processed Files
              </Button>
            </div>
          )}
        </div>

        {/* Benefits Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 w-full opacity-60 hover:opacity-100 transition-opacity duration-500">
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="p-3 rounded-2xl bg-secondary/10 text-secondary">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-headline font-bold text-lg">Zero Server Log</h3>
            <p className="text-sm text-muted-foreground">Files never leave your computer. Privacy is hardcoded.</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="p-3 rounded-2xl bg-secondary/10 text-secondary">
              <Zap className="w-6 h-6" />
            </div>
            <h3 className="font-headline font-bold text-lg">Smart Sanitization</h3>
            <p className="text-sm text-muted-foreground">Auto-detection of delimiters and encoding fixes.</p>
          </div>
          <div className="flex flex-col items-center text-center space-y-4">
            <div className="p-3 rounded-2xl bg-secondary/10 text-secondary">
              <Download className="w-6 h-6" />
            </div>
            <h3 className="font-headline font-bold text-lg">Batch Export</h3>
            <p className="text-sm text-muted-foreground">Queue hundreds of files and download in one click.</p>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-24 text-muted-foreground text-sm font-body border-t border-white/5 pt-12 w-full text-center">
          <p>© {new Date().getFullYear()} ShiftSpread. Open source client-side tools.</p>
        </footer>
      </div>
      <Toaster />
    </main>
  );
}
