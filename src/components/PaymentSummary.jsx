import React from 'react';

const PaymentSummary = ({ totals }) => {
  return (
    <div className="max-w-md ml-auto">
      <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg p-6">
        <h3 className="font-bold text-navy-900 dark:text-white mb-6 flex items-center gap-2">
          <span className="material-icons-outlined text-blue-600">receipt_long</span>
          Payment Summary
        </h3>
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-slate-600 dark:text-slate-400">Subtotal</span>
            <span className="font-semibold text-navy-900 dark:text-white">
              ₹{totals.subtotal.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600 dark:text-slate-400">CGST (9%)</span>
            <span className="font-semibold text-navy-900 dark:text-white">
              ₹{totals.cgst.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between">
            <span className="text-slate-600 dark:text-slate-400">SGST (9%)</span>
            <span className="font-semibold text-navy-900 dark:text-white">
              ₹{totals.sgst.toLocaleString()}
            </span>
          </div>
          <div className="border-t border-slate-200 dark:border-slate-700 pt-3 mt-3">
            <div className="flex justify-between text-lg">
              <span className="font-bold text-navy-900 dark:text-white">Total Amount</span>
              <span className="font-bold text-blue-600 text-xl">
                ₹{totals.total.toLocaleString()}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PaymentSummary;
