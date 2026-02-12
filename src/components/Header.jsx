import React from 'react';

const Header = ({ onNavigate, currentPage }) => {
  return (
    <nav className="sticky top-0 z-50 w-full bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16 items-center">
          <div 
            className="flex-shrink-0 flex items-center gap-2 cursor-pointer" 
            onClick={() => onNavigate('home')}
          >
            <div className="w-8 h-8 bg-navy-900 rounded-sm flex items-center justify-center text-white">
              <span className="material-icons-outlined text-xl">description</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-navy-900 dark:text-white">
              GSTxtract
            </span>
          </div>
          
          <div className="hidden md:flex items-center space-x-8">
            <button 
              className={`text-sm font-semibold transition-colors uppercase tracking-wide ${
                currentPage === 'home' 
                  ? 'text-blue-600' 
                  : 'text-slate-600 dark:text-slate-300 hover:text-blue-600'
              }`}
              onClick={() => onNavigate('home')}
            >
              Home
            </button>
            <button 
              className={`text-sm font-semibold transition-colors uppercase tracking-wide ${
                currentPage === 'upload' 
                  ? 'text-blue-600' 
                  : 'text-slate-600 dark:text-slate-300 hover:text-blue-600'
              }`}
              onClick={() => onNavigate('upload')}
            >
              Upload
            </button>
            <a 
              className="text-sm font-semibold text-slate-600 dark:text-slate-300 hover:text-blue-600 transition-colors uppercase tracking-wide" 
              href="#"
            >
              Resources
            </a>
          </div>
          
          <div className="flex items-center gap-3">
            <button className="hidden sm:block text-navy-700 dark:text-white font-medium hover:text-blue-600 text-sm px-4">
              Log in
            </button>
            <button 
              onClick={() => onNavigate('upload')}
              className="bg-blue-600 hover:bg-navy-900 text-white px-5 py-2.5 text-sm font-bold rounded shadow-sm transition-colors uppercase tracking-wide"
            >
              Get Started
            </button>
            <button 
              className="md:hidden ml-2 text-navy-700 hover:text-navy-900 dark:text-slate-400 dark:hover:text-white" 
              type="button"
            >
              <span className="material-icons-outlined">menu</span>
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;