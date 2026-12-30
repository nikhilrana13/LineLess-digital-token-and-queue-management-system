import { Outlet } from 'react-router-dom';
import { Sidebar } from '../dashboard/sidebar/Sidebar';
import { Header } from '../dashboard/header/Header';
import { useSidebar } from '../../hooks/useSidebar';
import useBusinessDetails from '@/hooks/useBusinessDetails';
import { useSelector } from 'react-redux';
import { getInitials } from '@/utils/helpers';



const DashboardLayout = () => {
  const { collapsed, mobileOpen, toggle, closeMobile } = useSidebar();
  const {businessName} = useBusinessDetails()
  const authUser = useSelector((state)=>state?.Auth?.user)
  const user = {
    name: authUser?.name || authUser?.username || 'User',
    initials: getInitials(authUser?.name || authUser?.username),
    role: authUser?.role || 'User',
  }
  return (
    <div className="min-h-screen bg-canvas font-sans text-content">
      <Sidebar user={user} collapsed={collapsed} mobileOpen={mobileOpen} onClose={closeMobile} />
      <div className={`transition-[margin] duration-200 motion-reduce:transition-none ${collapsed ? 'md:ml-sidebar-collapsed' : 'md:ml-sidebar'}`}>
        <Header businessName={businessName} user={user} onMenuClick={toggle} />
        <main className="mx-auto max-w-[1184px] px-3.5 py-5 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
