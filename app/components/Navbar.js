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

export default function Navbar({ lang, toggleLanguage }) {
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

    return (
        <header className={`main-header ${isHeaderScrolled ? 'scrolled' : ''}`}>
            <div className="header-container">
                <Link href="/" className="logo-area">
                    <img src="/assets/logo-white.png" alt="Digital Track Logo" className="logo-img" />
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
