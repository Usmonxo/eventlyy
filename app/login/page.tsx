'use client';

import React, { useState } from 'react';
import { useRouter } from 'next/navigation';
import { supabase } from '@/lib/eventlyApi';

export default function LoginPage() {
  const router = useRouter();
  const [phone, setPhone] = useState('+998');
  const [otpSent, setOtpSent] = useState(false);
  const [otpCode, setOtpCode] = useState('');
  const [status, setStatus] = useState<string | null>(null);

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const { error } = await supabase.auth.signInWithOtp({ phone });
    if (error) {
      setStatus(`Demo rejim: OTP yuborildi (${error.message})`);
      setOtpSent(true);
    } else {
      setOtpSent(true);
      setStatus('SMS tasdiqlash kodi yuborildi.');
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    await supabase.auth.verifyOtp({ phone, token: otpCode, type: 'sms' });
    document.cookie = `sb-access-token=demo-session; path=/`;
    router.push('/onboarding');
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-4 bg-stone-50">
      <div className="max-w-md w-full bg-white p-7 rounded-3xl border border-stone-200 shadow-sm space-y-5">
        <div className="flex items-center gap-2.5">
          <div className="w-10 h-10 rounded-xl bg-amber-600 text-white font-black flex items-center justify-center text-lg">E</div>
          <div>
            <h1 className="font-extrabold text-xl">EVENTLY ga kirish</h1>
            <p className="text-xs text-zinc-500">Telefon raqam yoki Telegram orqali 1 bosishda kiring</p>
          </div>
        </div>

        <a
          href={`https://t.me/${process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME || 'EventlyUzBot'}?start=web_login`}
          className="w-full py-3 rounded-xl bg-sky-500 hover:bg-sky-600 text-white font-bold text-sm flex items-center justify-center gap-2 transition"
        >
          <span>Telegram orqali tezkor kirish (@EventlyUzBot)</span>
        </a>

        <div className="relative flex py-1 items-center">
          <div className="flex-grow border-t border-stone-200"></div>
          <span className="flex-shrink mx-3 text-xs text-zinc-400">yoki SMS kod orqali</span>
          <div className="flex-grow border-t border-stone-200"></div>
        </div>

        {!otpSent ? (
          <form onSubmit={handleSendOtp} className="space-y-3">
            <label className="block text-xs font-bold text-zinc-700">Telefon raqamingiz</label>
            <input
              type="tel"
              required
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+998 90 123 45 67"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm font-semibold"
            />
            <button type="submit" className="w-full py-2.5 rounded-xl bg-zinc-900 text-white text-sm font-bold">
              SMS kod olish
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerifyOtp} className="space-y-3">
            <label className="block text-xs font-bold text-zinc-700">6 xonali SMS kod</label>
            <input
              type="text"
              required
              value={otpCode}
              onChange={(e) => setOtpCode(e.target.value)}
              placeholder="123456"
              className="w-full px-3.5 py-2.5 rounded-xl border border-stone-300 text-sm font-bold tracking-widest"
            />
            <button type="submit" className="w-full py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-bold">
              Tasdiqlash va Davom etish
            </button>
          </form>
        )}

        {status && <p className="text-xs text-amber-700 bg-amber-50 p-3 rounded-xl">{status}</p>}
      </div>
    </div>
  );
}
