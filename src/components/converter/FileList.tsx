
'use client';

import React from 'react';
import { FileData, formatFileSize } from '@/lib/converter';
import { FileText, Download, X, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';

interface FileListProps {
  files: FileData[];
  onRemove: (id: string) => void;
  onDownload: (file: FileData) => void;
}

export const FileList = ({ files, onRemove, onDownload }: FileListProps) => {
  if (files.length === 0) return null;

  return (
    <div className="w-full space-y-3 mt-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex items-center justify-between px-2">
        <h4 className="text-sm font-headline font-semibold text-muted-foreground uppercase tracking-widest">
          Queue ({files.length})
        </h4>
      </div>
      
      <div className="space-y-3">
        {files.map((file) => (
          <div
            key={file.id}
            className={cn(
              "group relative overflow-hidden bg-card border border-border/50 rounded-xl p-4 transition-all duration-300",
              "hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5"
            )}
          >
            <div className="flex items-center gap-4">
              <div className={cn(
                "p-3 rounded-lg",
                file.status === 'error' ? "bg-destructive/10" : "bg-primary/5"
              )}>
                {file.status === 'processing' ? (
                  <Loader2 className="w-5 h-5 text-primary animate-spin" />
                ) : file.status === 'completed' ? (
                  <FileText className="w-5 h-5 text-primary" />
                ) : file.status === 'error' ? (
                  <AlertCircle className="w-5 h-5 text-destructive" />
                ) : (
                  <FileText className="w-5 h-5 text-muted-foreground" />
                )}
              </div>

              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <span className="text-sm font-semibold truncate text-foreground font-body">
                    {file.name}
                  </span>
                  <span className="text-[10px] text-muted-foreground font-medium uppercase bg-muted px-1.5 py-0.5 rounded">
                    {formatFileSize(file.size)}
                  </span>
                </div>
                
                {file.status === 'processing' && (
                  <Progress value={file.progress} className="h-1 mt-2 bg-primary/10" />
                )}
                
                {file.status === 'error' && (
                  <p className="text-xs text-destructive font-medium mt-1">
                    {file.error || 'Conversion failed'}
                  </p>
                )}
                
                {file.status === 'completed' && (
                  <p className="text-xs text-primary font-medium mt-1 flex items-center gap-1">
                    <CheckCircle2 className="w-3 h-3" /> Ready for download
                  </p>
                )}
              </div>

              <div className="flex items-center gap-2">
                {file.status === 'completed' && (
                  <Button
                    size="sm"
                    variant="outline"
                    className="border-primary/20 hover:bg-primary/10 hover:text-primary transition-colors h-8"
                    onClick={() => onDownload(file)}
                  >
                    <Download className="w-4 h-4 mr-2" />
                    Download
                  </Button>
                )}
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 text-muted-foreground hover:text-destructive hover:bg-destructive/10"
                  onClick={() => onRemove(file.id)}
                >
                  <X className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
