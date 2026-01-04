import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

type Language = 'en' | 'ar';

interface Translations {
  [key: string]: {
    en: string;
    ar: string;
  };
}

const translations: Translations = {
  currencyConverter: { en: 'Currency Converter', ar: 'محول العملة' },
  oldSypToNewUnits: { en: 'Old SYP to New Units', ar: 'الليرة القديمة إلى الوحدات الجديدة' },
  clearAll: { en: 'Clear All', ar: 'مسح الكل' },
  enterAmount: { en: 'Enter Amount', ar: 'أدخل المبلغ' },
  oldCurrency: { en: 'Old Currency (SYP)', ar: 'العملة القديمة (ل.س)' },
  convertCurrency: { en: 'Convert Currency', ar: 'تحويل العملة' },
  conversionResult: { en: 'Conversion Result', ar: 'نتيجة التحويل' },
  oldAmount: { en: 'Old Amount', ar: 'المبلغ القديم' },
  newAmount: { en: 'New Amount', ar: 'المبلغ الجديد' },
  conversionRate: { en: 'Conversion Rate: 100 SYP = 1 Unit', ar: 'سعر التحويل: 100 ل.س = 1 وحدة' },
  paymentBreakdown: { en: 'Payment Breakdown', ar: 'تفاصيل الدفع' },
  total: { en: 'Total', ar: 'الإجمالي' },
  denomination: { en: 'Denomination', ar: 'الفئة' },
  count: { en: 'Count', ar: 'العدد' },
  remainingAmount: { en: 'Remaining Amount:', ar: 'المبلغ المتبقي:' },
  breakdownTotal: { en: 'Breakdown Total', ar: 'إجمالي التفاصيل' },
  remaining: { en: 'Remaining', ar: 'متبقي' },
  finalAmount: { en: 'Final Amount', ar: 'المبلغ النهائي' },
  availableDenominations: { en: 'Available Denominations', ar: 'الفئات المتاحة' },
  denominationsInfo: { en: 'The system will automatically calculate the optimal combination of these denominations', ar: 'سيقوم النظام بحساب أفضل مجموعة من هذه الفئات تلقائياً' },
  units: { en: 'Units', ar: 'وحدات' },
  settings: { en: 'Settings', ar: 'الإعدادات' },
  darkMode: { en: 'Dark Mode', ar: 'الوضع الداكن' },
  lightMode: { en: 'Light Mode', ar: 'الوضع الفاتح' },
  autoMode: { en: 'Auto Mode', ar: 'الوضع التلقائي' },
  language: { en: 'Language', ar: 'اللغة' },
  arabic: { en: 'Arabic', ar: 'العربية' },
  english: { en: 'English', ar: 'الإنجليزية' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  isRTL: boolean;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('ar');

  useEffect(() => {
    loadLanguage();
  }, []);

  const loadLanguage = async () => {
    try {
      const savedLanguage = await AsyncStorage.getItem('language');
      if (savedLanguage === 'en' || savedLanguage === 'ar') {
        setLanguageState(savedLanguage as Language);
      }
    } catch (error) {
      console.error('Error loading language:', error);
    }
  };

  const setLanguage = async (lang: Language) => {
    try {
      setLanguageState(lang);
      await AsyncStorage.setItem('language', lang);
    } catch (error) {
      console.error('Error saving language:', error);
    }
  };

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  const isRTL = language === 'ar';

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t, isRTL }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}

