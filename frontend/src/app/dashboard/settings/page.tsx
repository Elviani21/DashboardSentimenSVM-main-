'use client';

import React, { useEffect, useState } from 'react';
import { authService } from '@/services/auth';
import { Settings, User, Shield, Bell, LogOut } from 'lucide-react';
import { useRouter } from 'next/navigation';

export default function SettingsPage() {
  const router = useRouter();
  const [user, setUser] = useState<any>(null);

  useEffect(() => {
    authService.getMe().then(setUser).catch(() => {
      router.push('/login');
    });
  }, [router]);

  const handleLogout = () => {
    authService.logout();
    router.push('/login');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-[#2D3436] flex items-center gap-3">
          <div className="h-10 w-10 bg-[#6C5CE7]/10 rounded-2xl flex items-center justify-center">
            <Settings className="h-5 w-5 text-[#6C5CE7]" />
          </div>
          Pengaturan
        </h1>
        <p className="text-sm text-[#8B89A4] mt-1 ml-[52px]">
          Kelola pengaturan akun dan preferensi Anda
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-50">
            <h3 className="text-base font-bold text-[#2D3436] mb-5 flex items-center gap-2">
              <User className="h-5 w-5 text-[#6C5CE7]" />
              Informasi Akun
            </h3>

            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-[#F8F9FD] rounded-2xl">
                <div className="h-14 w-14 bg-[#6C5CE7] rounded-2xl flex items-center justify-center text-white text-xl font-bold">
                  {user?.username?.charAt(0).toUpperCase() || 'A'}
                </div>
                <div>
                  <p className="font-semibold text-[#2D3436]">{user?.username || '-'}</p>
                  <p className="text-sm text-[#8B89A4] capitalize">{user?.role || '-'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-50">
            <h3 className="text-base font-bold text-[#2D3436] mb-5 flex items-center gap-2">
              <Shield className="h-5 w-5 text-[#6C5CE7]" />
              Keamanan
            </h3>
            <p className="text-sm text-[#8B89A4]">
              Fitur pengaturan keamanan akan segera tersedia.
            </p>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-50">
            <h3 className="text-base font-bold text-[#2D3436] mb-5 flex items-center gap-2">
              <Bell className="h-5 w-5 text-[#6C5CE7]" />
              Notifikasi
            </h3>
            <p className="text-sm text-[#8B89A4]">
              Pengaturan notifikasi akan segera tersedia.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-50">
            <button
              onClick={handleLogout}
              className="flex items-center justify-center gap-2 w-full py-3 bg-[#FF7675]/5 text-[#FF7675] font-semibold rounded-xl hover:bg-[#FF7675]/10 transition-all text-sm"
            >
              <LogOut className="h-4 w-4" />
              Keluar dari Akun
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
