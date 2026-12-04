// src/i18n/index.ts
import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import * as Localization from 'expo-localization';
import { I18nManager, Alert, Platform } from 'react-native';
import AsyncStorage from '@react-native-async-storage/async-storage';

import en from '../locales/en.json';
import ar from '../locales/ar.json';

const LANGUAGE_KEY = '@sweetth_language';

const resources = {
  en: { translation: en },
  ar: { translation: ar },
};

i18n.use(initReactI18next).init({
  resources,
  lng: 'en', 
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export const loadSavedLanguage = async () => {
  try {
    const savedLang = await AsyncStorage.getItem(LANGUAGE_KEY);
    const deviceLang = Localization.getLocales()[0]?.languageCode || 'en';
    const initialLang = savedLang || (deviceLang === 'ar' ? 'ar' : 'en');
    
    await i18n.changeLanguage(initialLang);

    if (Platform.OS === 'web' && typeof document !== 'undefined') {
      // السر هنا: بنجبر المتصفح يبقى LTR دايماً عشان ميتدخلش في كودنا
      document.documentElement.dir = 'ltr'; 
      document.documentElement.lang = initialLang;
    }

    if (Platform.OS !== 'web') {
      const isRTL = initialLang === 'ar';
      if (I18nManager.isRTL !== isRTL) {
        I18nManager.forceRTL(isRTL);
        I18nManager.allowRTL(isRTL);
      }
    }
  } catch (error) {
    console.log('Error loading language', error);
  }
};

export const changeLanguage = async (lang: 'en' | 'ar') => {
  await AsyncStorage.setItem(LANGUAGE_KEY, lang);
  i18n.changeLanguage(lang);
  
  if (Platform.OS === 'web' && typeof document !== 'undefined') {
    // بنجبر المتصفح يبقى LTR دايماً
    document.documentElement.dir = 'ltr';
    document.documentElement.lang = lang;
    window.location.reload(); 
    return; 
  }

  const isRTL = lang === 'ar';
  if (I18nManager.isRTL !== isRTL) {
    I18nManager.forceRTL(isRTL);
    I18nManager.allowRTL(isRTL);
    
    Alert.alert(
      lang === 'ar' ? "تم تغيير اللغة" : "Language Changed",
      lang === 'ar' ? "سيتم إعادة تشغيل التطبيق الآن." : "The app will restart now.",
      [{ 
        text: "OK", 
        onPress: async () => {
          const Updates = require('expo-updates');
          try { await Updates.reloadAsync(); } catch (e) { console.log("Manual restart needed"); }
        } 
      }]
    );
  }
};

export default i18n;