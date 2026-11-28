'use client';

import React, { useState } from 'react';

export default function RentalErpPage() {
  const [driverName, setDriverName] = useState('Rustam Qodirov');
  const [vehiclePlate, setVehiclePlate] = useState('01 A 774 AA');
  const [assigned, setAssigned] = useState(false);

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <h1 className="text-xl font-extrabold">Jihozlar Ijarasi ERP — Tashkent Rent Pro</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-stone-200">
          <div className="text-xs text-zinc-500">Jami Gold Tiffany Stullar</div>
          <div className="text-2xl font-extrabold mt-1">500 dona</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-stone-200">
          <div className="text-xs text-zinc-500">20-Dekabr Band Qilingan</div>
          <div className="text-2xl font-extrabold text-amber-600 mt-1">250 dona</div>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-stone-200">
          <div className="text-xs text-zinc-500">Bo'sh Qoldiq (Sotuvga ochiq)</div>
          <div className="text-2xl font-extrabold text-emerald-700 mt-1">250 dona</div>
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-3 max-w-xl">
        <h2 className="font-extrabold text-base">Yetkazib Berish & Haydovchi Biriktirish</h2>
        <div className="grid grid-cols-2 gap-3">
          <input value={driverName} onChange={(e) => setDriverName(e.target.value)} className="px-3 py-2 text-xs border border-stone-300 rounded-xl" />
          <input value={vehiclePlate} onChange={(e) => setVehiclePlate(e.target.value)} className="px-3 py-2 text-xs border border-stone-300 rounded-xl" />
        </div>
        <button onClick={() => setAssigned(true)} className="px-4 py-2 rounded-xl bg-zinc-900 text-white text-xs font-bold">
          {assigned ? 'Haydovchi biriktirildi ✓' : 'Reysdagi haydovchini tasdiqlash'}
        </button>
      </div>
    </div>
  );
}
