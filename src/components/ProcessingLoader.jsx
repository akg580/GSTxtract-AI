<<<<<<< HEAD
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
=======
// src/components/ProcessingLoader.jsx
import React, { useEffect, useState } from 'react';

const STAGES = [
  { id: 1, label: 'Reading document',       sub: 'Parsing file structure…' },
  { id: 2, label: 'AI extraction',          sub: 'Identifying all invoice fields…' },
  { id: 3, label: 'GST compliance check',   sub: 'Validating against CGST Rule 46…' },
  { id: 4, label: 'Finalising report',      sub: 'Computing risk & compliance score…' },
];

const AI_LABELS = {
  groq:   'Meta Llama 4 via Groq',
  openai: 'OpenAI GPT-4o',
  gemini: 'Google Gemini 1.5 Flash',
};

export default function ProcessingLoader({ stage = 0, aiService = 'groq' }) {
  const [dots, setDots] = useState('');
  useEffect(() => {
    const t = setInterval(() => setDots(d => d.length >= 3 ? '' : d + '.'), 500);
    return () => clearInterval(t);
  }, []);

  const activeStage = STAGES.find(s => s.id === stage) || STAGES[1];
  const progress    = stage > 0 ? Math.min(100, (stage / STAGES.length) * 100) : 12;

  return (
    <div style={{
      minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center',
      padding: '48px 24px', position: 'relative',
    }}>
      <div className="bg-mesh" />
      <div className="orb orb-1" style={{ opacity: 0.5 }} />

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 480, textAlign: 'center' }}>

        {/* Spinner ring */}
        <div style={{ position: 'relative', width: 112, height: 112, margin: '0 auto 40px' }}>
          <svg width="112" height="112" viewBox="0 0 112 112" style={{ position: 'absolute', inset: 0, animation: 'spin-slow 2.2s linear infinite' }}>
            <circle cx="56" cy="56" r="50" fill="none" stroke="var(--surface-2)" strokeWidth="5"/>
            <circle cx="56" cy="56" r="50" fill="none"
              stroke="url(#g)" strokeWidth="5"
              strokeLinecap="round" strokeDasharray="190 130"/>
            <defs>
              <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%"   stopColor="var(--flame)"/>
                <stop offset="50%"  stopColor="var(--amber)"/>
                <stop offset="100%" stopColor="var(--jade)"/>
              </linearGradient>
            </defs>
          </svg>
          <div style={{
            position: 'absolute', inset: 14, borderRadius: '50%',
            background: 'var(--surface)', border: '1px solid var(--line)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            boxShadow: 'var(--e1)',
          }}>
            <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="var(--flame)" strokeWidth="1.8">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/>
              <polyline points="14 2 14 8 20 8"/>
              <line x1="16" y1="13" x2="8" y2="13"/>
              <line x1="16" y1="17" x2="8" y2="17"/>
            </svg>
          </div>
        </div>

        {/* Status text */}
        <h2 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 26, color: 'var(--ink)', marginBottom: 8, letterSpacing: '-0.025em' }}>
          {activeStage.label}{dots}
        </h2>
        <p style={{ fontSize: 16, color: 'var(--ink-3)', marginBottom: 36, lineHeight: 1.6 }}>
          {activeStage.sub}
        </p>

        {/* Progress bar */}
        <div style={{ marginBottom: 40 }}>
          <div className="bar-track" style={{ height: 6 }}>
            <div className="bar-fill" style={{
              width: `${progress}%`,
              background: 'linear-gradient(90deg, var(--flame), var(--amber), var(--jade))',
            }}/>
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 8 }}>
            <span style={{ fontSize: 13, color: 'var(--ink-4)' }}>Processing</span>
            <span style={{ fontSize: 13, fontWeight: 700, color: 'var(--flame)' }}>{Math.round(progress)}%</span>
          </div>
        </div>

        {/* Stage steps */}
        <div className="card" style={{ padding: '8px 20px', textAlign: 'left' }}>
          {STAGES.map((s, i) => {
            const done   = stage > s.id;
            const active = stage === s.id;
            return (
              <div key={s.id} style={{
                display: 'flex', alignItems: 'center', gap: 14,
                padding: '13px 0',
                borderBottom: i < STAGES.length - 1 ? '1px solid var(--line)' : 'none',
                opacity: stage < s.id ? 0.38 : 1,
                transition: 'opacity 0.3s',
              }}>
                <div style={{
                  width: 30, height: 30, borderRadius: '50%', flexShrink: 0,
                  background: done ? 'var(--jade-pale)' : active ? 'var(--flame-pale)' : 'var(--surface-2)',
                  border: `2px solid ${done ? 'var(--jade)' : active ? 'var(--flame)' : 'var(--line)'}`,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  {done
                    ? <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="var(--jade)" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                    : active
                    ? <div style={{ width: 8, height: 8, borderRadius: '50%', background: 'var(--flame)', animation: 'spin-slow 1s linear infinite' }}/>
                    : <span style={{ fontSize: 12, fontWeight: 800, color: 'var(--ink-4)' }}>{i + 1}</span>}
                </div>
                <div>
                  <div style={{ fontSize: 15, fontWeight: active ? 700 : 500, color: done ? 'var(--jade)' : active ? 'var(--ink)' : 'var(--ink-3)' }}>
                    {s.label}
                  </div>
                  {active && <div style={{ fontSize: 13, color: 'var(--ink-4)', marginTop: 2 }}>{s.sub}</div>}
                </div>
              </div>
            );
          })}
        </div>

        <p style={{ marginTop: 20, fontSize: 13, color: 'var(--ink-4)' }}>
          Powered by {AI_LABELS[aiService] || aiService} · Processed securely in your browser
>>>>>>> 0ee8af4 (changes done)
        </p>
      </div>
    </div>
  );
<<<<<<< HEAD
};

export default ProcessingLoader;
=======
}
>>>>>>> 0ee8af4 (changes done)
