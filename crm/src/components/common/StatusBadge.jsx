import React from 'react';

const statuses = {
  running: { label: 'Running', style: 'border-transparent bg-success-soft text-success-text', icon: 'M8 5l11 7-11 7z' },
  paused: { label: 'Paused', style: 'border-transparent bg-warning-soft text-warning-text', icon: 'M9 5v14M15 5v14' },
  closed: { label: 'Closed', style: 'border-transparent bg-hover text-content-secondary', icon: 'M6 11h12v9H6zM8 11V8a4 4 0 018 0v3' },
  waiting: { label: 'Waiting', style: 'border-line bg-card text-content', icon: 'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2' },
  serving: { label: 'Serving', style: 'border-transparent bg-accent text-content', icon: 'M12 12a4 4 0 100-8 4 4 0 000 8zM4 21a8 8 0 0116 0' },
  completed: { label: 'Completed', style: 'border-transparent bg-hover text-content-secondary', icon: 'M5 12l5 5 9-10' },
  skipped: { label: 'Skipped', style: 'border-transparent bg-warning-soft text-warning-text', icon: 'M5 5l10 7-10 7zM19 5v14' },
  cancelled: { label: 'Cancelled', style: 'border-transparent bg-danger-soft text-danger-text', icon: 'M6 6l12 12M18 6L6 18' },
};

export const StatusBadge = ({ status }) => {
  const config = statuses[status];
  if (!config) return null;

  return (
    <span className={`inline-flex h-6 items-center gap-1.5 whitespace-nowrap rounded-sm border px-2 text-label ${config.style}`}>
      <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={config.icon} />
      </svg>
      {config.label}
    </span>
  );
};
