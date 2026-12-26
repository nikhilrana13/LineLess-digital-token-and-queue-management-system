import React from 'react';
import {SelectField, TextAreaField } from './fields';
import { FormField } from '../ui/FormField';

const categories = ['Clinic', 'Salon', 'Consultant', 'Legal', 'Repair Service', 'Automotive', 'Diagnostic Center', 'Veterinary', 'Wellness', 'Education', 'Government Service', 'Other'];

export const BusinessInformationStep = () => (
  <div className="space-y-5">
    <FormField label="Business name" id="businessName" autoComplete="organization" placeholder="e.g. City Care Clinic" />
    <TextAreaField label="Business description" id="description" placeholder="What services do you offer?" />
    <SelectField label="Business category" id="category" placeholder="Select a category" options={categories} />
  </div>
);
