'use client';

import React, { useState } from 'react';

export default function PlatformAdminConsole() {
  const [pendingOrgs, setPendingOrgs] = useState([
    { id: 'org-1', name: 'Sergeli Tent & Chairs', legal: 'YaTT', stir: '309887766', verified: false },
    { id: 'org-2', name: 'Osiyo Grand Hall', legal: 'MChJ', stir: '304112233', verified: false }
  ]);

  const verifyOrg = (id: string) => {
    setPendingOrgs((prev) => prev.map((o) => (o.id === id ? { ...o, verified: true } : o)));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-extrabold">EVENTLY Platform Admin — Verifikatsiya va Nizolar</h1>
        <span className="text-xs font-bold px-3 py-1 rounded-full bg-zinc-900 text-white">SuperAdmin</span>
      </div>
      <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-3">
        <h2 className="font-extrabold text-base">STIR / INN Tasdiqlash Navbati</h2>
        {pendingOrgs.map((o) => (
          <div key={o.id} className="p-4 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-between">
            <div className="text-xs">
              <div className="font-bold text-sm">{o.name} ({o.legal})</div>
              <div className="text-zinc-500">STIR: {o.stir}</div>
            </div>
            {o.verified ? (
              <span className="text-xs font-bold text-emerald-700">Tasdiqlangan ✓</span>
            ) : (
              <button onClick={() => verifyOrg(o.id)} className="px-3.5 py-1.5 rounded-lg bg-emerald-600 text-white text-xs font-bold">
                Tasdiqlash
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
