import { Article } from '@/data/sampleData';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

interface NewsCardProps {
  article: Article;
  index: number;
  compact?: boolean;
}

const NewsCard = ({ article, index, compact = false }: NewsCardProps) => {
  const navigate = useNavigate();

  if (compact) {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: index * 0.05 }}
        onClick={() => navigate(`/article/${article.id}`)}
        className="news-card flex gap-3 p-3 cursor-pointer"
      >
        <img src={article.image} alt={article.title} className="w-24 h-20 object-cover rounded-lg flex-shrink-0" />
        <div className="flex-1 min-w-0">
          <h3 className="font-tamil-serif text-sm font-bold text-card-foreground leading-snug line-clamp-2">{article.title}</h3>
          <p className="text-xs text-muted-foreground mt-1">{article.date} • {article.author}</p>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      onClick={() => navigate(`/article/${article.id}`)}
      className="news-card cursor-pointer"
    >
      <img src={article.image} alt={article.title} className="w-full h-44 object-cover" />
      <div className="p-4">
        <h3 className="font-tamil-serif text-base font-bold text-card-foreground leading-snug">{article.title}</h3>
        <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{article.description}</p>
        <p className="text-xs text-muted-foreground mt-2">{article.date} • {article.author}</p>
      </div>
    </motion.div>
  );
};

export default NewsCard;
