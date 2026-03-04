import { Category, categoryLabels, categoryIcons } from '@/data/sampleData';
import { useNavigate } from 'react-router-dom';

const categories: Category[] = ['news', 'kavithai', 'sirukathai', 'katturai', 'cinema', 'kathaigal', 'noolgal'];

const CategoryButtons = () => {
  const navigate = useNavigate();

  return (
    <div className="px-4 mt-6">
      <h2 className="font-tamil-serif text-lg font-bold text-foreground mb-3">பிரிவுகள்</h2>
      <div className="grid grid-cols-3 gap-2">
        {categories.map(cat => (
          <button
            key={cat}
            onClick={() => navigate(`/category/${cat}`)}
            className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-card border border-border hover:border-primary/30 hover:shadow-md transition-all"
          >
            <span className="text-2xl">{categoryIcons[cat]}</span>
            <span className="text-xs font-medium text-foreground">{categoryLabels[cat]}</span>
          </button>
        ))}
      </div>
    </div>
  );
};

export default CategoryButtons;
