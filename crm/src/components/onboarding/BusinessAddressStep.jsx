import React from 'react';
import { FormField } from '../ui/FormField';


export const BusinessAddressStep = () => (
  <div className="grid gap-5 sm:grid-cols-2">
    <div className="sm:col-span-2"><FormField label="Street address" id="street" autoComplete="street-address" /></div>
    <div className="sm:col-span-2"><FormField label="Landmark" id="landmark" /></div>
    <FormField label="City" id="city" autoComplete="address-level2" />
    <FormField label="State" id="state" autoComplete="address-level1" />
    <FormField label="Pincode" id="pincode" inputMode="numeric" maxLength={6} autoComplete="postal-code" />
    <FormField label="Country" id="country" defaultValue="India" autoComplete="country-name" />
  </div>
);
