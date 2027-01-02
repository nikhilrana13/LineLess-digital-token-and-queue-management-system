import React from 'react';

const Bar = ({ className }) => <div className={`animate-pulse rounded-sm bg-hover motion-reduce:animate-none ${className}`} />;

export const TokenManagementSkeleton = () => (
  <div className="space-y-6" role="status" aria-label="Loading tokens">
    <div className="space-y-2">
      <Bar className="h-8 w-40" />
      <Bar className="h-5 w-96 max-w-full" />
    </div>

    <div className="overflow-hidden rounded-lg border border-line bg-card">
      <div className="flex flex-col gap-3 border-b border-line-subtle px-4 py-3 sm:flex-row">
        <Bar className="h-10 sm:w-96" />
        <Bar className="h-10 sm:ml-auto sm:w-44" />
      </div>
      <div className="flex gap-6 overflow-hidden border-b border-line-subtle px-5 py-3">
        {[1, 2, 3, 4, 5, 6].map((tab) => <Bar key={tab} className="h-5 w-16 shrink-0" />)}
      </div>
      {[0, 1, 2, 3, 4, 5, 6].map((row) => (
        <div key={row} className={`grid grid-cols-3 gap-6 border-b border-line-subtle px-5 py-4 last:border-0 md:grid-cols-6 ${row === 0 ? 'bg-canvas' : ''}`}>
          {[1, 2, 3, 4, 5, 6].map((cell) => <Bar key={cell} className={`h-4 ${cell > 3 ? 'hidden md:block' : ''}`} />)}
        </div>
      ))}
    </div>
  </div>
);
