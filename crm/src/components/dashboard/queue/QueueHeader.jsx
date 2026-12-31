import React from 'react';

export const QueueHeader = ({ todayLabel }) => (
  <header>
    <h2 className="text-page">Queue Management</h2>
    <p className="mt-1 text-body text-content-muted">Manage today’s queue and customer flow. {todayLabel}</p>
  </header>
);
