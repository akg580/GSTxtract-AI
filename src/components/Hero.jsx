<<<<<<< HEAD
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
=======
import React, { useEffect, useRef } from 'react';

// ─── Animated floating particles ─────────────────────────────────────────────
function ParticleCanvas() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let raf;
    const particles = [];
    const resize = () => { canvas.width = window.innerWidth; canvas.height = window.innerHeight; };
    resize();
    window.addEventListener('resize', resize);

    // Seed particles
    for (let i = 0; i < 55; i++) {
      particles.push({
        x: Math.random() * window.innerWidth,
        y: Math.random() * window.innerHeight,
        r: Math.random() * 2.5 + 0.5,
        dx: (Math.random() - 0.5) * 0.3,
        dy: (Math.random() - 0.5) * 0.3,
        alpha: Math.random() * 0.4 + 0.1,
        color: Math.random() > 0.5 ? '255,107,0' : Math.random() > 0.5 ? '11,123,62' : '212,168,67',
      });
    }

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${p.alpha})`;
        ctx.fill();
        p.x += p.dx; p.y += p.dy;
        if (p.x < 0) p.x = canvas.width;
        if (p.x > canvas.width) p.x = 0;
        if (p.y < 0) p.y = canvas.height;
        if (p.y > canvas.height) p.y = 0;
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => { cancelAnimationFrame(raf); window.removeEventListener('resize', resize); };
  }, []);
  return <canvas ref={canvasRef} style={{ position: 'fixed', inset: 0, zIndex: 0, pointerEvents: 'none', opacity: 0.7 }} />;
}

const TICKER_ITEMS = [
  '✦ GST COMPLIANT', '✦ RULE 46 VERIFIED', '✦ AI-POWERED EXTRACTION',
  '✦ CGST ACT 2017', '✦ BATCH PROCESSING', '✦ REAL-TIME VALIDATION',
  '✦ GSTIN VERIFIED', '✦ HSN CODE CHECK', '✦ ZERO MANUAL ENTRY',
];

const Hero = ({ onGetStarted }) => {
  return (
    <>
      {/* Global background layers */}
      <div className="bg-mesh" />
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />
      <ParticleCanvas />

      {/* Hero content */}
      <section style={{ position: 'relative', zIndex: 1, paddingTop: '80px', paddingBottom: '64px' }}>
        <div className="page-wrap">
          {/* Eyebrow */}
          <div className="fade-in-up" style={{ display: 'flex', justifyContent: 'center', marginBottom: '32px' }}>
            <div style={{
              display: 'inline-flex', alignItems: 'center', gap: '10px',
              padding: '8px 20px', borderRadius: '100px',
              background: 'rgba(255,107,0,0.08)', border: '1px solid rgba(255,107,0,0.2)',
            }}>
              <span style={{
                width: '8px', height: '8px', borderRadius: '50%',
                background: 'var(--saffron)',
                boxShadow: '0 0 0 3px rgba(255,107,0,0.25)',
                animation: 'pulse-ring 2s infinite',
                display: 'block', flexShrink: 0,
              }} />
              <span style={{ fontSize: '12px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--saffron)' }}>
                AI-Powered · GST Compliant · Built for India
              </span>
            </div>
          </div>

          {/* Main headline */}
          <div className="fade-in-up-delay-1" style={{ textAlign: 'center', marginBottom: '28px' }}>
            <h1 style={{
              fontSize: 'clamp(42px, 7vw, 86px)',
              fontWeight: 800, lineHeight: 1.05,
              letterSpacing: '-0.035em',
              color: 'var(--navy)',
            }}>
              Extract. Validate.{' '}
              <span style={{
                background: 'linear-gradient(135deg, var(--saffron) 0%, var(--gold) 60%, var(--india-green) 100%)',
                WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
              }}>
                File with Confidence.
              </span>
            </h1>
          </div>

          {/* Sub */}
          <div className="fade-in-up-delay-2" style={{ textAlign: 'center', marginBottom: '48px' }}>
            <p style={{
              maxWidth: '560px', margin: '0 auto',
              fontSize: '18px', lineHeight: 1.7,
              color: 'var(--text-secondary)', fontWeight: 400,
            }}>
              Upload any GST invoice — our AI extracts every field, validates against
              <strong style={{ color: 'var(--text-primary)' }}> CGST Rule 46 </strong>
              government compliance standards, and flags errors before you file.
            </p>
          </div>

          {/* CTAs */}
          <div className="fade-in-up-delay-3" style={{ display: 'flex', justifyContent: 'center', gap: '16px', flexWrap: 'wrap', marginBottom: '64px' }}>
            <button onClick={onGetStarted} className="btn-primary" style={{ fontSize: '16px', padding: '16px 36px' }}>
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
              </svg>
              Upload Invoice
            </button>
            <button
              onClick={onGetStarted}
              className="btn-secondary"
              style={{ fontSize: '15px', padding: '16px 32px' }}
            >
              Try Sample Invoice →
            </button>
          </div>

          {/* Stats strip */}
          <div className="fade-in-up-delay-3" style={{ display: 'flex', justifyContent: 'center', gap: '12px', flexWrap: 'wrap', marginBottom: '72px' }}>
            {[
              { n: '99.2%', label: 'Extraction Accuracy' },
              { n: '< 5s', label: 'Processing Time' },
              { n: '16+', label: 'Compliance Checks' },
              { n: '3', label: 'AI Providers' },
            ].map(s => (
              <div key={s.n} className="card-glass" style={{
                padding: '16px 28px', textAlign: 'center', minWidth: '130px',
              }}>
                <div style={{ fontSize: '26px', fontWeight: 800, fontFamily: 'Syne', color: 'var(--navy)', lineHeight: 1 }}>{s.n}</div>
                <div style={{ fontSize: '11px', fontWeight: 600, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--text-muted)', marginTop: '4px' }}>{s.label}</div>
              </div>
            ))}
          </div>

          {/* Compliance badges preview */}
          <div className="fade-in-up-delay-3" style={{ display: 'flex', justifyContent: 'center', gap: '8px', flexWrap: 'wrap' }}>
            {['CGST Rule 46', 'GSTIN Validation', 'HSN Code Verify', 'Tax Calc Check', 'Supply Type Match', 'Invoice Sequence'].map(t => (
              <span key={t} className="badge badge-navy" style={{ fontSize: '11px', padding: '5px 12px' }}>
                ✓ {t}
              </span>
            ))}
          </div>
        </div>

        {/* Scrolling ticker */}
        <div style={{ marginTop: '72px', borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)', padding: '14px 0', overflow: 'hidden', background: 'rgba(255,255,255,0.5)' }}>
          <div className="ticker-content">
            {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
              <span key={i} style={{
                fontSize: '12px', fontWeight: 700, letterSpacing: '0.1em',
                color: i % 3 === 0 ? 'var(--saffron)' : i % 3 === 1 ? 'var(--india-green)' : 'var(--text-muted)',
                marginRight: '40px',
              }}>{item}</span>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default Hero;
>>>>>>> 0ee8af4 (changes done)
