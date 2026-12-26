import React from 'react';
import logo from '../../assets/brand/lineless-horizontal.svg';

export const OnboardingHeader = () => (
  <header>
    <img src={logo} alt="Lineless" className="-my-[11px] -ml-[11px] w-[171px]" />
    <h1 className="mt-8 text-page">Set up your business</h1>
    <p className="mt-1.5 text-body text-content-muted">Let’s get your business ready to manage its queue.</p>
  </header>
);
