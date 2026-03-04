import { useParams, useNavigate } from 'react-router-dom';
import { sampleArticles } from '@/data/sampleData';
import AdBlock from '@/components/AdBlock';
import { ArrowLeft, Share2, Bookmark, Download, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import { useBookmarks } from '@/hooks/useBookmarks';
import { saveForOffline, removeOffline, getOfflineArticleIds } from '@/hooks/useOffline';
import { useState } from 'react';
import { toast } from 'sonner';

const ArticleDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const article = sampleArticles.find(a => a.id === id);
  const { toggle, isBookmarked } = useBookmarks();
  const [savedOffline, setSavedOffline] = useState(() => id ? getOfflineArticleIds().includes(id) : false);

  if (!article) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background">
        <p className="text-muted-foreground">கட்டுரை கிடைக்கவில்லை</p>
      </div>
    );
  }

  const handleShare = async () => {
    if (navigator.share) {
      await navigator.share({ title: article.title, text: article.description });
    }
  };

  const handleBookmark = () => {
    toggle(article.id);
    toast(isBookmarked(article.id) ? 'புத்தகக்குறி நீக்கப்பட்டது' : 'புத்தகக்குறி சேர்க்கப்பட்டது');
  };

  const handleOfflineSave = () => {
    if (savedOffline) {
      removeOffline(article.id);
      setSavedOffline(false);
      toast('ஆஃப்லைன் சேமிப்பிலிருந்து நீக்கப்பட்டது');
    } else {
      saveForOffline(article.id, article);
      setSavedOffline(true);
      toast('ஆஃப்லைன் படிக்க சேமிக்கப்பட்டது');
    }
  };

  const paragraphs = article.content.split('\n\n');
  const bookmarked = isBookmarked(article.id);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-background"
    >
      {/* Header image */}
      <div className="relative">
        <img src={article.image} alt={article.title} className="w-full h-64 object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 to-transparent" />
        <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4">
          <button onClick={() => navigate(-1)} className="w-9 h-9 rounded-full bg-card/80 backdrop-blur flex items-center justify-center">
            <ArrowLeft size={18} className="text-card-foreground" />
          </button>
          <div className="flex gap-2">
            <button onClick={handleOfflineSave} className="w-9 h-9 rounded-full bg-card/80 backdrop-blur flex items-center justify-center">
              {savedOffline ? <CheckCircle size={16} className="text-primary" /> : <Download size={16} className="text-card-foreground" />}
            </button>
            <button onClick={handleBookmark} className="w-9 h-9 rounded-full bg-card/80 backdrop-blur flex items-center justify-center">
              <Bookmark size={16} className={bookmarked ? 'text-accent fill-accent' : 'text-card-foreground'} />
            </button>
            <button onClick={handleShare} className="w-9 h-9 rounded-full bg-card/80 backdrop-blur flex items-center justify-center">
              <Share2 size={16} className="text-card-foreground" />
            </button>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="px-5 py-5 -mt-8 relative bg-card rounded-t-3xl">
        <span className="text-xs text-accent font-bold">{article.date} • {article.author}</span>
        <h1 className="font-tamil-serif text-xl font-bold text-card-foreground mt-2 leading-relaxed">
          {article.title}
        </h1>
        <div className="w-12 h-0.5 bg-accent mt-3 mb-4 rounded-full" />

        {paragraphs.map((para, i) => (
          <div key={i}>
            <p className="text-sm text-card-foreground leading-relaxed mb-4 font-tamil-sans whitespace-pre-line">
              {para}
            </p>
            {i === Math.floor(paragraphs.length / 2) && <AdBlock type="inline" />}
          </div>
        ))}

        <AdBlock type="banner" className="mt-6" />
      </div>
    </motion.div>
  );
};

export default ArticleDetail;
