export const sampleInvoiceData = {
  invoiceNumber: "INV-2024-0157",
  date: "2024-12-15",
  vendor: {
    name: "Tech Supplies India Pvt Ltd",
    gstin: "27AABCT1234B1Z5",
    address: "123 MG Road, Mumbai, Maharashtra 400001"
  },
  customer: {
    name: "Your Company Pvt Ltd",
    gstin: "29AABCT5678C1Z9",
    address: "456 Brigade Road, Bangalore, Karnataka 560001"
  },
  items: [
    { 
      description: "Laptop - Dell XPS 15", 
      hsn: "8471", 
      qty: 2, 
      rate: 85000, 
      amount: 170000, 
      gst: 18 
    },
    { 
      description: "Wireless Mouse", 
      hsn: "8471", 
      qty: 5, 
      rate: 800, 
      amount: 4000, 
      gst: 18 
    },
    { 
      description: "USB-C Hub", 
      hsn: "8471", 
      qty: 3, 
      rate: 2500, 
      amount: 7500, 
      gst: 18 
    }
  ],
  totals: {
    subtotal: 181500,
    cgst: 16335,
    sgst: 16335,
    igst: 0,
    total: 214170
  },
  confidence: 98.5,
  risks: [
    {
      level: "review",
      type: "GSTR-1 vs 3B Mismatch",
      description: "Vendor's GSTR-1 shows ₹1,75,000 but their 3B shows ₹1,68,000 for this period",
      icon: "warning_amber",
      color: "orange"
    }
  ]
};