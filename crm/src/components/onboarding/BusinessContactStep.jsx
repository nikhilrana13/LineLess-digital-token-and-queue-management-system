import { FormField } from '../ui/FormField';


export const BusinessContactStep = ({ register, errors }) => (
  <div className="space-y-8">
    <fieldset className="grid gap-5 sm:grid-cols-2">
      <legend className="mb-4 text-title">Contact details</legend>
      <FormField label="Phone number" id="phone" type="tel" autoComplete="tel"
        {...register('contactDetails.phoneNumber', {
          required: 'Phone number is required',
          pattern: { value: /^[6-9][0-9]{9}$/, message: 'Enter a valid Indian mobile number' },
        })} error={errors.contactDetails?.phoneNumber?.message} />
      <FormField label="Email address" id="email" type="email" autoComplete="email"
        {...register('contactDetails.email', {
          required: 'Business email is required',
          pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
        })} error={errors.contactDetails?.email?.message} />
      <div className="sm:col-span-2"><FormField label="Website" id="website" type="url" placeholder="https://"
        {...register('contactDetails.website', {
          validate: value => !value || /^https?:\/\/.+/.test(value) || 'Enter a valid website URL',
        })} error={errors.contactDetails?.website?.message} /></div>
    </fieldset>
    <div role="group" aria-labelledby="social-heading" className="space-y-5 border-t border-line-subtle pt-6">
      <h3 id="social-heading" className="text-title">Social media</h3>
      <FormField label="Facebook" id="facebook" type="url" placeholder="https://facebook.com/yourbusiness"
        {...register('socialMediaLinks.facebook', { validate: value => !value || /^https?:\/\/.+/.test(value) || 'Invalid Facebook URL' })}
        error={errors.socialMediaLinks?.facebook?.message} />
      <FormField label="Instagram" id="instagram" type="url" placeholder="https://instagram.com/yourbusiness"
        {...register('socialMediaLinks.instagram', { validate: value => !value || /^https?:\/\/.+/.test(value) || 'Invalid Instagram URL' })}
        error={errors.socialMediaLinks?.instagram?.message} />
      <FormField label="Twitter" id="twitter" type="url" placeholder="https://twitter.com/yourbusiness"
        {...register('socialMediaLinks.twitter', { validate: value => !value || /^https?:\/\/.+/.test(value) || 'Invalid Twitter URL' })}
        error={errors.socialMediaLinks?.twitter?.message} />
    </div>
  </div>
);
