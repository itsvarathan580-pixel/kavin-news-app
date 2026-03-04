import { Ad, sampleAds } from '@/data/sampleData';

interface AdBlockProps {
  type?: 'banner' | 'inline';
  className?: string;
}

const AdBlock = ({ type = 'inline', className = '' }: AdBlockProps) => {
  const ads = sampleAds.filter(a => a.type === type);
  const ad = ads[Math.floor(Math.random() * ads.length)] || sampleAds[0];

  return (
    <div className={`ad-block my-4 ${type === 'banner' ? 'py-6' : 'py-3'} ${className}`}>
      <span className="ad-label">விளம்பரம்</span>
      <p className="text-muted-foreground text-sm mt-2">{ad.text}</p>
    </div>
  );
};

export default AdBlock;
