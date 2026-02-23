import React from 'react';

const ConfidenceBadge = ({ confidence }) => {
  const getColorClass = () => {
    if (confidence >= 95) return 'bg-green-50 dark:bg-green-900/20 border-green-200 dark:border-green-800 text-green-800 dark:text-green-300';
    if (confidence >= 85) return 'bg-yellow-50 dark:bg-yellow-900/20 border-yellow-200 dark:border-yellow-800 text-yellow-800 dark:text-yellow-300';
    return 'bg-orange-50 dark:bg-orange-900/20 border-orange-200 dark:border-orange-800 text-orange-800 dark:text-orange-300';
  };

  const getIconColor = () => {
    if (confidence >= 95) return 'text-green-600';
    if (confidence >= 85) return 'text-yellow-600';
    return 'text-orange-600';
  };

  return (
    <div className={`mb-6 inline-flex items-center gap-2 px-4 py-2 border rounded-lg ${getColorClass()}`}>
      <span className={`material-icons-outlined text-sm ${getIconColor()}`}>verified</span>
      <span className="font-bold text-sm">
        {confidence}% Confidence
      </span>
    </div>
  );
};

export default ConfidenceBadge;