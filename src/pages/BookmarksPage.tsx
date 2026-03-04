import { sampleArticles } from '@/data/sampleData';
import { useBookmarks } from '@/hooks/useBookmarks';
import NewsCard from '@/components/NewsCard';
import BottomNav from '@/components/BottomNav';
import { ArrowLeft, Bookmark } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const BookmarksPage = () => {
  const navigate = useNavigate();
  const { bookmarkedIds } = useBookmarks();
  const articles = sampleArticles.filter(a => bookmarkedIds.includes(a.id));

  return (
    <>
      <div className="min-h-screen bg-background pb-20">
        <header className="bg-primary px-4 py-3 flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="text-primary-foreground">
            <ArrowLeft size={20} />
          </button>
          <h1 className="font-tamil-serif text-lg font-bold text-primary-foreground">புத்தகக்குறிகள்</h1>
        </header>

        <div className="px-4 mt-4 space-y-3">
          {articles.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-20 text-muted-foreground">
              <Bookmark size={40} className="mb-3 opacity-30" />
              <p className="text-sm">புத்தகக்குறிகள் இல்லை</p>
              <p className="text-xs mt-1">கட்டுரைகளை புத்தகக்குறி செய்யுங்கள்</p>
            </div>
          ) : (
            articles.map((article, i) => (
              <NewsCard key={article.id} article={article} index={i} compact />
            ))
          )}
        </div>
      </div>
      <BottomNav />
    </>
  );
};

export default BookmarksPage;
