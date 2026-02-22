import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import AsyncStorage from '@react-native-async-storage/async-storage';

import en from '../locales/en.json';
import ar from '../locales/ar.json';
import fr from '../locales/fr.json';

const LANGUAGE_KEY = '@app_language';
const DEFAULT_LANGUAGE = 'en';

const resources = {
  en: { translation: en },
  ar: { translation: ar },
  fr: { translation: fr },
};

const initializeI18n = async () => {
  const storedLanguage = await AsyncStorage.getItem(LANGUAGE_KEY);
  const language = storedLanguage || DEFAULT_LANGUAGE;

  await i18n
    .use(initReactI18next)
    .init({
      resources,
      lng: language,
      fallbackLng: 'en',
      interpolation: {
        escapeValue: false,
      },
      react: {
        useSuspense: false,
      },
    });
};

initializeI18n();

export const changeLanguage = async (language: string) => {
  await AsyncStorage.setItem(LANGUAGE_KEY, language);
  await i18n.changeLanguage(language);
};

export const getCurrentLanguage = () => i18n.language;

export default i18n;