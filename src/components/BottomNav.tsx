import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Search, Bookmark, Film, Settings } from 'lucide-react';

const tabs = [
  { icon: Home, label: 'முகப்பு', path: '/home' },
  { icon: Bookmark, label: 'குறிகள்', path: '/bookmarks' },
  { icon: Film, label: 'சினிமா', path: '/category/cinema' },
  { icon: Search, label: 'தேடல்', path: '/search' },
  { icon: Settings, label: 'அமைப்பு', path: '/settings' },
];

const BottomNav = () => {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <nav className="bottom-nav">
      <div className="flex justify-around items-center py-2">
        {tabs.map(({ icon: Icon, label, path }) => {
          const isActive = location.pathname === path ||
            (path !== '/home' && location.pathname.startsWith(path));
          return (
            <button
              key={path}
              onClick={() => navigate(path)}
              className={`flex flex-col items-center gap-0.5 px-3 py-1 rounded-lg transition-colors ${
                isActive ? 'text-primary' : 'text-muted-foreground'
              }`}
            >
              <Icon size={20} strokeWidth={isActive ? 2.5 : 1.5} />
              <span className="text-[10px] font-medium">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

export default BottomNav;
