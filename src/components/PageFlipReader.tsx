import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, PanInfo } from 'framer-motion';
import { Article } from '@/data/sampleData';
import AdBlock from './AdBlock';
import { ChevronLeft, ChevronRight, Play, Volume2, VolumeX, Pause, Share2, Sparkles, Languages, Heart, ThumbsUp, Flame, MessageCircle, Download } from 'lucide-react';
import html2canvas from 'html2canvas';
import { TextToSpeech } from '@capacitor-community/text-to-speech';

interface PageFlipReaderProps {
  articles: Article[];
  onClose: () => void;
}

const PageFlipReader = ({ articles, onClose }: PageFlipReaderProps) => {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);

  // New Features States
  const [isAutoFlip, setIsAutoFlip] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isSummaryMode, setIsSummaryMode] = useState(false);
  const [translatedToEnglish, setTranslatedToEnglish] = useState(false);

  const [reactions, setReactions] = useState<{ [key: string]: string }>({});

  const articleRef = useRef<HTMLDivElement>(null);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  const paginate = (newDirection: number) => {
    const next = currentPage + newDirection;
    if (next >= 0 && next < articles.length) {
      setDirection(newDirection);
      setCurrentPage(next);
      // Reset modes on page change
      stopSpeech();
      setIsSummaryMode(false);
      setTranslatedToEnglish(false);
    } else if (next >= articles.length && isAutoFlip) {
      setIsAutoFlip(false); // Stop AutoFlip at the end
    }
  };

  const handleDragEnd = (_: any, info: PanInfo) => {
    if (info.offset.x < -80) paginate(1);
    else if (info.offset.x > 80) paginate(-1);
  };

  // --- FEATURE: Auto Flip ---
  useEffect(() => {
    if (isAutoFlip) {
      timerRef.current = setInterval(() => {
        paginate(1);
      }, 5000); // 5 seconds per article
    } else {
      if (timerRef.current) clearInterval(timerRef.current);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [isAutoFlip, currentPage]);


  // --- FEATURE: Text-to-Speech ---
  const toggleSpeech = async () => {
    try {
      if (isSpeaking) {
        await TextToSpeech.stop();
        setIsSpeaking(false);
      } else {
        const textToSpeak = isSummaryMode ? articles[currentPage].description : articles[currentPage].content;
        const lang = translatedToEnglish ? 'en-US' : 'ta-IN';
        setIsSpeaking(true);
        await TextToSpeech.speak({
          text: textToSpeak,
          lang: lang,
          rate: 1.0,
          pitch: 1.0,
          volume: 1.0,
        });
        // Note: The Capacitor TTS plugin doesn't reliably fire OnEnd events across all devices 
        // to toggle state back immediately, but we manually toggle it off on paginate.
        setIsSpeaking(false);
      }
    } catch (error) {
      console.error("TTS Error:", error);
      alert("ஆடியோ வசதியில் ஒரு பிழை ஏற்பட்டுள்ளது (Audio feature error)");
      setIsSpeaking(false);
    }
  };

  const stopSpeech = async () => {
    try {
      await TextToSpeech.stop();
      setIsSpeaking(false);
    } catch (e) {
      // Ignore errors on stop
    }
  };

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      TextToSpeech.stop().catch(() => { });
    };
  }, []);

  // --- FEATURE: Smart Share (Story Maker) ---
  const handleSmartShare = async () => {
    if (articleRef.current) {
      try {
        const canvas = await html2canvas(articleRef.current, {
          useCORS: true,
          scale: 2, // High resolution
        });
        const image = canvas.toDataURL("image/jpeg", 1.0);

        // Create an invisible link to download
        const link = document.createElement('a');
        link.download = `kavin-news-${articles[currentPage].id}-story.jpg`;
        link.href = image;
        link.click();
      } catch (error) {
        console.error("Oops, something went wrong!", error);
      }
    }
  };

  // --- FEATURE: Reactions ---
  const handleReact = (reaction: string) => {
    const articleId = articles[currentPage].id;
    setReactions(prev => ({
      ...prev,
      [articleId]: prev[articleId] === reaction ? '' : reaction // toggle
    }));
  };

  const currentReaction = reactions[articles[currentPage].id];


  const variants = {
    enter: (dir: number) => ({
      rotateY: dir > 0 ? 90 : -90,
      opacity: 0,
      scale: 0.9,
    }),
    center: {
      rotateY: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      rotateY: dir < 0 ? 90 : -90,
      opacity: 0,
      scale: 0.9,
    }),
  };

  const article = articles[currentPage];

  // Simulated localized content for mock demo
  const displayTitle = translatedToEnglish ? "English Localized Title Simulation" : article.title;
  const displayContent = translatedToEnglish ? "This is a simulated English translation of the news content. The actual translation requires a backend API like Google Translate." : (isSummaryMode ? article.description : article.content);
  const displayAuthor = translatedToEnglish ? "News Reporter" : article.author;

  return (
    <div className="fixed inset-0 z-50 bg-background">
      {/* Header Utilities */}
      <div className="flex items-center justify-between px-3 pb-2 safe-area-pt border-b border-border bg-card">
        <button onClick={onClose} className="text-sm text-primary font-medium">✕ மூடு</button>

        {/* New Utility Nav */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setIsAutoFlip(!isAutoFlip)}
            className={`p-1.5 rounded-full ${isAutoFlip ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
            title="Auto Flip"
          >
            {isAutoFlip ? <Pause size={16} /> : <Play size={16} />}
          </button>
          <button
            onClick={toggleSpeech}
            className={`p-1.5 rounded-full ${isSpeaking ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
            title="Audio News"
          >
            {isSpeaking ? <VolumeX size={16} /> : <Volume2 size={16} />}
          </button>
          <button
            onClick={() => setTranslatedToEnglish(!translatedToEnglish)}
            className={`p-1.5 rounded-full ${translatedToEnglish ? 'bg-primary text-primary-foreground' : 'bg-muted text-muted-foreground'}`}
            title="Translate to English"
          >
            <Languages size={16} />
          </button>
        </div>
      </div>

      {/* Page content with flip */}
      <div className="h-[calc(100vh-56px)] overflow-hidden bg-black/5" style={{ perspective: '1200px' }}>
        <AnimatePresence custom={direction} mode="wait">
          <motion.div
            key={currentPage}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ duration: 0.5, ease: [0.25, 0.46, 0.45, 0.94] }}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.15}
            onDragEnd={handleDragEnd}
            className="h-full overflow-y-auto page-shadow bg-card"
            style={{ transformStyle: 'preserve-3d' }}
          >
            <div className="max-w-lg mx-auto pb-20 relative" ref={articleRef}>
              <img src={article.image} alt={displayTitle} className="w-full h-64 object-cover" crossOrigin="anonymous" />

              {/* Story Maker / Smart Share floating button */}
              <button
                onClick={handleSmartShare}
                className="absolute top-4 right-4 bg-black/60 text-white p-2 rounded-full backdrop-blur-sm"
                title="Save as Story"
              >
                <Download size={18} />
              </button>

              <div className="p-5">
                <div className="flex justify-between items-center">
                  <span className="text-xs text-accent font-bold">{article.date}</span>
                  <button
                    onClick={() => setIsSummaryMode(!isSummaryMode)}
                    className={`flex items-center gap-1 text-xs px-2 py-1 rounded-full font-bold ${isSummaryMode ? 'bg-purple-100 text-purple-700' : 'bg-gray-100 text-gray-700'}`}
                  >
                    <Sparkles size={12} /> {isSummaryMode ? 'Full Story' : 'AI Shorts'}
                  </button>
                </div>

                <h1 className="font-tamil-serif text-2xl font-bold text-card-foreground mt-3 leading-relaxed">
                  {displayTitle}
                </h1>

                <p className="text-xs text-muted-foreground mt-2">✍️ {displayAuthor}</p>

                <div className="mt-5 pt-3">
                  {displayContent.split('\n\n').map((para, i) => (
                    <div key={i}>
                      <p className={`text-card-foreground leading-relaxed mb-4 ${isSummaryMode ? 'text-lg font-medium tracking-wide font-sans' : 'text-sm font-tamil-sans'}`}>
                        {para}
                      </p>
                      {!isSummaryMode && i === 0 && <AdBlock type="inline" />}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Reactions Bar - Fixed at bottom of article */}
            <div className="absolute bottom-0 left-0 right-0 max-w-lg mx-auto bg-card border-t border-border p-3 flex justify-between items-center px-6">
              <div className="flex items-center gap-4">
                <button onClick={() => handleReact('like')} className={`transition-transform hover:scale-110 ${currentReaction === 'like' ? 'text-blue-500' : 'text-gray-400'}`}>
                  <ThumbsUp size={22} fill={currentReaction === 'like' ? 'currentColor' : 'none'} />
                </button>
                <button onClick={() => handleReact('love')} className={`transition-transform hover:scale-110 ${currentReaction === 'love' ? 'text-red-500' : 'text-gray-400'}`}>
                  <Heart size={22} fill={currentReaction === 'love' ? 'currentColor' : 'none'} />
                </button>
                <button onClick={() => handleReact('fire')} className={`transition-transform hover:scale-110 ${currentReaction === 'fire' ? 'text-orange-500' : 'text-gray-400'}`}>
                  <Flame size={22} fill={currentReaction === 'fire' ? 'currentColor' : 'none'} />
                </button>
              </div>
              <div className="flex gap-4">
                <button className="text-gray-500 flex items-center gap-1 text-sm">
                  <MessageCircle size={20} /> <span className="hidden sm:inline">Comments</span>
                </button>
                <button onClick={handleSmartShare} className="text-gray-500 flex items-center gap-1 text-sm">
                  <Share2 size={20} /> <span className="hidden sm:inline">Share</span>
                </button>
              </div>
            </div>

          </motion.div>
        </AnimatePresence>
      </div>

      {/* Global Navigation Arrows for Desktop primarily */}
      <button
        onClick={() => paginate(-1)}
        disabled={currentPage === 0}
        className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/20 text-white p-3 rounded-full hidden md:block disabled:opacity-0"
      >
        <ChevronLeft size={24} />
      </button>
      <button
        onClick={() => paginate(1)}
        disabled={currentPage === articles.length - 1}
        className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/20 text-white p-3 rounded-full hidden md:block disabled:opacity-0"
      >
        <ChevronRight size={24} />
      </button>

    </div>
  );
};

export default PageFlipReader;
