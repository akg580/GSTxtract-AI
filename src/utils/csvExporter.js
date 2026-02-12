export const exportToCSV = (data) => {
  const csvContent = [
    ['Invoice Number', data.invoiceNumber],
    ['Date', data.date],
    ['Vendor', data.vendor.name],
    ['Vendor GSTIN', data.vendor.gstin],
    ['Customer', data.customer.name],
    ['Customer GSTIN', data.customer.gstin],
    [''],
    ['Description', 'HSN', 'Qty', 'Rate', 'GST %', 'Amount'],
    ...data.items.map(item => [
      item.description,
      item.hsn,
      item.qty,
      item.rate,
      item.gst,
      item.amount
    ]),
    [''],
    ['Subtotal', '', '', '', '', data.totals.subtotal],
    ['CGST', '', '', '', '', data.totals.cgst],
    ['SGST', '', '', '', '', data.totals.sgst],
    ['IGST', '', '', '', '', data.totals.igst],
    ['Total', '', '', '', '', data.totals.total],
    [''],
    ['Confidence Score', `${data.confidence}%`]
  ].map(row => row.join(',')).join('\n');

  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `invoice-${data.invoiceNumber}-${Date.now()}.csv`;
  link.click();
  window.URL.revokeObjectURL(url);
};