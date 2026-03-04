import { useState, useEffect } from 'react';

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOnline;
}

const OFFLINE_KEY = 'kavin-offline-articles';

export function saveForOffline(articleId: string, data: any) {
  try {
    const existing = JSON.parse(localStorage.getItem(OFFLINE_KEY) || '{}');
    existing[articleId] = { ...data, savedAt: Date.now() };
    localStorage.setItem(OFFLINE_KEY, JSON.stringify(existing));
  } catch {}
}

export function removeOffline(articleId: string) {
  try {
    const existing = JSON.parse(localStorage.getItem(OFFLINE_KEY) || '{}');
    delete existing[articleId];
    localStorage.setItem(OFFLINE_KEY, JSON.stringify(existing));
  } catch {}
}

export function getOfflineArticle(articleId: string) {
  try {
    const existing = JSON.parse(localStorage.getItem(OFFLINE_KEY) || '{}');
    return existing[articleId] || null;
  } catch { return null; }
}

export function getOfflineArticleIds(): string[] {
  try {
    return Object.keys(JSON.parse(localStorage.getItem(OFFLINE_KEY) || '{}'));
  } catch { return []; }
}
