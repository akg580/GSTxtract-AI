import React from 'react';

const FeaturesSection = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-24">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
        {/* Upload Area Preview */}
        <div className="relative bg-slate-50 dark:bg-slate-800/50 border-2 border-dashed border-slate-400 dark:border-slate-600 rounded flex flex-col items-center justify-center p-10 transition-all duration-300 hover:border-blue-600 hover:bg-blue-50/50 dark:hover:bg-slate-800 group">
          <div className="text-center w-full max-w-sm">
            <div className="mb-6 relative mx-auto w-20 h-20 bg-white dark:bg-slate-800 rounded-sm border border-slate-200 dark:border-slate-700 flex items-center justify-center shadow-sm group-hover:-translate-y-1 transition-transform duration-300">
              <span className="material-icons-outlined text-5xl text-blue-600">cloud_upload</span>
            </div>
            <h3 className="text-2xl font-bold text-navy-900 dark:text-white mb-2">
              Drag & Drop Invoices
            </h3>
            <p className="text-slate-600 dark:text-slate-400 text-sm font-medium mb-8">
              Upload PDF, JPG, or PNG files directly.<br/> We process them securely in seconds.
            </p>
            <p className="mt-6 text-xs font-semibold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
              <span className="material-icons-outlined text-xs align-middle mr-1">lock</span>
              256-bit Encryption
            </p>
          </div>
        </div>
        
        {/* Risk Intelligence Panel */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded p-8 lg:p-10 shadow-sm flex flex-col relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-yellow-600 to-blue-600"></div>
          
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3">
              <div className="bg-orange-50 dark:bg-orange-900/20 p-2 rounded-sm border border-orange-100 dark:border-orange-900/30">
                <span className="material-icons-outlined text-orange-600 text-2xl">gpp_maybe</span>
              </div>
              <h2 className="text-2xl font-bold text-navy-900 dark:text-white">Risk Intelligence</h2>
            </div>
            <span className="bg-navy-900 text-white text-[10px] font-bold px-2 py-1 uppercase tracking-widest rounded-sm">
              New
            </span>
          </div>
          
          <p className="text-slate-700 dark:text-slate-300 mb-8 font-medium">
            Identify high-confidence risks and avoid GST notices before filing. Our AI cross-references your uploaded invoices against GSTR databases instantly.
          </p>
          
          <div className="space-y-4 mb-10 flex-grow">
            <div className="flex items-start gap-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded border-l-4 border-orange-600 shadow-sm">
              <span className="material-icons-outlined text-orange-600 mt-0.5">warning_amber</span>
              <div>
                <h4 className="text-sm font-bold text-navy-900 dark:text-white uppercase tracking-wide">
                  GSTR-1 vs 3B Mismatches
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">
                  Detect value discrepancies instantly.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded border-l-4 border-red-600 shadow-sm">
              <span className="material-icons-outlined text-red-600 mt-0.5">money_off</span>
              <div>
                <h4 className="text-sm font-bold text-navy-900 dark:text-white uppercase tracking-wide">
                  Invalid Input Tax Credit
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">
                  Flag ineligible claims before filing.
                </p>
              </div>
            </div>
            
            <div className="flex items-start gap-4 p-4 bg-slate-50 dark:bg-slate-800/50 rounded border-l-4 border-yellow-600 shadow-sm">
              <span className="material-icons-outlined text-yellow-700 dark:text-yellow-500 mt-0.5">person_off</span>
              <div>
                <h4 className="text-sm font-bold text-navy-900 dark:text-white uppercase tracking-wide">
                  Vendor Compliance Check
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">
                  Spot vendors with poor filing history.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FeaturesSection;