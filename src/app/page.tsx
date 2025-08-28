
"use client";

import { useState, useCallback, useRef } from "react";
import { UploadCloud } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { FileCard } from "@/components/file-card";

export default function Home() {
  const [files, setFiles] = useState<File[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { toast } = useToast();

  const handleFiles = useCallback((incomingFiles: FileList | null) => {
    if (!incomingFiles) return;

    const newFiles = Array.from(incomingFiles);
    const uniqueNewFiles = newFiles.filter(
      (newFile) => !files.some((existingFile) => existingFile.name === newFile.name && existingFile.size === newFile.size)
    );
    
    setFiles((prevFiles) => [...prevFiles, ...uniqueNewFiles]);
    if (uniqueNewFiles.length > 0) {
      toast({
        title: "Upload complete",
        description: `${uniqueNewFiles.length} file(s) added.`,
      });
    } else if (newFiles.length > 0) {
        toast({
            variant: 'default',
            title: "Files already exist",
            description: "No new files were added.",
        });
    }

  }, [files, toast]);

  const handleDeleteFile = useCallback((fileToDelete: File) => {
    setFiles((prevFiles) => prevFiles.filter((file) => file !== fileToDelete));
  }, []);

  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };
  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    if (!isDragging) setIsDragging(true);
  };
  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    handleFiles(e.dataTransfer.files);
  };

  const onFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    handleFiles(e.target.files);
    // Reset file input to allow uploading the same file again
    if(e.target) {
      e.target.value = "";
    }
  }

  return (
    <main className="container mx-auto px-4 py-8 md:py-12">
      <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
        <div>
          <h1 className="text-3xl font-bold font-headline tracking-tight text-primary">FileDrop</h1>
          <p className="text-muted-foreground mt-1">
            A simple, beautiful way to manage your files.
          </p>
        </div>
        <Button onClick={() => fileInputRef.current?.click()}>
          <UploadCloud className="mr-2 h-4 w-4" />
          Upload Files
        </Button>
        <input
          type="file"
          ref={fileInputRef}
          onChange={onFileInputChange}
          className="hidden"
          multiple
        />
      </header>

      {files.length === 0 ? (
        <div
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onClick={() => fileInputRef.current?.click()}
          className={`relative flex flex-col items-center justify-center w-full h-64 border-2 border-dashed rounded-lg cursor-pointer transition-colors ${
            isDragging ? 'border-primary bg-primary/10' : 'border-border hover:border-primary/50 hover:bg-muted'
          }`}
        >
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-4">
            <UploadCloud className={`w-12 h-12 text-muted-foreground transition-transform duration-300 ${isDragging ? 'text-primary scale-110' : ''}`} />
            <p className={`mt-4 text-lg font-semibold transition-colors ${isDragging ? 'text-primary' : 'text-foreground'}`}>
              Drag & drop files here
            </p>
            <p className="text-sm text-muted-foreground">or click to browse</p>
          </div>
        </div>
      ) : (
        <div 
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          className={`grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 transition-all min-h-[200px] ${isDragging ? 'ring-2 ring-primary ring-offset-4 ring-offset-background rounded-lg p-2' : 'p-2 -m-2'}`}
        >
          {files.map((file) => (
            <FileCard key={`${file.name}-${file.lastModified}`} file={file} onDelete={handleDeleteFile} />
          ))}
        </div>
      )}
      {isDragging && (
        <div className="pointer-events-none fixed inset-0 bg-background/50 backdrop-blur-sm z-50 flex items-center justify-center">
            <div className="text-center">
                <UploadCloud className="w-20 h-20 text-primary mx-auto animate-pulse" />
                <p className="mt-4 text-2xl font-bold text-primary">Drop files to upload</p>
            </div>
        </div>
      )}
    </main>
  );
}
