'use client';

import React, { useState } from 'react';
import Link from 'next/link';

const VENUES_DATA = [
  { id: 'vvvv1111-1111-1111-1111-111111111111', name: "Versal Palace Tashkent", district: "Yakkasaroy tumani", capacity: 500, price: 280000, style: "Klassik Saroy" },
  { id: 'vvvv2222-2222-2222-2222-222222222222', name: "Yakkasaroy To'yxonasi", district: "Yakkasaroy tumani", capacity: 650, price: 240000, style: "Milliy & Zamonaviy" },
  { id: 'vvvv3333-3333-3333-3333-333333333333', name: "Osiyo Grand Hall", district: "Mirzo Ulug'bek tumani", capacity: 400, price: 320000, style: "Premium Luxury" }
];

export default function VenuesDirectoryPage() {
  const [districtFilter, setDistrictFilter] = useState('all');
  const [maxPrice, setMaxPrice] = useState(400000);

  const filtered = VENUES_DATA.filter(
    (v) => (districtFilter === 'all' || v.district === districtFilter) && v.price <= maxPrice
  );

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-stone-200">
        <div>
          <h1 className="text-xl font-extrabold">Toshkent To&apos;yxonalari Katalogi (Model B)</h1>
          <p className="text-xs text-zinc-500">Sig&apos;imi, menyu narxi va bo&apos;sh sanalar bo&apos;yicha saralang</p>
        </div>
        <div className="flex flex-wrap gap-3 text-xs">
          <select value={districtFilter} onChange={(e) => setDistrictFilter(e.target.value)} className="px-3 py-2 rounded-xl border border-stone-300 bg-white font-bold">
            <option value="all">Barcha tumanlar</option>
            <option value="Yakkasaroy tumani">Yakkasaroy tumani</option>
            <option value="Mirzo Ulug'bek tumani">Mirzo Ulug&apos;bek tumani</option>
          </select>
          <select value={maxPrice} onChange={(e) => setMaxPrice(Number(e.target.value))} className="px-3 py-2 rounded-xl border border-stone-300 bg-white font-bold">
            <option value={400000}>400 000 so&apos;m gacha / mehmon</option>
            <option value={300000}>300 000 so&apos;m gacha / mehmon</option>
            <option value={250000}>250 000 so&apos;m gacha / mehmon</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {filtered.map((v) => (
          <div key={v.id} className="bg-white p-5 rounded-2xl border border-stone-200 flex flex-col justify-between space-y-4">
            <div>
              <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-md">{v.district}</span>
              <h2 className="text-lg font-extrabold mt-1">{v.name}</h2>
              <p className="text-xs text-zinc-500 mt-1">Sig&apos;imi: {v.capacity} mehmon • {v.style}</p>
            </div>
            <div className="pt-3 border-t border-stone-100 flex items-center justify-between">
              <span className="font-extrabold text-sm">{v.price.toLocaleString('ru-RU')} so&apos;m</span>
              <Link href={`/venues/${v.id}`} className="px-3.5 py-2 rounded-xl bg-zinc-900 text-white text-xs font-bold">
                Paketlar &amp; Tashrif
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}