export const navigation = [
  { group: 'Workspace', items: [
    { label: 'Overview', to: '/dashboard', icon: 'M4 4h6v7H4zM14 4h6v4h-6zM14 12h6v8h-6zM4 15h6v5H4z' },
    { label: 'Queue Management', to: '/dashboard/queue', icon: 'M5 6h14M5 12h10M5 18h6' },
    { label: 'All Tokens', to: '/dashboard/tokens', icon: 'M5 4h14v16H5zM9 9h6M9 13h6' },
  ] },
  { group: 'Management', items: [
    { label: 'Business Profile', to: '/dashboard/profile', icon: 'M4 21V6l8-3 8 3v15M2 21h20M10 21v-5h4v5' },
    { label: 'Business Settings', to: '/dashboard/settings', icon: 'M4 7h10M18 7h2M4 17h4M12 17h8M16 5v4M10 15v4' },
  ] },
  { group: 'Account', items: [
    { label: 'Help & Support', to: '/dashboard/help', icon: 'M12 21a9 9 0 100-18 9 9 0 000 18zM9.5 9a2.5 2.5 0 113.5 2.3c-.8.4-1 .9-1 1.7M12 17h0' },
  ] },
];
