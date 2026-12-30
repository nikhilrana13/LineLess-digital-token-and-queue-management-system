import React from 'react';

export const StatCard = ({ label, value }) => (
  <div className="bg-card px-5 py-4">
    <dt className="text-small text-content-secondary">{label}</dt>
    <dd className="mt-1 text-stat tabular-nums">{value ?? '–'}</dd>
  </div>
);
