import React from 'react';
import {SelectField, ToggleField } from './fields';
import { FormField } from '../ui/FormField';

export const BusinessQueueSettingsStep = () => (
  <div className="space-y-5">
    <SelectField label="Timezone" id="timezone" options={['Asia/Kolkata', 'Asia/Dubai', 'Europe/London', 'America/New_York']} />
    <div className="grid gap-5 sm:grid-cols-2">
      <FormField label="Opening time" id="openingTime" type="time" />
      <FormField label="Closing time" id="closingTime" type="time" />
      <FormField label="Average service time (minutes)" id="averageServiceTime" type="number" min={1} defaultValue={10} />
      <FormField label="Maximum daily tokens" id="maxDailyTokens" type="number" min={1} defaultValue={100} />
    </div>
    <ToggleField label="Booking enabled" hint="Customers can book a token." id="bookingEnabled" defaultChecked />
  </div>
);
