import {SelectField, TextAreaField } from './fields';
import { FormField } from '../ui/FormField';

const categories = [
  ['clinic', 'Clinic'], ['salon', 'Salon'], ['consultant', 'Consultant'],
  ['legal', 'Legal'], ['repair_service', 'Repair Service'], ['automotive', 'Automotive'],
  ['diagnostic_center', 'Diagnostic Center'], ['veterinary', 'Veterinary'],
  ['wellness', 'Wellness'], ['education', 'Education'],
  ['government_service', 'Government Service'], ['other', 'Other'],
].map(([value, label]) => ({ value, label }));

export const BusinessInformationStep = ({ register, errors }) => (
  <div className="space-y-5">
    <FormField label="Business name" id="businessName" autoComplete="organization" placeholder="e.g. City Care Clinic"
      {...register('businessName', {
        required: 'Business name is required',
        minLength: { value: 6, message: 'Business name must be at least 6 characters' },
        maxLength: { value: 60, message: 'Business name must be at most 60 characters' },
      })}
      error={errors.businessName?.message}
    />
    <TextAreaField label="Business description" id="description" placeholder="What services do you offer?"
      {...register('description', {
        required: 'Description is required',
        minLength: { value: 20, message: 'Description must be at least 20 characters' },
        maxLength: { value: 200, message: 'Description must be at most 200 characters' },
      })}
      error={errors.description?.message}
    />
    <SelectField label="Business category" id="category" placeholder="Select a category" options={categories}
      {...register('category', { required: 'Category is required' })}
      error={errors.category?.message}
    />
  </div>
);
