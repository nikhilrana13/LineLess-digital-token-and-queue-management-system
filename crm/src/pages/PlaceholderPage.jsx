import React from 'react';

const PlaceholderPage = ({ title }) => (
  <div className="rounded-lg border border-line bg-card px-6 py-12 text-center">
    <h2 className="text-title">{title}</h2>
    <p className="text-body text-content-muted">This page has not been built yet.</p>
  </div>
);

export default PlaceholderPage;
