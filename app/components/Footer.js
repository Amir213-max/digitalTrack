"use client";

import Link from 'next/link';

export default function Footer({ lang }) {
    const t = (ar, en) => lang === 'ar' ? ar : en;

    return (
        <footer className="site-footer">
            <div className="footer-container">
                <div className="footer-copy">
                    <span>© 2026 ديجيتال تراك. {t('جميع الحقوق محفوظة.', 'All rights reserved.')}</span>
                </div>
                <div className="footer-links">
                    <Link href="/">{t('الرئيسية', 'Home')}</Link>
                    <Link href="/track">{t('المسار الرقمي', 'Track')}</Link>
                    <Link href="/services">{t('الخدمات', 'Services')}</Link>
                    <Link href="/contact">{t('تواصل', 'Contact')}</Link>
                </div>
            </div>
        </footer>
    );
}
