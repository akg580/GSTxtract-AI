import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 py-10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-2">
          <span className="font-bold text-lg text-navy-900 dark:text-white">GSTxtract</span>
          <span className="text-slate-300">|</span>
          <p className="text-sm text-slate-500 dark:text-slate-400 font-medium">
            © 2025. Built for Indian Businesses.
          </p>
        </div>
        <div className="flex gap-8">
          <a 
            className="text-sm font-semibold text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-white transition-colors" 
            href="#"
          >
            Privacy
          </a>
          <a 
            className="text-sm font-semibold text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-white transition-colors" 
            href="#"
          >
            Terms
          </a>
          <a 
            className="text-sm font-semibold text-slate-500 hover:text-blue-600 dark:text-slate-400 dark:hover:text-white transition-colors" 
            href="#"
          >
            Support
          </a>
        </div>
      </div>
    </footer>
  );
};
export default Footer;