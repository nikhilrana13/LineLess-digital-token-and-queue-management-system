import React from 'react';




const control =
  'w-full rounded-md border border-line-strong bg-input px-3.5 text-base text-content placeholder:text-content-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 sm:text-body';

const Label = ({ id, children }) => (
  <label htmlFor={id} className="mb-1.5 block text-label text-content-secondary">{children}</label>
);

export const SelectField = ({ label, id, options, placeholder, ...props }) => (
  <div>
    <Label id={id}>{label}</Label>
    <select id={id} name={id} defaultValue={placeholder ? '' : undefined} className={`${control} h-12 sm:h-11`} {...props}>
      {placeholder && <option value="" disabled>{placeholder}</option>}
      {options.map((option) => <option key={option}>{option}</option>)}
    </select>
  </div>
);

export const TextAreaField = ({ label, id, ...props }) => (
  <div>
    <Label id={id}>{label}</Label>
    <textarea id={id} name={id} rows={4} className={`${control} resize-y py-3`} {...props} />
  </div>
);

export const ToggleField = ({ label, hint, id, ...props }) => (
  <label htmlFor={id} className="flex cursor-pointer items-center justify-between gap-4 border-t border-line-subtle pt-5">
    <span>
      <span className="block text-title text-content">{label}</span>
      <span className="block text-small text-content-muted">{hint}</span>
    </span>
    <span className="relative inline-flex shrink-0">
      <input id={id} name={id} type="checkbox" role="switch" className="peer sr-only" {...props} />
      <span className="h-6 w-11 rounded-full bg-line-strong transition-colors peer-checked:bg-primary peer-focus-visible:ring-2 peer-focus-visible:ring-ring peer-focus-visible:ring-offset-2" />
      <span className="absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-card transition-transform peer-checked:translate-x-5" />
    </span>
  </label>
);
