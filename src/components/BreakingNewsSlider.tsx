import { motion, AnimatePresence } from 'framer-motion';
import { sampleArticles } from '@/data/sampleData';
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

const BreakingNewsSlider = () => {
  const navigate = useNavigate();
  const breakingNews = sampleArticles.filter(a => a.isBreaking);
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % breakingNews.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [breakingNews.length]);

  if (breakingNews.length === 0) return null;
  const article = breakingNews[current];

  return (
    <div className="relative overflow-hidden rounded-xl mx-4 mt-4">
      <AnimatePresence mode="wait">
        <motion.div
          key={article.id}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -50 }}
          transition={{ duration: 0.4 }}
          onClick={() => navigate(`/article/${article.id}`)}
          className="relative cursor-pointer"
        >
          <img
            src={article.image}
            alt={article.title}
            className="w-full h-48 object-cover rounded-xl"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 to-transparent rounded-xl" />
          <div className="absolute bottom-0 left-0 right-0 p-4">
            <span className="inline-block bg-primary text-primary-foreground text-[10px] font-bold px-2 py-0.5 rounded mb-2">
              ⚡ முக்கிய செய்தி
            </span>
            <h3 className="text-primary-foreground font-tamil-serif text-sm font-bold leading-snug">
              {article.title}
            </h3>
          </div>
        </motion.div>
      </AnimatePresence>
      <div className="absolute top-3 right-3 flex gap-1">
        {breakingNews.map((_, i) => (
          <div
            key={i}
            className={`w-1.5 h-1.5 rounded-full transition-colors ${
              i === current ? 'bg-accent' : 'bg-primary-foreground/50'
            }`}
          />
        ))}
      </div>
    </div>
  );
};

export default BreakingNewsSlider;
