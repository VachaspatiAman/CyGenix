"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  Search,
  Bell,
  Menu,
  X,
  LogOut,
  RotateCcw,
  Coins,
  Home,
  Sparkles,
  LayoutGrid,
  Zap,
  FilePlus2,
  ClipboardList,
  Briefcase,
  Wallet,
  Star,
  Settings,
  Compass,
  FileCheck2,
  FolderKanban,
  Layers,
  User,
  BarChart3,
  MessageSquare,
  ShieldCheck,
  Building2,
  Users,
  Scale,
  Megaphone,
  ScrollText,
  Bookmark,
  Banknote,
  LifeBuoy,
} from "lucide-react";
import { toast } from "sonner";
import { useCygenixStore } from "@/store/useCygenixStore";
import { Avatar, BrandLogo, Button } from "@/components/ui";
import { formatRelativeTime } from "@/lib/format";
import type { UserRole } from "@/types";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const BUSINESS_NAV: NavItem[] = [
  { label: "Dashboard Overview", href: "/business/dashboard", icon: Home },
  { label: "AI Problem Analysis", href: "/business/ai-analysis", icon: Sparkles },
  { label: "Explore Categories", href: "/business/categories", icon: LayoutGrid },
  { label: "Templates Gallery", href: "/business/templates", icon: Layers },
  { label: "Instant Connect", href: "/business/instant-connect", icon: Zap },
  { label: "Post Requirement", href: "/business/projects/new", icon: FilePlus2 },
  { label: "My Requirements", href: "/business/projects", icon: ClipboardList },
  { label: "Review Proposals", href: "/business/proposals", icon: FileCheck2 },
  { label: "My Workspace", href: "/business/contracts", icon: Briefcase },
  { label: "Credits & Billing", href: "/business/wallet", icon: Wallet },
  { label: "Messages", href: "/business/messages", icon: MessageSquare },
  { label: "Reviews & Feedback", href: "/business/reviews", icon: Star },
  { label: "Notifications", href: "/business/notifications", icon: Bell },
  { label: "Disputes & Support", href: "/business/disputes", icon: LifeBuoy },
  { label: "Settings & Support", href: "/business/settings", icon: Settings },
];

const FREELANCER_NAV: NavItem[] = [
  { label: "Home", href: "/freelancer/dashboard", icon: Home },
  { label: "Analytics", href: "/freelancer/analytics", icon: BarChart3 },
  { label: "Explore Opportunities", href: "/freelancer/explore", icon: Compass },
  { label: "Saved Projects", href: "/freelancer/saved", icon: Bookmark },
  { label: "My Applications", href: "/freelancer/proposals", icon: FileCheck2 },
  { label: "My Work", href: "/freelancer/projects", icon: Briefcase },
  { label: "My Portfolio", href: "/freelancer/portfolio", icon: FolderKanban },
  { label: "My Templates", href: "/freelancer/templates", icon: Layers },
  { label: "Earnings & Wallet", href: "/freelancer/wallet", icon: Wallet },
  { label: "Messages", href: "/freelancer/messages", icon: MessageSquare },
  { label: "My Profile", href: "/freelancer/profile", icon: User },
  { label: "Notifications", href: "/freelancer/notifications", icon: Bell },
  { label: "Disputes & Support", href: "/freelancer/disputes", icon: LifeBuoy },
  { label: "Settings & Support", href: "/freelancer/settings", icon: Settings },
];

const ADMIN_NAV: NavItem[] = [
  { label: "Overview Dashboard", href: "/admin/dashboard", icon: Home },
  { label: "Businesses", href: "/admin/businesses", icon: Building2 },
  { label: "Freelancers", href: "/admin/freelancers", icon: Users },
  { label: "All Users", href: "/admin/users", icon: ShieldCheck },
  { label: "Projects", href: "/admin/projects", icon: ClipboardList },
  { label: "Proposals", href: "/admin/proposals", icon: FileCheck2 },
  { label: "Contracts", href: "/admin/contracts", icon: Briefcase },
  { label: "Credit Ledger", href: "/admin/credits", icon: Wallet },
  { label: "Withdrawals", href: "/admin/withdrawals", icon: Banknote },
  { label: "Analytics", href: "/admin/analytics", icon: BarChart3 },
  { label: "Disputes & Tickets", href: "/admin/disputes", icon: Scale },
  { label: "Categories & Skills", href: "/admin/catalog", icon: LayoutGrid },
  { label: "Content & FAQs", href: "/admin/content", icon: Megaphone },
  { label: "Audit Logs", href: "/admin/audit-logs", icon: ScrollText },
  { label: "Platform Settings", href: "/admin/settings", icon: Settings },
  { label: "Admin Profile", href: "/admin/profile", icon: User },
];

export function PortalShell({
  role,
  children,
}: {
  role: UserRole;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [notifOpen, setNotifOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  const businesses = useCygenixStore((s) => s.businesses);
  const freelancers = useCygenixStore((s) => s.freelancers);
  const session = useCygenixStore((s) => s.session);
  const notifications = useCygenixStore((s) => s.notifications);
  const projects = useCygenixStore((s) => s.projects);
  const logout = useCygenixStore((s) => s.logout);
  const resetDemoData = useCygenixStore((s) => s.resetDemoData);
  const quickLoginRole = useCygenixStore((s) => s.quickLoginRole);
  const markAllNotificationsRead = useCygenixStore((s) => s.markAllNotificationsRead);

  const activeBiz =
    (session?.role === "BUSINESS"
      ? businesses.find((b) => b.id === session.userId)
      : undefined) ?? businesses[0];
  const activeFl =
    (session?.role === "FREELANCER"
      ? freelancers.find((f) => f.id === session.userId)
      : undefined) ?? freelancers[0];

  const navItems =
    role === "BUSINESS" ? BUSINESS_NAV : role === "FREELANCER" ? FREELANCER_NAV : ADMIN_NAV;

  const roleNotifications = notifications.filter(
    (n) => n.userRole === role || n.userRole === "ALL"
  );
  const unreadCount = roleNotifications.filter((n) => !n.read).length;

  const displayName =
    role === "BUSINESS"
      ? activeBiz.companyName
      : role === "FREELANCER"
      ? activeFl.name
      : "CyGenix Admin";
  const displaySubtitle =
    role === "BUSINESS"
      ? "Business Account"
      : role === "FREELANCER"
      ? activeFl.title
      : "Super Admin";
  const displayAvatar =
    role === "BUSINESS"
      ? activeBiz.avatar
      : role === "FREELANCER"
      ? activeFl.avatar
      : undefined;

  const creditPill =
    role === "BUSINESS"
      ? { value: activeBiz.availableCredits, href: "/business/wallet", label: "Credits" }
      : role === "FREELANCER"
      ? { value: activeFl.availableEarnings, href: "/freelancer/wallet", label: "Credits" }
      : null;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen(true);
      } else if (e.key === "Escape") {
        setSearchOpen(false);
        setNotifOpen(false);
        setAccountOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const searchResults = searchQuery.trim()
    ? projects
        .filter(
          (p) =>
            p.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            p.category.toLowerCase().includes(searchQuery.toLowerCase())
        )
        .slice(0, 4)
    : [];

  const handleRoleSwitch = (nextRole: UserRole) => {
    quickLoginRole(nextRole);
    setAccountOpen(false);
    router.push(
      nextRole === "BUSINESS"
        ? "/business/dashboard"
        : nextRole === "FREELANCER"
        ? "/freelancer/dashboard"
        : "/admin/dashboard"
    );
  };

  const sidebarContent = (
    <div className="flex flex-col h-full justify-between p-5 gap-5">
      <div className="flex flex-col gap-5 min-h-0 flex-1">
        <div className="flex items-center justify-between px-1">
          <BrandLogo
            href="/"
            subtitle={
              role === "FREELANCER"
                ? "Talent Portal"
                : role === "SUPER_ADMIN"
                ? "Admin Console"
                : undefined
            }
          />
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="lg:hidden p-1.5 rounded border border-border-beige bg-card-surface"
            aria-label="Close navigation"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <nav className="flex flex-col gap-0.5 overflow-y-auto pr-1" aria-label="Portal Navigation">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active =
              pathname === item.href ||
              (item.href !== `/${role === "SUPER_ADMIN" ? "admin" : role.toLowerCase()}/dashboard` &&
                pathname.startsWith(item.href + "/"));
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className={`flex items-center gap-2.5 px-3 py-2 rounded-[10px] text-[13px] transition-colors ${
                  active
                    ? "bg-card-surface border border-border-beige text-deep-espresso font-semibold shadow-[0_1px_2px_rgba(56,37,27,0.04)]"
                    : "text-deep-espresso/90 hover:bg-warm-ivory border border-transparent"
                }`}
              >
                <Icon
                  className={`w-[16px] h-[16px] shrink-0 ${
                    active ? "text-primary" : "text-muted-brown"
                  }`}
                />
                <span className="truncate">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        {role === "BUSINESS" && (
          <div className="pt-3 border-t border-border-beige flex flex-col gap-2">
            <span className="text-[11px] font-semibold text-deep-espresso px-1">
              Quick Actions
            </span>
            <Link
              href="/business/projects/new"
              className="px-3 py-2 rounded-[8px] bg-card-surface border border-border-beige text-[12px] font-semibold text-deep-espresso text-center hover:border-primary"
            >
              + Post a Requirement
            </Link>
            <Link
              href="/business/wallet"
              className="px-3 py-2 rounded-[8px] bg-primary hover:bg-primary-hover text-on-primary text-[12px] font-semibold text-center leading-tight"
            >
              Buy Credits ({activeBiz.availableCredits} left)
            </Link>
          </div>
        )}
      </div>

      <div className="pt-3 border-t border-border-beige flex flex-col gap-2">
        <Link
          href={
            role === "BUSINESS"
              ? "/business/profile"
              : role === "FREELANCER"
              ? "/freelancer/profile"
              : "/admin/profile"
          }
          className="flex items-center gap-3 p-2.5 rounded-[10px] bg-card-surface border border-border-beige hover:border-primary transition-colors"
        >
          <Avatar src={displayAvatar} name={displayName} size="md" />
          <div className="min-w-0 flex-1">
            <p className="text-[12px] font-semibold text-deep-espresso truncate">
              {displayName}
            </p>
            <p className="text-[11px] text-muted-brown truncate">{displaySubtitle}</p>
          </div>
        </Link>
        <button
          type="button"
          onClick={() => {
            logout();
            router.push("/login");
          }}
          className="flex items-center justify-center gap-2 px-3 py-2 rounded-[8px] bg-error-container text-on-error-container text-[12px] font-semibold hover:bg-error hover:text-on-error transition-colors cursor-pointer"
        >
          <LogOut className="w-3.5 h-3.5" />
          <span>Sign Out</span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col lg:flex-row archival-paper">
      {/* Desktop Sticky Sidebar */}
      <aside className="hidden lg:flex w-64 shrink-0 h-screen sticky top-0 bg-soft-beige border-r border-border-beige archival-paper-beige flex-col">
        {sidebarContent}
      </aside>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-deep-espresso/45"
          onClick={() => setMobileOpen(false)}
        >
          <aside
            className="w-72 max-w-[85vw] h-full bg-soft-beige border-r border-border-beige archival-paper-beige"
            onClick={(e) => e.stopPropagation()}
          >
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main Column */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 h-16 px-4 sm:px-8 border-b border-border-beige bg-warm-ivory/95 flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 flex-1 min-w-0">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden w-9 h-9 rounded-[8px] bg-card-surface border border-border-beige flex items-center justify-center text-deep-espresso"
            >
              <Menu className="w-4 h-4" />
            </button>

            <div className="relative flex-1 max-w-md hidden sm:block">
              <Search className="w-4 h-4 text-muted-brown absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search solutions, contributors or projects... (Ctrl + K)"
                className="w-full rounded-full border border-border-beige bg-card-surface pl-10 pr-4 py-1.5 text-[13px] text-deep-espresso placeholder:text-muted-brown focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
              {searchOpen && (
                <div className="absolute left-0 right-0 top-11 z-40 bg-card-surface border border-border-beige rounded-[12px] p-3 shadow-[0_12px_32px_rgba(56,37,27,0.12)] flex flex-col gap-1.5">
                  <div className="flex items-center justify-between px-2">
                    <span className="text-[11px] font-semibold text-muted-brown">
                      Quick Jump
                    </span>
                    <button
                      type="button"
                      onClick={() => setSearchOpen(false)}
                      className="text-[11px] font-semibold text-primary cursor-pointer"
                    >
                      Close
                    </button>
                  </div>
                  {(searchResults.length > 0 ? searchResults : projects.slice(0, 3)).map((p) => (
                    <Link
                      key={p.id}
                      href={
                        role === "BUSINESS"
                          ? `/business/projects/${p.id}`
                          : role === "FREELANCER"
                          ? "/freelancer/explore"
                          : "/admin/projects"
                      }
                      onClick={() => setSearchOpen(false)}
                      className="px-2.5 py-2 rounded-[8px] hover:bg-warm-ivory flex items-center justify-between gap-2 text-[12px]"
                    >
                      <span className="text-deep-espresso truncate">{p.title}</span>
                      <span className="text-[11px] text-muted-brown shrink-0">{p.category}</span>
                    </Link>
                  ))}
                </div>
              )}
            </div>
          </div>

          <div className="flex items-center gap-2.5 relative shrink-0">
            {creditPill && (
              <Link
                href={creditPill.href}
                className="h-9 px-3 rounded-full bg-card-surface border border-antique-bronze hover:border-primary inline-flex items-center gap-1.5 text-[12px] shadow-[0_1px_2px_rgba(56,37,27,0.04)]"
              >
                <Coins className="w-4 h-4 text-antique-bronze" />
                <span className="font-semibold text-deep-espresso tabular-nums">
                  {creditPill.value.toLocaleString("en-IN")}
                </span>
                <span className="hidden sm:inline text-muted-brown">{creditPill.label}</span>
              </Link>
            )}

            <button
              type="button"
              onClick={() => {
                setNotifOpen((v) => !v);
                setAccountOpen(false);
              }}
              aria-label="Notifications"
              className="relative w-9 h-9 rounded-full bg-card-surface border border-border-beige flex items-center justify-center text-deep-espresso hover:border-primary cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-error text-on-error text-[10px] font-semibold flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            {notifOpen && (
              <div className="absolute right-10 top-12 z-40 w-80 max-w-[90vw] bg-card-surface border border-border-beige rounded-[12px] p-4 shadow-[0_12px_32px_rgba(56,37,27,0.12)] flex flex-col gap-3">
                <div className="flex items-center justify-between">
                  <span className="text-[13px] font-semibold text-deep-espresso">
                    Notifications ({unreadCount})
                  </span>
                  <button
                    type="button"
                    onClick={() => markAllNotificationsRead(role)}
                    className="text-[11px] font-semibold text-primary hover:underline cursor-pointer"
                  >
                    Mark all read
                  </button>
                </div>
                <div className="divide-y divide-border-beige max-h-64 overflow-y-auto">
                  {roleNotifications.slice(0, 5).map((n) => (
                    <Link
                      key={n.id}
                      href={n.href ?? `/${role === "SUPER_ADMIN" ? "admin" : role.toLowerCase()}/notifications`}
                      onClick={() => setNotifOpen(false)}
                      className="block py-2.5 px-1.5 rounded hover:bg-warm-ivory"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="text-[12px] font-semibold text-deep-espresso truncate">
                          {n.title}
                        </p>
                        {!n.read && <span className="w-2 h-2 rounded-full bg-primary shrink-0" />}
                      </div>
                      <p className="text-[11px] text-muted-brown line-clamp-2 mt-0.5">{n.body}</p>
                      <p className="text-[10px] text-muted-brown mt-1">{formatRelativeTime(n.createdAt)}</p>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            <button
              type="button"
              onClick={() => {
                setAccountOpen((v) => !v);
                setNotifOpen(false);
              }}
              aria-label="Account switcher"
              className="cursor-pointer rounded-full"
            >
              <Avatar src={displayAvatar} name={displayName} size="md" />
            </button>

            {accountOpen && (
              <div className="absolute right-0 top-12 z-40 w-60 bg-card-surface border border-border-beige rounded-[12px] p-2 shadow-[0_12px_32px_rgba(56,37,27,0.12)] flex flex-col gap-1">
                <div className="px-3 py-2 border-b border-border-beige">
                  <p className="text-[12px] font-semibold text-deep-espresso truncate">{displayName}</p>
                  <p className="text-[11px] text-muted-brown">{displaySubtitle}</p>
                </div>
                <span className="px-3 pt-1.5 text-[10px] font-semibold uppercase tracking-[0.06em] text-muted-brown">
                  Switch Demo Portal
                </span>
                <button
                  type="button"
                  onClick={() => handleRoleSwitch("BUSINESS")}
                  className="text-left px-3 py-1.5 rounded-[8px] hover:bg-warm-ivory text-[12px] text-deep-espresso cursor-pointer"
                >
                  Business Portal
                </button>
                <button
                  type="button"
                  onClick={() => handleRoleSwitch("FREELANCER")}
                  className="text-left px-3 py-1.5 rounded-[8px] hover:bg-warm-ivory text-[12px] text-deep-espresso cursor-pointer"
                >
                  Freelancer Portal
                </button>
                <button
                  type="button"
                  onClick={() => handleRoleSwitch("SUPER_ADMIN")}
                  className="text-left px-3 py-1.5 rounded-[8px] hover:bg-warm-ivory text-[12px] text-deep-espresso cursor-pointer"
                >
                  Super Admin Console
                </button>
                <div className="border-t border-border-beige my-1" />
                <button
                  type="button"
                  onClick={() => {
                    resetDemoData();
                    setAccountOpen(false);
                    toast.success("Demo data reset to seeded Stitch defaults.");
                  }}
                  className="flex items-center gap-2 text-left px-3 py-1.5 rounded-[8px] hover:bg-warm-ivory text-[12px] text-primary font-semibold cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Demo Data</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setAccountOpen(false);
                    router.push("/login");
                  }}
                  className="text-left px-3 py-1.5 rounded-[8px] hover:bg-error-container text-[12px] text-error font-semibold cursor-pointer"
                >
                  Sign Out
                </button>
              </div>
            )}
          </div>
        </header>

        {/* Demo Mode Indicator + Page Body */}
        <main className="flex-1 w-full max-w-[1200px] mx-auto px-4 sm:px-8 py-6 flex flex-col gap-6">
          {children}
          <footer className="mt-auto pt-4 border-t border-border-beige flex flex-wrap items-center justify-between gap-2 text-[11px] text-muted-brown">
            <span>CyGenix Editorial Enterprise · Frontend Demo Mode (localStorage persisted)</span>
            <div className="flex items-center gap-3">
              <Link href="/design-system" className="hover:text-primary">
                Design System
              </Link>
              <Button
                size="sm"
                variant="ghost"
                onClick={() => {
                  resetDemoData();
                  toast.success("Demo data restored to original seed state.");
                }}
              >
                <RotateCcw className="w-3 h-3" /> Reset Demo Data
              </Button>
            </div>
          </footer>
        </main>
      </div>
    </div>
  );
}
