import React, { forwardRef } from 'react';

const base =
  'inline-flex select-none items-center justify-center whitespace-nowrap rounded-md border border-transparent px-6 text-button transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:border-line disabled:bg-hover disabled:text-content-disabled';

// "enabled:" keeps hover and active styles off disabled buttons
const variants = {
  primary: 'bg-primary text-content-inverse enabled:hover:bg-primary-hover enabled:active:bg-primary-active',
  secondary: 'bg-primary-soft text-primary enabled:hover:bg-primary-soft-hover enabled:active:bg-primary-soft-active',
  outline: '!border-line-strong bg-card text-content enabled:hover:bg-canvas enabled:active:bg-hover disabled:!border-line disabled:bg-hover',
  ghost: 'bg-transparent text-content-secondary enabled:hover:bg-hover enabled:active:bg-pressed',
  danger: 'bg-danger text-content-inverse enabled:hover:bg-danger-hover enabled:active:bg-danger-active',
};

const sizes = {
  sm: 'h-8',
  md: 'h-10',
  lg: 'h-12',
  xl: 'h-14', // "Call next"
};

const Spinner = () => (
  <svg className="h-4 w-4 animate-spin motion-reduce:animate-none" viewBox="0 0 24 24" fill="none" aria-hidden="true">
    <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="3" className="opacity-25" />
    <path d="M21 12a9 9 0 0 0-9-9" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
  </svg>
);

const Button = forwardRef(
  (
    { variant = 'primary', size = 'md', isLoading = false, type = 'button', className = '', onClick, children, ...props },
    ref
  ) => {
    // Loading keeps the variant color, so it does not use the disabled attribute
    const handleClick = (event) => {
      if (isLoading) {
        event.preventDefault();
        return;
      }
      onClick?.(event);
    };

    return (
      <button
        ref={ref}
        type={type}
        onClick={handleClick}
        aria-busy={isLoading || undefined}
        aria-disabled={isLoading || undefined}
        className={`${base} ${variants[variant]} ${sizes[size]} ${isLoading ? 'pointer-events-none cursor-wait' : ''} ${className}`}
        {...props}
      >
        {/* Spinner is absolute, so the button width never changes */}
        <span className="relative inline-flex items-center gap-2">
          {isLoading && (
            <span className="absolute right-full mr-2 flex">
              <Spinner />
            </span>
          )}
          {children}
        </span>
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;