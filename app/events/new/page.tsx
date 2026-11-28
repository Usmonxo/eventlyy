'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/eventlyApi';

export default function NewEventWizardPage() {
  const router = useRouter();
  const [title, setTitle] = useState('');
  const [model, setModel] = useState<'model_a_independent' | 'model_b_toyxona'>('model_a_independent');
  const [eventDate, setEventDate] = useState('2026-12-20');
  const [guestCount, setGuestCount] = useState(300);
  const [budgetUzs, setBudgetUzs] = useState(120000000);
  const [locationAddress, setLocationAddress] = useState("Toshkent, Mirzo Ulug'bek tumani");

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    const { data } = await supabase
      .from('events')
      .insert({
        customer_id: '00000000-0000-0000-0000-000000000001',
        title: title || 'Yangi Oila Tadbiri',
        model,
        event_date: eventDate,
        guest_count: guestCount,
        planned_budget_uzs: budgetUzs,
        location_address: locationAddress
      })
      .select()
      .single();

    router.push(`/events/${data?.id || 'demo-event-1'}`);
  };

  return (
    <div className="max-w-2xl mx-auto px-4 py-8">
      <form onSubmit={handleCreate} className="bg-white p-6 rounded-3xl border border-stone-200 space-y-5">
        <h1 className="text-xl font-extrabold">Yangi Tadbir Yaratish</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <button
            type="button"
            onClick={() => setModel('model_a_independent')}
            className={`p-4 rounded-2xl border text-left ${model === 'model_a_independent' ? 'border-amber-600 bg-amber-50/40' : 'border-stone-200'}`}
          >
            <div className="font-extrabold text-sm">Model A: Mustaqil / Hovli</div>
            <div className="text-xs text-zinc-500 mt-1">O&apos;z joyingizga stul, stol, tent, dekor va oshpazlarni alohida yig&apos;ish.</div>
          </button>

          <button
            type="button"
            onClick={() => setModel('model_b_toyxona')}
            className={`p-4 rounded-2xl border text-left ${model === 'model_b_toyxona' ? 'border-amber-600 bg-amber-50/40' : 'border-stone-200'}`}
          >
            <div className="font-extrabold text-sm">Model B: To&apos;yxona Paketi</div>
            <div className="text-xs text-zinc-500 mt-1">Tayyor zallar, menyu paketlari va qo&apos;shimcha tashqi xizmatlar.</div>
          </button>
        </div>

        <div>
          <label className="block text-xs font-bold mb-1">Tadbir nomi</label>
          <input required value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Masalan: Karimovlar Oila To'yi" className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div>
            <label className="block text-xs font-bold mb-1">Sana</label>
            <input type="date" value={eventDate} onChange={(e) => setEventDate(e.target.value)} className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Mehmonlar soni</label>
            <input type="number" value={guestCount} onChange={(e) => setGuestCount(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm" />
          </div>
          <div>
            <label className="block text-xs font-bold mb-1">Byudjet (UZS)</label>
            <input type="number" value={budgetUzs} onChange={(e) => setBudgetUzs(Number(e.target.value))} className="w-full px-3 py-2 rounded-xl border border-stone-300 text-sm" />
          </div>
        </div>

        <div>
          <label className="block text-xs font-bold mb-1">Manzil / Hudud</label>
          <input value={locationAddress} onChange={(e) => setLocationAddress(e.target.value)} className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm" />
        </div>

        <button type="submit" className="w-full py-3 rounded-xl bg-zinc-900 text-white font-bold text-sm">
          Tadbir Markazini Ochish
        </button>
      </form>
    </div>
  );
}