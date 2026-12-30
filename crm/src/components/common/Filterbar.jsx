import React from 'react';

const control = 'h-12 rounded-md border border-line-strong bg-input px-3 text-base text-content focus:border-primary focus:outline-none focus:ring-2 focus:ring-ring sm:h-10 sm:text-body';

// Controlled and UI only: the parent does the filtering
export const FilterBar = ({ search, onSearchChange, searchPlaceholder = 'Search', status, onStatusChange, statusOptions = [], children }) => (
  <div className="flex flex-col gap-3 px-5 py-3 sm:flex-row sm:items-center">
    <input type="search" aria-label={searchPlaceholder} placeholder={searchPlaceholder} value={search} onChange={(event) => onSearchChange(event.target.value)} className={`${control} min-w-0 sm:flex-1`} />
    {statusOptions.length > 0 && (
      <select aria-label="Filter by status" value={status} onChange={(event) => onStatusChange(event.target.value)} className={control}>
        <option value="">All statuses</option>
        {statusOptions.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
      </select>
    )}
    {children}
  </div>
);
