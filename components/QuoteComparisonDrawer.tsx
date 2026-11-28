'use client';

import React, { useState } from 'react';

const OFFERS = [
  { id: 'o1', vendor: "Fayz Decor Studio", price: 14500000, includes: "Jonli gullar, sahna arkasi, 25 ta stol markazi", rating: 5.0 },
  { id: 'o2', vendor: "Orzu Event Design", price: 12200000, includes: "Sun'iy + jonli gullar, sahna arkasi, fotozona", rating: 4.8 },
  { id: 'o3', vendor: "Samarkand Luxury Decor", price: 17000000, includes: "To'liq saroy bezagi, LED ekran ramkasi, VIP yo'lak", rating: 4.9 }
];

export default function QuoteComparisonDrawer() {
  const [selectedId, setSelectedId] = useState<string | null>(null);

  return (
    <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-4">
      <div>
        <h2 className="font-extrabold text-base">Dekoratsiya Takliflarini Solishtirish (3 ta ta&apos;minotchi)</h2>
        <p className="text-xs text-zinc-500">Tanlangan taklif avtomatik ravishda bron qilinadi va umumiy byudjetga qo&apos;shiladi.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {OFFERS.map((o) => (
          <div key={o.id} className={`p-4 rounded-xl border ${selectedId === o.id ? 'border-emerald-600 bg-emerald-50/30' : 'border-stone-200'} flex flex-col justify-between space-y-3`}>
            <div>
              <div className="flex justify-between text-xs font-bold">
                <span>{o.vendor}</span>
                <span className="text-amber-600">★ {o.rating}</span>
              </div>
              <div className="text-sm font-extrabold text-zinc-900 mt-1">{o.price.toLocaleString('ru-RU')} so&apos;m</div>
              <p className="text-xs text-zinc-600 mt-1">{o.includes}</p>
            </div>
            <button
              onClick={() => setSelectedId(o.id)}
              className={`w-full py-2 rounded-lg text-xs font-bold ${selectedId === o.id ? 'bg-emerald-600 text-white' : 'bg-zinc-900 text-white'}`}
            >
              {selectedId === o.id ? 'Tanlangan ✓' : 'Ushbu taklifni tanlash'}
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}