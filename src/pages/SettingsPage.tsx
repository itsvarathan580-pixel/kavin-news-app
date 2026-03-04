import { useState, useEffect } from 'react';
import BottomNav from '@/components/BottomNav';
import { useTheme } from '@/hooks/useTheme';
import { Moon, Sun, Shield, Info, Type, Globe, BellRing, Smartphone, Check, CreditCard, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const SettingsPage = () => {
  const { isDark, toggle } = useTheme();
  const navigate = useNavigate();

  // States for new settings
  const [textSize, setTextSize] = useState('medium');
  const [notifications, setNotifications] = useState(false);
  const [language, setLanguage] = useState('ta'); // ta or en

  useEffect(() => {
    // Load existing settings if any
    const savedNotifs = localStorage.getItem('notifications') === 'true';
    setNotifications(savedNotifs);

    const savedSize = localStorage.getItem('textSize') || 'medium';
    setTextSize(savedSize);

    const savedLang = localStorage.getItem('appLanguage') || 'ta';
    setLanguage(savedLang);
  }, []);

  const handleNotificationToggle = () => {
    const newVal = !notifications;
    setNotifications(newVal);
    localStorage.setItem('notifications', newVal.toString());
  };

  const handleTextSizeChange = (size: string) => {
    setTextSize(size);
    localStorage.setItem('textSize', size);
  };

  const handleLanguageChange = (lang: string) => {
    setLanguage(lang);
    localStorage.setItem('appLanguage', lang);
  };

  return (
    <>
      <div className="min-h-screen bg-background pb-24">
        <header className="bg-primary px-4 py-3 sticky top-0 z-10 shadow-sm">
          <h1 className="font-tamil-serif text-xl font-bold text-primary-foreground">அமைப்புகள்</h1>
        </header>

        <div className="max-w-md mx-auto px-4 mt-6 space-y-6">

          {/* Group 1: Appearance & Display */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-wider px-2">தோற்றம் (Appearance)</h2>
            <div className="bg-card rounded-2xl border border-border overflow-hidden divide-y divide-border shadow-sm">

              {/* Dark mode */}
              <button
                onClick={toggle}
                className="w-full flex items-center justify-between p-4 bg-card hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className={`p-2 rounded-lg ${isDark ? 'bg-primary/20 text-primary' : 'bg-orange-100 text-orange-500'}`}>
                    {isDark ? <Moon size={20} /> : <Sun size={20} />}
                  </div>
                  <span className="text-sm font-medium text-card-foreground">
                    {isDark ? 'இருண்ட பயன்முறை (Dark Mode)' : 'ஒளி பயன்முறை (Light Mode)'}
                  </span>
                </div>
                {/* Toggle switch UI */}
                <div className={`w-11 h-6 rounded-full flex items-center px-0.5 transition-colors ${isDark ? 'bg-primary' : 'bg-border'}`}>
                  <div className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${isDark ? 'translate-x-5' : 'translate-x-0'}`} />
                </div>
              </button>

              {/* Text Size */}
              <div className="w-full p-4 bg-card">
                <div className="flex items-center gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-blue-100 text-blue-500">
                    <Type size={20} />
                  </div>
                  <span className="text-sm font-medium text-card-foreground">எழுத்து அளவு (Text Size)</span>
                </div>
                <div className="flex bg-muted rounded-xl p-1 gap-1">
                  {['small', 'medium', 'large'].map((size) => (
                    <button
                      key={size}
                      onClick={() => handleTextSizeChange(size)}
                      className={`flex-1 py-1.5 text-xs font-medium rounded-lg transition-all ${textSize === size ? 'bg-card text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground'}`}
                    >
                      {size === 'small' ? 'சிறியவை' : size === 'medium' ? 'நடுத்தரம்' : 'பெரியவை'}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>


          {/* Group 2: App Settings */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-wider px-2">பயன்பாடு (App Settings)</h2>
            <div className="bg-card rounded-2xl border border-border overflow-hidden divide-y divide-border shadow-sm">

              {/* Push Notifications */}
              <button
                onClick={handleNotificationToggle}
                className="w-full flex items-center justify-between p-4 bg-card hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-red-100 text-red-500">
                    <BellRing size={20} />
                  </div>
                  <div className="text-left">
                    <span className="block text-sm font-medium text-card-foreground">அறிவிப்புகள் (Notifications)</span>
                    <span className="block text-[10px] text-muted-foreground mt-0.5">முக்கிய செய்திகளை அறிய</span>
                  </div>
                </div>
                <div className={`w-11 h-6 rounded-full flex items-center px-0.5 transition-colors ${notifications ? 'bg-primary' : 'bg-border'}`}>
                  <div className={`w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${notifications ? 'translate-x-5' : 'translate-x-0'}`} />
                </div>
              </button>

              {/* Offline Downloads Clear */}
              <button
                onClick={() => alert('ஆஃப்லைன் செய்திகள் அழிக்கப்பட்டன (Offline data cleared)')}
                className="w-full flex items-center gap-3 p-4 bg-card hover:bg-muted/50 transition-colors"
              >
                <div className="p-2 rounded-lg bg-emerald-100 text-emerald-500">
                  <Smartphone size={20} />
                </div>
                <span className="text-sm font-medium text-card-foreground">ஆஃப்லைன் தரவை அழி (Clear Cache)</span>
              </button>
            </div>
          </div>


          {/* Group 3: Legal & Support */}
          <div className="space-y-2">
            <h2 className="text-xs font-bold text-muted-foreground uppercase tracking-wider px-2">பற்றி (About)</h2>
            <div className="bg-card rounded-2xl border border-border overflow-hidden divide-y divide-border shadow-sm">

              {/* Privacy */}
              <button
                onClick={() => navigate('/privacy')}
                className="w-full flex items-center gap-3 p-4 bg-card hover:bg-muted/50 transition-colors"
              >
                <div className="p-2 rounded-lg bg-gray-100 text-gray-500">
                  <Shield size={20} />
                </div>
                <span className="text-sm font-medium text-card-foreground">தனியுரிமைக் கொள்கை (Privacy Policy)</span>
              </button>

              {/* Rate App */}
              <button
                onClick={() => alert('Thanks for rating us!')}
                className="w-full flex items-center gap-3 p-4 bg-card hover:bg-muted/50 transition-colors"
              >
                <div className="p-2 rounded-lg bg-yellow-100 text-yellow-500">
                  <Star size={20} />
                </div>
                <span className="text-sm font-medium text-card-foreground">எங்களை மதிப்பிடவும் (Rate Us)</span>
              </button>

              {/* About App */}
              <div className="p-5 bg-card">
                <div className="flex flex-col items-center justify-center text-center">
                  <span className="font-tamil-serif text-lg font-bold text-primary mb-1">கவின் மின்னிதழ்</span>
                  <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                    தமிழ் டிஜிட்டல் இதழ். செய்திகள், வாசிப்பு, கவிதைகள் மற்றும் பல.
                  </p>
                  <span className="text-[10px] font-mono text-muted-foreground/70 bg-muted px-2 py-1 rounded">பதிப்பு (Version) 2.0.0</span>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
      <BottomNav />
    </>
  );
};

export default SettingsPage;
