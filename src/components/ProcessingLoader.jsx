import React from 'react';

const ProcessingLoader = () => {
  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <div className="mb-8">
        <div className="w-20 h-20 mx-auto border-4 border-blue-600 border-t-transparent rounded-full animate-spin"></div>
      </div>
      
      <h3 className="text-2xl font-bold text-navy-900 dark:text-white mb-4">
        Processing Your Invoice
      </h3>
      
      <div className="space-y-3 text-slate-600 dark:text-slate-400">
        <p className="flex items-center justify-center gap-2">
          <span className="material-icons-outlined text-green-600 text-sm">check_circle</span>
          Extracting invoice data...
        </p>
        <p className="flex items-center justify-center gap-2">
          <span className="material-icons-outlined text-green-600 text-sm">check_circle</span>
          Validating GST calculations...
        </p>
        <p className="flex items-center justify-center gap-2">
          <span className="material-icons-outlined text-blue-600 text-sm animate-pulse">sync</span>
          Running risk analysis...
        </p>
      </div>
    </div>
  );
};

export default ProcessingLoader;