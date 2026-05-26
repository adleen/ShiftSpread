
import Papa from 'papaparse';
import * as XLSX from 'xlsx';

export type FileStatus = 'queued' | 'processing' | 'completed' | 'error';

export interface FileData {
  id: string;
  name: string;
  size: number;
  status: FileStatus;
  blob?: Blob;
  error?: string;
  progress: number;
}

export const sanitizeCsv = (content: string): string => {
  // Remove UTF-8 BOM if present
  let cleaned = content.replace(/^\uFEFF/, '');
  
  // Standardize common whitespace issues
  cleaned = cleaned.trim();
  
  return cleaned;
};

export const convertCsvToXlsx = async (file: File): Promise<Blob> => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = async (e) => {
      try {
        const content = e.target?.result as string;
        const sanitizedContent = sanitizeCsv(content);

        // Robust parsing using PapaParse
        const result = Papa.parse(sanitizedContent, {
          header: false,
          skipEmptyLines: true,
          dynamicTyping: true,
        });

        if (result.errors.length > 0 && result.data.length === 0) {
          throw new Error('Could not parse CSV. Please check formatting.');
        }

        // Create a worksheet from the parsed data
        const ws = XLSX.utils.aoa_to_sheet(result.data as any[][]);
        const wb = XLSX.utils.book_new();
        XLSX.utils.book_append_sheet(wb, ws, 'Sheet1');

        // Generate binary XLSX data
        const excelBuffer = XLSX.write(wb, {
          bookType: 'xlsx',
          type: 'array',
        });

        const blob = new Blob([excelBuffer], {
          type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        });

        resolve(blob);
      } catch (err) {
        reject(err instanceof Error ? err.message : 'An unknown error occurred during conversion');
      }
    };

    reader.onerror = () => {
      reject('Failed to read the file.');
    };

    reader.readAsText(file);
  });
};

export const formatFileSize = (bytes: number): string => {
  if (bytes === 0) return '0 Bytes';
  const k = 1024;
  const sizes = ['Bytes', 'KB', 'MB', 'GB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
};
