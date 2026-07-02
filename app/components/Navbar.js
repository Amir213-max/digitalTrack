"use client";

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

const navTranslations = {
    ar: {
        nav_home: "الرئيسية",
        nav_track: "المسار الرقمي",
        nav_services: "خدماتنا",
        nav_calc: "احسب مشروعك",
        nav_portfolio: "أعمالنا",
        nav_values: "قيمنا",
        nav_contact: "تواصل معنا",
        cta_start: "ابدأ مسارك",
    },
    en: {
        nav_home: "Home",
        nav_track: "Digital Track",
        nav_services: "Services",
        nav_calc: "Calculator",
        nav_portfolio: "Portfolio",
        nav_values: "Values",
        nav_contact: "Contact",
        cta_start: "Start Your Track",
    }
};

export default function Navbar({ lang, toggleLanguage, theme, toggleTheme }) {
    const [isHeaderScrolled, setIsHeaderScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    const t = (key) => navTranslations[lang]?.[key] || key;

    useEffect(() => {
        const handleScroll = () => {
            setIsHeaderScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navLinks = [
        { href: '/', key: 'nav_home' },
        { href: '/track', key: 'nav_track' },
        { href: '/services', key: 'nav_services' },
        { href: '/calculator', key: 'nav_calc' },
        { href: '/portfolio', key: 'nav_portfolio' },
        { href: '/values', key: 'nav_values' },
        { href: '/contact', key: 'nav_contact' },
    ];

    const logoSrc = theme === 'light' ? '/assets/logo-primary.png' : '/assets/logo-white.png';

    return (
        <header className={`main-header ${isHeaderScrolled ? 'scrolled' : ''}`}>
            <div className="header-container">
                <Link href="/" className="logo-area">
                    <img src={logoSrc} alt="Digital Track Logo" className="logo-img" />
                </Link>

                <nav className={`nav-menu ${isMobileMenuOpen ? 'active' : ''}`}>
                    <ul>
                        {navLinks.map(link => (
                            <li key={link.href}>
                                <Link
                                    href={link.href}
                                    className={`nav-link ${pathname === link.href ? 'active' : ''}`}
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {t(link.key)}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <div className="header-actions">
                    {/* Theme Toggle */}
                    <button
                        className="theme-toggle-btn"
                        onClick={toggleTheme}
                        aria-label="Toggle Theme"
                        title={theme === 'dark' ? 'Light Mode' : 'Dark Mode'}
                    >
                        {theme === 'dark' ? (
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="theme-svg-icon sun-svg">
                                <circle cx="12" cy="12" r="4"></circle>
                                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path>
                            </svg>
                        ) : (
                            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="theme-svg-icon moon-svg">
                                <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"></path>
                            </svg>
                        )}
                    </button>

                    <button className="lang-switch-btn" onClick={toggleLanguage}>
                        <span className="lang-text">{lang === 'ar' ? 'EN' : 'AR'}</span>
                    </button>
                    <Link href="/calculator" className="btn btn-nav-cta">{t('cta_start')}</Link>

                    <button
                        className={`mobile-toggle ${isMobileMenuOpen ? 'active' : ''}`}
                        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                        aria-label="Toggle Menu"
                    >
                        <span></span>
                        <span></span>
                        <span></span>
                    </button>
                </div>
            </div>
        </header>
    );
}
