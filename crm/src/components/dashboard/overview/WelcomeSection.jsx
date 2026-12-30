import React from 'react';

export const WelcomeSection = ({ businessName, todayLabel }) => (
  <header>
    <h2 className="text-page">Welcome, {businessName}</h2>
    <p className="mt-1 text-body text-content-muted">Here is today’s queue · {todayLabel}</p>
  </header>
);
