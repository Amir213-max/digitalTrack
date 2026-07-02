"use client";

import { useState, useEffect } from 'react';

export function useLang() {
    const [lang, setLang] = useState('ar');

    useEffect(() => {
        const savedLang = localStorage.getItem('dt_lang') || 'ar';
        setLang(savedLang);
        document.documentElement.setAttribute('lang', savedLang);
        document.documentElement.setAttribute('dir', savedLang === 'ar' ? 'rtl' : 'ltr');
        document.body.setAttribute('dir', savedLang === 'ar' ? 'rtl' : 'ltr');
    }, []);

    const toggleLanguage = () => {
        const nextLang = lang === 'ar' ? 'en' : 'ar';
        setLang(nextLang);
        localStorage.setItem('dt_lang', nextLang);
        document.documentElement.setAttribute('lang', nextLang);
        document.documentElement.setAttribute('dir', nextLang === 'ar' ? 'rtl' : 'ltr');
        document.body.setAttribute('dir', nextLang === 'ar' ? 'rtl' : 'ltr');
    };

    const t = (translations, key) => translations[lang]?.[key] || key;

    return { lang, toggleLanguage, t };
}
