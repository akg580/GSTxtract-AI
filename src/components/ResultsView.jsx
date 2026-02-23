<<<<<<< HEAD
import React, { useState } from 'react';
import InvoiceDetails from './InvoiceDetails';
import LineItemsTable from './LineItemsTable';
import PaymentSummary from './PaymentSummary';
import ConfidenceBadge from './ConfidenceBadge';

const ResultsView = ({ data, onReset, onExport }) => {
  const [activeTab, setActiveTab] = useState('details');

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header Actions */}
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold text-navy-900 dark:text-white">Invoice Processed</h2>
          <p className="text-slate-600 dark:text-slate-400 text-sm mt-1">
            {data.invoiceNumber} • {data.date}
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={onExport}
            className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-700 transition-colors"
          >
            <span className="material-icons-outlined text-sm">download</span>
            <span className="font-semibold text-sm">Export CSV</span>
          </button>
          <button
            onClick={onReset}
            className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg font-semibold text-sm transition-colors"
          >
            <span className="material-icons-outlined text-sm">upload</span>
            New Invoice
          </button>
        </div>
      </div>

      {/* Confidence Badge */}
      <ConfidenceBadge confidence={data.confidence} />

      {/* Risk Alerts */}
      {data.risks && data.risks.length > 0 && (
        <div className="mb-6 p-6 bg-orange-50 dark:bg-orange-900/20 border-l-4 border-orange-600 rounded-lg">
          <div className="flex items-start gap-3 mb-4">
            <span className="material-icons-outlined text-orange-600">warning_amber</span>
            <div>
              <h3 className="font-bold text-navy-900 dark:text-white mb-1">Risk Alert Detected</h3>
              <p className="text-sm text-slate-700 dark:text-slate-300">{data.risks[0].type}</p>
            </div>
          </div>
          <p className="text-sm text-slate-600 dark:text-slate-400 ml-8">
            {data.risks[0].description}
          </p>
          <button className="mt-4 ml-8 text-sm font-semibold text-orange-700 dark:text-orange-400 hover:text-orange-800 underline">
            Review and Override →
          </button>
        </div>
      )}

      {/* Tabs */}
      <div className="border-b border-slate-200 dark:border-slate-700 mb-6">
        <div className="flex gap-6">
          <button
            onClick={() => setActiveTab('details')}
            className={`pb-3 px-1 font-semibold text-sm transition-colors border-b-2 ${
              activeTab === 'details'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-navy-900'
            }`}
          >
            Invoice Details
          </button>
          <button
            onClick={() => setActiveTab('items')}
            className={`pb-3 px-1 font-semibold text-sm transition-colors border-b-2 ${
              activeTab === 'items'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-navy-900'
            }`}
          >
            Line Items
          </button>
          <button
            onClick={() => setActiveTab('summary')}
            className={`pb-3 px-1 font-semibold text-sm transition-colors border-b-2 ${
              activeTab === 'summary'
                ? 'border-blue-600 text-blue-600'
                : 'border-transparent text-slate-600 dark:text-slate-400 hover:text-navy-900'
            }`}
          >
            Payment Summary
          </button>
        </div>
      </div>

      {/* Tab Content */}
      {activeTab === 'details' && <InvoiceDetails data={data} />}
      {activeTab === 'items' && <LineItemsTable items={data.items} />}
      {activeTab === 'summary' && <PaymentSummary totals={data.totals} />}
=======
// src/components/ResultsView.jsx
import React, { useState } from 'react';

/* ── helpers ─────────────────────────────────────────────────────────────────── */
const fmt = n => n != null ? Number(n).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }) : '—';
const pct = n => n != null ? `${Number(n).toFixed(1)}%` : '—';

const RISK_COLOR = { CLEAR: 'var(--jade)', LOW: '#3B82F6', MEDIUM: 'var(--amber)', HIGH: '#DC2626' };

const RiskBadge = ({ risk }) => {
  const map = { HIGH: 'badge-red', MEDIUM: 'badge-amber', LOW: 'badge-blue', CLEAR: 'badge-green' };
  return <span className={`badge ${map[risk] || 'badge-subtle'}`}>{risk || '—'}</span>;
};

/* ── Field label + value pair ─────────────────────────────────────────────────── */
const Field = ({ label, value, mono, bold }) => {
  if (!value && value !== 0) return null;
  return (
    <div>
      <span style={{ display: 'block', fontSize: 12, fontWeight: 700, color: 'var(--ink-3)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 4 }}>
        {label}
      </span>
      <span style={{ fontSize: 15, fontWeight: bold ? 700 : 400, color: 'var(--ink)', fontFamily: mono ? 'JetBrains Mono, monospace' : 'inherit', lineHeight: 1.4, display: 'block' }}>
        {value}
      </span>
>>>>>>> 0ee8af4 (changes done)
    </div>
  );
};

<<<<<<< HEAD
export default ResultsView;
=======
/* ── Compliance Panel ────────────────────────────────────────────────────────── */
const CompliancePanel = ({ complianceReport, calculationVerification }) => {
  const [open, setOpen] = useState(null);
  if (!complianceReport) return null;

  const statusColor = complianceReport.status === 'COMPLIANT' ? 'var(--jade)'
    : complianceReport.status === 'PARTIALLY_COMPLIANT' ? 'var(--amber)' : '#DC2626';

  return (
    <div className="card anim-up" style={{ overflow: 'hidden' }}>
      {/* Header */}
      <div style={{ padding: '28px 32px', borderBottom: '1px solid var(--line)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 16, flexWrap: 'wrap' }}>
        <div>
          <div className="eyebrow">CGST Act 2017 · Rule 46</div>
          <h3 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 800, fontSize: 22, color: 'var(--ink)', letterSpacing: '-0.025em' }}>
            Government Compliance Report
          </h3>
        </div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 48, fontWeight: 900, color: statusColor, lineHeight: 1, letterSpacing: '-0.04em' }}>
              {complianceReport.score}
            </div>
            <div style={{ fontSize: 13, color: 'var(--ink-3)', fontWeight: 600 }}>out of 100</div>
          </div>
          <span style={{ padding: '9px 20px', borderRadius: 999, fontWeight: 700, fontSize: 15, background: `${statusColor}14`, color: statusColor, border: `1.5px solid ${statusColor}40` }}>
            {complianceReport.status.replace(/_/g, ' ')}
          </span>
        </div>
      </div>

      {/* Score bar */}
      <div style={{ padding: '22px 32px', borderBottom: '1px solid var(--line)' }}>
        <div className="bar-track">
          <div className="bar-fill" style={{ width: `${complianceReport.score}%`, background: `linear-gradient(90deg, ${statusColor}, ${complianceReport.score > 70 ? 'var(--jade)' : statusColor})` }}/>
        </div>
        <div style={{ display: 'flex', gap: 24, marginTop: 14, flexWrap: 'wrap' }}>
          {[
            { label: 'Passed',    n: complianceReport.passedCount,  color: 'var(--jade)' },
            { label: 'High risk', n: complianceReport.highCount,    color: '#DC2626' },
            { label: 'Medium',    n: complianceReport.mediumCount,  color: 'var(--amber)' },
            { label: 'Low',       n: complianceReport.lowCount,     color: '#3B82F6' },
          ].map(s => (
            <div key={s.label} style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
              <div style={{ width: 9, height: 9, borderRadius: '50%', background: s.color, flexShrink: 0 }}/>
              <span style={{ fontSize: 14, color: 'var(--ink-3)' }}>{s.label}:</span>
              <span style={{ fontSize: 15, fontWeight: 700, color: s.color }}>{s.n}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Issues */}
      {complianceReport.issues.length > 0 && (
        <div style={{ padding: '24px 32px', borderBottom: '1px solid var(--line)' }}>
          <h4 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 17, color: 'var(--ink)', marginBottom: 14 }}>
            Issues Requiring Attention
          </h4>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {complianceReport.issues.map((issue, i) => {
              const c = issue.severity === 'HIGH' ? '#DC2626' : issue.severity === 'MEDIUM' ? 'var(--amber)' : '#3B82F6';
              const bg = issue.severity === 'HIGH' ? 'rgba(220,38,38,0.04)' : issue.severity === 'MEDIUM' ? 'rgba(217,119,6,0.04)' : 'rgba(37,99,235,0.04)';
              return (
                <div key={i} onClick={() => setOpen(open === i ? null : i)} style={{
                  borderRadius: 10, overflow: 'hidden', cursor: 'pointer',
                  background: bg, border: `1px solid ${c}28`,
                }}>
                  <div style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12 }}>
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={c} strokeWidth="2.5" style={{ flexShrink: 0 }}>
                      {issue.severity === 'HIGH'
                        ? <><circle cx="12" cy="12" r="10"/><line x1="12" y1="8" x2="12" y2="12"/><line x1="12" y1="16" x2="12.01" y2="16"/></>
                        : issue.severity === 'MEDIUM'
                        ? <><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></>
                        : <><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></>}
                    </svg>
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                        <span style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)' }}>{issue.label}</span>
                        <span style={{ fontSize: 12, padding: '2px 8px', borderRadius: 5, background: 'rgba(0,0,0,0.05)', color: 'var(--ink-3)', fontFamily: 'JetBrains Mono, monospace' }}>
                          {issue.rule}
                        </span>
                      </div>
                      <p style={{ fontSize: 14, color: 'var(--ink-2)', marginTop: 3, lineHeight: 1.5 }}>{issue.message}</p>
                    </div>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--ink-4)" strokeWidth="2" style={{ flexShrink: 0, transform: open === i ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }}>
                      <polyline points="6 9 12 15 18 9"/>
                    </svg>
                  </div>
                  {open === i && (
                    <div style={{ padding: '0 18px 16px', borderTop: `1px solid ${c}20` }}>
                      <p style={{ fontSize: 14, color: 'var(--ink-2)', marginTop: 12, marginBottom: 10, lineHeight: 1.6 }}>
                        {issue.description}
                      </p>
                      <div style={{ display: 'flex', gap: 8, padding: '10px 14px', background: 'rgba(255,255,255,0.65)', borderRadius: 8 }}>
                        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="var(--jade)" strokeWidth="2.5" style={{ flexShrink: 0, marginTop: 1 }}>
                          <polyline points="9 11 12 14 22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/>
                        </svg>
                        <span style={{ fontSize: 14, color: 'var(--jade)', fontWeight: 600 }}><strong>Fix: </strong>{issue.fix}</span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Calculation warnings */}
      {calculationVerification?.warnings?.length > 0 && (
        <div style={{ padding: '24px 32px', borderBottom: '1px solid var(--line)' }}>
          <h4 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 17, color: 'var(--ink)', marginBottom: 14 }}>
            Calculation Discrepancies
          </h4>
          {calculationVerification.warnings.map((w, i) => (
            <div key={i} className="risk-medium" style={{ padding: '12px 18px', borderRadius: 8, marginBottom: 8, fontSize: 14, color: 'var(--ink)' }}>
              {w.message}
            </div>
          ))}
        </div>
      )}

      {/* Passed checks */}
      {complianceReport.passed.length > 0 && (
        <div style={{ padding: '24px 32px' }}>
          <h4 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 17, color: 'var(--ink)', marginBottom: 14 }}>
            Checks Passed ({complianceReport.passedCount})
          </h4>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
            {complianceReport.passed.map((p, i) => (
              <span key={i} style={{ display: 'inline-flex', alignItems: 'center', gap: 6, padding: '6px 14px', borderRadius: 999, background: 'var(--jade-pale)', fontSize: 14, color: 'var(--jade)', fontWeight: 600, border: '1px solid rgba(13,155,90,0.15)' }}>
                <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"/></svg>
                {p.label}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

/* ── Invoice Details ──────────────────────────────────────────────────────────── */
const InvoiceDetailsTab = ({ data }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
    {[
      {
        title: 'Vendor / Supplier',
        fields: [
          { label: 'Legal Name', value: data.vendor?.name, bold: true },
          { label: 'GSTIN', value: data.vendor?.gstin, mono: true },
          { label: 'PAN', value: data.vendor?.pan, mono: true },
          { label: 'State', value: data.vendor?.stateName ? `${data.vendor.stateName} (${data.vendor.stateCode})` : null },
          { label: 'Address', value: data.vendor?.address },
          { label: 'Phone', value: data.vendor?.phone },
          { label: 'Email', value: data.vendor?.email },
        ],
      },
      {
        title: 'Buyer / Customer',
        fields: [
          { label: 'Legal Name', value: data.customer?.name, bold: true },
          { label: 'GSTIN', value: data.customer?.gstin, mono: true },
          { label: 'PAN', value: data.customer?.pan, mono: true },
          { label: 'State', value: data.customer?.stateName ? `${data.customer.stateName} (${data.customer.stateCode})` : null },
          { label: 'Address', value: data.customer?.address },
          { label: 'Phone', value: data.customer?.phone },
          { label: 'Email', value: data.customer?.email },
        ],
      },
    ].map(card => (
      <div key={card.title} className="card" style={{ padding: '24px 28px' }}>
        <h4 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 17, color: 'var(--ink)', marginBottom: 18, display: 'flex', alignItems: 'center', gap: 8 }}>
          {card.title}
        </h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {card.fields.map(f => <Field key={f.label} {...f}/>)}
        </div>
      </div>
    ))}

    {/* Invoice meta */}
    <div className="card" style={{ padding: '24px 28px' }}>
      <h4 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 17, color: 'var(--ink)', marginBottom: 18 }}>Invoice Information</h4>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
        {[
          { label: 'Invoice No.',    value: data.invoiceNumber },
          { label: 'Invoice Type',  value: data.invoiceType?.replace('_', ' ') },
          { label: 'Invoice Date',  value: data.date },
          { label: 'Due Date',      value: data.dueDate },
          { label: 'Place of Supply', value: data.placeOfSupply },
          { label: 'Supply Type',   value: data.supplyType?.replace('_', ' ') },
          { label: 'Reverse Charge', value: data.isRCM ? 'Yes' : 'No' },
          { label: 'Reference No.',  value: data.referenceNumber },
        ].filter(f => f.value).map(f => <Field key={f.label} {...f}/>)}
      </div>
    </div>

    {/* Bank */}
    {data.bankDetails?.bankName && (
      <div className="card" style={{ padding: '24px 28px' }}>
        <h4 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 17, color: 'var(--ink)', marginBottom: 18 }}>Bank Details</h4>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
          {[
            { label: 'Bank',         value: data.bankDetails.bankName },
            { label: 'Account No.',  value: data.bankDetails.accountNumber, mono: true },
            { label: 'IFSC',         value: data.bankDetails.ifsc, mono: true },
            { label: 'Account Name', value: data.bankDetails.accountName },
          ].filter(f => f.value).map(f => <Field key={f.label} {...f}/>)}
        </div>
      </div>
    )}
  </div>
);

/* ── Line Items ──────────────────────────────────────────────────────────────── */
const LineItemsTab = ({ items, supplyType }) => (
  <div className="card" style={{ overflow: 'hidden' }}>
    <div style={{ overflowX: 'auto' }}>
      <table className="data-table" style={{ minWidth: 900 }}>
        <thead>
          <tr>
            <th>#</th><th>Description</th><th>HSN/SAC</th><th>Unit</th>
            <th style={{ textAlign: 'right' }}>Qty</th>
            <th style={{ textAlign: 'right' }}>Rate (₹)</th>
            <th style={{ textAlign: 'right' }}>Discount</th>
            <th style={{ textAlign: 'right' }}>Taxable</th>
            <th style={{ textAlign: 'center' }}>GST %</th>
            {supplyType === 'INTRA_STATE'
              ? <><th style={{ textAlign: 'right' }}>CGST</th><th style={{ textAlign: 'right' }}>SGST</th></>
              : <th style={{ textAlign: 'right' }}>IGST</th>}
            <th style={{ textAlign: 'right' }}>Total (₹)</th>
          </tr>
        </thead>
        <tbody>
          {items?.map((item, i) => (
            <tr key={i}>
              <td style={{ color: 'var(--ink-3)', fontWeight: 600, fontSize: 13 }}>{item.srNo || i + 1}</td>
              <td style={{ fontWeight: 600, maxWidth: 220 }}>{item.description}</td>
              <td><span className="gstin-chip">{item.hsn || '—'}</span></td>
              <td style={{ color: 'var(--ink-3)' }}>{item.unit || '—'}</td>
              <td style={{ textAlign: 'right' }}>{item.qty}</td>
              <td style={{ textAlign: 'right' }}>{fmt(item.rate)}</td>
              <td style={{ textAlign: 'right', color: item.discount > 0 ? '#DC2626' : 'var(--ink-3)' }}>
                {item.discount > 0 ? `-${fmt(item.discount)}` : '—'}
              </td>
              <td style={{ textAlign: 'right', fontWeight: 700 }}>{fmt(item.taxableAmount || item.amount)}</td>
              <td style={{ textAlign: 'center' }}>
                <span className="badge badge-subtle" style={{ fontSize: 13 }}>{item.gstRate}%</span>
              </td>
              {supplyType === 'INTRA_STATE'
                ? <><td style={{ textAlign: 'right', color: 'var(--ink-3)' }}>{fmt(item.cgstAmount)}</td><td style={{ textAlign: 'right', color: 'var(--ink-3)' }}>{fmt(item.sgstAmount)}</td></>
                : <td style={{ textAlign: 'right', color: 'var(--ink-3)' }}>{fmt(item.igstAmount)}</td>}
              <td style={{ textAlign: 'right', fontWeight: 800, fontFamily: 'Outfit, sans-serif', fontSize: 16 }}>{fmt(item.totalAmount)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

/* ── Payment Summary ─────────────────────────────────────────────────────────── */
const PaymentSummaryTab = ({ totals, supplyType }) => (
  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: 16 }}>
    <div className="card" style={{ padding: '28px 32px' }}>
      <h4 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 18, color: 'var(--ink)', marginBottom: 22 }}>Payment Breakdown</h4>
      {[
        { label: 'Subtotal (Taxable Value)', value: totals?.taxableValue || totals?.subtotal },
        { label: 'Total Discount', value: totals?.totalDiscount, neg: true },
        { divider: true },
        ...(supplyType === 'INTRA_STATE'
          ? [{ label: 'CGST', value: totals?.cgst }, { label: 'SGST / UTGST', value: totals?.sgst }]
          : [{ label: 'IGST', value: totals?.igst }]),
        ...(totals?.cess > 0 ? [{ label: 'CESS', value: totals?.cess }] : []),
        ...(totals?.roundOff !== 0 && totals?.roundOff != null ? [{ label: 'Round Off', value: totals?.roundOff }] : []),
        { divider: true },
        { label: 'Total Invoice Value', value: totals?.total, big: true },
      ].map((row, i) => {
        if (row.divider) return <hr key={i} style={{ margin: '14px 0', borderColor: 'var(--line)' }}/>;
        if (row.value == null) return null;
        return (
          <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', marginBottom: 12 }}>
            <span style={{ fontSize: row.big ? 17 : 15, color: row.big ? 'var(--ink)' : 'var(--ink-2)', fontWeight: row.big ? 700 : 400 }}>
              {row.label}
            </span>
            <span style={{ fontFamily: row.big ? 'Outfit, sans-serif' : 'Manrope, sans-serif', fontSize: row.big ? 28 : 16, fontWeight: row.big ? 900 : 600, color: row.big ? 'var(--flame)' : row.neg ? '#DC2626' : 'var(--ink)', letterSpacing: row.big ? '-0.03em' : 0 }}>
              {row.neg && row.value > 0 ? '-' : ''}₹{fmt(Math.abs(row.value || 0))}
            </span>
          </div>
        );
      })}
      {totals?.totalInWords && (
        <div style={{ marginTop: 20, padding: '14px 16px', background: 'var(--flame-pale)', borderRadius: 10, borderLeft: '3px solid var(--flame)' }}>
          <span style={{ display: 'block', fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--ink-3)', marginBottom: 4 }}>Amount in Words</span>
          <span style={{ fontSize: 14, fontStyle: 'italic', color: 'var(--ink-2)', lineHeight: 1.5 }}>{totals.totalInWords}</span>
        </div>
      )}
    </div>
  </div>
);

/* ── Confidence Panel ────────────────────────────────────────────────────────── */
const ConfidencePanel = ({ fieldConfidence, overall, warnings }) => (
  <div className="card" style={{ padding: '28px 32px' }}>
    <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 28, flexWrap: 'wrap', gap: 12 }}>
      <div>
        <h4 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 18, color: 'var(--ink)', marginBottom: 5 }}>AI Extraction Confidence</h4>
        <p style={{ fontSize: 15, color: 'var(--ink-3)', lineHeight: 1.5 }}>How reliable the AI was for each field extracted from this invoice.</p>
      </div>
      <div style={{ textAlign: 'right' }}>
        <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 52, fontWeight: 900, color: overall >= 90 ? 'var(--jade)' : overall >= 75 ? 'var(--amber)' : '#DC2626', lineHeight: 1, letterSpacing: '-0.04em' }}>
          {pct(overall)}
        </div>
        <div style={{ fontSize: 13, color: 'var(--ink-3)', fontWeight: 600 }}>Overall</div>
      </div>
    </div>
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(220px, 1fr))', gap: 18 }}>
      {Object.entries(fieldConfidence || {}).map(([field, score]) => (
        <div key={field}>
          <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
            <span style={{ fontSize: 14, fontWeight: 600, color: 'var(--ink-2)', textTransform: 'capitalize' }}>
              {field.replace(/([A-Z])/g, ' $1').trim()}
            </span>
            <span style={{ fontSize: 14, fontWeight: 800, color: score >= 90 ? 'var(--jade)' : score >= 75 ? 'var(--amber)' : '#DC2626' }}>
              {score}%
            </span>
          </div>
          <div className="bar-track">
            <div className="bar-fill" style={{ width: `${score}%`, background: score >= 90 ? 'var(--jade)' : score >= 75 ? 'var(--amber)' : '#DC2626' }}/>
          </div>
        </div>
      ))}
    </div>
    {warnings?.length > 0 && (
      <div style={{ marginTop: 24 }}>
        <h5 style={{ fontSize: 15, fontWeight: 700, color: 'var(--ink)', marginBottom: 10 }}>Extraction Warnings</h5>
        {warnings.map((w, i) => (
          <div key={i} style={{ fontSize: 14, color: 'var(--amber)', padding: '9px 14px', background: 'rgba(217,119,6,0.06)', borderRadius: 8, marginBottom: 6 }}>⚠ {w}</div>
        ))}
      </div>
    )}
  </div>
);

/* ── MAIN ────────────────────────────────────────────────────────────────────── */
const TABS = [
  { id: 'details',    label: 'Invoice Details' },
  { id: 'items',      label: 'Line Items' },
  { id: 'payment',    label: 'Payment Summary' },
  { id: 'compliance', label: 'GST Compliance' },
  { id: 'confidence', label: 'AI Confidence' },
];

export default function ResultsView({ data, onReset, onExport }) {
  const [tab, setTab] = useState('details');
  const riskColor     = RISK_COLOR[data.overallRisk] || 'var(--ink-3)';

  return (
    <div style={{ position: 'relative', zIndex: 1 }}>
      <div className="bg-mesh"/>
      <div style={{ position: 'relative', zIndex: 1 }}>
        <div className="page-wrap" style={{ paddingTop: 40, paddingBottom: 72 }}>

          {/* Page header */}
          <div className="anim-up" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 28, flexWrap: 'wrap', gap: 16 }}>
            <div>
              <div className="eyebrow">Extraction Complete</div>
              <h1 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 900, fontSize: 'clamp(24px, 4vw, 36px)', color: 'var(--ink)', marginBottom: 8, letterSpacing: '-0.03em' }}>
                {data.invoiceNumber || 'Invoice Processed'}
              </h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
                <span style={{ fontSize: 15, color: 'var(--ink-3)' }}>{data.date} · {data.vendor?.name}</span>
                <RiskBadge risk={data.overallRisk}/>
                <span style={{ fontSize: 15, fontWeight: 700, color: riskColor }}>
                  {data.complianceReport?.score}/100 Compliance
                </span>
              </div>
            </div>
            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button onClick={onExport} className="btn-secondary" style={{ fontSize: 14 }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/>
                </svg>
                Export CSV
              </button>
              <button onClick={onReset} className="btn-primary" style={{ fontSize: 14 }}>
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/>
                  <polyline points="17 8 12 3 7 8"/><line x1="12" y1="3" x2="12" y2="15"/>
                </svg>
                New invoice
              </button>
            </div>
          </div>

          {/* Summary strip */}
          <div className="anim-up-d1" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: 12, marginBottom: 28 }}>
            {[
              { label: 'Invoice Total',  value: `₹${fmt(data.totals?.total)}`,                                          color: 'var(--flame)' },
              { label: 'Taxable Value',  value: `₹${fmt(data.totals?.taxableValue || data.totals?.subtotal)}`,          color: 'var(--ink)' },
              { label: 'Total GST',      value: `₹${fmt((data.totals?.cgst||0)+(data.totals?.sgst||0)+(data.totals?.igst||0))}`, color: 'var(--jade)' },
              { label: 'Line Items',     value: data.items?.length || 0,                                                color: 'var(--ink)' },
              { label: 'Confidence',     value: pct(data.confidence),                                                  color: data.confidence >= 90 ? 'var(--jade)' : 'var(--amber)' },
              { label: 'Compliance',     value: `${data.complianceReport?.score}/100`,                                  color: riskColor },
            ].map(s => (
              <div key={s.label} className="card-glass" style={{ padding: '16px 20px' }}>
                <div style={{ fontSize: 12, fontWeight: 700, textTransform: 'uppercase', letterSpacing: '0.06em', color: 'var(--ink-3)', marginBottom: 6 }}>{s.label}</div>
                <div style={{ fontFamily: 'Outfit, sans-serif', fontSize: 22, fontWeight: 900, color: s.color, lineHeight: 1, letterSpacing: '-0.02em' }}>{s.value}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="tab-bar anim-up-d2" style={{ marginBottom: 24 }}>
            {TABS.map(t => (
              <button key={t.id} className={`tab-btn ${tab === t.id ? 'active' : ''}`} onClick={() => setTab(t.id)}>
                {t.label}
                {t.id === 'compliance' && data.complianceReport?.issueCount > 0 && (
                  <span style={{ marginLeft: 7, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: 20, height: 20, borderRadius: '50%', background: '#DC2626', color: '#fff', fontSize: 11, fontWeight: 800 }}>
                    {data.complianceReport.issueCount}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Tab content */}
          <div className="anim-up-d2">
            {tab === 'details'    && <InvoiceDetailsTab    data={data}/>}
            {tab === 'items'      && <LineItemsTab         items={data.items} supplyType={data.supplyType}/>}
            {tab === 'payment'    && <PaymentSummaryTab    totals={data.totals} supplyType={data.supplyType}/>}
            {tab === 'compliance' && <CompliancePanel      complianceReport={data.complianceReport} calculationVerification={data.calculationVerification}/>}
            {tab === 'confidence' && <ConfidencePanel      fieldConfidence={data.fieldConfidence} overall={data.confidence} warnings={data.extractionWarnings}/>}
          </div>

          {/* Notes/Terms */}
          {(data.termsAndConditions || data.notes) && (
            <div style={{ marginTop: 20, display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: 16 }}>
              {data.termsAndConditions && (
                <div className="card" style={{ padding: '20px 24px' }}>
                  <h5 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 16, color: 'var(--ink)', marginBottom: 10 }}>Terms & Conditions</h5>
                  <p style={{ fontSize: 15, color: 'var(--ink-2)', lineHeight: 1.65 }}>{data.termsAndConditions}</p>
                </div>
              )}
              {data.notes && (
                <div className="card" style={{ padding: '20px 24px' }}>
                  <h5 style={{ fontFamily: 'Outfit, sans-serif', fontWeight: 700, fontSize: 16, color: 'var(--ink)', marginBottom: 10 }}>Notes</h5>
                  <p style={{ fontSize: 15, color: 'var(--ink-2)', lineHeight: 1.65 }}>{data.notes}</p>
                </div>
              )}
            </div>
          )}

        </div>
      </div>
    </div>
  );
}
>>>>>>> 0ee8af4 (changes done)
