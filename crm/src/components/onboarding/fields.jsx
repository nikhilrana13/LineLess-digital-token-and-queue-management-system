const control =
  'w-full rounded-md border border-line-strong bg-input px-3.5 text-base text-content placeholder:text-content-muted focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 sm:text-body';

const Label = ({ id, children }) => (
  <label htmlFor={id} className="mb-1.5 block text-label text-content-secondary">{children}</label>
);

export const SelectField = ({ label, id, options, placeholder, error, ...props }) => (
  <div>
    <Label id={id}>{label}</Label>
    <select id={id} name={id} className={`${control} h-12 sm:h-11`} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} {...props}>
      {placeholder && <option value="" disabled>{placeholder}</option>}
      {options.map((option) => {
        const value = typeof option === 'string' ? option : option.value;
        const labelText = typeof option === 'string' ? option : option.label;
        return <option key={value} value={value}>{labelText}</option>;
      })}
    </select>
    {error && <p id={`${id}-error`} className="mt-1 text-small text-danger">{error}</p>}
  </div>
);

export const TextAreaField = ({ label, id, error, ...props }) => (
  <div>
    <Label id={id}>{label}</Label>
    <textarea id={id} name={id} rows={4} className={`${control} resize-y py-3`} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined} {...props} />
    {error && <p id={`${id}-error`} className="mt-1 text-small text-danger">{error}</p>}
  </div>
);

export const ToggleField = ({ label, hint, id, error, ...props }) => (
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
    {error && <span id={`${id}-error`} className="mt-1 text-small text-danger">{error}</span>}
  </label>
);
