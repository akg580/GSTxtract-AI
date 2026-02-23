import React from 'react';

<<<<<<< HEAD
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
=======
const Footer = () => (
  <footer style={{ position: 'relative', zIndex: 1, borderTop: '1px solid var(--border)', background: 'rgba(255,255,255,0.7)', backdropFilter: 'blur(12px)', padding: '32px 0' }}>
    <div className="page-wrap" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '16px' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
        <div style={{ width: '28px', height: '28px', borderRadius: '8px', background: 'linear-gradient(135deg, var(--saffron), #FF8C00)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="2.5"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/></svg>
        </div>
        <span style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: '15px', color: 'var(--navy)' }}>GSTxtract</span>
        <span style={{ color: 'var(--border)', margin: '0 4px' }}>·</span>
        <span style={{ fontSize: '12px', color: 'var(--text-muted)' }}>© 2025 · Built for Indian Businesses</span>
      </div>
      <div style={{ display: 'flex', gap: '24px' }}>
        {['Privacy', 'Terms', 'Support'].map(l => (
          <a key={l} href="#" style={{ fontSize: '12px', fontWeight: 600, color: 'var(--text-muted)', textDecoration: 'none', transition: 'color 0.15s' }}
            onMouseEnter={e => e.target.style.color = 'var(--saffron)'}
            onMouseLeave={e => e.target.style.color = 'var(--text-muted)'}
          >{l}</a>
        ))}
      </div>
    </div>
  </footer>
);

export default Footer;
>>>>>>> 0ee8af4 (changes done)
