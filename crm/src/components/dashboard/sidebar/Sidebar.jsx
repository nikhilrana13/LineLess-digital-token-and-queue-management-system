import React from 'react';
import logo from '../../../assets/brand/lineless-horizontal.svg';
import symbol from '../../../assets/brand/lineless-symbol.svg';
import { SidebarNavigation } from './SidebarNavigation';
import { UserMenu } from './UserMenu';

// "collapsed" applies from md up. Below md the sidebar is a drawer.
export const Sidebar = ({ user, collapsed, mobileOpen, onClose }) => (
  <>
    {mobileOpen && <div className="fixed inset-0 z-30 bg-secondary/45 md:hidden" onClick={onClose} aria-hidden="true" />}
    <aside
      id="dashboard-sidebar"
      aria-label="Main navigation"
      className={`fixed inset-y-0 left-0 z-40 flex w-drawer flex-col border-r border-line bg-sidebar transition-all duration-200 motion-reduce:transition-none md:visible md:translate-x-0 ${
        mobileOpen ? 'visible translate-x-0' : 'invisible -translate-x-full'
      } ${collapsed ? 'md:w-sidebar-collapsed' : 'md:w-sidebar'}`}
    >
      <div className="flex h-[57px] shrink-0 items-center overflow-hidden border-b border-line px-2.5">
        <img src={logo} alt="Lineless" className={`w-[148px] ${collapsed ? 'md:hidden' : ''}`} />
        <img src={symbol} alt="Lineless" className={`hidden w-11 ${collapsed ? 'md:block' : ''}`} />
      </div>
      <SidebarNavigation collapsed={collapsed} onNavigate={onClose} />
      <UserMenu user={user} collapsed={collapsed} />
    </aside>
  </>
);
