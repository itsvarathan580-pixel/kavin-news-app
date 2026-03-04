import { ArrowLeft } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const PrivacyPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-background">
      <header className="bg-primary px-4 py-3 flex items-center gap-3">
        <button onClick={() => navigate(-1)} className="text-primary-foreground">
          <ArrowLeft size={20} />
        </button>
        <h1 className="font-tamil-serif text-lg font-bold text-primary-foreground">தனியுரிமைக் கொள்கை</h1>
      </header>
      <div className="px-5 py-6">
        <h2 className="font-tamil-serif text-lg font-bold text-foreground mb-3">தனியுரிமைக் கொள்கை</h2>
        <div className="space-y-4 text-sm text-muted-foreground leading-relaxed font-tamil-sans">
          <p>கவின் மின்னிதழ் உங்கள் தனிப்பட்ட தரவுகளை பாதுகாப்பாக கையாளுகிறது.</p>
          <p><strong className="text-foreground">தரவு சேகரிப்பு:</strong> நாங்கள் உங்கள் பெயர், மின்னஞ்சல் போன்ற அடிப்படை தகவல்களை மட்டுமே சேகரிக்கிறோம்.</p>
          <p><strong className="text-foreground">தரவு பயன்பாடு:</strong> உங்கள் தரவுகள் சேவையை மேம்படுத்த மட்டுமே பயன்படுத்தப்படும். மூன்றாம் தரப்பினருடன் பகிரப்படாது.</p>
          <p><strong className="text-foreground">விளம்பரங்கள்:</strong> பயன்பாட்டில் விளம்பரங்கள் காட்டப்படலாம். விளம்பர சேவை வழங்குநர்களின் தனியுரிமைக் கொள்கைகளும் பொருந்தும்.</p>
          <p><strong className="text-foreground">தொடர்பு:</strong> ஏதேனும் கேள்விகள் இருந்தால் privacy@kavin.com என்ற முகவரியில் தொடர்பு கொள்ளுங்கள்.</p>
        </div>
      </div>
    </div>
  );
};

export default PrivacyPage;
