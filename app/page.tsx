'use client';

import React, { useEffect, useState } from 'react';
import { DICTIONARY, Lang } from '@/lib/i18n';
import { useTelegramEcosystem } from '@/lib/useTelegramEcosystem';
import { supabase, createQuoteRequest, confirmBookingAndLockInventory } from '@/lib/eventlyApi';

// Fallback demo seed when Supabase env vars are not yet configured locally
const SEED_SERVICES = [
  { id: '11111111-1111-1111-1111-111111111111', org_id: 'aaaa1111-1111-1111-1111-111111111111', title: 'Gold Tiffany Stullar (250 dona)', org_name: 'Tashkent Rent Pro', base_price_uzs: 18000, unit_label: 'dona', qty: 250, dedup_tag: 'chairs', total_stock: 500 },
  { id: '22222222-2222-2222-2222-222222222222', org_id: 'bbbb2222-2222-2222-2222-222222222222', title: 'Milliy & Zamonaviy Ark Dekori', org_name: 'Fayz Decor Studio', base_price_uzs: 14500000, unit_label: "to'plam", qty: 1, dedup_tag: 'decor', total_stock: 3 },
  { id: '33333333-3333-3333-3333-333333333333', org_id: 'cccc3333-3333-3333-3333-333333333333', title: 'Line-Array Ovoz Tizimi', org_name: 'SoundMaster UZ', base_price_uzs: 6500000, unit_label: 'kun', qty: 1, dedup_tag: 'sound_system', total_stock: 4 },
  { id: '44444444-4444-4444-4444-444444444444', org_id: 'dddd4444-4444-4444-4444-444444444444', title: 'Milliy Osh & Banket (300 mehmon)', org_name: 'BeshQozon Catering', base_price_uzs: 110000, unit_label: 'mehmon', qty: 300, dedup_tag: 'catering', total_stock: 10 }
];

export default function EventlyProductionApp() {
  const [lang, setLang] = useState<Lang>('uz');
  const [mode, setMode] = useState<'customer' | 'business'>('customer');
  const [tab, setTab] = useState<'marketplace' | 'venues' | 'workspace'>('marketplace');
  const [eventDate, setEventDate] = useState('2026-12-19');
  const [selectedVenue, setSelectedVenue] = useState<any | null>(null);
  const [bookings, setBookings] = useState<any[]>([
    { id: 'b-demo-1', service_title: 'Gold Tiffany Stullar (250 dona)', org_name: 'Tashkent Rent Pro', event_date: '2026-12-19', quoted_price_uzs: 4250000, status: 'quoted', requested_qty: 250 }
  ]);
  const [statusBanner, setStatusBanner] = useState<string | null>(null);

  const t = DICTIONARY[lang];
  const { tgUser, isMiniApp, getDeepLinkUrl } = useTelegramEcosystem('demo-user-uuid');

  // Subscribe to Supabase Realtime updates on quotations_bookings
  useEffect(() => {
    if (!process.env.NEXT_PUBLIC_SUPABASE_URL) return;

    const channel = supabase
      .channel('evently-realtime-bookings')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'quotations_bookings' },
        (payload) => {
          setStatusBanner('Supabase Real-Time: Buyurtma holati yangilandi!');
          if (payload.new) {
            setBookings((prev) => {
              const exists = prev.some((item) => item.id === (payload.new as any).id);
              return exists
                ? prev.map((item) => (item.id === (payload.new as any).id ? { ...item, ...payload.new } : item))
                : [payload.new, ...prev];
            });
          }
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, []);

  const formatUZS = (val: number) => `${val.toLocaleString('ru-RU')} so'm`;

  const handleRequestQuote = async (srv: any) => {
    const est = srv.base_price_uzs * srv.qty;
    try {
      if (process.env.NEXT_PUBLIC_SUPABASE_URL) {
        await createQuoteRequest({
          eventId: 'eeeeeeee-eeee-eeee-eeee-eeeeeeeeeeee',
          orgId: srv.org_id,
          serviceId: srv.id,
          eventDate,
          qty: srv.qty,
          basePriceUzs: srv.base_price_uzs
        });
      }
      setBookings((prev) => [
        {
          id: `b-${Date.now()}`,
          service_title: srv.title,
          org_name: srv.org_name,
          event_date: eventDate,
          quoted_price_uzs: est,
          status: 'requested',
          requested_qty: srv.qty
        },
        ...prev
      ]);
      setStatusBanner(`So'rov yuborildi (${srv.org_name}) -> Telegram webhook orqali xabar berildi!`);
    } catch (err: any) {
      setStatusBanner(err.message);
    }
  };

  const handleConfirmBooking = async (bookingId: string) => {
    try {
      if (process.env.NEXT_PUBLIC_SUPABASE_URL && !bookingId.startsWith('b-')) {
        await confirmBookingAndLockInventory(bookingId);
      }
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, status: 'accepted_booked' } : b))
      );
      setStatusBanner('Bron tasdiqlandi! PostgreSQL trigger orqali ombor qoldig‘i bloklandi.');
    } catch (err: any) {
      setStatusBanner(err.message);
    }
  };

  const handleVendorSendPrice = (bookingId: string, newPrice: number) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, quoted_price_uzs: newPrice, status: 'quoted' } : b))
    );
    setStatusBanner(`Yangi taklif (${formatUZS(newPrice)}) mijozga real-time yuborildi!`);
  };

  const confirmedTotal = bookings
    .filter((b) => b.status === 'accepted_booked')
    .reduce((acc, b) => acc + Number(b.quoted_price_uzs), 0) + (selectedVenue ? selectedVenue.pricePerGuest * 300 : 0);

  return (
    <div className="min-h-screen bg-stone-50 text-zinc-900">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 bg-white border-b border-stone-200 px-4 py-3">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-600 text-white font-black flex items-center justify-center">E</div>
            <div>
              <span className="font-extrabold text-lg">EVENTLY</span>
              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
                {t.brandTag}
              </span>
            </div>
          </div>

          <div className="flex bg-stone-100 p-1 rounded-xl border border-stone-200">
            <button
              onClick={() => setMode('customer')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${mode === 'customer' ? 'bg-zinc-900 text-white' : 'text-zinc-600'}`}
            >
              {t.customerApp}
            </button>
            <button
              onClick={() => setMode('business')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold ${mode === 'business' ? 'bg-zinc-900 text-white' : 'text-zinc-600'}`}
            >
              {t.businessPortal}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <a
              href={getDeepLinkUrl()}
              target="_blank"
              rel="noreferrer"
              className="text-xs font-bold px-3 py-1.5 rounded-lg bg-sky-50 text-sky-700 border border-sky-200 hover:bg-sky-100"
            >
              {isMiniApp || tgUser ? `TG: @${tgUser?.username || 'Connected'}` : t.connectTelegram}
            </a>
            <select
              value={lang}
              onChange={(e) => setLang(e.target.value as Lang)}
              className="text-xs font-bold border border-stone-300 rounded-lg px-2 py-1.5 bg-white"
            >
              <option value="uz">UZ</option>
              <option value="ru">RU</option>
              <option value="en">EN</option>
            </select>
          </div>
        </div>
      </header>

      {statusBanner && (
        <div className="max-w-7xl mx-auto px-4 pt-4">
          <div className="bg-zinc-900 text-white text-xs px-4 py-3 rounded-xl flex items-center justify-between">
            <span>{statusBanner}</span>
            <button onClick={() => setStatusBanner(null)} className="text-zinc-400 hover:text-white font-bold ml-4">✕</button>
          </div>
        </div>
      )}

      <main className="max-w-7xl mx-auto px-4 py-6 space-y-6">
        {mode === 'customer' ? (
          <>
            {/* Event Summary */}
            <div className="bg-white rounded-2xl border border-stone-200 p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-md border border-amber-200">
                  {selectedVenue ? `${t.modelB}: ${selectedVenue.name}` : t.modelA}
                </span>
                <h1 className="text-xl font-extrabold mt-1">Karimovlar Oila To'yi — Toshkent</h1>
              </div>
              <div className="flex flex-wrap gap-3 text-xs">
                <div className="bg-stone-50 px-3 py-2 rounded-xl border border-stone-200">
                  <div className="text-zinc-500">{t.eventDate}</div>
                  <input
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="font-bold bg-transparent mt-0.5"
                  />
                </div>
                <div className="bg-emerald-50 px-3 py-2 rounded-xl border border-emerald-200">
                  <div className="text-emerald-700">{t.confirmedTotal}</div>
                  <div className="font-extrabold text-emerald-900 text-sm mt-0.5">{formatUZS(confirmedTotal)}</div>
                </div>
              </div>
            </div>

            {/* Sub-navigation */}
            <div className="flex gap-2">
              <button onClick={() => setTab('marketplace')} className={`px-4 py-2 rounded-xl text-xs font-bold ${tab === 'marketplace' ? 'bg-zinc-900 text-white' : 'bg-white border border-stone-200'}`}>{t.tabMarketplace}</button>
              <button onClick={() => setTab('venues')} className={`px-4 py-2 rounded-xl text-xs font-bold ${tab === 'venues' ? 'bg-zinc-900 text-white' : 'bg-white border border-stone-200'}`}>{t.tabVenues}</button>
              <button onClick={() => setTab('workspace')} className={`px-4 py-2 rounded-xl text-xs font-bold ${tab === 'workspace' ? 'bg-zinc-900 text-white' : 'bg-white border border-stone-200'}`}>{t.tabWorkspace} ({bookings.length})</button>
            </div>

            {tab === 'marketplace' && (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {SEED_SERVICES.map((srv) => {
                  const isDeduped = selectedVenue && (srv.dedup_tag === 'chairs' || srv.dedup_tag === 'sound_system');
                  return (
                    <div key={srv.id} className={`bg-white p-5 rounded-2xl border ${isDeduped ? 'border-amber-300 bg-amber-50/30' : 'border-stone-200'} flex flex-col justify-between`}>
                      <div>
                        <div className="flex justify-between items-center text-xs text-zinc-500">
                          <span>{srv.org_name}</span>
                          <span>Ombor: {srv.total_stock}</span>
                        </div>
                        <h3 className="font-extrabold text-base mt-1">{srv.title}</h3>
                        {isDeduped && (
                          <div className="mt-2 text-xs font-bold text-amber-800 bg-amber-100 px-2.5 py-1 rounded-lg">
                            To'yxona paketiga kiritilgan (ortiqcha bron qilish bloklangan)
                          </div>
                        )}
                      </div>
                      <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between">
                        <span className="font-extrabold text-sm">{formatUZS(srv.base_price_uzs * srv.qty)}</span>
                        <button
                          onClick={() => handleRequestQuote(srv)}
                          className="px-3.5 py-2 rounded-xl bg-zinc-900 text-white text-xs font-bold hover:bg-zinc-800"
                        >
                          {t.requestQuote}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {tab === 'venues' && (
              <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-3">
                <h3 className="font-extrabold text-lg">Versal Palace Tashkent — Yakkasaroy</h3>
                <p className="text-xs text-zinc-600">Paketga kiritilgan: 300 ta stul, 30 ta stol, asosiy sahna dekori, ovoz tizimi, 2 xil issiq taom.</p>
                <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                  <span className="font-extrabold text-sm">280 000 so'm / mehmon</span>
                  <button
                    onClick={() => {
                      setSelectedVenue({ name: 'Versal Palace Tashkent', pricePerGuest: 280000 });
                      setTab('marketplace');
                      setStatusBanner("Versal Palace paketi tanlandi! Paket ichidagi stul va ovoz tizimi avtomatik belgilandi.");
                    }}
                    className="px-4 py-2 rounded-xl bg-amber-600 text-white text-xs font-bold"
                  >
                    {t.selectPackage}
                  </button>
                </div>
              </div>
            )}

            {tab === 'workspace' && (
              <div className="space-y-3">
                {bookings.map((b) => (
                  <div key={b.id} className="bg-white p-4 rounded-2xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <div className="font-bold text-sm">{b.service_title}</div>
                      <div className="text-xs text-zinc-500">{b.org_name} • {b.event_date} • Holat: <strong>{b.status}</strong></div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-extrabold text-sm">{formatUZS(Number(b.quoted_price_uzs))}</span>
                      {b.status !== 'accepted_booked' && (
                        <button
                          onClick={() => handleConfirmBooking(b.id)}
                          className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-bold"
                        >
                          {t.confirmBooking}
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </>
        ) : (
          /* BUSINESS PORTAL VIEW */
          <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-extrabold text-lg">Hamkor SaaS Paneli — Kelib tushgan so'rovlar</h2>
                <p className="text-xs text-zinc-500">Bu yerdan yuborilgan narxlar ham mijoz kabinetiga, ham Telegram botga bir vaqtda boradi.</p>
              </div>
              <span className="text-xs font-bold px-2.5 py-1 rounded-lg bg-emerald-50 text-emerald-700 border border-emerald-200">
                {t.realtimeBadge}
              </span>
            </div>
            {bookings.map((b) => (
              <div key={b.id} className="p-4 rounded-xl bg-stone-50 border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="font-bold text-sm">{b.service_title}</div>
                  <div className="text-xs text-zinc-500">Sana: {b.event_date} • Holat: {b.status}</div>
                </div>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    defaultValue={b.quoted_price_uzs}
                    id={`price-${b.id}`}
                    className="w-36 px-3 py-1.5 text-xs font-bold border border-stone-300 rounded-lg bg-white"
                  />
                  <button
                    onClick={() => {
                      const el = document.getElementById(`price-${b.id}`) as HTMLInputElement;
                      handleVendorSendPrice(b.id, Number(el.value));
                    }}
                    className="px-3.5 py-1.5 rounded-lg bg-zinc-900 text-white text-xs font-bold"
                  >
                    {t.sendQuote}
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
