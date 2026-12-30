import React from 'react';
import { useDropdown } from '../../../hooks/useDropdown';

export const Dropdown = ({ label, trigger, triggerClass, width = 'w-[190px]', children }) => {
  const { open, ref, toggle, close } = useDropdown();

  return (
    <div ref={ref} className="relative">
      <button type="button" aria-label={label} aria-expanded={open} onClick={toggle} className={`grid place-items-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${triggerClass}`}>
        {trigger}
      </button>
      {open && (
        <div onClick={close} className={`absolute right-0 top-[46px] rounded-lg border border-line bg-elevated p-1 shadow-menu ${width}`}>
          {children}
        </div>
      )}
    </div>
  );
};
