const inputClass =
  'h-12 w-full rounded-md border border-line-strong bg-input px-3.5 text-base text-content placeholder:text-content-muted transition-colors hover:border-content-secondary focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2 sm:h-11 sm:text-body';
  
export const FormField = ({ label, id, error, ...props }) => (
  <div>
    <label htmlFor={id} className="mb-1.5 block text-label text-content-secondary">
      {label}
    </label>
    <input id={id} name={id} className={inputClass} {...props} aria-invalid={!!error}
      aria-describedby={error ? `${id}-error` : undefined}
      {...props} />
      {error && (
      <p id={`${id}-error`} className="mt-1 text-small text-danger">
        {error}
      </p>
    )}
  </div>
);