import { useState, useEffect } from 'react';
import BreakingNewsSlider from '@/components/BreakingNewsSlider';
import CategoryButtons from '@/components/CategoryButtons';
import NewsCard from '@/components/NewsCard';
import AdBlock from '@/components/AdBlock';
import BottomNav from '@/components/BottomNav';
import PageFlipReader from '@/components/PageFlipReader';
import PullToRefreshIndicator from '@/components/PullToRefreshIndicator';
import { sampleArticles } from '@/data/sampleData';
import { usePullToRefresh } from '@/hooks/usePullToRefresh';
import { useOnlineStatus } from '@/hooks/useOffline';
import { BookOpen, WifiOff, Flame, DownloadCloud, BellRing } from 'lucide-react';

const HomePage = () => {
  const [showReader, setShowReader] = useState(false);
  const [refreshKey, setRefreshKey] = useState(0);
  const [streak, setStreak] = useState(0);
  const [offlineMode, setOfflineMode] = useState(false);
  const [notificationsEnabled, setNotificationsEnabled] = useState(false);

  const isOnline = useOnlineStatus();
  const newsArticles = sampleArticles.filter(a => a.category === 'news');

  // Load streak from local storage
  useEffect(() => {
    const savedStreak = localStorage.getItem('dailyStreak') || '3'; // Mock 3 day streak
    setStreak(parseInt(savedStreak));

    // Notifications mock status
    const notifs = localStorage.getItem('notifications') === 'true';
    setNotificationsEnabled(notifs);
  }, []);

  const handleOfflineMode = () => {
    setOfflineMode(!offlineMode);
    if (!offlineMode) alert("All news items downloaded for offline reading!");
  };

  const toggleNotifications = () => {
    const newVal = !notificationsEnabled;
    setNotificationsEnabled(newVal);
    localStorage.setItem('notifications', newVal.toString());
    if (newVal) {
      alert("Push Notifications Enabled! You will receive breaking news alerts.");
    }
  };

  const { pullDistance, refreshing, onTouchStart, onTouchMove, onTouchEnd } = usePullToRefresh(
    async () => {
      await new Promise(r => setTimeout(r, 1000));
      setRefreshKey(k => k + 1);
    }
  );

  return (
    <>
      <div
        className="min-h-screen bg-background pb-20"
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {/* Header */}
        <header className="bg-primary px-4 py-3 sticky top-0 z-40 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-tamil-serif text-xl font-bold text-primary-foreground">கவின் மின்னிதழ்</h1>
              <p className="text-[10px] text-primary-foreground/80 font-medium">தமிழ் டிஜிட்டல் இதழ் | 🔥 {streak} Days</p>
            </div>
            <div className="flex items-center gap-3">
              <button onClick={toggleNotifications} className={`text-primary-foreground/90 ${notificationsEnabled ? 'opacity-100' : 'opacity-50'}`}>
                <BellRing size={20} />
              </button>
              <button onClick={handleOfflineMode} className={`text-primary-foreground/90 ${offlineMode ? 'text-green-300' : ''}`}>
                <DownloadCloud size={20} />
              </button>
            </div>
          </div>

          {/* Action Bar */}
          <div className="mt-3 flex items-center justify-between">
            {!isOnline ? (
              <span className="flex items-center gap-1 text-primary-foreground/90 text-xs bg-red-500/20 px-2 py-1 rounded-full">
                <WifiOff size={14} /> ஆஃப்லைன்
              </span>
            ) : (
              <span className="flex items-center gap-1 text-primary-foreground/90 text-[11px]">
                Daily Streak Active! Keep reading.
              </span>
            )}

            <button
              onClick={() => setShowReader(true)}
              className="flex items-center justify-center gap-1.5 bg-accent text-accent-foreground px-4 py-2 rounded-full text-xs font-bold shadow-md hover:scale-105 transition-transform"
            >
              <BookOpen size={14} />
              படிக்க
            </button>
          </div>
        </header>

        {/* Pull to refresh */}
        <PullToRefreshIndicator pullDistance={pullDistance} refreshing={refreshing} />

        {/* Breaking News */}
        <BreakingNewsSlider key={refreshKey} />

        {/* Section Title */}
        <div className="px-4 mt-6 flex items-center gap-2">
          <div className="w-1 h-5 bg-primary rounded-full" />
          <h2 className="font-tamil-serif text-lg font-bold text-foreground">சிறப்பு செய்திகள்</h2>
        </div>

        <div className="px-4 mt-3">
          <NewsCard article={sampleArticles[0]} index={0} />
        </div>

        <div className="px-4">
          <AdBlock type="banner" />
        </div>

        <CategoryButtons />

        <div className="px-4 mt-6">
          <div className="flex items-center gap-2 mb-3">
            <div className="w-1 h-5 bg-accent rounded-full" />
            <h2 className="font-tamil-serif text-lg font-bold text-foreground">சமீபத்திய செய்திகள்</h2>
          </div>
          <div className="space-y-3">
            {sampleArticles.slice(1, 6).map((article, i) => (
              <NewsCard key={article.id} article={article} index={i} compact />
            ))}
          </div>
        </div>

        <div className="px-4 mt-4 mb-6">
          <AdBlock type="inline" />
        </div>
      </div>

      <BottomNav />

      {showReader && (
        <PageFlipReader articles={newsArticles} onClose={() => setShowReader(false)} />
      )}
    </>
  );
};

export default HomePage;
