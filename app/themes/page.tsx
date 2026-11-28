'use client';

import React, { useState } from 'react';

const THEMES = [
  {
    id: 't1',
    name: "Milliy Atlas & Zamonaviy Klassika",
    palette: ['#B45309', '#FEF3C7', '#1E293B'],
    estimate: "15 000 000 - 25 000 000 so'm",
    chairs: "Gold Tiffany",
    lighting: "Issiq oltin chiroqlar",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 't2',
    name: "Minimalist White & Gold",
    palette: ['#FFFFFF', '#D4AF37', '#78716C'],
    estimate: "18 000 000 - 30 000 000 so'm",
    chairs: "Shaffof Ghost stul",
    lighting: "Sovuq oq proektorlar",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 't3',
    name: "Hovli & Bog' Romantikasi (Outdoor)",
    palette: ['#15803D', '#FDE68A', '#FFFBEB'],
    estimate: "12 000 000 - 20 000 000 so'm",
    chairs: "Yog'och Crossback",
    lighting: "Retro Edison lampochkalar",
    image: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=900&q=80"
  }
];

export default function ThemesLookbookPage() {
  const [savedIds, setSavedIds] = useState<string[]>([]);

  const toggleSave = (id: string) => {
    setSavedIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div>
        <h1 className="text-xl font-extrabold">Tadbir Dizayni va Vizual Mavzular</h1>
        <p className="text-xs text-zinc-500">Yoqtirgan uslubingizni saqlang — dekoratorlar shu asosda aniq smeta tayyorlaydi</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {THEMES.map((t) => (
          <div key={t.id} className="bg-white rounded-3xl border border-stone-200 overflow-hidden flex flex-col justify-between">
            <div>
              <div className="h-52 overflow-hidden">
                <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
              </div>
              <div className="p-5 space-y-3">
                <div className="flex gap-2">
                  {t.palette.map((hex) => (
                    <span key={hex} className="w-6 h-6 rounded-full border border-stone-300" style={{ backgroundColor: hex }} />
                  ))}
                </div>
                <h2 className="font-extrabold text-base">{t.name}</h2>
                <div className="text-xs text-zinc-600 space-y-1">
                  <div><strong>Stul uslubi:</strong> {t.chairs}</div>
                  <div><strong>Yoritish:</strong> {t.lighting}</div>
                  <div className="text-amber-700 font-bold pt-1">Taxminiy smeta: {t.estimate}</div>
                </div>
              </div>
            </div>
            <div className="px-5 pb-5">
              <button
                onClick={() => toggleSave(t.id)}
                className={`w-full py-2.5 rounded-xl text-xs font-bold ${savedIds.includes(t.id) ? 'bg-emerald-600 text-white' : 'bg-stone-100 hover:bg-stone-200 text-zinc-800'}`}
              >
                {savedIds.includes(t.id) ? 'Saqlangan ✓' : 'Mavzuni saqlash'}
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}