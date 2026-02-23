export const formatCurrency = (amount) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0
  }).format(amount);
};

export const formatDate = (dateString) => {
  return new Date(dateString).toLocaleDateString('en-IN', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
};

export const formatGSTIN = (gstin) => {
  if (!gstin || gstin.length !== 15) return gstin;
  return `${gstin.slice(0, 2)}-${gstin.slice(2, 12)}-${gstin.slice(12)}`;
};
