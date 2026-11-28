'use client';

import React, { useState } from 'react';

export default function ToyxonaManagementPage() {
  const [visits, setVisits] = useState([
    { id: 'v1', customer: 'Karimovlar oilasi', time: '2026-12-02 15:00', guests: 300, status: 'requested' },
    { id: 'v2', customer: 'Alimovlar oilasi', time: '2026-12-03 17:30', guests: 450, status: 'confirmed' }
  ]);

  const confirmVisit = (id: string) => {
    setVisits((prev) => prev.map((v) => (v.id === id ? { ...v, status: 'confirmed' } : v)));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <h1 className="text-xl font-extrabold">To'yxona Boshqaruvi — Versal Palace Tashkent</h1>
      <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-3">
        <h2 className="font-extrabold text-base">Jonli Ko'rik Uchrashuvlari (Physical Visits)</h2>
        {visits.map((v) => (
          <div key={v.id} className="p-4 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-between">
            <div className="text-xs">
              <div className="font-bold text-sm">{v.customer} ({v.guests} mehmon)</div>
              <div className="text-zinc-500">Vaqt: {v.time}</div>
            </div>
            {v.status === 'confirmed' ? (
              <span className="text-xs font-bold text-emerald-700">Tasdiqlangan ✓</span>
            ) : (
              <button onClick={() => confirmVisit(v.id)} className="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold">
                Tasdiqlash (Telegram)
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
