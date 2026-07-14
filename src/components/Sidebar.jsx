"use client";

import React from "react";
import Link from "next/link";
import AppLogo from "@/components/ui/AppLogo";

import {
  LayoutDashboard,
  MessageSquare,
  Image,
  FileText,
  Code2,
  FileUser,
  CreditCard,
  Settings,
  User,
  History,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Zap,
  X,
} from "lucide-react";

const navGroups = [
  {
    id: "group-main",
    label: "Main",
    items: [
      {
        id: "nav-dashboard",
        label: "Dashboard",
        icon: LayoutDashboard,
        href: "/dashboard",
      },
      {
        id: "nav-history",
        label: "History",
        icon: History,
        href: "/dashboard",
      },
    ],
  },

  {
    id: "group-tools",
    label: "AI Tools",
    items: [
      {
        id: "nav-chat",
        label: "AI Chat",
        icon: MessageSquare,
        href: "/dashboard",
        badge: "New",
        badgeVariant: "new",
      },
      {
        id: "nav-image",
        label: "Image Generator",
        icon: Image,
        href: "/dashboard",
      },
      {
        id: "nav-content",
        label: "Content Writer",
        icon: FileText,
        href: "/dashboard",
      },
      {
        id: "nav-code",
        label: "Code Generator",
        icon: Code2,
        href: "/dashboard",
      },
      {
        id: "nav-resume",
        label: "Resume Builder",
        icon: FileUser,
        href: "/dashboard",
      },
    ],
  },

  {
    id: "group-account",
    label: "Account",
    items: [
      {
        id: "nav-billing",
        label: "Billing",
        icon: CreditCard,
        href: "/dashboard",
        badge: "Pro",
        badgeVariant: "warning",
      },
      {
        id: "nav-settings",
        label: "Settings",
        icon: Settings,
        href: "/dashboard",
      },
      {
        id: "nav-profile",
        label: "Profile",
        icon: User,
        href: "/dashboard",
      },
    ],
  },
];

export default function Sidebar({
  collapsed,
  onToggle,
  mobileOpen,
  onMobileClose,
  activePage,
}) {
  return (
    <>
      {/* Desktop Sidebar */}

      <aside
        className={`
        hidden lg:flex flex-col h-full border-r border-border bg-card
        sidebar-transition overflow-hidden flex-shrink-0
        ${collapsed ? "w-16" : "w-60"}
        `}
      >
        <SidebarContent
          collapsed={collapsed}
          onToggle={onToggle}
          activePage={activePage}
        />
      </aside>

      {/* Mobile Sidebar */}

      <aside
        className={`
        fixed inset-y-0 left-0 z-50 w-72 flex flex-col
        border-r border-border bg-card
        transition-transform duration-300 ease-in-out lg:hidden
        ${mobileOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        <div className="flex items-center justify-between p-4 border-b border-border">
          <div className="flex items-center gap-2">
            <AppLogo size={28} />
            <span className="font-bold text-base">NexusAI</span>
          </div>

          <button onClick={onMobileClose} className="p-1.5 rounded-md">
            <X size={18} />
          </button>
        </div>

        <SidebarContent
          collapsed={false}
          onToggle={onToggle}
          activePage={activePage}
          isMobile
        />
      </aside>
    </>
  );
}

function SidebarContent({ collapsed, onToggle, activePage, isMobile }) {
  return (
    <div className="flex flex-col h-full">
      {!isMobile && (
        <div
          className={`
          flex items-center h-14 border-b border-border
          ${collapsed ? "justify-center px-3" : "px-4 gap-2"}
          `}
        >
          <AppLogo size={28} />

          {!collapsed && <span className="font-bold text-base">NexusAI</span>}
        </div>
      )}

      {!collapsed && (
        <div className="mx-3 mt-3 p-3 rounded-xl bg-primary/10 border border-primary/20">
          <div className="flex items-center gap-2 mb-1.5">
            <Zap size={14} />

            <span className="text-xs font-semibold">Pro Plan</span>
          </div>

          <div className="w-full bg-muted rounded-full h-1.5">
            <div
              className="bg-gradient-to-r from-primary to-accent h-1.5 rounded-full"
              style={{ width: "68%" }}
            />
          </div>

          <p className="text-xs mt-1.5">6,800 / 10,000 credits used</p>
        </div>
      )}

      <nav className="flex-1 overflow-y-auto py-3 px-2">
        {navGroups.map((group) => (
          <div key={group.id} className="mb-4">
            {!collapsed && (
              <p className="text-xs font-semibold uppercase px-2 mb-1.5">
                {group.label}
              </p>
            )}

            {group.items.map((item) => (
              <NavItemComponent
                key={item.id}
                item={item}
                collapsed={collapsed}
                isActive={activePage === item.id}
              />
            ))}
          </div>
        ))}
      </nav>

      {!collapsed && (
        <div className="mx-3 mb-3 p-3 rounded-xl gradient-border">
          <div className="flex items-center gap-2">
            <Sparkles size={14} />

            <span className="text-xs font-semibold">Upgrade to Enterprise</span>
          </div>

          <button className="w-full btn-primary mt-2 py-1.5 rounded-lg">
            Upgrade Now
          </button>
        </div>
      )}

      {!isMobile && (
        <div className="border-t border-border p-2">
          <button
            onClick={onToggle}
            className="w-full flex justify-center p-2 rounded-lg"
          >
            {collapsed ? <ChevronRight size={16} /> : <ChevronLeft size={16} />}
          </button>
        </div>
      )}
    </div>
  );
}

function NavItemComponent({ item, collapsed, isActive }) {
  const Icon = item.icon;

  return (
    <Link
      href={item.href}
      className={`
      flex items-center gap-2.5 px-2.5 py-2 rounded-lg
      ${
        isActive
          ? "bg-primary/15 text-primary"
          : "text-muted-foreground hover:bg-muted"
      }
      ${collapsed ? "justify-center" : ""}
      `}
    >
      <Icon size={17} />

      {!collapsed && (
        <>
          <span className="text-sm font-medium flex-1">{item.label}</span>

          {item.badge && (
            <span className="text-xs font-semibold">{item.badge}</span>
          )}
        </>
      )}
    </Link>
  );
}
