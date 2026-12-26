import React from 'react';

export const OnboardingLayout = ({ children }) => (
  <div className="min-h-screen bg-canvas font-sans text-content antialiased">
    <main className="mx-auto w-full max-w-2xl px-5 py-8 sm:py-12">{children}</main>
  </div>
);
