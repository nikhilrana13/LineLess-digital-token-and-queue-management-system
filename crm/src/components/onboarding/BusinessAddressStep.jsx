import { FormField } from '../ui/FormField';


export const BusinessAddressStep = ({ register, errors }) => (
  <div className="grid gap-5 sm:grid-cols-2">
    <div className="sm:col-span-2"><FormField label="Street address" id="street" autoComplete="street-address"
      {...register('address.street', { required: 'Street address is required' })} error={errors.address?.street?.message} /></div>
    <div className="sm:col-span-2"><FormField label="Landmark" id="landmark"
      {...register('address.landmark')} error={errors.address?.landmark?.message} /></div>
    <FormField label="City" id="city" autoComplete="address-level2"
      {...register('address.city', { required: 'City is required' })} error={errors.address?.city?.message} />
    <FormField label="State" id="state" autoComplete="address-level1"
      {...register('address.state', { required: 'State is required' })} error={errors.address?.state?.message} />
    <FormField label="Pincode" id="pincode" inputMode="numeric" maxLength={6} autoComplete="postal-code"
      {...register('address.pincode', {
        required: 'Pincode is required',
        pattern: { value: /^[1-9][0-9]{5}$/, message: 'Enter a valid 6-digit Indian pincode' },
      })} error={errors.address?.pincode?.message} />
    <FormField label="Country" id="country" autoComplete="country-name"
      {...register('address.country', { required: 'Country is required' })} error={errors.address?.country?.message} />
  </div>
);
