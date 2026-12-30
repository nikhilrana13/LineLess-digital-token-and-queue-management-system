import React from 'react';
import { StatsGrid } from './StatsGrid';

export const StatsSection = ({ title, ...gridProps }) => (
  <section aria-label={title || 'Statistics'}>
    {title && <h3 className="mb-3 text-title">{title}</h3>}
    <StatsGrid {...gridProps} />
  </section>
);
