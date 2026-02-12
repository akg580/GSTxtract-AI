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
    </div>
  );
};

export default ResultsView;