import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    // Core requirements: English is the fallback and the four supported languages
    fallbackLng: 'en',
    supportedLngs: ['en', 'es', 'ar', 'ja'],

    // Required: Load initial language from localStorage if available
    detection: {
        order: ['localStorage', 'navigator'],
        caches: ['localStorage'],
    },
    
    // --- ALL TRANSLATION RESOURCES ARE DEFINED HERE ---
    resources: {
        en: { 
            common: { welcome: "Welcome to our global app!", intro: "This text supports LTR and localization." } 
        },
        es: { 
            common: { welcome: "¡Bienvenido a nuestra aplicación global!", intro: "Este texto es compatible con LTR y localización." } 
        },
        ar: { 
            common: { welcome: "مرحباً بكم في تطبيقنا العالمي!", intro: "يدعم هذا النص القراءة من اليمين إلى اليسار (RTL) والتوطين." } 
        },
        ja: { 
            common: { welcome: "グローバルアプリへようこそ！", intro: "このテキストはLTRとローカリゼーションをサポートしています。" } 
        },
    },

    interpolation: {
      escapeValue: false,
    },
    ns: ['common'],
    defaultNS: 'common',
  });

export default i18n;