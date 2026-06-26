'use client';

import React, { useEffect, useState } from 'react';
import { dashboardService } from '@/services/dashboard';
import { Building2, Star, ThumbsUp, ThumbsDown, Users, ChevronDown } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useRouter } from 'next/navigation';

export default function FakultasPage() {
  const router = useRouter();
  const [chartData, setChartData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedFaculty, setSelectedFaculty] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const data: any[] = await dashboardService.getCharts();
        const faculties: string[] = data.map((f: any) => f.fakultas);
        const facultyList: string[] = [...new Set(faculties)];
        
        const enrichedData = await Promise.all(
          facultyList.map(async (fakultas) => {
            const stats = await dashboardService.getStats(fakultas);
            return {
              fakultas,
              Positif: data.find((d: any) => d.fakultas === fakultas)?.Positif || 0,
              Negatif: data.find((d: any) => d.fakultas === fakultas)?.Negatif || 0,
              Netral: data.find((d: any) => d.fakultas === fakultas)?.Netral || 0,
              total_ulasan: stats.total_ulasan,
              avg_rating: stats.avg_rating,
            };
          })
        );
        
        setChartData(enrichedData);
      } catch (err) {
        console.error('Gagal memuat data fakultas:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const viewFaculty = (fakultas: string) => {
    router.push(`/dashboard?fakultas=${encodeURIComponent(fakultas)}`);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-[60vh]">
        <div className="animate-spin h-8 w-8 border-4 border-[#6C5CE7] border-t-transparent rounded-full"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-[#2D3436] flex items-center gap-3">
          <div className="h-10 w-10 bg-[#6C5CE7]/10 rounded-2xl flex items-center justify-center">
            <Building2 className="h-5 w-5 text-[#6C5CE7]" />
          </div>
          Filter Fakultas
        </h1>
        <p className="text-sm text-[#8B89A4] mt-1 ml-[52px]">
          Jelajahi data sentimen berdasarkan fakultas
        </p>
      </div>

      {chartData.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-sm p-12 border border-slate-50 text-center">
          <Building2 className="h-12 w-12 text-[#8B89A4] mx-auto mb-4" />
          <p className="text-[#8B89A4]">Belum ada data fakultas</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
          {chartData.map((faculty) => {
            const total = faculty.Positif + faculty.Negatif + faculty.Netral;
            const positifPct = total ? Math.round((faculty.Positif / total) * 100) : 0;
            
            return (
              <div
                key={faculty.fakultas}
                onClick={() => viewFaculty(faculty.fakultas)}
                className="bg-white rounded-2xl shadow-sm p-6 border border-slate-50 hover:shadow-md hover:border-[#6C5CE7]/20 transition-all duration-200 cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 bg-[#6C5CE7]/10 rounded-2xl flex items-center justify-center group-hover:bg-[#6C5CE7]/20 transition-colors">
                      <Building2 className="h-5 w-5 text-[#6C5CE7]" />
                    </div>
                    <h3 className="font-semibold text-[#2D3436] text-sm">{faculty.fakultas}</h3>
                  </div>
                  <ChevronDown className="h-4 w-4 text-[#8B89A4] -rotate-90 group-hover:text-[#6C5CE7] transition-colors" />
                </div>

                <div className="flex items-center gap-4 mb-4">
                  <div className="flex items-center gap-1.5">
                    <Users className="h-4 w-4 text-[#8B89A4]" />
                    <span className="text-sm font-semibold text-[#2D3436]">{faculty.total_ulasan}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Star className="h-4 w-4 fill-[#FDCB6E] text-[#FDCB6E]" />
                    <span className="text-sm font-semibold text-[#2D3436]">{faculty.avg_rating}</span>
                  </div>
                </div>

                {/* Sentiment Bar */}
                <div className="h-2 bg-[#F8F9FD] rounded-full overflow-hidden flex">
                  {faculty.Positif > 0 && (
                    <div
                      className="bg-[#00B894] transition-all"
                      style={{ width: `${(faculty.Positif / total) * 100}%` }}
                    />
                  )}
                  {faculty.Netral > 0 && (
                    <div
                      className="bg-[#FDCB6E] transition-all"
                      style={{ width: `${(faculty.Netral / total) * 100}%` }}
                    />
                  )}
                  {faculty.Negatif > 0 && (
                    <div
                      className="bg-[#FF7675] transition-all"
                      style={{ width: `${(faculty.Negatif / total) * 100}%` }}
                    />
                  )}
                </div>

                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center gap-2 text-xs">
                    <ThumbsUp className="h-3.5 w-3.5 text-[#00B894]" />
                    <span className="font-semibold text-[#00B894]">{faculty.Positif}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <div className="h-2 w-2 rounded-full bg-[#FDCB6E]" />
                    <span className="font-semibold text-[#D4A84B]">{faculty.Netral}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <ThumbsDown className="h-3.5 w-3.5 text-[#FF7675]" />
                    <span className="font-semibold text-[#FF7675]">{faculty.Negatif}</span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
