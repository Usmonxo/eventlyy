'use client';

import React from 'react';
import Link from 'next/link';

const FEATURED_VENUES = [
  {
    id: 'vvvv1111-1111-1111-1111-111111111111',
    name: "Versal Palace Tashkent",
    district: "Yakkasaroy tumani",
    capacity: "500 mehmon",
    price: "280 000 so'm / mehmon",
    rating: "4.92",
    image: "https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 'vvvv2222-2222-2222-2222-222222222222',
    name: "Yakkasaroy To'yxonasi",
    district: "Yakkasaroy tumani",
    capacity: "650 mehmon",
    price: "240 000 so'm / mehmon",
    rating: "4.85",
    image: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=900&q=80"
  },
  {
    id: 'vvvv3333-3333-3333-3333-333333333333',
    name: "Osiyo Grand Hall",
    district: "Mirzo Ulug'bek tumani",
    capacity: "400 mehmon",
    price: "320 000 so'm / mehmon",
    rating: "4.95",
    image: "https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=900&q=80"
  }
];

const RENTAL_ITEMS = [
  {
    title: "Gold Tiffany Stullar (500 dona)",
    vendor: "Tashkent Rent Pro",
    price: "18 000 so'm / dona",
    image: "https://images.unsplash.com/photo-1505236858219-8359eb29e329?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Hovli Shatyori & Chodir (10x20m)",
    vendor: "Tashkent Rent Pro",
    price: "3 500 000 so'm / kun",
    image: "https://images.unsplash.com/photo-1478146896981-b80fe463b330?auto=format&fit=crop&w=800&q=80"
  },
  {
    title: "Jonli Gullar & Sahna Dekoratsiyasi",
    vendor: "Fayz Decor Studio",
    price: "14 500 000 so'm / paket",
    image: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&w=800&q=80"
  }
];

export default function HomePage() {
  return (
    <div className="space-y-14 pb-12">
      {/* Hero Banner */}
      <section className="relative bg-zinc-900 text-white overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1600&q=80"
          alt="O'zbekiston To'y va Tadbirlar"
          className="absolute inset-0 w-full h-full object-cover opacity-35"
        />
        <div className="relative max-w-6xl mx-auto px-4 py-20 md:py-28 space-y-6">
          <span className="inline-block text-xs font-extrabold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-400/30 px-3 py-1 rounded-full">
            O&apos;zbekistondagi #1 Tadbirlar Platformasi
          </span>
          <h1 className="text-3xl md:text-5xl font-black max-w-2xl leading-tight">
            To&apos;yxona, jihozlar ijarasi va dekoratsiyani bir joyda bron qiling
          </h1>
          <p className="text-sm md:text-base text-stone-200 max-w-xl">
            Hovli to&apos;yi uchun stul-stol va tentlardan tortib, Toshkentning eng hashamatli to&apos;yxonalarigacha — aniq narxlar, bo&apos;sh sanalar va Telegram orqali tezkor tasdiqlash.
          </p>
          <div className="flex flex-wrap gap-3 pt-2">
            <Link href="/events/new" className="px-6 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-zinc-950 font-extrabold text-sm transition">
              Tadbirni Rejalashtirish
            </Link>
            <Link href="/venues" className="px-6 py-3.5 rounded-2xl bg-white/10 hover:bg-white/20 backdrop-blur border border-white/20 text-white font-bold text-sm transition">
              To&apos;yxonalarni Ko&apos;rish
            </Link>
          </div>
        </div>
      </section>

      {/* Model A vs Model B Cards */}
      <section className="max-w-6xl mx-auto px-4 space-y-5">
        <div>
          <h2 className="text-2xl font-black">Qanday tadbir rejalashtiryapsiz?</h2>
          <p className="text-xs text-zinc-500 mt-1">O&apos;zingizga mos formatni tanlang — tizim avtomatik smeta va ta&apos;minotchilarni yig&apos;ib beradi</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Link href="/events/new" className="group bg-white rounded-3xl border border-stone-200 overflow-hidden hover:border-amber-500 transition flex flex-col">
            <div className="h-48 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1530103862676-de8c9debad1d?auto=format&fit=crop&w=900&q=80"
                alt="Hovli to'yi va ijara"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
            </div>
            <div className="p-6 space-y-2">
              <span className="text-[11px] font-extrabold text-amber-700 bg-amber-50 px-2.5 py-1 rounded-md">MODEL A • MUSTAQIL / HOVLI</span>
              <h3 className="text-lg font-extrabold">O&apos;z joyingizda tadbir (Stul, Stol, Tent, Oshpaz)</h3>
              <p className="text-xs text-zinc-600">Hovli yoki ochiq maydon uchun jihozlar ijarasi, shatyor, ovoz tizimi va dekoratorlarni alohida yig&apos;ing.</p>
            </div>
          </Link>

          <Link href="/venues" className="group bg-white rounded-3xl border border-stone-200 overflow-hidden hover:border-amber-500 transition flex flex-col">
            <div className="h-48 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1519167758481-83f550bb49b3?auto=format&fit=crop&w=900&q=80"
                alt="To'yxona paketlari"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
              />
            </div>
            <div className="p-6 space-y-2">
              <span className="text-[11px] font-extrabold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">MODEL B • TO&apos;YXONA PAKETI</span>
              <h3 className="text-lg font-extrabold">Tayyor To&apos;yxona Zallari &amp; Menyu Paketlari</h3>
              <p className="text-xs text-zinc-600">Mehmon soni va kishi boshiga menyu narxi bo&apos;yicha eng yaxshi zallarni solishtiring va jonli ko&apos;rishga yoziling.</p>
            </div>
          </Link>
        </div>
      </section>

      {/* Featured Venues with Photos */}
      <section className="max-w-6xl mx-auto px-4 space-y-5">
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-2xl font-black">Mashhur To&apos;yxonalar (Toshkent)</h2>
            <p className="text-xs text-zinc-500 mt-1">Tasdiqlangan zallar, aniq sig&apos;im va shaffof menyu narxlari</p>
          </div>
          <Link href="/venues" className="text-xs font-extrabold text-amber-700 hover:underline">Barchasi →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {FEATURED_VENUES.map((v) => (
            <div key={v.id} className="bg-white rounded-3xl border border-stone-200 overflow-hidden flex flex-col justify-between">
              <div>
                <div className="relative h-52">
                  <img src={v.image} alt={v.name} className="w-full h-full object-cover" />
                  <span className="absolute top-3 right-3 bg-white/95 backdrop-blur px-2.5 py-1 rounded-full text-xs font-extrabold text-zinc-900">
                    ★ {v.rating}
                  </span>
                </div>
                <div className="p-5 space-y-1.5">
                  <span className="text-[11px] font-bold text-amber-700">{v.district}</span>
                  <h3 className="text-base font-extrabold">{v.name}</h3>
                  <p className="text-xs text-zinc-500">Sig&apos;imi: {v.capacity}</p>
                </div>
              </div>
              <div className="px-5 pb-5 pt-3 border-t border-stone-100 flex items-center justify-between">
                <span className="text-xs font-extrabold text-zinc-900">{v.price}</span>
                <Link href="/venues" className="px-3.5 py-2 rounded-xl bg-zinc-900 text-white text-xs font-bold">
                  Tanlash
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Equipment Rental & Decor Gallery */}
      <section className="max-w-6xl mx-auto px-4 space-y-5">
        <div>
          <h2 className="text-2xl font-black">Jihozlar Ijarasi va Dekoratsiya</h2>
          <p className="text-xs text-zinc-500 mt-1">To&apos;g&apos;ridan-to&apos;g&apos;ri ombordan yetkazib berish va o&apos;rnatish</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {RENTAL_ITEMS.map((item, idx) => (
            <div key={idx} className="bg-white rounded-3xl border border-stone-200 overflow-hidden">
              <div className="h-48">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="p-5 space-y-2">
                <span className="text-[11px] font-bold text-zinc-500">{item.vendor}</span>
                <h3 className="text-base font-extrabold">{item.title}</h3>
                <div className="pt-2 flex items-center justify-between">
                  <span className="text-xs font-extrabold text-amber-700">{item.price}</span>
                  <Link href="/events/new" className="px-3 py-1.5 rounded-lg bg-stone-100 hover:bg-stone-200 text-xs font-bold">
                    Buyurtma
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}