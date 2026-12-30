import React from 'react';

export const UserMenu = ({ user, collapsed }) => (
  <div className="flex items-center gap-2.5 whitespace-nowrap border-t border-line px-3.5 py-3">
    <span className="grid h-[34px] w-[34px] shrink-0 place-items-center rounded-full bg-primary text-xs font-semibold text-content-inverse">{user.initials}</span>
    <span className={collapsed ? 'md:hidden' : ''}>
      <span className="block text-label">{user.name}</span>
      <span className="block text-small text-content-muted">{user.role}</span>
    </span>
  </div>
);
