import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import './i18n';

export default function Translation({ checkTranslate, children }) {
  const { i18n } = useTranslation();

  useEffect(() => {
    // Switches language based on the boolean state passed from App.js
    const nextLang = checkTranslate ? 'kh' : 'en';
    i18n.changeLanguage(nextLang);
  }, [checkTranslate, i18n]);

  return <div className='font-sans font-medium'>{children}</div>;
}