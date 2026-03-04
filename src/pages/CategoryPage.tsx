import { useParams, useNavigate } from 'react-router-dom';
import { sampleArticles, categoryLabels, Category } from '@/data/sampleData';
import NewsCard from '@/components/NewsCard';
import BottomNav from '@/components/BottomNav';
import { ArrowLeft } from 'lucide-react';

const CategoryPage = () => {
  const { category } = useParams<{ category: string }>();
  const navigate = useNavigate();
  const articles = sampleArticles.filter(a => a.category === category);
  const label = categoryLabels[category as Category] || category;

  return (
    <>
      <div className="min-h-screen bg-background pb-20">
        <header className="bg-primary px-4 py-3 flex items-center gap-3">
          <button onClick={() => navigate(-1)} className="text-primary-foreground">
            <ArrowLeft size={20} />
          </button>
          <h1 className="font-tamil-serif text-lg font-bold text-primary-foreground">{label}</h1>
        </header>

        <div className="px-4 mt-4 space-y-3">
          {articles.length === 0 ? (
            <p className="text-center text-muted-foreground py-20">இந்த பிரிவில் செய்திகள் இல்லை</p>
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

export default CategoryPage;
