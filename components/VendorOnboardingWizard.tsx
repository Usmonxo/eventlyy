'use client';

import React, { useState } from 'react';
import { supabase } from '@/lib/eventlyApi';

export default function VendorOnboardingWizard({ userId }: { userId: string }) {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('equipment_rental');
  const [legalStatus, setLegalStatus] = useState('yatt_self_employed');
  const [stir, setStir] = useState('');
  const [region, setRegion] = useState('Toshkent shahri');
  const [district, setDistrict] = useState('Yakkasaroy tumani');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<string | null>(null);

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    const slug = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now().toString().slice(-4)}`;

    const { data, error } = await supabase
      .from('organizations')
      .insert({
        owner_id: userId,
        name,
        slug,
        category,
        legal_status: legalStatus,
        inn_stir: stir || null,
        region,
        district,
        subscription_tier: legalStatus === 'yatt_self_employed' ? 'freemium_yatt' : 'pro_business',
      })
      .select()
      .single();

    setLoading(false);
    if (error) {
      setMessage(`Xatolik: ${error.message}`);
    } else {
      setMessage(`Muvaffaqiyatli ro'yxatdan o'tdingiz! Tashkilot ID: ${data.id}`);
    }
  };

  return (
    <form onSubmit={handleRegister} className="max-w-xl bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
      <div>
        <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-md">
          Hamkor Ro'yxatdan O'tish (O'zbekiston)
        </span>
        <h2 className="text-lg font-extrabold text-zinc-900 mt-1">Biznes yoki O'zini o'zi band qilgan (YaTT) profil</h2>
      </div>

      <div>
        <label className="block text-xs font-bold text-zinc-700 mb-1">Xizmat yoki Kompaniya nomi</label>
        <input
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Masalan: Sergeli Rent Chairs yoki Versal Palace"
          className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div>
          <label className="block text-xs font-bold text-zinc-700 mb-1">Faoliyat turi</label>
          <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl bg-white">
            <option value="toyxona">To'yxona / Banket zali</option>
            <option value="equipment_rental">Jihozlar ijarasi (Stul, stol, tent)</option>
            <option value="decoration">Dekoratsiya studiyasi</option>
            <option value="catering">Keytering / Milliy osh</option>
            <option value="media_photo_video">Foto va Video</option>
            <option value="entertainment_dj">Boshlovchi / DJ / Musiqa</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-zinc-700 mb-1">Huquqiy maqom (Soliq)</label>
          <select value={legalStatus} onChange={(e) => setLegalStatus(e.target.value)} className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl bg-white">
            <option value="yatt_self_employed">O'zini o'zi band qilgan (0 so'm oylik)</option>
            <option value="ip_individual_entrepreneur">YaTT (Yakka tartibdagi tadbirkor)</option>
            <option value="ooo_llc">MChJ / Korxona</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <div>
          <label className="block text-xs font-bold text-zinc-700 mb-1">STIR / INN (ixtiyoriy)</label>
          <input value={stir} onChange={(e) => setStir(e.target.value)} placeholder="309123456" className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl" />
        </div>
        <div>
          <label className="block text-xs font-bold text-zinc-700 mb-1">Hudud</label>
          <input value={region} onChange={(e) => setRegion(e.target.value)} className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl" />
        </div>
        <div>
          <label className="block text-xs font-bold text-zinc-700 mb-1">Tuman</label>
          <input value={district} onChange={(e) => setDistrict(e.target.value)} className="w-full px-3 py-2 text-sm border border-stone-300 rounded-xl" />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-2.5 rounded-xl bg-zinc-900 hover:bg-zinc-800 text-white text-sm font-bold"
      >
        {loading ? 'Saqlanmoqda...' : 'Profilni yaratish va Telegramni ulash'}
      </button>

      {message && <div className="text-xs font-bold text-emerald-700 bg-emerald-50 p-3 rounded-xl">{message}</div>}
    </form>
  );
}
