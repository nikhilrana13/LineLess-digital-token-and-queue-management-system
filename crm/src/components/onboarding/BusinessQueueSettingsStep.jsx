import {SelectField, ToggleField } from './fields';
import { FormField } from '../ui/FormField';

export const BusinessQueueSettingsStep = ({ register, errors, getValues }) => (
  <div className="space-y-5">
    <SelectField label="Timezone" id="timezone" options={['Asia/Kolkata', 'Asia/Dubai', 'Europe/London', 'America/New_York']}
      {...register('timezone', { required: 'Timezone is required' })} error={errors.timezone?.message} />
    <div className="grid gap-5 sm:grid-cols-2">
      <FormField label="Opening time" id="openingTime" type="time"
        {...register('openingTime', { required: 'Opening time is required' })} error={errors.openingTime?.message} />
      <FormField label="Closing time" id="closingTime" type="time"
        {...register('closingTime', {
          required: 'Closing time is required',
          validate: value => !getValues('openingTime') || value > getValues('openingTime') || 'Closing time must be after opening time',
        })} error={errors.closingTime?.message} />
      <FormField label="Average service time (minutes)" id="averageServiceTime" type="number" min={1}
        {...register('averageServiceTime', {
          required: 'Average service time is required',
          valueAsNumber: true,
          min: { value: 1, message: 'Average service time must be at least 1 minute' },
          validate: value => Number.isInteger(value) || 'Average service time must be a whole number',
        })} error={errors.averageServiceTime?.message} />
      <FormField label="Maximum daily tokens" id="maxDailyTokens" type="number" min={1}
        {...register('maxDailyTokens', {
          required: 'Maximum daily tokens is required',
          valueAsNumber: true,
          min: { value: 1, message: 'Maximum daily tokens must be at least 1' },
          validate: value => Number.isInteger(value) || 'Maximum daily tokens must be a whole number',
        })} error={errors.maxDailyTokens?.message} />
    </div>
    <ToggleField label="Booking enabled" hint="Customers can book a token." id="bookingEnabled"
      {...register('bookingEnabled')} error={errors.bookingEnabled?.message} />
  </div>
);
