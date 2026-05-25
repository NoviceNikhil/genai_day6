// src/components/dashboard/Sidebar.tsx
import React from "react";
import type { SidebarProps, NavLink } from "../../types/user.types";

const NAV_LINKS: NavLink[] = [
  { label: "Dashboard",  href: "/dashboard",  icon: "📊" },
  { label: "Users",      href: "/users",       icon: "👥" },
  { label: "Reports",    href: "/reports",     icon: "📈" },
  { label: "Settings",   href: "/settings",    icon: "⚙️" },
];

const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose, activeLink }) => {
  const sidebarContent = (
    <div className="flex h-full w-[250px] flex-col bg-gray-900 text-white">
      {/* Brand */}
      <div className="flex h-[72px] flex-shrink-0 items-center justify-center border-b border-gray-700 px-4">
        <span className="text-lg font-bold tracking-wide text-white">⚡ DashApp</span>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4" aria-label="Main navigation">
        <ul role="list" className="space-y-1">
          {NAV_LINKS.map((link) => {
            const isActive = activeLink === link.href;
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault(); // SPA: replace with router push
                    onClose();
                  }}
                  aria-current={isActive ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-md px-3 py-2.5 text-sm font-medium transition-colors
                    ${
                      isActive
                        ? "border-l-4 border-blue-400 bg-gray-800 pl-2 text-white"
                        : "text-gray-400 hover:bg-gray-800 hover:text-white"
                    }`}
                >
                  <span aria-hidden="true">{link.icon}</span>
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* User profile footer */}
      <div className="flex-shrink-0 border-t border-gray-700 p-4">
        <div className="flex items-center gap-3">
          <div
            className="flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-full bg-blue-500 text-sm font-bold"
            aria-hidden="true"
          >
            AJ
          </div>
          <div className="overflow-hidden">
            <p className="truncate text-sm font-medium text-white">Arjun Joshi</p>
            <p className="truncate text-xs text-gray-400">Administrator</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop sidebar — always visible on md+ */}
      <aside className="hidden md:flex md:flex-shrink-0" aria-label="Sidebar">
        {sidebarContent}
      </aside>

      {/* Mobile drawer — rendered in portal-like pattern with overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 md:hidden" role="dialog" aria-modal="true" aria-label="Navigation">
          {/* Overlay */}
          <div
            className="fixed inset-0 bg-gray-900/60 backdrop-blur-sm"
            onClick={onClose}
            aria-hidden="true"
          />
          {/* Drawer */}
          <aside className="relative flex h-full">{sidebarContent}</aside>
        </div>
      )}
    </>
  );
};

export default Sidebar;
