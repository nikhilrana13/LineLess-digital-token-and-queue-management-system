import React from 'react';
import Button from '../ui/Button';

export const ErrorState = ({ title = 'Couldn’t load data', description = 'Check your connection and try again.', onRetry }) => (
  <div role="alert" className="rounded-lg border border-line bg-card px-6 py-12 text-center">
    <h3 className="text-section">{title}</h3>
    <p className="mb-5 mt-1 text-body text-content-muted">{description}</p>
    <Button variant="outline" onClick={onRetry}>Retry</Button>
  </div>
);
