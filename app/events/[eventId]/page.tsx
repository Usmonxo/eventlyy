'use client';

import React, { useState } from 'react';
import QuoteComparisonDrawer from '@/components/QuoteComparisonDrawer';
import InAppChatPanel from '@/components/InAppChatPanel';

export default function EventCommandCenterPage({ params }: { params: Promise<{ eventId: string }> }) {
  const resolvedParams = React.use(params);
  const [newDate, setNewDate] = useState('2026-12-20');
  const [conflictReport, setConflictReport] = useState<any | null>(null);
  const [collaboratorPhone, setCollaboratorPhone] = useState('');
  const [collaborators, setCollaborators] = useState([
    "+998 90 111-22-33 (Tashkilotchi)",
    "+998 93 555-66-77 (Oila a'zosi)"
  ]);

  const checkDateChange = async (targetDate: string) => {
    setNewDate(targetDate);
    const res = await fetch('/api/events/date-change', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ eventId: resolvedParams.eventId, newDate: targetDate })
    });
    if (res.ok) {
      const data = await res.json();
      setConflictReport(data);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-6 space-y-6">
      <div className="bg-white p-5 rounded-2xl border border-stone-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold text-amber-700 bg-amber-50 px-2.5 py-0.5 rounded-md">Tadbir ID: {resolvedParams.eventId}</span>
          <h1 className="text-xl font-extrabold mt-1">Markaziy Tadbir Boshqaruvi &amp; Byudjet</h1>
        </div>
        <div className="flex items-center gap-3">
          <label className="text-xs font-bold text-zinc-600">Sanani o&apos;zgartirish:</label>
          <input
            type="date"
            value={newDate}
            onChange={(e) => checkDateChange(e.target.value)}
            className="px-3 py-1.5 rounded-xl border border-stone-300 text-xs font-bold"
          />
        </div>
      </div>

      {conflictReport && !conflictReport.canAutoMove && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-xs text-rose-900">
          <strong>Sana ziddiyati aniqlandi!</strong> {conflictReport.conflicts.length} ta tasdiqlangan ta&apos;minotchida yangi sanada zaxira yetarli emas.
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <QuoteComparisonDrawer />
          <InAppChatPanel recipientName="Tashkent Rent Pro & Versal Palace" />
        </div>

        <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-4 h-fit">
          <h2 className="font-extrabold text-base">Oila &amp; Koordinatorlarni Taklif Qilish</h2>
          <p className="text-xs text-zinc-500">Byudjet va takliflarni birgalikda ko&apos;rish uchun yaqinlaringizni qo&apos;shing.</p>
          <div className="space-y-1.5 text-xs">
            {collaborators.map((c, idx) => (
              <div key={idx} className="p-2.5 rounded-xl bg-stone-50 border border-stone-200 font-semibold">{c}</div>
            ))}
          </div>
          <div className="flex gap-2">
            <input
              value={collaboratorPhone}
              onChange={(e) => setCollaboratorPhone(e.target.value)}
              placeholder="+998 90 ..."
              className="flex-1 px-3 py-2 text-xs border border-stone-300 rounded-xl"
            />
            <button
              onClick={() => {
                if (collaboratorPhone) {
                  setCollaborators([...collaborators, `${collaboratorPhone} (Ko'rish huquqi)`]);
                  setCollaboratorPhone('');
                }
              }}
              className="px-3 py-2 rounded-xl bg-zinc-900 text-white text-xs font-bold"
            >
              Qo&apos;shish
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}