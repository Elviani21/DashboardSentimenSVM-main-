'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authService } from '@/services/auth';
import { dashboardService } from '@/services/dashboard';
import { LogOut, LayoutDashboard, Building2, TestTube2, Settings, Bell, User, ChevronDown, BarChart3 } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { cn } from '@/lib/utils';

const navItems = [
  { label: 'Dashboard Utama', href: '/dashboard', icon: LayoutDashboard },
  { label: 'Filter Fakultas', href: '/dashboard/fakultas', icon: Building2 },
  { label: 'Sandbox', href: '/dashboard/sandbox', icon: TestTube2 },
  { label: 'Pengaturan', href: '/dashboard/settings', icon: Settings },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const [user, setUser] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [faculties, setFaculties] = useState<string[]>([]);
  const [selectedFaculty, setSelectedFaculty] = useState('');

  useEffect(() => {
    const init = async () => {
      try {
        const [userData, facultyList] = await Promise.all([
          authService.getMe(),
          dashboardService.getFaculties(),
        ]);
        setUser(userData);
        setFaculties(facultyList);
      } catch (err) {
        localStorage.removeItem('token');
        router.push('/login');
      } finally {
        setIsLoading(false);
      }
    };
    init();
  }, [router]);

  const handleLogout = () => {
    authService.logout();
    router.push('/login');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#F8F9FD]">
        <div className="animate-spin h-10 w-10 border-4 border-[#6C5CE7] border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#F8F9FD] flex">
      {/* Sidebar */}
      <aside className="w-64 bg-[#15132B] flex flex-col fixed h-screen z-30">
        {/* Brand */}
        <div className="p-6 pb-0">
          <div className="flex items-center gap-3 mb-10">
            <div className="h-10 w-10 bg-[#6C5CE7] rounded-2xl flex items-center justify-center shadow-sm">
              <BarChart3 className="text-white h-5 w-5" />
            </div>
            <div>
              <span className="text-lg font-bold text-white tracking-tight">UHO</span>
              <span className="text-lg font-bold text-[#A29BFE] tracking-tight">Sentiment</span>
            </div>
          </div>

          {/* Navigation */}
          <nav className="space-y-1">
            {navItems.map((item) => {
              const isActive = pathname === item.href || (item.href !== '/dashboard' && pathname.startsWith(item.href));
              const Icon = item.icon;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-200 group",
                    isActive
                      ? "bg-white/10 text-white shadow-sm"
                      : "text-[#8B89A4] hover:text-white hover:bg-white/5"
                  )}
                >
                  <Icon className={cn(
                    "h-5 w-5 transition-colors",
                    isActive ? "text-[#A29BFE]" : "text-[#8B89A4] group-hover:text-white"
                  )} />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Profile Section */}
        <div className="mt-auto p-4 mx-4 mb-4 bg-white/5 rounded-2xl">
          <div className="flex items-center gap-3 mb-3">
            <div className="h-9 w-9 bg-[#6C5CE7] rounded-xl flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
              {user?.username?.charAt(0).toUpperCase() || 'A'}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-semibold text-white truncate">{user?.username || 'Admin'}</p>
              <p className="text-xs text-[#8B89A4] truncate capitalize">{user?.role || 'Administrator'}</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-3 py-2 w-full rounded-xl text-xs font-medium text-[#FF7675] hover:bg-white/5 transition-all"
          >
            <LogOut className="h-4 w-4" />
            Keluar
          </button>
        </div>
      </aside>

      {/* Main Area */}
      <div className="flex-1 ml-64 min-h-screen flex flex-col">
        {/* Topbar */}
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-md border-b border-slate-100">
          <div className="flex items-center justify-between px-8 h-16">
            <div className="flex items-center gap-3">
              <h2 className="text-base font-semibold text-[#2D3436]">
                Halo, {user?.username || 'Admin'} <span className="text-lg">👋</span>
              </h2>
            </div>

            <div className="flex items-center gap-4">
              {/* Faculty Filter */}
              <div className="relative">
                <select
                  value={selectedFaculty}
                  onChange={(e) => {
                    setSelectedFaculty(e.target.value);
                    const params = new URLSearchParams(window.location.search);
                    if (e.target.value) {
                      params.set('fakultas', e.target.value);
                    } else {
                      params.delete('fakultas');
                    }
                    const newUrl = params.toString() ? `${window.location.pathname}?${params}` : window.location.pathname;
                    window.location.href = newUrl;
                  }}
                  className="appearance-none pl-4 pr-10 py-2 bg-[#F8F9FD] border border-slate-200 rounded-xl text-sm text-[#2D3436] font-medium outline-none focus:ring-2 focus:ring-[#6C5CE7] focus:border-[#6C5CE7] transition-all cursor-pointer min-w-[180px]"
                >
                  <option value="">Semua Fakultas</option>
                  {faculties.map((f) => (
                    <option key={f} value={f}>{f}</option>
                  ))}
                </select>
                <ChevronDown className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8B89A4] pointer-events-none" />
              </div>

              {/* Notifications */}
              <button className="h-10 w-10 rounded-xl bg-[#F8F9FD] border border-slate-200 flex items-center justify-center text-[#8B89A4] hover:text-[#6C5CE7] hover:border-[#6C5CE7]/30 transition-all relative">
                <Bell className="h-5 w-5" />
                <span className="absolute -top-1 -right-1 h-4 w-4 bg-[#FF7675] rounded-full flex items-center justify-center text-[9px] font-bold text-white">3</span>
              </button>

              {/* Avatar */}
              <div className="h-10 w-10 bg-[#6C5CE7]/10 rounded-xl flex items-center justify-center text-[#6C5CE7] font-bold text-sm border border-[#6C5CE7]/20">
                {user?.username?.charAt(0).toUpperCase() || 'A'}
              </div>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1">
          <div className="p-8">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
