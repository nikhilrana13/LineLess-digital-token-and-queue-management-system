import { useEffect, useState } from 'react';

const TABLET = '(min-width: 768px) and (max-width: 1023px)';
const PHONE = '(max-width: 767px)';

export const useSidebar = () => {
  const [collapsed, setCollapsed] = useState(() => window.matchMedia(TABLET).matches);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const tablet = window.matchMedia(TABLET);
    const phone = window.matchMedia(PHONE);
    const reset = () => { setCollapsed(tablet.matches); setMobileOpen(false); };
    const onKey = (event) => event.key === 'Escape' && setMobileOpen(false);
    tablet.addEventListener('change', reset);
    phone.addEventListener('change', reset);
    document.addEventListener('keydown', onKey);
    return () => {
      tablet.removeEventListener('change', reset);
      phone.removeEventListener('change', reset);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const toggle = () =>
    window.matchMedia(PHONE).matches ? setMobileOpen((value) => !value) : setCollapsed((value) => !value);

  return { collapsed, mobileOpen, toggle, closeMobile: () => setMobileOpen(false) };
};
