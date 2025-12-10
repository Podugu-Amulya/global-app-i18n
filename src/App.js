import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './App.css'; 
import { Helmet } from 'react-helmet-async'; // Imported for SEO Hreflang Tags

// --- 1. Helper function for Date and Currency Formatting (Localization: l10n) ---
const formatValue = (value, type, language) => {
  const options = {
    date: { year: 'numeric', month: 'numeric', day: 'numeric' },
    currency: { style: 'currency', currency: 'EUR' },
    relative: { numeric: 'auto' }, 
  };

  try {
    if (type === 'date') {
      // Required: Dates formatted according to locale (e.g., MM/DD/YYYY or DD.MM.YYYY)
      return new Intl.DateTimeFormat(language, options.date).format(new Date(value));
    }
    if (type === 'currency') {
      // Required: Currency formatted according to locale (e.g., separators, symbol position)
      return new Intl.NumberFormat(language, options.currency).format(value);
    }
    if (type === 'relative') {
        // Required: Relative time display ("2 hours ago" vs "hace 2 horas")
        const rtf = new Intl.RelativeTimeFormat(language, options.relative);
        // This calculates "2 hours ago"
        return rtf.format(-2, 'hour'); 
    }
  } catch (e) {
    return 'Formatting Error';
  }
};

function App() {
  const { t, i18n } = useTranslation();
  
  const currentLanguage = i18n.language;
  // Required: Check if the current language is Arabic for RTL support
  const isRTL = currentLanguage === 'ar';

  // Required: Dynamic HTML lang and dir attributes for RTL/SEO
  useEffect(() => {
    document.documentElement.setAttribute('lang', currentLanguage);
    document.documentElement.setAttribute('dir', isRTL ? 'rtl' : 'ltr');
  }, [currentLanguage, isRTL]);

  const handleLanguageChange = (e) => {
    const newLang = e.target.value;
    // Required: Sets the language and persists via i18next's LanguageDetector config
    i18n.changeLanguage(newLang);
  };
  
  // Example Data for L10n
  const sampleDate = '2025-10-15T10:00:00';
  const samplePrice = 98765.43;

  return (
    <div className="App">
      {/* 🛑 SEO REQUIREMENT: HREFLANG TAGS 🛑 */}
      <Helmet>
        {/* Signals the default/fallback language for search engines */}
        <link rel="alternate" href={`/en/home`} hrefLang="x-default" /> 
        
        {/* Signals alternate language versions for search engines (Required for SEO) */}
        <link rel="alternate" href={`/en/home`} hrefLang="en" /> 
        <link rel="alternate" href={`/es/inicio`} hrefLang="es" /> 
        <link rel="alternate" href={`/ar/home`} hrefLang="ar" /> 
        <link rel="alternate" href={`/ja/home`} hrefLang="ja" /> 
      </Helmet>
      
      <header className="App-header">
        
        {/* Required: User-facing language switcher (Dropdown) */}
        <select onChange={handleLanguageChange} value={currentLanguage} className="language-switcher">
          <option value="en">English (LTR)</option>
          <option value="es">Español (LTR)</option>
          <option value="ar">العربية (RTL)</option>
          <option value="ja">日本語 (LTR)</option>
        </select>
        
        {/* Dynamic class to handle text alignment and layout flip */}
        <div className={`content-container ${isRTL ? 'rtl-layout' : 'ltr-layout'}`}>
            <h2>{t('welcome')}</h2>
            <p>{t('intro')}</p>

            <h3>Localization (l10n) Examples:</h3>
            
            <table className="data-table">
                <tbody>
                    <tr>
                        <td>Date Formatting (MM/DD/YYYY or DD.MM.YYYY):</td>
                        <td>{formatValue(sampleDate, 'date', currentLanguage)}</td>
                    </tr>
                    
                    <tr>
                        <td>Currency Formatting ($ vs €):</td>
                        <td>{formatValue(samplePrice, 'currency', currentLanguage)}</td>
                    </tr>
                    
                    <tr>
                        <td>Relative Time ("2 hours ago"):</td>
                        <td>{formatValue(sampleDate, 'relative', currentLanguage)}</td>
                    </tr>
                </tbody>
            </table>
        </div>
      </header>
    </div>
  );
}

export default App;