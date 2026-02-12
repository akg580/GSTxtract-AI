import React, { useState, useRef } from 'react';
import { Upload, File, X, CheckCircle, AlertCircle } from 'lucide-react';
import { useLanguage } from '../contexts/LanguageContext';

const UploadArea = ({ onFileSelect, onBatchSelect, isProcessing }) => {
  const [selectedFiles, setSelectedFiles] = useState([]);
  const [isDragging, setIsDragging] = useState(false);
  const [batchMode, setBatchMode] = useState(false);
  const fileInputRef = useRef(null);
  const { t } = useLanguage();

  const handleDragEnter = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);

    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
  };

  const handleFileInput = (e) => {
    const files = Array.from(e.target.files);
    handleFiles(files);
  };

  const handleFiles = (files) => {
    const validFiles = files.filter(file => {
      const validTypes = ['application/pdf', 'image/png', 'image/jpeg', 'image/jpg'];
      return validTypes.includes(file.type) && file.size < 10 * 1024 * 1024; // 10MB limit
    });

    if (batchMode) {
      setSelectedFiles(prev => [...prev, ...validFiles].slice(0, 10)); // Max 10 files
    } else {
      if (validFiles.length > 0) {
        onFileSelect(validFiles[0]);
      }
    }
  };

  const removeFile = (index) => {
    setSelectedFiles(prev => prev.filter((_, i) => i !== index));
  };

  const processBatch = () => {
    if (selectedFiles.length > 0 && onBatchSelect) {
      onBatchSelect(selectedFiles);
    }
  };

  const formatFileSize = (bytes) => {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-white to-green-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 py-12 px-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            {t('uploadTitle')}
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            {t('uploadSubtitle')}
          </p>
        </div>

        {/* Batch Mode Toggle */}
        <div className="flex justify-center mb-6">
          <div className="inline-flex rounded-lg border border-gray-300 dark:border-slate-600 p-1 bg-white dark:bg-slate-800">
            <button
              onClick={() => {
                setBatchMode(false);
                setSelectedFiles([]);
              }}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                !batchMode
                  ? 'bg-gradient-to-r from-orange-500 to-green-600 text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700'
              }`}
            >
              Single Upload
            </button>
            <button
              onClick={() => setBatchMode(true)}
              className={`px-6 py-2 rounded-md text-sm font-medium transition-colors ${
                batchMode
                  ? 'bg-gradient-to-r from-orange-500 to-green-600 text-white'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-slate-700'
              }`}
            >
              {t('batchProcessing')}
            </button>
          </div>
        </div>

        {/* Upload Area */}
        <div
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
          onDragOver={handleDragOver}
          onDrop={handleDrop}
          className={`border-2 border-dashed rounded-2xl p-12 text-center transition-all ${
            isDragging
              ? 'border-orange-500 bg-orange-50 dark:bg-orange-900/20'
              : 'border-gray-300 dark:border-slate-600 bg-white dark:bg-slate-800'
          }`}
        >
          <div className="flex flex-col items-center">
            <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-4 ${
              isDragging
                ? 'bg-orange-100 dark:bg-orange-900/40'
                : 'bg-gray-100 dark:bg-slate-700'
            }`}>
              <Upload className={`w-10 h-10 ${
                isDragging ? 'text-orange-600' : 'text-gray-400'
              }`} />
            </div>

            <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">
              {isDragging ? 'Drop files here' : 'Drag & drop your invoices'}
            </h3>
            
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              {t('supportedFormats')}<br/>
              {batchMode && `(Max 10 files, ${10 - selectedFiles.length} remaining)`}
            </p>

            <input
              ref={fileInputRef}
              type="file"
              multiple={batchMode}
              accept=".pdf,.png,.jpg,.jpeg"
              onChange={handleFileInput}
              className="hidden"
            />

            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isProcessing || (batchMode && selectedFiles.length >= 10)}
              className="px-8 py-3 bg-gradient-to-r from-orange-500 to-green-600 text-white rounded-lg font-medium hover:shadow-lg transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {t('selectFiles')}
            </button>
          </div>
        </div>

        {/* Selected Files List (Batch Mode) */}
        {batchMode && selectedFiles.length > 0 && (
          <div className="mt-8 bg-white dark:bg-slate-800 rounded-2xl shadow-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Selected Files ({selectedFiles.length})
              </h3>
              <button
                onClick={() => setSelectedFiles([])}
                className="text-sm text-red-600 dark:text-red-400 hover:text-red-700"
              >
                Clear All
              </button>
            </div>

            <div className="space-y-3 max-h-96 overflow-y-auto">
              {selectedFiles.map((file, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 bg-gray-50 dark:bg-slate-700 rounded-lg"
                >
                  <div className="flex items-center space-x-3 flex-1 min-w-0">
                    <File className="w-8 h-8 text-orange-600 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-gray-900 dark:text-white truncate">
                        {file.name}
                      </p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">
                        {formatFileSize(file.size)}
                      </p>
                    </div>
                  </div>
                  <button
                    onClick={() => removeFile(index)}
                    className="ml-4 p-1 hover:bg-red-100 dark:hover:bg-red-900/20 rounded text-red-600 dark:text-red-400"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>
              ))}
            </div>

            <button
              onClick={processBatch}
              disabled={isProcessing}
              className="mt-6 w-full px-6 py-3 bg-gradient-to-r from-orange-500 to-green-600 text-white rounded-lg font-medium hover:shadow-lg transition-shadow disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isProcessing ? 'Processing...' : `Process ${selectedFiles.length} Invoice${selectedFiles.length > 1 ? 's' : ''}`}
            </button>
          </div>
        )}

        {/* Tips */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700">
            <CheckCircle className="w-8 h-8 text-green-600 mb-2" />
            <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Best Quality</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Upload clear, high-resolution PDFs for best accuracy
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700">
            <CheckCircle className="w-8 h-8 text-green-600 mb-2" />
            <h4 className="font-semibold text-gray-900 dark:text-white mb-1">Batch Process</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Process up to 10 invoices at once to save time
            </p>
          </div>
          <div className="bg-white dark:bg-slate-800 rounded-lg p-4 border border-gray-200 dark:border-slate-700">
            <AlertCircle className="w-8 h-8 text-orange-600 mb-2" />
            <h4 className="font-semibold text-gray-900 dark:text-white mb-1">File Size</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Each file must be under 10MB for processing
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UploadArea;
