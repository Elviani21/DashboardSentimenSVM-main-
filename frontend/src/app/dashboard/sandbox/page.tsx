'use client';

import React, { useState } from 'react';
import { dashboardService } from '@/services/dashboard';
import { Send, TestTube2, MessageSquare, Sparkles, AlertCircle, Beaker } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SandboxPage() {
  const [text, setText] = useState('');
  const [result, setResult] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  const handleTest = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!text.trim()) return;

    setIsLoading(true);
    setError('');
    try {
      const data = await dashboardService.testModel(text);
      setResult(data);
    } catch (err) {
      setError('Gagal menguji model. Pastikan file model (.pkl) sudah ada di backend.');
    } finally {
      setIsLoading(false);
    }
  };

  const SENTIMENT_STYLES: Record<string, { color: string; bg: string }> = {
    Positif: { color: 'text-[#00B894]', bg: 'bg-[#00B894]/10' },
    Netral: { color: 'text-[#D4A84B]', bg: 'bg-[#FDCB6E]/20' },
    Negatif: { color: 'text-[#FF7675]', bg: 'bg-[#FF7675]/10' },
  };

  const sentimentStyle = result ? SENTIMENT_STYLES[result.sentiment as keyof typeof SENTIMENT_STYLES] : null;

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="text-2xl font-bold text-[#2D3436] flex items-center gap-3">
          <div className="h-10 w-10 bg-[#6C5CE7]/10 rounded-2xl flex items-center justify-center">
            <TestTube2 className="h-5 w-5 text-[#6C5CE7]" />
          </div>
          Live Testing (Sandbox)
        </h1>
        <p className="text-sm text-[#8B89A4] mt-1 ml-[52px]">
          Validasi performa model SVM dengan teks buatan secara real-time
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Card */}
        <div className="bg-white rounded-2xl shadow-sm p-6 border border-slate-50 space-y-5">
          <div className="flex items-center gap-2.5">
            <div className="h-8 w-8 bg-[#6C5CE7]/10 rounded-xl flex items-center justify-center">
              <MessageSquare className="h-4 w-4 text-[#6C5CE7]" />
            </div>
            <span className="text-sm font-bold text-[#2D3436]">Input Teks Ulasan</span>
          </div>

          <form onSubmit={handleTest} className="space-y-4">
            <textarea
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Contoh: AC di ruang kelas sering mati, sangat panas..."
              className="w-full h-36 p-4 bg-[#F8F9FD] border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-[#6C5CE7] focus:bg-white transition-all resize-none text-sm text-[#2D3436] placeholder:text-[#8B89A4]"
            />

            <button
              type="submit"
              disabled={isLoading || !text.trim()}
              className={cn(
                "w-full py-3.5 px-6 bg-[#6C5CE7] text-white font-semibold rounded-xl flex items-center justify-center gap-2 hover:bg-[#5A4BD1] transition-all shadow-sm text-sm",
                (isLoading || !text.trim()) && "opacity-50 cursor-not-allowed"
              )}
            >
              {isLoading ? (
                <div className="h-5 w-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <Send className="h-4 w-4" />
                  Uji Sentimen
                </>
              )}
            </button>
          </form>

          {error && (
            <div className="p-4 bg-[#FF7675]/5 border border-[#FF7675]/10 text-[#FF7675] rounded-xl flex items-center gap-3 text-sm">
              <AlertCircle className="h-5 w-5 flex-shrink-0" />
              {error}
            </div>
          )}
        </div>

        {/* Result Card */}
        <div className={cn(
          "bg-white rounded-2xl shadow-sm p-6 border border-slate-50 flex flex-col items-center justify-center text-center transition-all min-h-[300px]",
          !result && "opacity-50"
        )}>
          {!result ? (
            <div className="space-y-4">
              <div className="h-20 w-20 bg-[#F8F9FD] rounded-2xl flex items-center justify-center mx-auto">
                <Beaker className="h-10 w-10 text-[#8B89A4]" />
              </div>
              <p className="text-sm text-[#8B89A4] font-medium">Hasil prediksi akan muncul di sini</p>
              <p className="text-xs text-[#8B89A4]">Masukkan teks dan klik &quot;Uji Sentimen&quot;</p>
            </div>
          ) : (
            <div className="w-full space-y-6 animate-fade-in">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#8B89A4] uppercase tracking-wider">Hasil Klasifikasi</p>
                <div className={cn(
                  "text-5xl font-black uppercase tracking-tighter",
                  sentimentStyle?.color
                )}>
                  {result.sentiment}
                </div>
              </div>

              <div className={cn(
                "w-full h-2 rounded-full overflow-hidden",
                sentimentStyle?.bg
              )}>
                <div
                  className={cn("h-full rounded-full transition-all duration-700", sentimentStyle?.color.replace('text', 'bg'))}
                  style={{ width: '100%' }}
                />
              </div>

              <div className="p-5 bg-[#F8F9FD] rounded-2xl space-y-4 text-left">
                <div>
                  <p className="text-xs font-semibold text-[#8B89A4] uppercase tracking-wider mb-1.5">Teks Asli</p>
                  <p className="text-sm text-[#2D3436] leading-relaxed">{result.text}</p>
                </div>
                {result.cleaned_text && (
                  <div className="pt-4 border-t border-slate-200">
                    <p className="text-xs font-semibold text-[#8B89A4] uppercase tracking-wider mb-1.5">Setelah Preprocessing</p>
                    <p className="text-sm text-[#8B89A4] italic">{result.cleaned_text}</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
