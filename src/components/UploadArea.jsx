import React from 'react';

const UploadArea = ({ onFileSelect, isProcessing }) => {
  const handleFileInput = (e) => {
    const file = e.target.files[0];
    if (file) {
      onFileSelect(file);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-navy-900 dark:text-white mb-4">
          Upload Your Invoice
        </h2>
        <p className="text-slate-600 dark:text-slate-400">
          Upload PDF, JPG, or PNG files. We'll extract all the data automatically.
        </p>
      </div>
      
      <div className="relative bg-slate-50 dark:bg-slate-800/50 border-2 border-dashed border-slate-400 dark:border-slate-600 rounded-lg p-12 text-center hover:border-blue-600 hover:bg-blue-50/30 transition-all duration-300 group">
        <input
          type="file"
          id="file-upload"
          className="hidden"
          accept=".pdf,.jpg,.jpeg,.png"
          onChange={handleFileInput}
          disabled={isProcessing}
        />
        
        <div className="mb-6">
          <div className="mx-auto w-24 h-24 bg-white dark:bg-slate-800 rounded-lg border border-slate-200 dark:border-slate-700 flex items-center justify-center shadow-sm group-hover:-translate-y-2 transition-transform duration-300">
            <span className="material-icons-outlined text-6xl text-blue-600">cloud_upload</span>
          </div>
        </div>
        
        <h3 className="text-xl font-bold text-navy-900 dark:text-white mb-2">
          Drag & Drop Your Invoice Here
        </h3>
        <p className="text-slate-600 dark:text-slate-400 mb-6">
          or click the button below to browse
        </p>
        
        <label
          htmlFor="file-upload"
          className={`inline-flex items-center gap-2 px-6 py-3 rounded-lg font-bold text-white transition-all cursor-pointer ${
            isProcessing 
              ? 'bg-slate-400 cursor-not-allowed' 
              : 'bg-blue-600 hover:bg-blue-700 shadow-md hover:shadow-lg'
          }`}
        >
          <span className="material-icons-outlined">folder_open</span>
          {isProcessing ? 'Processing...' : 'Choose File'}
        </label>
        
        <p className="mt-6 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
          <span className="material-icons-outlined text-xs align-middle mr-1">lock</span>
          256-bit Encryption • Max 10MB
        </p>
      </div>
      
      <div className="mt-8 text-center">
        <p className="text-sm text-slate-500 dark:text-slate-400 mb-4">
          Don't have an invoice? Try our sample:
        </p>
        <button
          onClick={() => onFileSelect('sample')}
          disabled={isProcessing}
          className="text-blue-600 hover:text-blue-700 font-semibold text-sm underline disabled:opacity-50"
        >
          Load Sample Invoice
        </button>
      </div>
    </div>
  );
};

export default UploadArea;