import Link from 'next/link';

export default function VendorDashboardHub() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
      <div>
        <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-md">Multi-Tenant Vendor SaaS</span>
        <h1 className="text-2xl font-extrabold mt-1">Hamkor Boshqaruv Markazi</h1>
        <p className="text-xs text-zinc-500">Biznes yo'nalishingizga mos boshqaruv panelini tanlang</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <Link href="/dashboard/rental" className="p-6 bg-white rounded-2xl border border-stone-200 hover:border-zinc-900 transition space-y-2">
          <h2 className="font-extrabold text-base">Jihozlar Ijarasi (Ombor & Logistika)</h2>
          <p className="text-xs text-zinc-600">Stul, stol, tent zaxiralari, sanalar kesishuvini bloklash va haydovchilar jadvali.</p>
        </Link>

        <Link href="/dashboard/toyxona" className="p-6 bg-white rounded-2xl border border-stone-200 hover:border-zinc-900 transition space-y-2">
          <h2 className="font-extrabold text-base">To'yxona Boshqaruvi</h2>
          <p className="text-xs text-zinc-600">Zallar kalendari, menyu paketlari, tashrif (visit) so'rovlari va depozitlar.</p>
        </Link>

        <Link href="/dashboard/services" className="p-6 bg-white rounded-2xl border border-stone-200 hover:border-zinc-900 transition space-y-2">
          <h2 className="font-extrabold text-base">Dekor, Keytering & Mustaqil Xizmatlar</h2>
          <p className="text-xs text-zinc-600">Portfolio, smeta/taklif yuborish, jamoa taqsimoti va bajarilgan ishlar.</p>
        </Link>
      </div>

      <div className="flex gap-4 text-xs font-bold">
        <Link href="/dashboard/finance" className="px-4 py-2.5 rounded-xl bg-zinc-900 text-white">Moliya & Payme/Click Depozitlar</Link>
        <Link href="/dashboard/settings" className="px-4 py-2.5 rounded-xl bg-white border border-stone-300">Sozlamalar & Telegram Bot</Link>
      </div>
    </div>
  );
}
