// src/components/auth/SignUp.jsx
import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';

export default function SignUp({ onNavigate }) {
  const [fullName,  setFullName]  = useState('');
  const [email,     setEmail]     = useState('');
  const [password,  setPassword]  = useState('');
  const [confirm,   setConfirm]   = useState('');
  const [error,     setError]     = useState('');
  const [loading,   setLoading]   = useState(false);
  const { signUp } = useAuth();

  const handleSubmit = async e => {
    e.preventDefault();
    setError('');
    if (password !== confirm) { setError('Passwords do not match'); return; }
    if (password.length < 6)  { setError('Password must be at least 6 characters'); return; }
    setLoading(true);
    try { await signUp(email, password, fullName); onNavigate('upload'); }
    catch (err) { setError(err.message || 'Failed to create account'); }
    finally { setLoading(false); }
  };

  const Field = ({ label, type = 'text', value, onChange, placeholder, icon }) => (
    <div style={{ marginBottom: 20 }}>
      <label style={{ display: 'block', fontSize: 15, fontWeight: 600, color: 'var(--ink)', marginBottom: 8 }}>{label}</label>
      <div style={{ position: 'relative' }}>
        <div style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
          {icon}
        </div>
        <input type={type} value={value} onChange={e => onChange(e.target.value)} required
          placeholder={placeholder} className="input-field" style={{ paddingLeft: 42 }}/>
      </div>
    </div>
  );

  const iconProps = { width: 16, height: 16, fill: 'none', stroke: 'var(--ink-4)', strokeWidth: 2 };

  return (
    <div style={{ minHeight: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '48px 24px', position: 'relative' }}>
      <div className="bg-mesh"/><div className="orb orb-1" style={{ opacity: 0.4 }}/>

      <div style={{ position: 'relative', zIndex: 1, width: '100%', maxWidth: 440 }}>

        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div style={{ width: 52, height: 52, borderRadius: 14, background: 'linear-gradient(135deg, var(--jade), #0D7A46)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', boxShadow: '0 8px 24px rgba(13,155,90,0.28)' }}>
            <svg {...iconProps} stroke="white">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
              <circle cx="12" cy="7" r="4"/>
            </svg>
          </div>
          <h1 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 32, color: 'var(--ink)', letterSpacing: '-0.03em', marginBottom: 8 }}>
            Create your account
          </h1>
          <p style={{ fontSize: 16, color: 'var(--ink-3)', lineHeight: 1.6 }}>
            Free to start — no credit card required
          </p>
        </div>

        <div className="card" style={{ padding: '36px 36px' }}>

          {error && (
            <div style={{ marginBottom: 20, padding: '13px 16px', borderRadius: 10, background: 'rgba(220,38,38,0.05)', border: '1px solid rgba(220,38,38,0.18)', display: 'flex', gap: 10 }}>
              <svg {...iconProps} stroke="#DC2626" style={{ flexShrink: 0, marginTop: 1 }}>
                <circle cx="12" cy="12" r="10"/><line x1="15" y1="9" x2="9" y2="15"/><line x1="9" y1="9" x2="15" y2="15"/>
              </svg>
              <span style={{ fontSize: 15, color: '#DC2626' }}>{error}</span>
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <Field label="Full name" value={fullName} onChange={setFullName} placeholder="Rajesh Kumar"
              icon={<svg {...iconProps}><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>}/>
            <Field label="Email address" type="email" value={email} onChange={setEmail} placeholder="you@company.com"
              icon={<svg {...iconProps}><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>}/>
            <Field label="Password" type="password" value={password} onChange={setPassword} placeholder="Min 6 characters"
              icon={<svg {...iconProps}><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>}/>
            <Field label="Confirm password" type="password" value={confirm} onChange={setConfirm} placeholder="Repeat password"
              icon={<svg {...iconProps}><polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>}/>

            <button type="submit" disabled={loading} className="btn-primary" style={{ width: '100%', justifyContent: 'center', fontSize: 16, padding: '14px', background: 'var(--jade)', boxShadow: '0 4px 14px rgba(13,155,90,0.28)' }}>
              {loading ? 'Creating account…' : 'Create free account'}
            </button>
          </form>

          <div style={{ marginTop: 24, textAlign: 'center', borderTop: '1px solid var(--line)', paddingTop: 24 }}>
            <p style={{ fontSize: 15, color: 'var(--ink-3)' }}>
              Already have an account?{' '}
              <button onClick={() => onNavigate('signin')} style={{ background: 'none', border: 'none', cursor: 'pointer', fontSize: 15, color: 'var(--flame)', fontWeight: 700 }}>
                Sign in
              </button>
            </p>
          </div>

        </div>
      </div>
    </div>
  );
}