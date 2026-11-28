export default function VendorFinancePage() {
  return (
    <div className="max-w-5xl mx-auto px-4 py-6 space-y-6">
      <h1 className="text-xl font-extrabold">Moliya, 30% Depozitlar va Tariflar</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-white p-5 rounded-2xl border border-stone-200">
          <div className="text-xs text-zinc-500">Tasdiqlangan Shartnomalar</div>
          <div className="text-xl font-extrabold mt-1">48 500 000 so'm</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-stone-200">
          <div className="text-xs text-zinc-500">Payme/Click Orqali Olingan Depozit (30%)</div>
          <div className="text-xl font-extrabold text-emerald-700 mt-1">14 550 000 so'm</div>
        </div>
        <div className="bg-white p-5 rounded-2xl border border-stone-200">
          <div className="text-xs text-zinc-500">Qoldiq To'lovlar</div>
          <div className="text-xl font-extrabold text-amber-600 mt-1">33 950 000 so'm</div>
        </div>
      </div>
    </div>
  );
}
