import React from 'react';

const InvoiceDetails = ({ data }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Vendor Details */}
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-6">
        <h3 className="font-bold text-navy-900 dark:text-white mb-4 flex items-center gap-2">
          <span className="material-icons-outlined text-blue-600">business</span>
          Vendor Details
        </h3>
        <div className="space-y-3 text-sm">
          <div>
            <p className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide mb-1">
              Name
            </p>
            <p className="font-semibold text-navy-900 dark:text-white">{data.vendor.name}</p>
          </div>
          <div>
            <p className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide mb-1">
              GSTIN
            </p>
            <p className="font-mono font-semibold text-navy-900 dark:text-white">{data.vendor.gstin}</p>
          </div>
          <div>
<p className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide mb-1">
          Address
        </p>
        <p className="text-slate-600 dark:text-slate-300">{data.vendor.address}</p>
      </div>
    </div>
  </div>

  {/* Customer Details */}
  <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-6">
    <h3 className="font-bold text-navy-900 dark:text-white mb-4 flex items-center gap-2">
      <span className="material-icons-outlined text-blue-600">account_circle</span>
      Customer Details
    </h3>
    <div className="space-y-3 text-sm">
      <div>
        <p className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide mb-1">
          Name
        </p>
        <p className="font-semibold text-navy-900 dark:text-white">{data.customer.name}</p>
      </div>
      <div>
        <p className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide mb-1">
          GSTIN
        </p>
        <p className="font-mono font-semibold text-navy-900 dark:text-white">{data.customer.gstin}</p>
      </div>
      <div>
        <p className="text-slate-500 dark:text-slate-400 text-xs uppercase tracking-wide mb-1">
          Address
        </p>
        <p className="text-slate-600 dark:text-slate-300">{data.customer.address}</p>
      </div>
    </div>
  </div>
</div>



  );};

export default InvoiceDetails;