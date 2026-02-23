import React from 'react';

<<<<<<< HEAD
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
=======
const FEATURES = [
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--saffron)" strokeWidth="2">
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      </svg>
    ),
    title: 'CGST Rule 46 Compliance',
    desc: '16 mandatory field checks validated against the CGST Act 2017. Instantly know which fields are missing and which rule they violate.',
    tag: 'Compliance',
    tagColor: 'badge-orange',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--india-green)" strokeWidth="2">
        <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
      </svg>
    ),
    title: 'GSTIN & HSN Validation',
    desc: 'Each GSTIN is parsed for state code, PAN structure, and format. HSN codes verified for 4-8 digit standard. Intra vs inter-state tax routing checked.',
    tag: 'Validation',
    tagColor: 'badge-green',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--gold)" strokeWidth="2">
        <line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/>
      </svg>
    ),
    title: 'Math Verification',
    desc: 'Line-item taxable amounts, CGST/SGST/IGST calculations, subtotals, and final invoice total are all independently computed and cross-checked.',
    tag: 'Accuracy',
    tagColor: 'badge-gold',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--navy)" strokeWidth="2">
        <rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/>
        <rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/>
      </svg>
    ),
    title: 'Batch Processing',
    desc: 'Upload up to 10 invoices simultaneously. Each invoice gets its own full extraction and compliance report. Save hours every month.',
    tag: 'Productivity',
    tagColor: 'badge-blue',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--saffron)" strokeWidth="2">
        <path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/>
      </svg>
    ),
    title: 'Dynamic Extraction',
    desc: 'Every invoice is different. Our AI adapts to any layout — handwritten, printed, scanned, PDF — and extracts all fields specific to that invoice.',
    tag: 'AI',
    tagColor: 'badge-orange',
  },
  {
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--india-green)" strokeWidth="2">
        <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
      </svg>
    ),
    title: 'Analytics Dashboard',
    desc: 'Track invoice volume, GST outflow, vendor patterns, and compliance trends over time. Data-driven insights for smarter filing decisions.',
    tag: 'Insights',
    tagColor: 'badge-green',
  },
];

const FeaturesSection = () => (
  <section style={{ position: 'relative', zIndex: 1, paddingBottom: '80px' }}>
    <div className="page-wrap">
      <div style={{ textAlign: 'center', marginBottom: '56px' }}>
        <div className="section-eyebrow" style={{ justifyContent: 'center' }}>What we do</div>
        <h2 style={{ fontFamily: 'Syne', fontWeight: 800, fontSize: 'clamp(28px, 4vw, 48px)', color: 'var(--navy)', letterSpacing: '-0.03em', marginBottom: '16px' }}>
          Every Invoice. Fully Verified.
        </h2>
        <p style={{ maxWidth: '480px', margin: '0 auto', fontSize: '16px', color: 'var(--text-secondary)', lineHeight: 1.7 }}>
          From GSTIN validation to tax math — we check what matters so you can file with confidence.
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
        {FEATURES.map((f, i) => (
          <div key={i} className="card card-hover" style={{ padding: '28px' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: '16px' }}>
              <div style={{ width: '48px', height: '48px', borderRadius: '12px', background: 'rgba(10,22,40,0.04)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0 }}>
                {f.icon}
              </div>
              <span className={`badge ${f.tagColor}`}>{f.tag}</span>
            </div>
            <h3 style={{ fontFamily: 'Syne', fontWeight: 700, fontSize: '17px', color: 'var(--navy)', marginBottom: '10px' }}>{f.title}</h3>
            <p style={{ fontSize: '14px', color: 'var(--text-secondary)', lineHeight: 1.65 }}>{f.desc}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default FeaturesSection;
>>>>>>> 0ee8af4 (changes done)
