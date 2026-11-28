import React, { useState } from 'react';
import {
  BookOpen,
  Wrench,
  Compass,
  Swords,
  ShieldAlert,
  Map,
  Video,
  MessageSquare,
  ShieldCheck,
  ArrowUpRight,
  HeartHandshake,
  Menu,
  X,
  PanelLeftClose,
  PanelLeftOpen,
  ArrowLeft,
  PlayCircle,
} from 'lucide-react';
import { ActiveTab } from '../types/hub';

interface SidebarProps {
  activeTab: ActiveTab;
  onSelectTab: (tab: ActiveTab) => void;
  onOpenPartnerModal: () => void;
  onOpenAdminGate: () => void;
  onOpenParentsGuide: () => void;
  isAdminView: boolean;
  isAuthorizedAdmin: boolean;
  adminRole?: 'owner' | 'admin' | null;
  onExitAdmin: () => void;
  coursesCount: number;
  toolsCount: number;
  videosCount: number;
  postsCount: number;
}

interface NavGroup {
  label: string;
  items: {
    id: ActiveTab;
    label: string;
    icon: React.ComponentType<{ className?: string }>;
    countKey?: 'courses' | 'tools' | 'videos' | 'posts';
    isNew?: boolean;
  }[];
}

const NAV_GROUPS: NavGroup[] = [
  {
    label: 'Discover',
    items: [
      { id: 'courses', label: 'Free Courses', icon: BookOpen, countKey: 'courses' },
      { id: 'tools', label: 'AI Tools & Vault', icon: Wrench, countKey: 'tools' },
      { id: 'videos', label: 'Free YouTube', icon: PlayCircle, countKey: 'videos', isNew: true },
      { id: 'planner', label: 'Goal & Time Finder', icon: Compass },
    ],
  },
  {
    label: 'Interactive Lab',
    items: [
      { id: 'compare', label: 'Battle Compare', icon: Swords },
      { id: 'simulator', label: 'Job Safety Sim', icon: ShieldAlert },
      { id: 'roadmaps', label: 'Roadmaps & Biz', icon: Map },
    ],
  },
  {
    label: 'Community',
    items: [
      { id: 'live', label: 'Live Zoom & TN', icon: Video },
      { id: 'community', label: 'Open Board', icon: MessageSquare, countKey: 'posts' },
    ],
  },
];

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  onOpenPartnerModal,
  onOpenAdminGate,
  onOpenParentsGuide,
  isAdminView,
  isAuthorizedAdmin,
  adminRole,
  onExitAdmin,
  coursesCount,
  toolsCount,
  videosCount,
  postsCount,
}) => {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const getCount = (key?: 'courses' | 'tools' | 'videos' | 'posts') => {
    if (key === 'courses') return coursesCount;
    if (key === 'tools') return toolsCount;
    if (key === 'videos') return videosCount;
    if (key === 'posts') return postsCount;
    return undefined;
  };

  const handleNavSelect = (tab: ActiveTab) => {
    if (isAdminView) {
      onExitAdmin();
    }
    onSelectTab(tab);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderNavContent = (isDrawer: boolean) => {
    const isCompact = !isDrawer && collapsed;

    return (
      <div className="flex flex-col h-full bg-[#FFFDF9]">
        {/* Brand Header */}
        <div
          className={`h-16 border-b-[3px] border-black bg-white flex items-center shrink-0 ${
            isCompact ? 'justify-center px-2' : 'justify-between px-4'
          }`}
        >
          <button
            type="button"
            onClick={() => handleNavSelect('courses')}
            className="flex items-center gap-2.5 text-left whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E11D48]"
            title="AI Hub Home"
          >
            <span className="inline-flex h-9 w-9 items-center justify-center bg-[#E11D48] text-white border-2 border-black shadow-[3px_3px_0px_0px_#000000] font-display font-extrabold text-base shrink-0">
              AI
            </span>
            {!isCompact && (
              <span className="font-display text-2xl font-extrabold tracking-tight text-black">
                AI Hub
              </span>
            )}
          </button>

          {isDrawer ? (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation sidebar"
              className="h-9 w-9 bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000000] flex items-center justify-center cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
            >
              <X className="w-5 h-5" />
            </button>
          ) : (
            !isCompact && (
              <button
                type="button"
                onClick={() => setCollapsed(true)}
                title="Collapse sidebar"
                aria-label="Collapse sidebar"
                className="h-8 w-8 bg-[#FFFDF9] border-2 border-black flex items-center justify-center hover:bg-[#FACC15] transition-colors cursor-pointer shrink-0"
              >
                <PanelLeftClose className="w-4 h-4 text-black" />
              </button>
            )
          )}
        </div>

        {/* Expand Button when Collapsed on Desktop */}
        {isCompact && (
          <div className="px-2 pt-3 flex justify-center">
            <button
              type="button"
              onClick={() => setCollapsed(false)}
              title="Expand sidebar"
              aria-label="Expand sidebar"
              className="h-9 w-9 bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000000] flex items-center justify-center hover:bg-[#FACC15] transition-colors cursor-pointer"
            >
              <PanelLeftOpen className="w-4 h-4 text-black" />
            </button>
          </div>
        )}

        {/* Navigation Groups */}
        <nav
          aria-label="Main Sidebar Navigation"
          className={`flex-1 overflow-y-auto py-4 space-y-5 ${isCompact ? 'px-2' : 'px-3.5'}`}
        >
          {isAdminView && (
            <div className={isCompact ? 'flex justify-center' : ''}>
              <button
                type="button"
                onClick={() => {
                  onExitAdmin();
                  setMobileOpen(false);
                }}
                title="Back to Public Hub"
                className={`neo-btn-sm bg-[#34D399] text-black font-extrabold cursor-pointer flex items-center justify-center gap-2 ${
                  isCompact ? 'h-10 w-10 p-0' : 'w-full px-3 py-2.5 text-xs sm:text-sm'
                }`}
              >
                <ArrowLeft className="w-4 h-4 shrink-0" />
                {!isCompact && <span className="whitespace-nowrap">Back to Public Hub</span>}
              </button>
            </div>
          )}

          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="space-y-1.5">
              {!isCompact ? (
                <div className="px-2.5 text-[11px] font-extrabold tracking-wide text-neutral-600">
                  {group.label}
                </div>
              ) : (
                <div className="mx-2 border-t-2 border-black/15" />
              )}

              <div className="space-y-1.5">
                {group.items.map((item) => {
                  const Icon = item.icon;
                  const isActive = !isAdminView && activeTab === item.id;
                  const count = getCount(item.countKey);

                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavSelect(item.id)}
                      title={isCompact ? item.label : undefined}
                      className={`w-full flex items-center cursor-pointer transition-all whitespace-nowrap ${
                        isCompact
                          ? 'justify-center h-11 px-0'
                          : 'justify-between px-3 py-2.5 gap-2.5'
                      } ${
                        isActive
                          ? 'bg-[#FACC15] text-black border-2 border-black shadow-[3px_3px_0px_0px_#000000] font-extrabold'
                          : 'bg-transparent text-black border-2 border-transparent hover:bg-white hover:border-black hover:shadow-[2px_2px_0px_0px_#000000] font-bold'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0 relative">
                        <span className="relative shrink-0">
                          <Icon
                            className={`w-[18px] h-[18px] shrink-0 ${
                              isActive ? 'text-[#E11D48]' : 'text-black'
                            }`}
                          />
                          {isCompact && item.isNew && (
                            <span
                              className="absolute -top-1 -right-1 h-2.5 w-2.5 bg-[#E11D48] border border-black"
                              aria-hidden="true"
                            />
                          )}
                        </span>
                        {!isCompact && (
                          <span className="text-sm truncate">{item.label}</span>
                        )}
                      </span>

                      {!isCompact && (item.isNew || count !== undefined) && (
                        <span className="flex items-center gap-1 shrink-0">
                          {item.isNew && (
                            <span className="bg-[#E11D48] text-white border border-black px-1.5 py-0.5 text-[10px] font-extrabold uppercase tracking-wide leading-none">
                              NEW
                            </span>
                          )}
                          {count !== undefined && (
                            <span
                              className={`font-mono text-[11px] font-extrabold tabular-nums px-1.5 py-0.5 border border-black ${
                                isActive ? 'bg-white text-black' : 'bg-[#FFFDF9] text-neutral-800'
                              }`}
                            >
                              {count}
                            </span>
                          )}
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </nav>

        {/* Bottom Utility & Action Dock */}
        <div
          className={`border-t-[3px] border-black bg-white shrink-0 space-y-2.5 ${
            isCompact ? 'p-2 flex flex-col items-center' : 'p-3.5'
          }`}
        >
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenParentsGuide();
            }}
            title="Parents & Family AI Guide"
            className={`border-2 border-black bg-[#DCFCE7] hover:bg-[#34D399] text-black font-extrabold flex items-center justify-center gap-2 cursor-pointer transition-colors ${
              isCompact ? 'h-10 w-10 p-0' : 'w-full px-3 py-2 text-xs whitespace-nowrap'
            }`}
          >
            <HeartHandshake className="w-4 h-4 shrink-0" />
            {!isCompact && <span>Parents AI Guide</span>}
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenPartnerModal();
            }}
            title="Partner With Us"
            className={`neo-btn-sm bg-[#E11D48] text-white font-extrabold flex items-center justify-center gap-1.5 cursor-pointer ${
              isCompact ? 'h-10 w-10 p-0' : 'w-full px-3 py-2.5 text-xs sm:text-sm whitespace-nowrap'
            }`}
          >
            {!isCompact && <span>Partner With Us</span>}
            <ArrowUpRight className="w-4 h-4 shrink-0" />
          </button>

          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              if (isAdminView) {
                onExitAdmin();
              } else {
                onOpenAdminGate();
              }
            }}
            title={
              isAdminView
                ? 'Exit Admin Dashboard'
                : isAuthorizedAdmin
                ? 'Open Verified Admin Dashboard'
                : 'Owner Admin Sign-In'
            }
            className={`border-2 border-black font-extrabold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
              isAdminView
                ? 'bg-black text-white'
                : isAuthorizedAdmin
                ? 'bg-[#DCFCE7] text-black hover:bg-[#34D399]'
                : 'bg-[#FFFDF9] text-black hover:bg-[#FACC15]'
            } ${isCompact ? 'h-10 w-10 p-0' : 'w-full px-3 py-2 text-xs whitespace-nowrap'}`}
          >
            <ShieldCheck className="w-4 h-4 shrink-0" />
            {!isCompact && (
              <span>
                {isAdminView
                  ? 'Admin Active (Exit)'
                  : isAuthorizedAdmin
                  ? `${adminRole === 'owner' ? 'Owner' : 'Co-Admin'} Panel`
                  : 'Owner Admin'}
              </span>
            )}
          </button>
        </div>
      </div>
    );
  };

  return (
    <>
      {/* Mobile / Tablet Compact Top Bar (< lg) */}
      <header className="lg:hidden sticky top-0 z-40 h-14 bg-[#FFFDF9] border-b-[3px] border-black px-3.5 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <button
            type="button"
            onClick={() => setMobileOpen(true)}
            aria-label="Open side navigation"
            className="h-9 w-9 bg-white border-2 border-black shadow-[2px_2px_0px_0px_#000000] flex items-center justify-center shrink-0 cursor-pointer active:translate-x-[2px] active:translate-y-[2px] active:shadow-none"
          >
            <Menu className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => handleNavSelect('courses')}
            className="flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center bg-[#E11D48] text-white border-2 border-black shadow-[2px_2px_0px_0px_#000000] font-display font-extrabold text-sm">
              AI
            </span>
            <span className="font-display text-xl font-extrabold tracking-tight text-black">
              AI Hub
            </span>
          </button>
        </div>

        <button
          type="button"
          onClick={isAdminView ? onExitAdmin : onOpenPartnerModal}
          className={`neo-btn-sm px-3 py-1.5 text-xs font-extrabold whitespace-nowrap shrink-0 cursor-pointer ${
            isAdminView ? 'bg-[#34D399] text-black' : 'bg-[#E11D48] text-white'
          }`}
        >
          {isAdminView ? 'Public Hub' : 'Partner With Us'}
        </button>
      </header>

      {/* Mobile Slide-Over Sidebar Drawer */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div
            className="fixed inset-0 bg-black/55"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-[280px] max-w-[85vw] h-full border-r-[3px] border-black shadow-[6px_0px_0px_0px_#000000]">
            {renderNavContent(true)}
          </aside>
        </div>
      )}

      {/* Desktop Persistent Left Sidebar (>= lg) */}
      <aside
        className={`hidden lg:block sticky top-0 h-screen shrink-0 border-r-[3px] border-black transition-[width] duration-200 ${
          collapsed ? 'w-[78px]' : 'w-[264px]'
        }`}
      >
        {renderNavContent(false)}
      </aside>
    </>
  );
};
