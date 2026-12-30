import React from 'react';
import { NavLink } from 'react-router-dom';
import { navigation } from './navigation';
import { Icon } from './Icon';

export const SidebarNavigation = ({ collapsed, onNavigate }) => (
  <nav className="flex-1 overflow-y-auto px-2.5 py-2">
    {navigation.map(({ group, items }) => (
      <div key={group}>
        <h4 className={`px-2.5 pb-1.5 pt-4 text-[11px] font-semibold uppercase tracking-wider text-content-muted ${collapsed ? 'md:hidden' : ''}`}>{group}</h4>
        {items.map(({ label, to, icon }) => (
          <NavLink
            key={to}
            to={to}
            end={to === '/dashboard'}
            title={label}
            aria-label={label}
            onClick={onNavigate}
            className={({ isActive }) =>
              `relative flex h-10 items-center gap-2.5 whitespace-nowrap rounded-md px-[11px] text-button focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                isActive
                  ? 'bg-sidebar-active text-primary-hover before:absolute before:inset-y-2 before:left-0 before:w-[3px] before:bg-primary'
                  : 'text-content-secondary hover:bg-hover'
              }`
            }
          >
            <Icon path={icon} />
            <span className={collapsed ? 'md:hidden' : ''}>{label}</span>
          </NavLink>
        ))}
      </div>
    ))}
  </nav>
);
