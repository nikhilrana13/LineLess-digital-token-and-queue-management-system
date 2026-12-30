import React from 'react';

export const StatCardSkeleton = () => (
  <div className="bg-card px-5 py-4" aria-hidden="true">
    <div className="h-[18px] w-24 animate-pulse rounded-sm bg-hover motion-reduce:animate-none" />
    <div className="mt-1 h-[34px] w-12 animate-pulse rounded-sm bg-hover motion-reduce:animate-none" />
  </div>
);
