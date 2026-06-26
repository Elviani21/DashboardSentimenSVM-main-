'use client';

import React, { useEffect, useState, useCallback } from 'react';
import { useSearchParams } from 'next/navigation';
import { dashboardService } from '@/services/dashboard';
import { 
  MessageSquare, Star, ThumbsUp, ThumbsDown, 
  BarChart3, ChevronLeft, ChevronRight, Eye, X
} from 'lucide-react';
import { 
  PieChart, Pie, Cell, ResponsiveContainer, Tooltip,
  BarChart, Bar, XAxis, YAxis, CartesianGrid
} from 'recharts';
import { cn } from '@/lib/utils';

const COLORS = {
  Positif: '#00B894',
  Netral: '#FDCB6E',
  Negatif: '#FF7675',
};

const BADGE_CLASSES: Record<string, string> = {
  Positif: 'bg-[#00B894]/10 text-[#00B894]',
  Netral: 'bg-[#FDCB6E]/20 text-[#D4A84B]',
  Negatif: 'bg-[#FF7675]/10 text-[#FF7675]',
};

export default function OverviewPage() {
  const searchParams = useSearchParams();
  const facultyParam = searchParams.get('fakultas') || '';

  const [stats, setStats] = useState<any>(null);
  const [chartData, setChartData] = useState<any[]>([]);
  const [reviews, setReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalReviews, setTotalReviews] = useState(0);
  const [page, setPage] = useState(0);
  const [selectedReview, setSelectedReview] = useState<any>(null);
  const limit = 10;

  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      const [statsData, chartDataArr, reviewData] = await Promise.all([
        dashboardService.getStats(facultyParam || undefined),
        dashboardService.getCharts(),
        dashboardService.getReviews({ 
          fakultas: facultyParam || undefined, 
          skip: page * limit, 
          limit 
        }),
      ]);
      
      setStats(statsData);
      setChartData(chartDataArr);
      setReviews(reviewData.data);
      setTotalReviews(reviewData.total);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [facultyParam, page]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  const pieData = stats ? [
    { name: 'Positif', value: stats.sentimen_distribution.Positif || 0 },
    { name: 'Netral', value: stats.sentimen_distribution.Netral || 0 },
    { name: 'Negatif', value: stats.sentimen_distribution.Negatif || 0 },
  ] : [];

  const totalSentimen = pieData.reduce((acc, curr) => acc + curr.value, 0);

  const CustomPieTooltip = ({ active, payload }: any) => {
    if (active && payload?.length) {
      const data = payload[0];
      const pct = totalSentimen ? ((data.value / totalSentimen) * 100).toFixed(1) : 0;
      return (
        <div className="bg-white px-4 py-3 rounded-2xl shadow-sm border border-slate-100 text-sm">
          <span className="font-semibold text-[#2D3436]">{data.name}</span>
          <span className="ml-2 text-[#8B89A4]">({pct}%)</span>
        </div>
      );
    }
    return null;
  };

  if (loading && !stats) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="animate-spin h-8 w-8 border-4 border-[#6C5CE7] border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-50">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 bg-[#6C5CE7]/10 rounded-2xl flex items-center justify-center flex-shrink-0">
              <MessageSquare className="h-7 w-7 text-[#6C5CE7]" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#8B89A4] uppercase tracking-wider">Total Ulasan</p>
              <p className="text-3xl font-semibold text-[#2D3436] mt-0.5">{stats?.total_ulasan || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-50">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 bg-[#00B894]/10 rounded-2xl flex items-center justify-center flex-shrink-0">
              <Star className="h-7 w-7 text-[#00B894]" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#8B89A4] uppercase tracking-wider">Rata-rata Rating</p>
              <div className="flex items-center gap-1.5 mt-0.5">
                <p className="text-3xl font-semibold text-[#2D3436]">{stats?.avg_rating || 0}</p>
                <span className="text-sm text-[#8B89A4]">/ 5.0</span>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-50">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 bg-[#FDCB6E]/20 rounded-2xl flex items-center justify-center flex-shrink-0">
              <ThumbsUp className="h-7 w-7 text-[#D4A84B]" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#8B89A4] uppercase tracking-wider">Sentimen Positif</p>
              <p className="text-3xl font-semibold text-[#2D3436] mt-0.5">{stats?.sentimen_distribution.Positif || 0}</p>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-50">
          <div className="flex items-center gap-4">
            <div className="h-14 w-14 bg-[#FF7675]/10 rounded-2xl flex items-center justify-center flex-shrink-0">
              <ThumbsDown className="h-7 w-7 text-[#FF7675]" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#8B89A4] uppercase tracking-wider">Sentimen Negatif</p>
              <p className="text-3xl font-semibold text-[#2D3436] mt-0.5">{stats?.sentimen_distribution.Negatif || 0}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-5">
        {/* Bar Chart - 60% */}
        <div className="lg:col-span-3 bg-white rounded-2xl shadow-sm p-6 border border-slate-50">
          <h3 className="text-base font-bold text-[#2D3436] mb-5 flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-[#6C5CE7]" />
            Komparasi Sentimen per Fakultas
          </h3>
          <div className="h-[320px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} barCategoryGap="20%">
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#F1F5F9" />
                <XAxis 
                  dataKey="fakultas" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 11, fill: '#8B89A4' }}
                  tickFormatter={(val) => val.length > 10 ? val.slice(0, 10) + '...' : val}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fontSize: 12, fill: '#8B89A4' }}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: '1px solid #F1F5F9', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.05)' }}
                  labelStyle={{ color: '#2D3436', fontWeight: 600 }}
                />
                <Bar dataKey="Positif" fill="#00B894" radius={[6, 6, 0, 0]} maxBarSize={24} />
                <Bar dataKey="Netral" fill="#FDCB6E" radius={[6, 6, 0, 0]} maxBarSize={24} />
                <Bar dataKey="Negatif" fill="#FF7675" radius={[6, 6, 0, 0]} maxBarSize={24} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Donut Chart - 40% */}
        <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm p-6 border border-slate-50">
          <h3 className="text-base font-bold text-[#2D3436] mb-5">
            Distribusi Sentimen
          </h3>
          <div className="h-[240px]">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  innerRadius={65}
                  outerRadius={95}
                  paddingAngle={4}
                  dataKey="value"
                  stroke="none"
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[entry.name as keyof typeof COLORS]} />
                  ))}
                </Pie>
                <Tooltip content={<CustomPieTooltip />} />
              </PieChart>
            </ResponsiveContainer>
          </div>

          {/* Legend */}
          <div className="mt-4 space-y-3">
            {pieData.map((item) => {
              const pct = totalSentimen ? ((item.value / totalSentimen) * 100).toFixed(1) : 0;
              return (
                <div key={item.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div
                      className="h-3 w-3 rounded-full"
                      style={{ backgroundColor: COLORS[item.name as keyof typeof COLORS] }}
                    />
                    <span className="text-sm text-[#2D3436]">{item.name}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-semibold text-[#2D3436]">{item.value}</span>
                    <span className="text-xs text-[#8B89A4] w-10 text-right">{pct}%</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-white rounded-2xl shadow-sm border border-slate-50 overflow-hidden">
        <div className="px-6 py-4 border-b border-slate-50 flex items-center justify-between">
          <h3 className="text-base font-bold text-[#2D3436]">Tabel Ulasan</h3>
          <span className="text-xs text-[#8B89A4]">
            {totalReviews > 0
              ? `${page * limit + 1} - ${Math.min((page + 1) * limit, totalReviews)} dari ${totalReviews}`
              : 'Tidak ada data'}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b border-slate-50">
                <th className="px-6 py-4 text-xs font-semibold text-[#8B89A4] uppercase tracking-wider">Nama Pengguna</th>
                <th className="px-6 py-4 text-xs font-semibold text-[#8B89A4] uppercase tracking-wider">Rating</th>
                <th className="px-6 py-4 text-xs font-semibold text-[#8B89A4] uppercase tracking-wider">Ulasan</th>
                <th className="px-6 py-4 text-xs font-semibold text-[#8B89A4] uppercase tracking-wider">Sentimen</th>
                <th className="px-6 py-4 text-xs font-semibold text-[#8B89A4] uppercase tracking-wider">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {reviews.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-sm text-[#8B89A4]">
                    Belum ada data ulasan
                  </td>
                </tr>
              ) : (
                reviews.map((row) => (
                  <tr key={row.id} className="hover:bg-[#F8F9FD]/50 transition-colors">
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-2.5">
                        <div className="h-8 w-8 bg-[#6C5CE7]/10 rounded-lg flex items-center justify-center text-xs font-bold text-[#6C5CE7]">
                          {row.namaPengguna?.charAt(0).toUpperCase() || '?'}
                        </div>
                        <span className="text-sm font-medium text-[#2D3436]">{row.namaPengguna}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <div className="flex items-center gap-1">
                        <Star className="h-3.5 w-3.5 fill-[#FDCB6E] text-[#FDCB6E]" />
                        <span className="text-sm font-semibold text-[#2D3436]">{row.rating}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 max-w-[240px]">
                      <p className="text-sm text-[#8B89A4] truncate">{row.teksUlasan}</p>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <span className={cn(
                        "px-3 py-1 rounded-full text-xs font-semibold",
                        BADGE_CLASSES[row.hasilSentimen] || 'bg-slate-100 text-slate-600'
                      )}>
                        {row.hasilSentimen}
                      </span>
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap">
                      <button
                        onClick={() => setSelectedReview(row)}
                        className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#6C5CE7] bg-[#6C5CE7]/5 hover:bg-[#6C5CE7]/10 rounded-xl transition-all"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Lihat Detail
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-4 border-t border-slate-50 flex items-center justify-between">
          <span className="text-xs text-[#8B89A4]">
            Halaman {page + 1}
          </span>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setPage(p => Math.max(0, p - 1))}
              disabled={page === 0}
              className="p-2 border border-slate-200 rounded-xl hover:bg-[#F8F9FD] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <ChevronLeft className="h-4 w-4 text-[#2D3436]" />
            </button>
            <button
              onClick={() => setPage(p => ((p + 1) * limit < totalReviews ? p + 1 : p))}
              disabled={(page + 1) * limit >= totalReviews}
              className="p-2 border border-slate-200 rounded-xl hover:bg-[#F8F9FD] disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              <ChevronRight className="h-4 w-4 text-[#2D3436]" />
            </button>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedReview && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/30 backdrop-blur-sm" onClick={() => setSelectedReview(null)}>
          <div
            className="bg-white rounded-2xl shadow-sm p-6 max-w-lg w-full mx-4 border border-slate-50 animate-fade-in"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between mb-5">
              <h3 className="text-base font-bold text-[#2D3436]">Detail Ulasan</h3>
              <button
                onClick={() => setSelectedReview(null)}
                className="h-8 w-8 rounded-xl bg-[#F8F9FD] flex items-center justify-center text-[#8B89A4] hover:text-[#2D3436] transition-all"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2.5">
                <div className="h-10 w-10 bg-[#6C5CE7]/10 rounded-xl flex items-center justify-center text-sm font-bold text-[#6C5CE7]">
                  {selectedReview.namaPengguna?.charAt(0).toUpperCase() || '?'}
                </div>
                <div>
                  <p className="text-sm font-semibold text-[#2D3436]">{selectedReview.namaPengguna}</p>
                  <p className="text-xs text-[#8B89A4]">{selectedReview.namaTempat}</p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  <Star className="h-4 w-4 fill-[#FDCB6E] text-[#FDCB6E]" />
                  <span className="text-sm font-semibold text-[#2D3436]">{selectedReview.rating}</span>
                </div>
                <span className={cn(
                  "px-3 py-1 rounded-full text-xs font-semibold",
                  BADGE_CLASSES[selectedReview.hasilSentimen] || 'bg-slate-100 text-slate-600'
                )}>
                  {selectedReview.hasilSentimen}
                </span>
              </div>

              <div className="p-4 bg-[#F8F9FD] rounded-2xl">
                <p className="text-xs font-semibold text-[#8B89A4] uppercase tracking-wider mb-2">Teks Ulasan</p>
                <p className="text-sm text-[#2D3436] leading-relaxed">{selectedReview.teksUlasan}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
