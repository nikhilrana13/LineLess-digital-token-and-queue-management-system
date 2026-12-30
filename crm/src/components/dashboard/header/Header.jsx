import { Link, useLocation } from 'react-router-dom';
import { navigation } from '../sidebar/navigation';
import { Icon } from '../sidebar/Icon';
import { Dropdown } from './Dropdown';
import useLogout from '@/hooks/useLogout';

const iconButton = 'h-10 w-10 shrink-0 rounded-md hover:bg-hover';
const menuItem = 'block w-full rounded-sm px-2.5 py-2 text-left text-body hover:bg-hover';

const usePageInfo = () => {
  const { pathname } = useLocation();
  const path = pathname.replace(/\/$/, '');
  for (const { group, items } of navigation) {
    const item = items.find(({ to }) => to === path);
    if (item) return { group, title: item.label };
  }
  return { group: 'Workspace', title: 'Overview' };
};

export const Header = ({ businessName, user,onMenuClick }) => {
  const { group, title } = usePageInfo();
  const { handleLogout, loading: isLoggingOut } = useLogout();

  return (
    <header className="sticky top-0 z-20 flex h-[57px] items-center gap-1.5 border-b border-line bg-header px-2.5 md:gap-3 md:px-6">
      <button type="button" onClick={onMenuClick} aria-label="Toggle sidebar" aria-controls="dashboard-sidebar" className={`grid place-items-center ${iconButton}`}>
        <Icon path="M4 6h16M4 12h16M4 18h16" />
      </button>
      <div className="mr-auto min-w-0">
        <p className="hidden text-xs leading-[14px] text-content-muted md:block">{group} / {title}</p>
        <h1 className="truncate text-section">{title}</h1>
      </div>
      {businessName && (
           <span className="hidden whitespace-nowrap rounded-md border border-line px-3 py-1 text-small md:block">{businessName}</span>
      )}
      {/* {notifications && (
         <Dropdown label="Notifications" triggerClass={iconButton} width="w-[250px]" trigger={<Icon path="M6 9a6 6 0 1112 0c0 6 2 7 2 7H4s2-1 2-7M10 20h4" />}>
        {notifications?.map(({ id, title: heading, detail }) => (
          <div key={id} className="px-2.5 py-2">
            <p className="text-button">{heading}</p>
            <p className="text-small text-content-muted">{detail}</p>
          </div>
         
        ))}
         </Dropdown>
      )} */}
      <Dropdown label="Profile menu" triggerClass="h-[34px] w-[34px] shrink-0 rounded-full bg-primary text-xs font-semibold text-content-inverse" trigger={user.initials}>
        <Link to="/dashboard/profile" className={menuItem}>My profile</Link>
        <Link to="/dashboard/settings" className={menuItem}>Business settings</Link>
        <button type="button" className={`${menuItem} text-danger`} onClick={handleLogout} disabled={isLoggingOut}>
          {isLoggingOut ? 'Signing out…' : 'Sign out'}
        </button>
      </Dropdown>
    </header>
  );
};
