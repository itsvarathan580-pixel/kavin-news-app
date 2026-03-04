import { useState } from 'react';
import { sampleArticles } from '@/data/sampleData';
import NewsCard from '@/components/NewsCard';
import BottomNav from '@/components/BottomNav';
import { Search as SearchIcon } from 'lucide-react';

const SearchPage = () => {
  const [query, setQuery] = useState('');
  const results = query.trim()
    ? sampleArticles.filter(a =>
        a.title.includes(query) || a.description.includes(query)
      )
    : [];

  return (
    <>
      <div className="min-h-screen bg-background pb-20">
        <header className="bg-primary px-4 py-3">
          <h1 className="font-tamil-serif text-lg font-bold text-primary-foreground">தேடல்</h1>
        </header>

        <div className="px-4 mt-4">
          <div className="relative">
            <SearchIcon size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="தலைப்பு மூலம் தேடுங்கள்..."
              className="w-full pl-10 pr-4 py-3 rounded-xl bg-card border border-border text-foreground text-sm font-tamil-sans focus:outline-none focus:ring-2 focus:ring-primary/30"
            />
          </div>
        </div>

        <div className="px-4 mt-4 space-y-3">
          {query.trim() && results.length === 0 && (
            <p className="text-center text-muted-foreground py-20 text-sm">
              "{query}" - முடிவுகள் இல்லை
            </p>
          )}
          {results.map((article, i) => (
            <NewsCard key={article.id} article={article} index={i} compact />
          ))}
        </div>
      </div>
      <BottomNav />
    </>
  );
};

export default SearchPage;
