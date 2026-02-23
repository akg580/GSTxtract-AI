export const exportToCSV = (data) => {
<<<<<<< HEAD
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
=======
  const fmt = (n) => n != null ? Number(n).toFixed(2) : '';
  
  const csvContent = [
    // Invoice metadata
    ['=== INVOICE INFORMATION ==='],
    ['Invoice Number', data.invoiceNumber],
    ['Invoice Type', data.invoiceType || ''],
    ['Date', data.date],
    ['Due Date', data.dueDate || ''],
    ['Place of Supply', data.placeOfSupply || ''],
    ['Supply Type', data.supplyType || ''],
    ['Reverse Charge', data.isRCM ? 'Yes' : 'No'],
    ['Reference No.', data.referenceNumber || ''],
    [''],

    // Vendor
    ['=== VENDOR / SUPPLIER ==='],
    ['Vendor Name', data.vendor?.name || ''],
    ['Vendor GSTIN', data.vendor?.gstin || ''],
    ['Vendor PAN', data.vendor?.pan || ''],
    ['Vendor State', data.vendor?.stateName ? `${data.vendor.stateName} (${data.vendor.stateCode})` : ''],
    ['Vendor Address', data.vendor?.address || ''],
    ['Vendor Phone', data.vendor?.phone || ''],
    ['Vendor Email', data.vendor?.email || ''],
    [''],

    // Customer
    ['=== CUSTOMER / BUYER ==='],
    ['Customer Name', data.customer?.name || ''],
    ['Customer GSTIN', data.customer?.gstin || ''],
    ['Customer PAN', data.customer?.pan || ''],
    ['Customer State', data.customer?.stateName ? `${data.customer.stateName} (${data.customer.stateCode})` : ''],
    ['Customer Address', data.customer?.address || ''],
    [''],

    // Line items
    ['=== LINE ITEMS ==='],
    ['Sr#', 'Description', 'HSN/SAC', 'Unit', 'Qty', 'Rate', 'Discount', 'Taxable Amt', 'GST%', 'CGST', 'SGST', 'IGST', 'CESS', 'Total'],
    ...(data.items || []).map(item => [
      item.srNo || '',
      item.description,
      item.hsn,
      item.unit || '',
      item.qty,
      fmt(item.rate),
      fmt(item.discount),
      fmt(item.taxableAmount || item.amount),
      item.gstRate,
      fmt(item.cgstAmount),
      fmt(item.sgstAmount),
      fmt(item.igstAmount),
      fmt(item.cessAmount),
      fmt(item.totalAmount),
    ]),
    [''],

    // Totals
    ['=== TOTALS ==='],
    ['Subtotal (Taxable Value)', fmt(data.totals?.taxableValue || data.totals?.subtotal)],
    ['Total Discount', fmt(data.totals?.totalDiscount)],
    ['CGST', fmt(data.totals?.cgst)],
    ['SGST/UTGST', fmt(data.totals?.sgst)],
    ['IGST', fmt(data.totals?.igst)],
    ['CESS', fmt(data.totals?.cess)],
    ['Round Off', fmt(data.totals?.roundOff)],
    ['TOTAL', fmt(data.totals?.total)],
    ['Total in Words', data.totals?.totalInWords || ''],
    [''],

    // Bank
    ...(data.bankDetails?.bankName ? [
      ['=== BANK DETAILS ==='],
      ['Bank Name', data.bankDetails.bankName],
      ['Account No.', data.bankDetails.accountNumber],
      ['IFSC', data.bankDetails.ifsc],
      [''],
    ] : []),

    // Compliance
    ['=== COMPLIANCE REPORT ==='],
    ['Compliance Score', `${data.complianceReport?.score}/100`],
    ['Status', data.complianceReport?.status || ''],
    ['Overall Risk', data.overallRisk || ''],
    ['AI Confidence', `${data.confidence}%`],
    [''],
    ...(data.complianceReport?.issues?.length > 0 ? [
      ['=== COMPLIANCE ISSUES ==='],
      ['Severity', 'Field', 'Rule', 'Message'],
      ...data.complianceReport.issues.map(i => [i.severity, i.label, i.rule, i.message]),
      [''],
    ] : []),

    // Metadata
    ['=== EXTRACTION METADATA ==='],
    ['Processed At', data.processedAt],
    ['AI Service', data.aiService],
    ['Source File', data.filename || ''],
  ].map(row => row.map(cell => {
    const s = String(cell ?? '');
    return s.includes(',') || s.includes('"') || s.includes('\n') ? `"${s.replace(/"/g, '""')}"` : s;
  }).join(',')).join('\n');

  const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `invoice-${data.invoiceNumber?.replace(/[\/\\:]/g, '-') || 'extracted'}-${Date.now()}.csv`;
  link.click();
  window.URL.revokeObjectURL(url);
};
>>>>>>> 0ee8af4 (changes done)
