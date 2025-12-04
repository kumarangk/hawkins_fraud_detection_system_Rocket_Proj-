'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';

interface HeaderProps {
  userRole?: 'customer' | 'corporate';
  alertCount?: number;
  onLogout?: () => void;
}

const Header = ({ userRole = 'customer', alertCount = 0, onLogout }: HeaderProps) => {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMoreMenuOpen, setIsMoreMenuOpen] = useState(false);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setIsMoreMenuOpen(false);
  }, [pathname]);

  const customerNavItems = [
    { label: 'Dashboard', path: '/customer-dashboard', icon: 'HomeIcon' },
    { label: 'Submit Transaction', path: '/transaction-submission', icon: 'PlusCircleIcon' },
  ];

  const corporateNavItems = [
    { label: 'Monitor', path: '/corporate-dashboard', icon: 'ChartBarIcon' },
    { label: 'Investigate', path: '/transaction-review', icon: 'MagnifyingGlassIcon' },
    { label: 'Analytics', path: '/fraud-analytics', icon: 'ChartPieIcon' },
  ];

  const navItems = userRole === 'customer' ? customerNavItems : corporateNavItems;
  const isActive = (path: string) => pathname === path;

  const handleLogout = () => {
    if (onLogout) {
      onLogout();
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-[1000] bg-card border-b border-border shadow-sm">
      <div className="flex items-center justify-between h-16 px-6">
        <Link href={userRole === 'customer' ? '/customer-dashboard' : '/corporate-dashboard'} className="flex items-center gap-3 hover:opacity-80 transition-smooth">
          <div className="flex items-center justify-center w-10 h-10 bg-primary rounded-md">
            <Icon name="ShieldCheckIcon" size={24} className="text-primary-foreground" variant="solid" />
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-semibold text-primary leading-tight">Hawkins</span>
            <span className="text-xs text-text-secondary leading-tight">Fraud Detection</span>
          </div>
        </Link>

        <nav className="hidden md:flex items-center gap-1">
          {navItems.map((item) => (
            <Link
              key={item.path}
              href={item.path}
              className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-smooth ${
                isActive(item.path)
                  ? 'bg-primary text-primary-foreground'
                  : 'text-text-primary hover:bg-muted'
              }`}
            >
              <Icon name={item.icon as any} size={18} variant={isActive(item.path) ? 'solid' : 'outline'} />
              <span>{item.label}</span>
              {item.path === '/corporate-dashboard' && userRole === 'corporate' && alertCount > 0 && (
                <span className="flex items-center justify-center min-w-[20px] h-5 px-1.5 bg-error text-error-foreground text-xs font-semibold rounded-full">
                  {alertCount > 99 ? '99+' : alertCount}
                </span>
              )}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <div className="relative">
            <button
              onClick={() => setIsMoreMenuOpen(!isMoreMenuOpen)}
              className="flex items-center gap-2 px-3 py-2 text-sm font-medium text-text-primary hover:bg-muted rounded-md transition-smooth"
            >
              <Icon name="EllipsisHorizontalIcon" size={20} />
              <span>More</span>
            </button>
            {isMoreMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-48 bg-popover border border-border rounded-md shadow-lg z-[1010]">
                <Link
                  href="/settings"
                  className="flex items-center gap-3 px-4 py-3 text-sm text-popover-foreground hover:bg-muted transition-smooth"
                >
                  <Icon name="Cog6ToothIcon" size={18} />
                  <span>Settings</span>
                </Link>
                <Link
                  href="/help"
                  className="flex items-center gap-3 px-4 py-3 text-sm text-popover-foreground hover:bg-muted transition-smooth"
                >
                  <Icon name="QuestionMarkCircleIcon" size={18} />
                  <span>Help</span>
                </Link>
                {userRole === 'corporate' && (
                  <Link
                    href="/admin"
                    className="flex items-center gap-3 px-4 py-3 text-sm text-popover-foreground hover:bg-muted transition-smooth"
                  >
                    <Icon name="UserGroupIcon" size={18} />
                    <span>Admin</span>
                  </Link>
                )}
              </div>
            )}
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-error hover:bg-error/10 rounded-md transition-smooth"
          >
            <Icon name="ArrowRightOnRectangleIcon" size={18} />
            <span>Logout</span>
          </button>
        </div>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-text-primary hover:bg-muted rounded-md transition-smooth"
        >
          <Icon name={isMobileMenuOpen ? 'XMarkIcon' : 'Bars3Icon'} size={24} />
        </button>
      </div>

      {isMobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-card">
          <nav className="flex flex-col p-4 gap-2">
            {navItems.map((item) => (
              <Link
                key={item.path}
                href={item.path}
                className={`flex items-center gap-3 px-4 py-3 rounded-md text-sm font-medium transition-smooth ${
                  isActive(item.path)
                    ? 'bg-primary text-primary-foreground'
                    : 'text-text-primary hover:bg-muted'
                }`}
              >
                <Icon name={item.icon as any} size={20} variant={isActive(item.path) ? 'solid' : 'outline'} />
                <span>{item.label}</span>
                {item.path === '/corporate-dashboard' && userRole === 'corporate' && alertCount > 0 && (
                  <span className="ml-auto flex items-center justify-center min-w-[20px] h-5 px-1.5 bg-error text-error-foreground text-xs font-semibold rounded-full">
                    {alertCount > 99 ? '99+' : alertCount}
                  </span>
                )}
              </Link>
            ))}
            <div className="border-t border-border my-2"></div>
            <Link
              href="/settings"
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-text-primary hover:bg-muted rounded-md transition-smooth"
            >
              <Icon name="Cog6ToothIcon" size={20} />
              <span>Settings</span>
            </Link>
            <Link
              href="/help"
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-text-primary hover:bg-muted rounded-md transition-smooth"
            >
              <Icon name="QuestionMarkCircleIcon" size={20} />
              <span>Help</span>
            </Link>
            {userRole === 'corporate' && (
              <Link
                href="/admin"
                className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-text-primary hover:bg-muted rounded-md transition-smooth"
              >
                <Icon name="UserGroupIcon" size={20} />
                <span>Admin</span>
              </Link>
            )}
            <button
              onClick={handleLogout}
              className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-error hover:bg-error/10 rounded-md transition-smooth mt-2"
            >
              <Icon name="ArrowRightOnRectangleIcon" size={20} />
              <span>Logout</span>
            </button>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;