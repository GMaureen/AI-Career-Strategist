
import React, { useState, useRef } from 'react';
import { UploadIcon, XCircleIcon } from './Icons';

interface FileInputProps {
  label: string;
  description: string;
  acceptedMimeTypes: string;
  onFileChange: (file: File | null) => void;
}

const FileInput: React.FC<FileInputProps> = ({ label, description, acceptedMimeTypes, onFileChange }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0] || null;
    setSelectedFile(file);
    onFileChange(file);
  };
  
  const handleClearFile = () => {
    setSelectedFile(null);
    onFileChange(null);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  };

  const triggerFileSelect = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="flex-grow">
      <label className="block text-lg font-semibold text-gray-200">{label}</label>
      <p className="text-sm text-gray-400 mb-2">{description}</p>
      <div 
        onClick={triggerFileSelect}
        className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-gray-600 border-dashed rounded-md cursor-pointer hover:border-blue-500 transition duration-200 bg-gray-900/50"
      >
        <div className="space-y-1 text-center">
          <UploadIcon className="mx-auto h-12 w-12 text-gray-500" />
          <div className="flex text-sm text-gray-400">
            <p className="pl-1">
              {selectedFile ? 'Click to replace' : 'Click to upload a file'}
            </p>
            <input 
              ref={fileInputRef} 
              id={label} 
              name={label} 
              type="file" 
              className="sr-only" 
              accept={acceptedMimeTypes}
              onChange={handleFileChange}
            />
          </div>
          <p className="text-xs text-gray-500">PNG, JPG, WEBP</p>
        </div>
      </div>
      {selectedFile && (
        <div className="mt-3 flex items-center justify-between bg-gray-700/50 p-2 rounded-md">
          <span className="text-sm text-gray-300 truncate">{selectedFile.name}</span>
          <button onClick={handleClearFile} className="text-gray-400 hover:text-white">
            <XCircleIcon className="w-5 h-5"/>
          </button>
        </div>
      )}
    </div>
  );
};

export default FileInput;
