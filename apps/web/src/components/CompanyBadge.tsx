import React from 'react';

interface CompanyBadgeProps {
  company: string;
  className?: string;
}

export const CompanyBadge: React.FC<CompanyBadgeProps> = ({ company, className = '' }) => {
  const norm = company.toLowerCase();

  let colorClasses = 'bg-neutral-100 text-neutral-700 border-neutral-200 dark:bg-neutral-800 dark:text-neutral-300 dark:border-neutral-700';
  if (norm.includes('swiggy')) {
    colorClasses = 'bg-orange-50 text-orange-700 border-orange-200 dark:bg-orange-950/60 dark:text-orange-400 dark:border-orange-800/80';
  } else if (norm.includes('uber')) {
    colorClasses = 'bg-neutral-100 text-neutral-900 border-neutral-300 dark:bg-neutral-900 dark:text-white dark:border-neutral-600';
  } else if (norm.includes('zeta')) {
    colorClasses = 'bg-purple-50 text-purple-700 border-purple-200 dark:bg-purple-950/60 dark:text-purple-300 dark:border-purple-800/80';
  } else if (norm.includes('birdeye')) {
    colorClasses = 'bg-sky-50 text-sky-700 border-sky-200 dark:bg-sky-950/60 dark:text-sky-300 dark:border-sky-800/80';
  } else if (norm.includes('thoughtspot')) {
    colorClasses = 'bg-blue-50 text-blue-700 border-blue-200 dark:bg-blue-950/60 dark:text-blue-300 dark:border-blue-800/80';
  } else if (norm.includes('abhibus')) {
    colorClasses = 'bg-red-50 text-red-700 border-red-200 dark:bg-red-950/60 dark:text-red-300 dark:border-red-800/80';
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${colorClasses} ${className}`}
    >
      🏢 {company}
    </span>
  );
};
