'use client';

import React, { useState } from 'react';
import { supabase } from '@/lib/eventlyApi';

export default function VenueDetailPage({ params }: { params: Promise<{ venueId: string }> }) {
  const resolvedParams = React.use(params);
  const [visitDate, setVisitDate] = useState('2026-12-02T15:00');
  const [visitNotice, setVisitNotice] = useState<string | null>(null);

  const scheduleVisit = async (e: React.FormEvent) => {
    e.preventDefault();
    await supabase.from('venue_visits').insert({
      event_id: 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
      venue_id: resolvedParams.venueId,
      customer_id: '00000000-0000-0000-0000-000000000001',
      scheduled_at: new Date(visitDate).toISOString(),
      status: 'requested'
    });
    setVisitNotice(`To'yxonaga tashrif so'rovi yuborildi (${visitDate}). Administrator Telegram orqali tasdiqlaydi.`);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      <div className="bg-white p-6 rounded-3xl border border-stone-200 space-y-4">
        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">Tasdiqlangan To'yxona</span>
        <h1 className="text-2xl font-extrabold">Versal Palace Tashkent — Paketlar va Jonli Ko'rik</h1>
        <p className="text-xs text-zinc-600">Paketga kiritilgan jihozlar (300 stul, 30 stol, sahna, ovoz tizimi) avtomatik ravishda tadbir byudjetida dublikat sifatida belgilanadi.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
          <div className="p-4 rounded-2xl border border-stone-200 bg-stone-50 space-y-2">
            <div className="font-extrabold text-base">Paket A: Klassik (300 mehmon)</div>
            <div className="text-xs text-zinc-600">Kiritilgan: 300 stul, 30 stol, asosiy dekor, ovoz tizimi, 2 xil issiq taom.</div>
            <div className="font-extrabold text-amber-700 text-sm">280 000 so'm / mehmon</div>
          </div>
          <div className="p-4 rounded-2xl border-2 border-amber-500 bg-amber-50/20 space-y-2">
            <div className="font-extrabold text-base">Paket B: Premium Saroy (450 mehmon)</div>
            <div className="text-xs text-zinc-600">Kiritilgan: Gold stullar, jonli gullar, LED ekran, fotozona, 3 xil taom.</div>
            <div className="font-extrabold text-amber-700 text-sm">390 000 so'm / mehmon</div>
          </div>
        </div>
      </div>

      {/* Physical Visit Scheduler */}
      <form onSubmit={scheduleVisit} className="bg-white p-6 rounded-3xl border border-stone-200 space-y-4 max-w-xl">
        <h2 className="font-extrabold text-base">To'yxonani joyida borib ko'rish (Physical Visit)</h2>
        <p className="text-xs text-zinc-500">Shartnoma tuzishdan oldin zalni va oshxonani ko'zdan kechirish uchun qulay vaqt belgilang.</p>
        <input
          type="datetime-local"
          value={visitDate}
          onChange={(e) => setVisitDate(e.target.value)}
          className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm font-semibold"
        />
        <button type="submit" className="px-5 py-2.5 rounded-xl bg-zinc-900 text-white text-xs font-bold">
          Tashrif vaqtini band qilish
        </button>
        {visitNotice && <div className="text-xs font-bold text-emerald-700 bg-emerald-50 p-3 rounded-xl">{visitNotice}</div>}
      </form>
    </div>
  );
}
