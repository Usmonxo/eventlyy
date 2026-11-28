'use client';

import React, { useState } from 'react';

export default function ServicesVendorPage() {
  const [quoteAmount, setQuoteAmount] = useState(14500000);
  const [sent, setSent] = useState(false);

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      <h1 className="text-xl font-extrabold">Dekor, Keytering va Mustaqil Xizmatlar Paneli</h1>
      <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-3">
        <div className="font-bold text-sm">Yangi So'rov: Karimovlar Oila To'yi (300 mehmon)</div>
        <p className="text-xs text-zinc-500">Mijoz "Milliy Atlas & Zamonaviy Klassika" mavzusini saqlagan.</p>
        <div className="flex items-center gap-3">
          <input
            type="number"
            value={quoteAmount}
            onChange={(e) => setQuoteAmount(Number(e.target.value))}
            className="px-3 py-2 text-xs font-bold border border-stone-300 rounded-xl"
          />
          <button onClick={() => setSent(true)} className="px-4 py-2 rounded-xl bg-zinc-900 text-white text-xs font-bold">
            {sent ? 'Taklif yuborildi ✓' : 'Smeta va Taklif yuborish'}
          </button>
        </div>
      </div>
    </div>
  );
}
