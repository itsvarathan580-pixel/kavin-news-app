import { motion } from 'framer-motion';
import { RefreshCw } from 'lucide-react';

interface PullToRefreshIndicatorProps {
  pullDistance: number;
  refreshing: boolean;
}

const PullToRefreshIndicator = ({ pullDistance, refreshing }: PullToRefreshIndicatorProps) => {
  if (pullDistance <= 0 && !refreshing) return null;

  const progress = Math.min(pullDistance / 80, 1);

  return (
    <div
      className="flex items-center justify-center overflow-hidden"
      style={{ height: pullDistance }}
    >
      <motion.div
        animate={refreshing ? { rotate: 360 } : { rotate: progress * 360 }}
        transition={refreshing ? { duration: 0.8, repeat: Infinity, ease: 'linear' } : { duration: 0 }}
        className="flex items-center justify-center"
      >
        <RefreshCw
          size={22}
          className={`transition-colors ${progress >= 1 || refreshing ? 'text-primary' : 'text-muted-foreground'}`}
        />
      </motion.div>
    </div>
  );
};

export default PullToRefreshIndicator;
