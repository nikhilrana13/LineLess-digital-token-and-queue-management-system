import React from 'react';
import { FormField } from '../ui/FormField';


export const BusinessContactStep = () => (
  <div className="space-y-8">
    <fieldset className="grid gap-5 sm:grid-cols-2">
      <legend className="mb-4 text-title">Contact details</legend>
      <FormField label="Phone number" id="phone" type="tel" autoComplete="tel" />
      <FormField label="Email address" id="email" type="email" autoComplete="email" />
      <div className="sm:col-span-2"><FormField label="Website" id="website" type="url" placeholder="https://" /></div>
    </fieldset>
    <div role="group" aria-labelledby="social-heading" className="space-y-5 border-t border-line-subtle pt-6">
      <h3 id="social-heading" className="text-title">Social media</h3>
      <FormField label="Facebook" id="facebook" type="url" placeholder="https://facebook.com/yourbusiness" />
      <FormField label="Instagram" id="instagram" type="url" placeholder="https://instagram.com/yourbusiness" />
      <FormField label="Twitter" id="twitter" type="url" placeholder="https://twitter.com/yourbusiness" />
    </div>
  </div>
);
