'use client';

import React from 'react';
import { useRouter } from 'next/navigation';

export default function OnboardingRolePage() {
  const router = useRouter();

  const chooseRole = (role: 'customer' | 'vendor_owner') => {
    document.cookie = `evently-role=${role}; path=/`;
    router.push(role === 'customer' ? '/events/new' : '/dashboard');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-stone-50">
      <div className="max-w-2xl w-full space-y-6">
        <div className="text-center">
          <h1 className="text-2xl font-extrabold text-zinc-900">EVENTLY ekotizimidagi maqsadingizni tanlang</h1>
          <p className="text-sm text-zinc-500 mt-1">Istalgan vaqtda hisobingiz turini o'zgartirishingiz mumkin</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <button
            onClick={() => chooseRole('customer')}
            className="text-left p-6 bg-white rounded-3xl border-2 border-stone-200 hover:border-amber-500 transition space-y-2"
          >
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-amber-50 text-amber-800">Mijoz / Oila</span>
            <h2 className="text-lg font-extrabold text-zinc-900">Tadbir tashkil qilmoqchiman</h2>
            <p className="text-xs text-zinc-600 leading-relaxed">
              To'y, marosim yoki tug'ilgan kun uchun to'yxona topish, hovli tadbiriga stul-stol, dekor va keytering yig'ish.
            </p>
          </button>

          <button
            onClick={() => chooseRole('vendor_owner')}
            className="text-left p-6 bg-white rounded-3xl border-2 border-stone-200 hover:border-emerald-600 transition space-y-2"
          >
            <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-800">Biznes / YaTT</span>
            <h2 className="text-lg font-extrabold text-zinc-900">Xizmat yoki To'yxona egasiman</h2>
            <p className="text-xs text-zinc-600 leading-relaxed">
              To'yxona zallari, jihozlar ijarasi (ombor), dekoratsiya, keytering yoki foto-video buyurtmalarini boshqarish.
            </p>
          </button>
        </div>
      </div>
    </div>
  );
}
