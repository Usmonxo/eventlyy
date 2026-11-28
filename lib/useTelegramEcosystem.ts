'use client';

import { useEffect, useState } from 'react';

export interface TelegramWebAppUser {
  id: number;
  first_name: string;
  last_name?: string;
  username?: string;
  language_code?: string;
}

/**
 * Detects if EVENTLY is opened inside Telegram Mini App (t.me/EventlyUzBot/app)
 * or standard mobile/desktop browser, and exposes 1-tap deep-link binding.
 */
export function useTelegramEcosystem(profileId?: string) {
  const [tgUser, setTgUser] = useState<TelegramWebAppUser | null>(null);
  const [isMiniApp, setIsMiniApp] = useState(false);

  useEffect(() => {
    const win = window as any;
    if (win?.Telegram?.WebApp) {
      const webapp = win.Telegram.WebApp;
      webapp.ready();
      webapp.expand();
      setIsMiniApp(true);
      if (webapp.initDataUnsafe?.user) {
        setTgUser(webapp.initDataUnsafe.user);
      }
    }
  }, []);

  const getDeepLinkUrl = () => {
    const botUsername = process.env.NEXT_PUBLIC_TELEGRAM_BOT_USERNAME || 'EventlyUzBot';
    return profileId
      ? `https://t.me/${botUsername}?start=${profileId}`
      : `https://t.me/${botUsername}`;
  };

  return { tgUser, isMiniApp, getDeepLinkUrl };
}
