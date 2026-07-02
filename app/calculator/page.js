"use client";

import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLang } from '../components/useLang';
import { useTheme } from '../components/useTheme';

const translations = {
    ar: {
        hero_badge: "🧮 شفافية كاملة",
        page_title: "حاسبة المسار الرقمي",
        page_subtitle: "اختر الخدمات المطلوبة وحجم مشروعك لتقدير المدة الزمنية التقريبية والتكلفة الفورية. نؤمن بالشفافية الكاملة من اللحظة الأولى.",
        calc_type_label: "نوع المشروع الأساسي",
        calc_opt_web: "موقع ويب / نظام SaaS",
        calc_opt_app: "تطبيق جوال (أندرويد/iOS)",
        calc_opt_ecom: "متجر إلكتروني متكامل",
        calc_opt_mkt: "باقة تسويق رقمي ونمو",
        calc_feat_label: "ميزات إضافية للمسار",
        calc_feat_lang: "متعدد اللغات (عربي/إنجليزي)",
        calc_feat_pay: "ربط بوابات دفع محلي/دولي",
        calc_feat_dash: "لوحة تحكم إدارية متقدمة",
        calc_feat_seo: "تجهيز متكامل للـ SEO والأرشفة",
        calc_feat_ai: "دمج الذكاء الاصطناعي (Chatbot / AI)",
        calc_feat_sec: "اشتراك الأمن السيبراني الشهري",
        calc_scale_label: "حجم المنشأة ونطاق العمل",
        calc_scale_1: "ناشئة",
        calc_scale_2: "متوسطة",
        calc_scale_3: "كبرى / جهة حكومية",
        calc_res_time: "الزمن التقريبي للتنفيذ",
        calc_res_cost: "الميزانية التقديرية المقترحة",
        calc_weeks: "أسبوع",
        currency_sar: "ريال سعودي",
        calc_note: "* هذه تقديرات أولية تقريبية. السعر النهائي يُحدد بعد الدراسة التفصيلية للمشروع.",
        calc_cta: "احجز هذا المسار الآن",
        features_label: "الميزات المختارة",
        base_cost_label: "التكلفة الأساسية",
        total_cost_label: "التكلفة الإجمالية التقديرية",
        why_calc_title: "لماذا نقدم حاسبة الأسعار؟",
        why_calc_desc: "نؤمن بأن الشفافية أساس الثقة. نريد أن تبدأ رحلتك معنا وأنت واثق من ميزانيتك.",
        transparency: "شفافية كاملة",
        no_hidden: "لا رسوم مخفية",
        free_consult: "استشارة مجانية",
    },
    en: {
        hero_badge: "🧮 Full Transparency",
        page_title: "Digital Track Calculator",
        page_subtitle: "Select the required services and project size to get an instant estimate of timeline and budget. We believe in transparency from day one.",
        calc_type_label: "Core Project Type",
        calc_opt_web: "Website / SaaS System",
        calc_opt_app: "Mobile App (Android/iOS)",
        calc_opt_ecom: "Integrated E-Commerce",
        calc_opt_mkt: "Performance Marketing Pack",
        calc_feat_label: "Extra Track Features",
        calc_feat_lang: "Bilingual Support (AR/EN)",
        calc_feat_pay: "Payment Gateway Integration",
        calc_feat_dash: "Advanced Admin Dashboard",
        calc_feat_seo: "Professional SEO Setup",
        calc_feat_ai: "AI Integration (Chatbot / AI)",
        calc_feat_sec: "Monthly Cybersecurity Subscription",
        calc_scale_label: "Enterprise Scale & Scope",
        calc_scale_1: "Startup",
        calc_scale_2: "Mid-Sized",
        calc_scale_3: "Enterprise / Gov",
        calc_res_time: "Approximate Development Time",
        calc_res_cost: "Suggested Budget Range",
        calc_weeks: "weeks",
        currency_sar: "SAR",
        calc_note: "* These are preliminary estimates. The final price is determined after a detailed project study.",
        calc_cta: "Book This Track Now",
        features_label: "Selected Features",
        base_cost_label: "Base Cost",
        total_cost_label: "Estimated Total Cost",
        why_calc_title: "Why Do We Offer a Price Calculator?",
        why_calc_desc: "We believe transparency is the foundation of trust. We want you to start your journey with us confident about your budget.",
        transparency: "Full Transparency",
        no_hidden: "No Hidden Fees",
        free_consult: "Free Consultation",
    }
};

const projectTypes = [
    { key: 'web', baseCost: 5000, baseTime: 4, icon: "🌐" },
    { key: 'app', baseCost: 12000, baseTime: 8, icon: "📱" },
    { key: 'ecom', baseCost: 8000, baseTime: 6, icon: "🛒" },
    { key: 'mkt', baseCost: 3000, baseTime: 2, icon: "📢" },
];

const featuresList = [
    { key: 'multilang', costAdd: 1500, timeAdd: 1, transKey: 'calc_feat_lang' },
    { key: 'payment', costAdd: 2000, timeAdd: 1, transKey: 'calc_feat_pay' },
    { key: 'dashboard', costAdd: 3000, timeAdd: 2, transKey: 'calc_feat_dash' },
    { key: 'seo', costAdd: 1000, timeAdd: 1, transKey: 'calc_feat_seo' },
    { key: 'ai', costAdd: 4000, timeAdd: 2, transKey: 'calc_feat_ai' },
    { key: 'security', costAdd: 800, timeAdd: 0, transKey: 'calc_feat_sec' },
];

const scaleMultipliers = [1, 1.8, 3.2];

export default function CalculatorPage() {
    const { lang, toggleLanguage } = useLang();
    const { theme, toggleTheme } = useTheme();
    const t = (key) => translations[lang]?.[key] || key;

    const [calcType, setCalcType] = useState('web');
    const [features, setFeatures] = useState({
        multilang: false, payment: false, dashboard: false, seo: false, ai: false, security: false
    });
    const [calcScale, setCalcScale] = useState(0);

    const selectedType = projectTypes.find(p => p.key === calcType) || projectTypes[0];
    const featureCost = featuresList.reduce((acc, f) => features[f.key] ? acc + f.costAdd : acc, 0);
    const featureTime = featuresList.reduce((acc, f) => features[f.key] ? acc + f.timeAdd : acc, 0);

    const multiplier = scaleMultipliers[calcScale];
    const totalCost = Math.round((selectedType.baseCost + featureCost) * multiplier);
    const totalTime = Math.round((selectedType.baseTime + featureTime) * (calcScale > 0 ? 1 + calcScale * 0.3 : 1));

    const toggleFeature = (key) => setFeatures(prev => ({ ...prev, [key]: !prev[key] }));

    const selectedFeatures = featuresList.filter(f => features[f.key]);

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

            {/* Calculator */}
            <section className="calculator-page-section">
                <div className="container">
                    <div className="calc-layout">
                        {/* Left Panel - Inputs */}
                        <div className="calc-inputs glass-card">
                            {/* Project Type */}
                            <div className="calc-group">
                                <label className="calc-label">{t('calc_type_label')}</label>
                                <div className="calc-type-grid">
                                    {projectTypes.map(type => (
                                        <button
                                            key={type.key}
                                            className={`calc-type-btn ${calcType === type.key ? 'active' : ''}`}
                                            onClick={() => setCalcType(type.key)}
                                        >
                                            <span className="type-icon">{type.icon}</span>
                                            <span>{t(`calc_opt_${type.key}`)}</span>
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Features */}
                            <div className="calc-group">
                                <label className="calc-label">{t('calc_feat_label')}</label>
                                <div className="calc-features-list">
                                    {featuresList.map(f => (
                                        <div
                                            key={f.key}
                                            className={`calc-feature-item ${features[f.key] ? 'active' : ''}`}
                                            onClick={() => toggleFeature(f.key)}
                                        >
                                            <div className="feature-check">
                                                {features[f.key] ? '✓' : '+'}
                                            </div>
                                            <div className="feature-info">
                                                <span className="feature-name">{t(f.transKey)}</span>
                                                <span className="feature-cost">+{f.costAdd.toLocaleString()} {t('currency_sar')}</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Scale */}
                            <div className="calc-group">
                                <label className="calc-label">{t('calc_scale_label')}</label>
                                <div className="calc-scale-btns">
                                    {[0, 1, 2].map(s => (
                                        <button
                                            key={s}
                                            className={`scale-btn ${calcScale === s ? 'active' : ''}`}
                                            onClick={() => setCalcScale(s)}
                                        >
                                            {t(`calc_scale_${s + 1}`)}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Right Panel - Result */}
                        <div className="calc-result-panel">
                            <div className="calc-result-card glass-card">
                                <div className="result-header">
                                    <h3>💡 {lang === 'ar' ? 'التقدير الفوري' : 'Instant Estimate'}</h3>
                                </div>

                                {/* Time */}
                                <div className="result-metric">
                                    <span className="metric-label">⏱ {t('calc_res_time')}</span>
                                    <div className="metric-value">
                                        <span className="metric-num">{totalTime}</span>
                                        <span className="metric-unit">{t('calc_weeks')}</span>
                                    </div>
                                </div>

                                {/* Cost */}
                                <div className="result-metric highlight">
                                    <span className="metric-label">💰 {t('calc_res_cost')}</span>
                                    <div className="metric-value">
                                        <span className="metric-num">{totalCost.toLocaleString()}</span>
                                        <span className="metric-unit">{t('currency_sar')}</span>
                                    </div>
                                </div>

                                {/* Breakdown */}
                                <div className="cost-breakdown">
                                    <div className="breakdown-item">
                                        <span>{t('base_cost_label')}</span>
                                        <span>{(selectedType.baseCost * multiplier).toLocaleString()} {t('currency_sar')}</span>
                                    </div>
                                    {selectedFeatures.map(f => (
                                        <div key={f.key} className="breakdown-item feature-item">
                                            <span>+ {t(f.transKey)}</span>
                                            <span>{(f.costAdd * multiplier).toLocaleString()} {t('currency_sar')}</span>
                                        </div>
                                    ))}
                                    <div className="breakdown-total">
                                        <span>{t('total_cost_label')}</span>
                                        <span className="gradient-text">{totalCost.toLocaleString()} {t('currency_sar')}</span>
                                    </div>
                                </div>

                                <p className="calc-note">{t('calc_note')}</p>

                                <a href="/contact" className="btn btn-primary btn-block btn-glow">{t('calc_cta')}</a>
                            </div>

                            {/* Trust Badges */}
                            <div className="trust-badges">
                                <div className="trust-badge glass-card">
                                    <span>🔍</span>
                                    <span>{t('transparency')}</span>
                                </div>
                                <div className="trust-badge glass-card">
                                    <span>✅</span>
                                    <span>{t('no_hidden')}</span>
                                </div>
                                <div className="trust-badge glass-card">
                                    <span>📞</span>
                                    <span>{t('free_consult')}</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Why Section */}
            <section className="why-calc-section">
                <div className="container text-center">
                    <h2 className="section-title">{t('why_calc_title')}</h2>
                    <p className="section-subtitle">{t('why_calc_desc')}</p>
                </div>
            </section>

            <Footer lang={lang} />
        </main>
    );
}
