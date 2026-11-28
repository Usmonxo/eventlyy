'use client';

import React, { useState } from 'react';

export default function InAppChatPanel({ recipientName }: { recipientName: string }) {
  const [messages, setMessages] = useState([
    { sender: 'vendor', text: 'Assalomu alaykum! 250 ta Gold Tiffany stul 20-dekabr sanasiga tayyor. Yetkazib berish Toshkent bo''ylab bepul.' }
  ]);
  const [draft, setDraft] = useState('');

  const sendMsg = (e: React.FormEvent) => {
    e.preventDefault();
    if (!draft.trim()) return;
    setMessages([...messages, { sender: 'customer', text: draft }]);
    setDraft('');
  };

  return (
    <div className="bg-white p-5 rounded-2xl border border-stone-200 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-extrabold text-sm">Muloqot: {recipientName}</h3>
        <span className="text-[11px] font-bold text-sky-700 bg-sky-50 px-2 py-0.5 rounded-md">Telegram bilan sinxronlangan</span>
      </div>
      <div className="space-y-2 max-h-48 overflow-y-auto p-3 bg-stone-50 rounded-xl text-xs">
        {messages.map((m, i) => (
          <div key={i} className={`p-2.5 rounded-xl max-w-[80%] ${m.sender === 'customer' ? 'ml-auto bg-zinc-900 text-white' : 'bg-white border border-stone-200'}`}>
            {m.text}
          </div>
        ))}
      </div>
      <form onSubmit={sendMsg} className="flex gap-2">
        <input value={draft} onChange={(e) => setDraft(e.target.value)} placeholder="Xabar yozing (Telegramga ham boradi)..." className="flex-1 px-3 py-2 text-xs border border-stone-300 rounded-xl" />
        <button type="submit" className="px-4 py-2 rounded-xl bg-zinc-900 text-white text-xs font-bold">Yuborish</button>
      </form>
    </div>
  );
}
