import React from 'react';

const Hero = ({ onGetStarted }) => {
  return (
    <div className="relative pt-16 pb-12 sm:pt-20 sm:pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="inline-flex items-center px-3 py-1.5 rounded-sm border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-xs font-bold text-navy-700 uppercase tracking-widest mb-8 shadow-sm">
          <span className="w-2 h-2 rounded-full bg-yellow-600 mr-2"></span>
          AI-Powered Invoice Intelligence
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-navy-900 dark:text-white mb-6">
          Invoice Processing <br className="hidden sm:block"/>
          <span className="text-blue-600">Made Intelligent</span>
        </h1>
        
        <p className="max-w-2xl mx-auto text-lg text-slate-600 dark:text-slate-400 mb-10 leading-relaxed font-medium">
          Automate data extraction with 99% accuracy. Streamline GST compliance and identify vendor risks before you file.
        </p>
        
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded shadow-sm">
            <span className="material-icons-outlined text-green-600 text-sm">check_circle</span>
            <span className="text-sm font-bold text-navy-900 dark:text-white">99.8% Accuracy</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded shadow-sm">
            <span className="material-icons-outlined text-blue-600 text-sm">verified</span>
            <span className="text-sm font-bold text-navy-900 dark:text-white">GST Compliant</span>
          </div>
          <div className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded shadow-sm">
            <span className="material-icons-outlined text-yellow-600 text-sm">bolt</span>
            <span className="text-sm font-bold text-navy-900 dark:text-white">Instant Sync</span>
          </div>
        </div>
        
        <button 
          onClick={onGetStarted}
          className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 px-8 rounded-lg shadow-lg transition-all transform hover:scale-105 text-lg"
        >
          Start Processing Invoices →
        </button>
      </div>
    </div>
  );
};

export default Hero;