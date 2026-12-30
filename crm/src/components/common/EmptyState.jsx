import React from 'react';

export const EmptyState = ({ title, description, action }) => (
  <div className="px-6 py-12 text-center">
    <h4 className="text-title">{title}</h4>
    {description && <p className="mt-1 text-small text-content-muted">{description}</p>}
    {action && <div className="mt-5">{action}</div>}
  </div>
);
