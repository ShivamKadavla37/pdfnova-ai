import React, { useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { UploadCloud, File, AlertCircle } from 'lucide-react';

interface FileUploaderProps {
  onFilesSelected: (files: File[]) => void;
  acceptedFileTypes?: string[];
  maxFiles?: number;
  multiple?: boolean;
  label?: string;
  subLabel?: string;
}

export const FileUploader: React.FC<FileUploaderProps> = ({
  onFilesSelected,
  acceptedFileTypes = ['.pdf'],
  maxFiles = 25,
  multiple = true,
  label = 'Choose files or drag & drop them here',
  subLabel,
}) => {
  const onDrop = useCallback(
    (acceptedFiles: File[]) => {
      if (acceptedFiles.length > 0) {
        onFilesSelected(acceptedFiles.slice(0, maxFiles));
      }
    },
    [onFilesSelected, maxFiles]
  );

  const acceptMap: Record<string, string[]> = {};
  acceptedFileTypes.forEach((ext) => {
    if (ext === '.pdf') acceptMap['application/pdf'] = ['.pdf'];
    else if (['.jpg', '.jpeg'].includes(ext)) acceptMap['image/jpeg'] = ['.jpg', '.jpeg'];
    else if (ext === '.png') acceptMap['image/png'] = ['.png'];
    else if (ext === '.webp') acceptMap['image/webp'] = ['.webp'];
    else if (['.doc', '.docx'].includes(ext))
      acceptMap['application/vnd.openxmlformats-officedocument.wordprocessingml.document'] = ['.docx'];
    else if (['.xls', '.xlsx'].includes(ext))
      acceptMap['application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'] = ['.xlsx'];
    else if (['.ppt', '.pptx'].includes(ext))
      acceptMap['application/vnd.openxmlformats-officedocument.presentationml.presentation'] = ['.pptx'];
    else if (['.html', '.htm'].includes(ext)) acceptMap['text/html'] = ['.html', '.htm'];
  });

  const { getRootProps, getInputProps, isDragActive, isDragReject } = useDropzone({
    onDrop,
    maxFiles,
    multiple,
  });

  return (
    <div
      {...getRootProps()}
      className={`relative group cursor-pointer border-2 border-dashed rounded-3xl p-8 sm:p-12 text-center transition-all duration-200 ${
        isDragActive
          ? 'border-indigo-500 bg-indigo-50/50 dark:bg-indigo-950/20 scale-[1.01]'
          : isDragReject
          ? 'border-rose-500 bg-rose-50/50 dark:bg-rose-950/20'
          : 'border-slate-300 dark:border-slate-700 bg-[#0D1528] hover:border-indigo-400 dark:hover:border-cyan-500 shadow-soft'
      }`}
    >
      <input {...getInputProps()} />

      <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-indigo-50 dark:bg-indigo-950/80 border border-indigo-100 dark:border-indigo-900/60 flex items-center justify-center text-indigo-600 text-cyan-400 group-hover:scale-110 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-sm">
        {isDragReject ? <AlertCircle className="w-8 h-8 text-rose-500" /> : <UploadCloud className="w-8 h-8" />}
      </div>

      <h3 className="text-base sm:text-lg font-bold text-slate-800 dark:text-white">
        {isDragActive ? 'Drop your files here now...' : label}
      </h3>

      <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-md mx-auto">
        {subLabel || `Supports ${acceptedFileTypes.join(', ')} up to 100MB ${multiple ? `(Up to ${maxFiles} files)` : ''}`}
      </p>

      <div className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs sm:text-sm font-semibold shadow-md transition transform group-hover:scale-105">
        <File className="w-4 h-4" />
        <span>Select File{multiple ? 's' : ''}</span>
      </div>
    </div>
  );
};
