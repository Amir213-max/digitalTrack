"use client";

import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLang } from '../components/useLang';
import { useTheme } from '../components/useTheme';

const translations = {
    ar: {
        hero_badge: "🏆 أعمالنا المميزة",
        page_title: "مشاريع رسمت مسار نجاحنا",
        page_subtitle: "نفخر بمساهمتنا في تطوير البنية الرقمية وإطلاق مسارات النمو لعدة شركات سعودية واعدة.",
        filter_all: "الكل",
        filter_dev: "تطوير وبرمجة",
        filter_mkt: "تسويق ونمو",
        filter_design: "تصميم وهوية",
        filter_ai: "ذكاء اصطناعي",
        view_project: "عرض المشروع",
        stats_title: "الأرقام تتحدث",
        stat1_num: "+50",
        stat1_label: "مشروع منجز",
        stat2_num: "+30",
        stat2_label: "عميل سعيد",
        stat3_num: "98%",
        stat3_label: "معدل رضا العملاء",
        stat4_num: "+240%",
        stat4_label: "متوسط نمو عملائنا",
        cta_title: "هل مشروعك القادم سيكون هنا؟",
        cta_desc: "انضم إلى قائمة الشركات السعودية الناجحة التي وثقت بمسارنا الرقمي.",
        cta_btn: "ابدأ مشروعك معنا",
    },
    en: {
        hero_badge: "🏆 Our Featured Work",
        page_title: "Projects Drawing Our Success Track",
        page_subtitle: "We take pride in our contributions to building tech structures and starting growth paths for Saudi companies.",
        filter_all: "All",
        filter_dev: "Development",
        filter_mkt: "Marketing",
        filter_design: "Design",
        filter_ai: "AI",
        view_project: "View Project",
        stats_title: "The Numbers Speak",
        stat1_num: "50+",
        stat1_label: "Completed Projects",
        stat2_num: "30+",
        stat2_label: "Happy Clients",
        stat3_num: "98%",
        stat3_label: "Client Satisfaction Rate",
        stat4_num: "+240%",
        stat4_label: "Average Client Growth",
        cta_title: "Will Your Project Be Here Next?",
        cta_desc: "Join the list of successful Saudi companies that trusted our digital track.",
        cta_btn: "Start Your Project With Us",
    }
};

const projects = [
    {
        id: 1,
        category: 'dev',
        icon: '🚚',
        color: '#5B8DEF',
        gradient: 'linear-gradient(135deg, #1E3A8A 0%, #3B82F6 100%)',
        stat: '+65%',
        statLabel_ar: 'زيادة سرعة التحميل',
        statLabel_en: 'Load Speed Increase',
        title_ar: 'منصة سلة الخدمات اللوجستية',
        title_en: 'Salla Logistics Operations Platform',
        desc_ar: 'بناء لوحة تحكم سحابية لربط وإدارة الشحنات وخطوط النقل بالوقت الفعلي للشركات المحلية.',
        desc_en: 'Building a cloud-based dashboard to manage and connect shipments and fleets in real-time.',
        tech: ['React', 'Node.js', 'PostgreSQL'],
        cat_ar: 'تطوير برمجيات',
        cat_en: 'Software Dev',
    },
    {
        id: 2,
        category: 'mkt',
        icon: '🌴',
        color: '#06B6D4',
        gradient: 'linear-gradient(135deg, #0C4A6E 0%, #06B6D4 100%)',
        stat: '+180%',
        statLabel_ar: 'نمو المبيعات العضوية',
        statLabel_en: 'Organic Sales Growth',
        title_ar: 'حملة نمو شركة تمور فاخرة',
        title_en: 'Premium Date Company Growth Campaign',
        desc_ar: 'إعداد حملة تسويقية متكاملة وجدولة قنوات SEO مما ضاعف طلبات المتجر خلال شهرين فقط.',
        desc_en: 'Developing integrated campaigns and setting up SEO channels, doubling store orders in two months.',
        tech: ['Google Ads', 'SEO', 'Meta Ads'],
        cat_ar: 'تسويق إلكتروني',
        cat_en: 'Digital Marketing',
    },
    {
        id: 3,
        category: 'design',
        icon: '🏢',
        color: '#8B5CF6',
        gradient: 'linear-gradient(135deg, #4C1D95 0%, #8B5CF6 100%)',
        stat: '100%',
        statLabel_ar: 'توافق الهوية البصرية',
        statLabel_en: 'Brand Guidelines Sync',
        title_ar: 'الهوية البصرية لشركة إمداد التقنية',
        title_en: 'Emdad Tech Visual Identity',
        desc_ar: 'تصميم هوية بصرية متميزة مع تصميم واجهات نظام الموارد الداخلي لرفع كفاءة موظفيها.',
        desc_en: 'Designing a unique branding identity and wireframes for internal ERP systems.',
        tech: ['Figma', 'Adobe Illustrator', 'Framer'],
        cat_ar: 'تصميم وهويات',
        cat_en: 'Branding & Design',
    },
    {
        id: 4,
        category: 'dev',
        icon: '🏪',
        color: '#10B981',
        gradient: 'linear-gradient(135deg, #064E3B 0%, #10B981 100%)',
        stat: '+320%',
        statLabel_ar: 'زيادة في المبيعات',
        statLabel_en: 'Sales Increase',
        title_ar: 'متجر إلكتروني لسلسلة أزياء محلية',
        title_en: 'Fashion E-Commerce for Local Brand',
        desc_ar: 'بناء متجر إلكتروني متكامل مع نظام مخزون ذكي وربط بوابات الدفع السعودية الرائدة.',
        desc_en: 'Building a full e-commerce platform with smart inventory and Saudi payment gateways integration.',
        tech: ['Next.js', 'Stripe', 'MongoDB'],
        cat_ar: 'تطوير متاجر',
        cat_en: 'E-Commerce Dev',
    },
    {
        id: 5,
        category: 'ai',
        icon: '🤖',
        color: '#F59E0B',
        gradient: 'linear-gradient(135deg, #78350F 0%, #F59E0B 100%)',
        stat: '-40%',
        statLabel_ar: 'تخفيض تكاليف الدعم',
        statLabel_en: 'Support Cost Reduction',
        title_ar: 'روبوت محادثة لمطعم سعودي',
        title_en: 'AI Chatbot for Saudi Restaurant Chain',
        desc_ar: 'تطوير روبوت محادثة ذكي يتعامل مع الطلبات والاستفسارات بالعربي والإنجليزي على مدار الساعة.',
        desc_en: 'Developing a smart chatbot handling orders and inquiries in Arabic and English 24/7.',
        tech: ['OpenAI', 'Python', 'WhatsApp API'],
        cat_ar: 'ذكاء اصطناعي',
        cat_en: 'AI Solutions',
    },
    {
        id: 6,
        category: 'mkt',
        icon: '🏥',
        color: '#EF4444',
        gradient: 'linear-gradient(135deg, #7F1D1D 0%, #EF4444 100%)',
        stat: '+95%',
        statLabel_ar: 'نمو الحجوزات',
        statLabel_en: 'Booking Growth',
        title_ar: 'حملة تسويق رقمي لعيادة طبية',
        title_en: 'Digital Marketing for Medical Clinic',
        desc_ar: 'إدارة حملات شاملة على جوجل وسناب تطور ومنصات التواصل مع بناء محتوى طبي موثوق.',
        desc_en: 'Managing comprehensive campaigns on Google, Snapchat, and social platforms with trusted medical content.',
        tech: ['Google Ads', 'Snapchat Ads', 'Content'],
        cat_ar: 'تسويق رقمي',
        cat_en: 'Digital Marketing',
    },
];

export default function PortfolioPage() {
    const { lang, toggleLanguage } = useLang();
    const { theme, toggleTheme } = useTheme();
    const t = (key) => translations[lang]?.[key] || key;
    const [filter, setFilter] = useState('all');

    const filtered = filter === 'all' ? projects : projects.filter(p => p.category === filter);
    const filters = [
        { key: 'all', labelKey: 'filter_all' },
        { key: 'dev', labelKey: 'filter_dev' },
        { key: 'mkt', labelKey: 'filter_mkt' },
        { key: 'design', labelKey: 'filter_design' },
        { key: 'ai', labelKey: 'filter_ai' },
    ];

    return (
        <main className={`${theme}-theme`}>
            <div className="glow-bg"></div>
            <div className="mesh-grid"></div>
            <Navbar lang={lang} toggleLanguage={toggleLanguage} theme={theme} toggleTheme={toggleTheme} />

            {/* Page Hero */}
            <section className="page-hero-section">
                <div className="page-hero-content">
                    <div className="hero-badge">{t('hero_badge')}</div>
                    <h1 className="page-hero-title gradient-text">{t('page_title')}</h1>
                    <p className="page-hero-subtitle">{t('page_subtitle')}</p>
                </div>
            </section>

            {/* Stats Bar */}
            <section className="portfolio-stats-section">
                <div className="container">
                    <div className="stats-bar">
                        <div className="stat-item glass-card">
                            <span className="stat-num gradient-text">{t('stat1_num')}</span>
                            <span className="stat-label">{t('stat1_label')}</span>
                        </div>
                        <div className="stat-item glass-card">
                            <span className="stat-num gradient-text">{t('stat2_num')}</span>
                            <span className="stat-label">{t('stat2_label')}</span>
                        </div>
                        <div className="stat-item glass-card">
                            <span className="stat-num gradient-text">{t('stat3_num')}</span>
                            <span className="stat-label">{t('stat3_label')}</span>
                        </div>
                        <div className="stat-item glass-card">
                            <span className="stat-num gradient-text">{t('stat4_num')}</span>
                            <span className="stat-label">{t('stat4_label')}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Portfolio Grid */}
            <section className="portfolio-page-section">
                <div className="container">
                    {/* Filter Buttons */}
                    <div className="portfolio-filters">
                        {filters.map(f => (
                            <button
                                key={f.key}
                                className={`filter-btn ${filter === f.key ? 'active' : ''}`}
                                onClick={() => setFilter(f.key)}
                            >
                                {t(f.labelKey)}
                            </button>
                        ))}
                    </div>

                    {/* Projects Grid */}
                    <div className="portfolio-page-grid">
                        {filtered.map(project => (
                            <div key={project.id} className="portfolio-page-card glass-card">
                                <div className="portfolio-card-header" style={{ background: project.gradient }}>
                                    <div className="portfolio-icon">{project.icon}</div>
                                    <div className="portfolio-stat-badge">
                                        <strong>{project.stat}</strong>
                                        <span>{lang === 'ar' ? project.statLabel_ar : project.statLabel_en}</span>
                                    </div>
                                </div>
                                <div className="portfolio-card-body">
                                    <span className="portfolio-category" style={{ color: project.color }}>
                                        {lang === 'ar' ? project.cat_ar : project.cat_en}
                                    </span>
                                    <h3>{lang === 'ar' ? project.title_ar : project.title_en}</h3>
                                    <p>{lang === 'ar' ? project.desc_ar : project.desc_en}</p>
                                    <div className="portfolio-tech-tags">
                                        {project.tech.map(tech => (
                                            <span key={tech} className="tech-tag">{tech}</span>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="page-cta-section">
                <div className="page-cta-inner glass-card">
                    <h2>{t('cta_title')}</h2>
                    <p>{t('cta_desc')}</p>
                    <a href="/contact" className="btn btn-primary btn-glow">{t('cta_btn')}</a>
                </div>
            </section>

            <Footer lang={lang} />
        </main>
    );
}
