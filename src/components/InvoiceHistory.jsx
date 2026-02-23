<<<<<<< HEAD
import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import databaseService from '../services/databaseService';
import { Search, Trash2, Eye, Download, Loader } from 'lucide-react';

const InvoiceHistory = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const [invoices, setInvoices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(null);
  const [selectedInvoice, setSelectedInvoice] = useState(null);

  useEffect(() => {
    loadInvoices();
  }, [user]);

  const loadInvoices = async () => {
    try {
      setLoading(true);
      if (user?.id) {
        const data = await databaseService.getInvoices(user.id);
        setInvoices(data || []);
      }
    } catch (error) {
      console.error('Error loading invoices:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    const term = e.target.value;
    setSearchTerm(term);
    
    if (term.trim() === '') {
      loadInvoices();
    } else {
      try {
        const results = await databaseService.searchInvoices(user.id, term);
        setInvoices(results || []);
      } catch (error) {
        console.error('Search error:', error);
      }
    }
  };

  const handleDelete = async (invoiceId) => {
    if (!window.confirm('Are you sure you want to delete this invoice?')) {
      return;
    }

    try {
      setDeleteLoading(invoiceId);
      await databaseService.deleteInvoice(invoiceId);
      setInvoices(invoices.filter(inv => inv.id !== invoiceId));
    } catch (error) {
      console.error('Delete error:', error);
      alert('Failed to delete invoice');
    } finally {
      setDeleteLoading(null);
    }
  };

  const handleDownload = (invoice) => {
    const dataStr = JSON.stringify(invoice, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `invoice-${invoice.invoice_number || invoice.id}.json`;
    link.click();
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-orange-50 to-green-50">
        <div className="text-center">
          <Loader className="w-12 h-12 text-orange-500 animate-spin mx-auto mb-4" />
          <p className="text-gray-600">Loading invoices...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 to-green-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-800 mb-2">Invoice History</h1>
          <p className="text-gray-600">View and manage your extracted invoices</p>
        </div>

        {/* Search Bar */}
        <div className="mb-6">
          <div className="relative">
            <Search className="absolute left-4 top-3 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search by invoice number, vendor name, or GSTIN..."
              value={searchTerm}
              onChange={handleSearch}
              className="w-full pl-12 pr-4 py-3 border-2 border-gray-200 rounded-lg focus:outline-none focus:border-orange-500 transition"
            />
          </div>
        </div>

        {/* Results */}
        {invoices.length === 0 ? (
          <div className="bg-white rounded-lg shadow-md p-12 text-center">
            <p className="text-gray-500 text-lg">No invoices found</p>
            <p className="text-gray-400 text-sm mt-2">Upload an invoice to get started</p>
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-md overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b">
                  <tr>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Invoice #</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Vendor</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Date</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Amount</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Confidence</th>
                    <th className="px-6 py-3 text-left text-sm font-semibold text-gray-700">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {invoices.map((invoice, idx) => (
                    <tr key={invoice.id} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                      <td className="px-6 py-4 text-sm font-medium text-gray-900">
                        {invoice.invoice_number || 'N/A'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {invoice.vendor_name || 'N/A'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-700">
                        {invoice.date ? new Date(invoice.date).toLocaleDateString() : 'N/A'}
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-900 font-semibold">
                        ₹{(invoice.total_amount || 0).toLocaleString('en-IN')}
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                          invoice.confidence_score >= 90 ? 'bg-green-100 text-green-800' :
                          invoice.confidence_score >= 70 ? 'bg-blue-100 text-blue-800' :
                          'bg-yellow-100 text-yellow-800'
                        }`}>
                          {invoice.confidence_score?.toFixed(1) || 'N/A'}%
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm">
                        <div className="flex gap-2">
                          <button
                            onClick={() => setSelectedInvoice(invoice)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                            title="View details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDownload(invoice)}
                            className="p-2 text-green-600 hover:bg-green-50 rounded-lg transition"
                            title="Download JSON"
                          >
                            <Download className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => handleDelete(invoice.id)}
                            disabled={deleteLoading === invoice.id}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition disabled:opacity-50"
                            title="Delete"
                          >
                            {deleteLoading === invoice.id ? (
                              <Loader className="w-4 h-4 animate-spin" />
                            ) : (
                              <Trash2 className="w-4 h-4" />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      {/* Details Modal */}
      {selectedInvoice && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-96 overflow-y-auto p-6">
            <div className="flex justify-between items-center mb-4">
              <h2 className="text-2xl font-bold text-gray-800">
                Invoice {selectedInvoice.invoice_number}
              </h2>
              <button
                onClick={() => setSelectedInvoice(null)}
                className="text-gray-500 hover:text-gray-700 text-2xl"
              >
                ×
              </button>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-sm text-gray-600">Vendor</p>
                <p className="font-semibold text-gray-900">{selectedInvoice.vendor_name}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Date</p>
                <p className="font-semibold text-gray-900">
                  {new Date(selectedInvoice.date).toLocaleDateString()}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Total Amount</p>
                <p className="font-semibold text-gray-900">
                  ₹{(selectedInvoice.total_amount || 0).toLocaleString('en-IN')}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">GST</p>
                <p className="font-semibold text-gray-900">
                  ₹{(selectedInvoice.total_gst || 0).toLocaleString('en-IN')}
                </p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Items</p>
                <p className="font-semibold text-gray-900">{selectedInvoice.items_count}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Confidence</p>
                <p className="font-semibold text-gray-900">{selectedInvoice.confidence_score?.toFixed(1)}%</p>
              </div>
              {selectedInvoice.full_data && (
                <div className="col-span-2">
                  <p className="text-sm text-gray-600">Full Data</p>
                  <pre className="bg-gray-50 p-3 rounded text-xs overflow-auto max-h-40">
                    {JSON.stringify(selectedInvoice.full_data, null, 2)}
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InvoiceHistory;
=======
// src/components/InvoiceHistory.jsx
import React, { useState, useEffect, useCallback } from 'react';
import { useAuth }       from '../contexts/AuthContext';
import databaseService   from '../services/databaseService';
import { exportToCSV }   from '../utils/csvExporter';

const fmtDate   = iso => iso ? new Date(iso).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }) : '—';
const fmtAmount = n   => n != null ? `₹${Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}` : '—';

const RISK_STYLE = {
  CLEAR:  { bg: 'rgba(13,155,90,0.08)',  color: 'var(--jade)' },
  LOW:    { bg: 'rgba(37,99,235,0.08)',  color: '#2563EB' },
  MEDIUM: { bg: 'rgba(217,119,6,0.08)', color: 'var(--amber)' },
  HIGH:   { bg: 'rgba(220,38,38,0.08)', color: '#DC2626' },
};

const RiskPill = ({ risk }) => {
  const s = RISK_STYLE[risk] || RISK_STYLE.LOW;
  return (
    <span style={{ padding: '4px 12px', borderRadius: 999, fontSize: 13, fontWeight: 700, background: s.bg, color: s.color, border: `1px solid ${s.bg}` }}>
      {risk || '—'}
    </span>
  );
};

export default function InvoiceHistory({ onNavigate }) {
  const { user } = useAuth();
  const [invoices,   setInvoices]   = useState([]);
  const [loading,    setLoading]    = useState(true);
  const [search,     setSearch]     = useState('');
  const [deletingId, setDeletingId] = useState(null);
  const [dbError,    setDbError]    = useState('');

  const load = useCallback(async () => {
    if (!user?.id) { setLoading(false); return; }
    if (!databaseService.isConfigured) { setLoading(false); setDbError('Database not configured. Add Supabase credentials to .env.'); return; }
    try { setLoading(true); setDbError(''); setInvoices(await databaseService.getInvoices(user.id) || []); }
    catch (err) { setDbError(`Failed to load: ${err.message}`); }
    finally { setLoading(false); }
  }, [user]);

  useEffect(() => { load(); }, [load]);

  const handleSearch = useCallback(async e => {
    const term = e.target.value; setSearch(term);
    if (!user?.id || !databaseService.isConfigured) return;
    try { setInvoices(term.trim() ? await databaseService.searchInvoices(user.id, term) : await databaseService.getInvoices(user.id)); }
    catch {}
  }, [user]);

  const handleDelete = useCallback(async id => {
    if (!window.confirm('Delete this invoice? This cannot be undone.') || !user?.id) return;
    try {
      setDeletingId(id);
      await databaseService.deleteInvoice(user.id, id);
      setInvoices(prev => prev.filter(inv => inv.id !== id));
    } catch (err) { alert(`Delete failed: ${err.message}`); }
    finally { setDeletingId(null); }
  }, [user]);

  const handleDownload = useCallback(inv => {
    if (inv.full_data) { exportToCSV(inv.full_data); return; }
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify(inv, null, 2)], { type: 'application/json' }));
    a.download = `invoice-${inv.invoice_number || inv.id}.json`;
    a.click();
  }, []);

  /* ── Not signed in ── */
  if (!user) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48 }}>
      <div className="card" style={{ maxWidth: 420, width: '100%', padding: 48, textAlign: 'center' }}>
        <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'var(--flame-pale)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px' }}>
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="var(--flame)" strokeWidth="2">
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/>
            <circle cx="12" cy="7" r="4"/>
          </svg>
        </div>
        <h2 style={{ fontFamily: 'Outfit, sans-serif', fontSize: 24, fontWeight: 800, color: 'var(--ink)', marginBottom: 10, letterSpacing: '-0.025em' }}>Sign in to view history</h2>
        <p style={{ fontSize: 16, color: 'var(--ink-3)', marginBottom: 28, lineHeight: 1.6 }}>Create a free account to save and manage all your invoices.</p>
        <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
          <button onClick={() => onNavigate('signin')} className="btn-secondary">Sign in</button>
          <button onClick={() => onNavigate('signup')} className="btn-primary">Create account</button>
        </div>
      </div>
    </div>
  );

  /* ── Loading ── */
  if (loading) return (
    <div style={{ minHeight: '60vh', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={{ textAlign: 'center' }}>
        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="var(--flame)" strokeWidth="2" style={{ animation: 'spin-slow 1s linear infinite', margin: '0 auto 14px', display: 'block' }}>
          <line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/>
          <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/>
          <line x1="2" y1="12" x2="6" y2="12"/><line x1="18" y1="12" x2="22" y2="12"/>
          <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"/><line x1="16.24" y1="7.76" x2="19.07" y2="4.93"/>
        </svg>
        <p style={{ fontSize: 16, color: 'var(--ink-3)' }}>Loading invoices…</p>
      </div>
    </div>
  );

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      <div className="bg-mesh"/>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div className="page-wrap" style={{ paddingTop: 48, paddingBottom: 72 }}>

          {/* Page header */}
          <div style={{ marginBottom: 36 }}>
            <div className="eyebrow">Your invoices</div>
            <h1 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 'clamp(28px, 5vw, 42px)', color: 'var(--ink)', marginBottom: 8, letterSpacing: '-0.035em' }}>
              Invoice History
            </h1>
            <p style={{ fontSize: 16, color: 'var(--ink-3)' }}>View, search, and manage all your extracted invoices</p>
          </div>

          {/* DB error */}
          {dbError && (
            <div style={{ marginBottom: 24, padding: '14px 18px', borderRadius: 12, background: 'rgba(217,119,6,0.06)', border: '1px solid rgba(217,119,6,0.2)', fontSize: 15, color: 'var(--amber)', fontWeight: 500 }}>
              ⚠ {dbError}
            </div>
          )}

          {/* Search */}
          <div style={{ marginBottom: 28, position: 'relative' }}>
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--ink-4)" strokeWidth="2" style={{ position: 'absolute', left: 16, top: '50%', transform: 'translateY(-50%)', pointerEvents: 'none' }}>
              <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
            </svg>
            <input type="text" placeholder="Search by invoice number, vendor, or customer…" value={search} onChange={handleSearch}
              className="input-field" style={{ paddingLeft: 46, paddingRight: 16 }}/>
          </div>

          {/* Empty state */}
          {invoices.length === 0 && !dbError ? (
            <div className="card" style={{ padding: 64, textAlign: 'center' }}>
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="var(--ink-4)" strokeWidth="1.5" style={{ margin: '0 auto 18px', display: 'block' }}>
                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/>
              </svg>
              <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 22, color: 'var(--ink)', marginBottom: 10 }}>
                {search ? 'No results found' : 'No invoices yet'}
              </h3>
              <p style={{ fontSize: 16, color: 'var(--ink-3)', marginBottom: 28 }}>
                {search ? 'Try a different search term.' : 'Upload your first invoice to get started.'}
              </p>
              {!search && (
                <button onClick={() => onNavigate('upload')} className="btn-primary">
                  Upload invoice
                </button>
              )}
            </div>
          ) : (
            <div className="card" style={{ overflow: 'hidden' }}>
              <div style={{ overflowX: 'auto' }}>
                <table className="data-table" style={{ minWidth: 860 }}>
                  <thead>
                    <tr>
                      <th>Invoice No.</th>
                      <th>Date</th>
                      <th>Vendor</th>
                      <th>Customer</th>
                      <th style={{ textAlign: 'right' }}>Total</th>
                      <th style={{ textAlign: 'center' }}>Risk</th>
                      <th style={{ textAlign: 'center' }}>Compliance</th>
                      <th style={{ textAlign: 'center' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {invoices.map(inv => (
                      <tr key={inv.id}>
                        <td>
                          <span style={{ fontFamily: 'JetBrains Mono, monospace', fontSize: 13, fontWeight: 600, color: 'var(--ink)' }}>
                            {inv.invoice_number || '—'}
                          </span>
                        </td>
                        <td style={{ color: 'var(--ink-3)' }}>{fmtDate(inv.date || inv.created_at)}</td>
                        <td>
                          <div style={{ fontWeight: 600, maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{inv.vendor_name || '—'}</div>
                          {inv.vendor_gstin && <div style={{ fontSize: 12, color: 'var(--ink-4)', fontFamily: 'JetBrains Mono, monospace', marginTop: 2 }}>{inv.vendor_gstin}</div>}
                        </td>
                        <td>
                          <div style={{ fontWeight: 600, maxWidth: 160, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{inv.customer_name || '—'}</div>
                          {inv.customer_gstin && <div style={{ fontSize: 12, color: 'var(--ink-4)', fontFamily: 'JetBrains Mono, monospace', marginTop: 2 }}>{inv.customer_gstin}</div>}
                        </td>
                        <td style={{ textAlign: 'right', fontWeight: 800, fontFamily: 'Outfit, sans-serif', fontSize: 16, color: 'var(--flame)' }}>
                          {fmtAmount(inv.total_amount)}
                        </td>
                        <td style={{ textAlign: 'center' }}><RiskPill risk={inv.overall_risk}/></td>
                        <td style={{ textAlign: 'center' }}>
                          {inv.compliance_score != null
                            ? <span style={{ fontWeight: 800, fontSize: 15, fontFamily: 'Outfit, sans-serif', color: inv.compliance_score >= 90 ? 'var(--jade)' : inv.compliance_score >= 70 ? 'var(--amber)' : '#DC2626' }}>
                                {inv.compliance_score}<span style={{ fontSize: 12, fontWeight: 500, color: 'var(--ink-3)' }}>/100</span>
                              </span>
                            : '—'}
                        </td>
                        <td style={{ textAlign: 'center' }}>
                          <div style={{ display: 'flex', gap: 6, justifyContent: 'center' }}>
                            {/* Download */}
                            <button onClick={() => handleDownload(inv)} title="Download" style={{ width: 32, height: 32, borderRadius: 8, border: '1px solid var(--line-2)', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--ink-3)', transition: 'all 0.15s' }}
                              onMouseEnter={e => e.currentTarget.style.borderColor = 'var(--jade)'}
                              onMouseLeave={e => e.currentTarget.style.borderColor = 'var(--line-2)'}>
                              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                              </svg>
                            </button>
                            {/* Delete */}
                            <button onClick={() => handleDelete(inv.id)} disabled={deletingId === inv.id} title="Delete" style={{ width: 32, height: 32, borderRadius: 8, border: '1px solid rgba(220,38,38,0.2)', background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#DC2626', transition: 'all 0.15s' }}>
                              {deletingId === inv.id
                                ? <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ animation: 'spin-slow 1s linear infinite' }}><line x1="12" y1="2" x2="12" y2="6"/><line x1="12" y1="18" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.76" y2="7.76"/><line x1="16.24" y1="16.24" x2="19.07" y2="19.07"/></svg>
                                : <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"/></svg>}
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              {/* Table footer */}
              <div style={{ padding: '14px 24px', borderTop: '1px solid var(--line)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', background: 'var(--surface-2)' }}>
                <span style={{ fontSize: 14, color: 'var(--ink-3)', fontWeight: 500 }}>{invoices.length} invoice{invoices.length !== 1 ? 's' : ''}</span>
                <span style={{ fontSize: 14, color: 'var(--ink-3)' }}>
                  Total: <strong style={{ color: 'var(--ink)', fontWeight: 700 }}>{fmtAmount(invoices.reduce((s, i) => s + (i.total_amount || 0), 0))}</strong>
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
>>>>>>> 0ee8af4 (changes done)
