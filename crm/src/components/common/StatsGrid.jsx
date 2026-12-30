import React from 'react';
import { StatCard } from './StatCards';
import { StatCardSkeleton } from './StatCardSkeleton';

// items: [{ key, label, value }]
export const StatsGrid = ({ items, isLoading = false, skeletonCount = 4 }) => (
  <dl aria-busy={isLoading} className="grid grid-cols-2 gap-px overflow-hidden rounded-lg border border-line bg-line-subtle lg:grid-cols-4">
    {isLoading
      ? Array.from({ length: skeletonCount }, (_, index) => <StatCardSkeleton key={index} />)
      : items?.map(({ key, label, value }) => <StatCard key={key} label={label} value={value} />)}
  </dl>
);
