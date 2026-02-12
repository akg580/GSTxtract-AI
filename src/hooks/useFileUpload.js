import { useState } from 'react';
import { validateFile } from '../utils/fileValidator';

export const useFileUpload = () => {
  const [file, setFile] = useState(null);
  const [error, setError] = useState(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFileSelect = (selectedFile) => {
    setError(null);
    
    if (selectedFile === 'sample') {
      setFile('sample');
      return;
    }

    const validation = validateFile(selectedFile);
    
    if (!validation.valid) {
      setError(validation.error);
      return;
    }

    setFile(selectedFile);
  };

  const resetFile = () => {
    setFile(null);
    setError(null);
    setIsProcessing(false);
  };

  return {
    file,
    error,
    isProcessing,
    setIsProcessing,
    handleFileSelect,
    resetFile
  };
};
