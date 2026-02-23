<<<<<<< HEAD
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
=======
import React, { useState } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'upload', label: 'Upload' },
  { id: 'history', label: 'History' },
  { id: 'analytics', label: 'Analytics' },
];

const LANGS = [
  { code: 'en', label: 'EN' },
  { code: 'hi', label: 'HI' },
  { code: 'ta', label: 'TA' },
];

const Header = ({ onNavigate, currentPage }) => {
  const { user, signOut } = useAuth();
  const { language, changeLanguage } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleSignOut = async () => {
    try { await signOut(); onNavigate('home'); } catch (e) {}
  };

  return (
    <>
      <nav style={{
        position: 'sticky', top: 0, zIndex: 100,
        background: 'rgba(248,245,240,0.85)',
        backdropFilter: 'blur(20px)',
        WebkitBackdropFilter: 'blur(20px)',
        borderBottom: '1px solid var(--border)',
        boxShadow: '0 1px 12px rgba(10,22,40,0.06)',
      }}>
        <div className="page-wrap" style={{ display: 'flex', alignItems: 'center', height: '64px', gap: '24px' }}>

          {/* Logo */}
          <button
            onClick={() => onNavigate('home')}
            style={{ display: 'flex', alignItems: 'center', gap: '10px', background: 'none', border: 'none', cursor: 'pointer', flexShrink: 0 }}
          >
            <div style={{
              width: '36px', height: '36px', borderRadius: '10px',
              background: 'linear-gradient(135deg, var(--saffron) 0%, #FF8C00 100%)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              boxShadow: '0 4px 12px rgba(255,107,0,0.3)',
            }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5">
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
                <polyline points="14 2 14 8 20 8"/>
                <line x1="16" y1="13" x2="8" y2="13"/>
                <line x1="16" y1="17" x2="8" y2="17"/>
                <polyline points="10 9 9 9 8 9"/>
              </svg>
            </div>
            <span style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '18px', color: 'var(--navy)', letterSpacing: '-0.02em' }}>
              GSTxtract
            </span>
          </button>

          {/* Desktop Nav */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '2px', flex: 1 }} className="hidden md:flex">
            {NAV_LINKS.map(link => (
              <button
                key={link.id}
                onClick={() => onNavigate(link.id)}
                style={{
                  padding: '7px 16px', borderRadius: '8px', border: 'none', cursor: 'pointer',
                  fontFamily: 'Syne', fontWeight: 600, fontSize: '13px', letterSpacing: '0.01em',
                  background: currentPage === link.id ? 'rgba(255,107,0,0.08)' : 'transparent',
                  color: currentPage === link.id ? 'var(--saffron)' : 'var(--text-secondary)',
                  transition: 'all 0.15s',
                }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* Right actions */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginLeft: 'auto', flexShrink: 0 }}>

            {/* Language */}
            <div style={{ display: 'flex', gap: '2px', background: 'rgba(10,22,40,0.05)', borderRadius: '8px', padding: '3px' }}>
              {LANGS.map(l => (
                <button
                  key={l.code}
                  onClick={() => changeLanguage(l.code)}
                  style={{
                    padding: '4px 10px', borderRadius: '6px', border: 'none', cursor: 'pointer',
                    fontFamily: 'Syne', fontWeight: 700, fontSize: '11px', letterSpacing: '0.06em',
                    background: language === l.code ? 'var(--bg-card)' : 'transparent',
                    color: language === l.code ? 'var(--navy)' : 'var(--text-muted)',
                    boxShadow: language === l.code ? 'var(--shadow-sm)' : 'none',
                    transition: 'all 0.15s',
                  }}
                >
                  {l.label}
                </button>
              ))}
            </div>

            {user ? (
              <>
                <span style={{ fontSize: '12px', color: 'var(--text-muted)', display: 'none' }} className="sm:block">
                  {user.email?.split('@')[0]}
                </span>
                <button onClick={handleSignOut} className="btn-secondary" style={{ fontSize: '12px', padding: '8px 16px' }}>
                  Sign Out
                </button>
              </>
            ) : (
              <>
                <button onClick={() => onNavigate('signin')} className="btn-secondary" style={{ fontSize: '13px', padding: '9px 18px' }}>
                  Sign In
                </button>
                <button onClick={() => onNavigate('signup')} className="btn-primary" style={{ fontSize: '13px', padding: '9px 18px' }}>
                  Get Started
                </button>
              </>
            )}

            {/* Mobile menu */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px', color: 'var(--navy)' }}
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                {menuOpen ? <><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></> : <><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></>}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <div style={{ borderTop: '1px solid var(--border)', padding: '12px 24px 16px', background: 'rgba(248,245,240,0.95)' }} className="md:hidden">
            {NAV_LINKS.map(link => (
              <button
                key={link.id}
                onClick={() => { onNavigate(link.id); setMenuOpen(false); }}
                style={{
                  display: 'block', width: '100%', padding: '12px 0', textAlign: 'left',
                  background: 'none', border: 'none', cursor: 'pointer',
                  fontFamily: 'Syne', fontWeight: 600, fontSize: '15px',
                  color: currentPage === link.id ? 'var(--saffron)' : 'var(--text-primary)',
                  borderBottom: '1px solid var(--border)',
                }}
              >
                {link.label}
              </button>
            ))}
          </div>
        )}
      </nav>
    </>
  );
};

export default Header;
>>>>>>> 0ee8af4 (changes done)
