import React from 'react';

const LineItemsTable = ({ items }) => {
  return (
    <div className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50 dark:bg-slate-900/50 border-b border-slate-200 dark:border-slate-700">
            <tr>
              <th className="text-left py-3 px-4 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                Description
              </th>
              <th className="text-left py-3 px-4 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                HSN
              </th>
              <th className="text-right py-3 px-4 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                Qty
              </th>
              <th className="text-right py-3 px-4 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                Rate
              </th>
              <th className="text-right py-3 px-4 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                GST %
              </th>
              <th className="text-right py-3 px-4 text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-wide">
                Amount
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200 dark:divide-slate-700">
            {items.map((item, index) => (
              <tr key={index} className="hover:bg-slate-50 dark:hover:bg-slate-900/30">
                <td className="py-3 px-4 text-sm text-navy-900 dark:text-white font-medium">
                  {item.description}
                </td>
                <td className="py-3 px-4 text-sm text-slate-600 dark:text-slate-400 font-mono">
                  {item.hsn}
                </td>
                <td className="py-3 px-4 text-sm text-slate-600 dark:text-slate-400 text-right">
                  {item.qty}
                </td>
                <td className="py-3 px-4 text-sm text-slate-600 dark:text-slate-400 text-right">
                  ₹{item.rate.toLocaleString()}
                </td>
                <td className="py-3 px-4 text-sm text-slate-600 dark:text-slate-400 text-right">
                  {item.gst}%
                </td>
                <td className="py-3 px-4 text-sm font-semibold text-navy-900 dark:text-white text-right">
                  ₹{item.amount.toLocaleString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default LineItemsTable;