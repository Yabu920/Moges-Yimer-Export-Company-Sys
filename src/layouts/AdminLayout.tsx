import { useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Coffee,
  Globe,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  LogOut,
  Menu,
  Settings,
  ShieldCheck,
  User,
  X,
} from 'lucide-react';
import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { SITE_CONFIG } from '../config/site';

interface SidebarItem {
  label: string;
  to: string;
  permission?: string;
}

interface SidebarGroup {
  id: string;
  label: string;
  icon: typeof LayoutDashboard;
  items: SidebarItem[];
}

// Exactly six main collapsible groups as specified for Phase 3 Admin Foundation.
const SIDEBAR_GROUPS: SidebarGroup[] = [
  {
    id: 'overview',
    label: 'Overview',
    icon: LayoutDashboard,
    items: [
      { label: 'Dashboard', to: '/admin' },
      { label: 'Account & Password', to: '/admin/account' },
    ],
  },
  {
    id: 'website',
    label: 'Website Management',
    icon: Globe,
    items: [
      { label: 'Pages & Sections', to: '/admin/modules/website/pages', permission: 'content:read' },
      { label: 'Translations (EN / AM)', to: '/admin/modules/website/translations', permission: 'content:read' },
      { label: 'Journal Articles', to: '/admin/modules/website/journal', permission: 'content:read' },
      { label: 'FAQ Categories & Entries', to: '/admin/modules/website/faq', permission: 'content:read' },
      { label: 'Navigation & Footer', to: '/admin/modules/website/navigation', permission: 'content:read' },
    ],
  },
  {
    id: 'coffee',
    label: 'Coffee Management',
    icon: Coffee,
    items: [
      { label: 'Coffee Products', to: '/admin/modules/coffee/products', permission: 'coffee:read' },
      { label: 'Categories', to: '/admin/modules/coffee/categories', permission: 'coffee:read' },
      { label: 'Origins & Farms', to: '/admin/modules/coffee/origins', permission: 'coffee:read' },
      { label: 'Lots & Availability', to: '/admin/modules/coffee/lots', permission: 'coffee:read' },
      { label: 'Quality & Certifications', to: '/admin/modules/coffee/quality', permission: 'coffee:read' },
    ],
  },
  {
    id: 'buyers',
    label: 'Buyer Management',
    icon: Inbox,
    items: [
      { label: 'Sample Requests', to: '/admin/modules/buyers/samples', permission: 'inquiries:read' },
      { label: 'Bulk Quote Requests (RFQ)', to: '/admin/modules/buyers/quotes', permission: 'inquiries:read' },
      { label: 'Contact Inquiries', to: '/admin/modules/buyers/contacts', permission: 'inquiries:read' },
    ],
  },
  {
    id: 'media',
    label: 'Media Library',
    icon: ImageIcon,
    items: [
      { label: 'Asset Library', to: '/admin/modules/media/library', permission: 'media:read' },
    ],
  },
  {
    id: 'settings',
    label: 'Settings',
    icon: Settings,
    items: [
      { label: 'Security, Users & Audit', to: '/admin/settings/security', permission: 'users:read' },
      { label: 'Company Settings', to: '/admin/modules/settings/company', permission: 'settings:manage' },
    ],
  },
];

export function AdminLayout() {
  const { user, logout, hasPermission } = useAuth();
  const navigate = useNavigate();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [accountMenuOpen, setAccountMenuOpen] = useState(false);
  const [expandedGroups, setExpandedGroups] = useState<Record<string, boolean>>({
    overview: true,
    website: true,
    coffee: false,
    buyers: true,
    media: false,
    settings: true,
  });

  const toggleGroup = (id: string) => {
    setExpandedGroups((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleLogout = async () => {
    setAccountMenuOpen(false);
    await logout();
    navigate('/admin/login', { replace: true });
  };

  const visibleGroups = SIDEBAR_GROUPS.map((group) => ({
    ...group,
    items: group.items.filter((item) => !item.permission || hasPermission(item.permission)),
  })).filter((group) => group.items.length > 0);

  const renderSidebarContent = (onNavigate?: () => void) => (
    <div className="flex flex-col h-full bg-forest text-white">
      <div className="px-5 py-5 border-b border-white/10 flex items-center justify-between">
        <Link to="/admin" onClick={onNavigate} className="space-y-0.5 min-w-0">
          <span className="block font-display text-[20px] leading-tight font-medium text-white truncate">
            {SITE_CONFIG.brandName}
          </span>
          <span className="block text-[11px] font-semibold uppercase tracking-[0.1em] text-[#7CD4B0]">
            Admin Console
          </span>
        </Link>
        {onNavigate ? (
          <button
            type="button"
            onClick={onNavigate}
            aria-label="Close navigation menu"
            className="lg:hidden p-1.5 rounded-sm text-ink-on-dark hover:text-white hover:bg-white/10 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        ) : null}
      </div>

      <nav aria-label="Admin sidebar navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-1.5">
        {visibleGroups.map((group) => {
          const Icon = group.icon;
          const isOpen = expandedGroups[group.id] ?? false;
          return (
            <div key={group.id} className="space-y-0.5">
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => toggleGroup(group.id)}
                className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-sm text-[13px] font-semibold text-ink-on-dark hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <Icon className="w-4 h-4 shrink-0 text-[#7CD4B0]" aria-hidden="true" />
                  <span className="truncate">{group.label}</span>
                </span>
                {isOpen ? (
                  <ChevronDown className="w-4 h-4 shrink-0 opacity-75" aria-hidden="true" />
                ) : (
                  <ChevronRight className="w-4 h-4 shrink-0 opacity-75" aria-hidden="true" />
                )}
              </button>

              {isOpen ? (
                <ul className="pl-7 pr-1 py-0.5 space-y-0.5">
                  {group.items.map((item) => (
                    <li key={item.to}>
                      <NavLink
                        to={item.to}
                        end={item.to === '/admin'}
                        onClick={onNavigate}
                        className={({ isActive }) =>
                          `block px-3 py-1.5 rounded-sm text-[13px] transition-colors ${
                            isActive
                              ? 'bg-emerald-brand text-white font-semibold'
                              : 'text-ink-on-dark hover:text-white hover:bg-white/10'
                          }`
                        }
                      >
                        {item.label}
                      </NavLink>
                    </li>
                  ))}
                </ul>
              ) : null}
            </div>
          );
        })}
      </nav>

      <div className="px-4 py-4 border-t border-white/10 space-y-2">
        <Link
          to="/"
          className="block text-[12px] font-medium text-ink-on-dark hover:text-white transition-colors"
        >
          ← Back to Public Website
        </Link>
        <p className="text-[11px] text-ink-on-dark/70">
          Phase 3 Foundation · CMS CRUD in Phase 4
        </p>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-surface-cool flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 border-r border-border-cool sticky top-0 h-screen">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer */}
      {mobileMenuOpen ? (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-forest/60"
            aria-hidden="true"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="relative w-72 max-w-[85vw] h-full shadow-lg z-10">
            {renderSidebarContent(() => setMobileMenuOpen(false))}
          </aside>
        </div>
      ) : null}

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header */}
        <header className="sticky top-0 z-30 h-16 bg-white border-b border-border-cool px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden p-2 rounded-sm border border-border-cool text-forest hover:bg-surface-cool cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-emerald-brand">
                {user?.role.name || 'Administrator'}
              </p>
              <p className="text-[14px] font-semibold text-forest truncate">
                Moges Yimer Beyene — Admin Console
              </p>
            </div>
          </div>

          {/* Account Menu */}
          <div className="relative">
            <button
              type="button"
              aria-expanded={accountMenuOpen}
              onClick={() => setAccountMenuOpen((open) => !open)}
              className="flex items-center gap-2.5 px-3 py-1.5 rounded-sm border border-border-cool bg-white hover:bg-surface-cool text-left cursor-pointer"
            >
              <span className="w-7 h-7 rounded-sm bg-forest text-white flex items-center justify-center shrink-0">
                <User className="w-4 h-4" aria-hidden="true" />
              </span>
              <span className="hidden sm:block min-w-0">
                <span className="block text-[13px] font-semibold text-forest leading-tight truncate max-w-[160px]">
                  {user?.fullName}
                </span>
                <span className="block text-[11px] text-ink-muted leading-tight truncate max-w-[160px]">
                  {user?.email}
                </span>
              </span>
              <ChevronDown className="w-4 h-4 text-ink-muted shrink-0" aria-hidden="true" />
            </button>

            {accountMenuOpen ? (
              <div
                role="menu"
                className="absolute right-0 mt-2 w-60 bg-white border border-border-cool rounded-sm shadow-lg py-1.5 z-40"
              >
                <div className="px-4 py-2 border-b border-border-cool">
                  <p className="text-[13px] font-semibold text-forest truncate">{user?.fullName}</p>
                  <p className="text-[12px] text-ink-muted truncate">{user?.email}</p>
                  <p className="text-[11px] font-medium text-emerald-brand mt-1 flex items-center gap-1">
                    <ShieldCheck className="w-3.5 h-3.5" aria-hidden="true" />
                    {user?.role.name}
                  </p>
                </div>
                <Link
                  to="/admin/account"
                  role="menuitem"
                  onClick={() => setAccountMenuOpen(false)}
                  className="block px-4 py-2 text-[13px] text-forest hover:bg-surface-cool"
                >
                  Account & Change Password
                </Link>
                <button
                  type="button"
                  role="menuitem"
                  onClick={() => void handleLogout()}
                  className="w-full text-left px-4 py-2 text-[13px] text-[#B42318] hover:bg-surface-cool flex items-center gap-2 cursor-pointer"
                >
                  <LogOut className="w-4 h-4" aria-hidden="true" />
                  <span>Sign Out</span>
                </button>
              </div>
            ) : null}
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-[1400px] w-full mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
