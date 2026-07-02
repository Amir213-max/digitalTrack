"use client";

import { useState, useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLang } from '../components/useLang';
import { useTheme } from '../components/useTheme';

const translations = {
    ar: {
        page_title: "المسار الرقمي المتكامل",
        page_subtitle: "دورة حياة مشروعك التقني في مسار واحد متصل. لا تشتت نفسك بين المطورين والمسوقين؛ نحن نغطي الرحلة كاملة.",
        hero_badge: "🛤️ رحلة رقمية متكاملة",
        why_title: "لماذا المسار المتكامل؟",
        why_desc: "الشركات التي تعمل مع فرق متفرقة تخسر 40% من وقتها في التنسيق. مع ديجيتال تراك، مسارك واحد ومتكامل.",
        benefit1_title: "توفير الوقت",
        benefit1_desc: "فريق واحد يعرف مشروعك كاملاً، بلا إعادة شرح ولا تأخير في التسليم.",
        benefit2_title: "جودة متسقة",
        benefit2_desc: "تصميم يخدم البرمجة، وبرمجة تخدم التسويق — كل شيء مُصمم للعمل معاً.",
        benefit3_title: "رؤية شاملة",
        benefit3_desc: "تتبع مشروعك من الفكرة للنتيجة، مع تقارير دورية وشفافية كاملة.",
        steps_title: "مراحل مسارك الرقمي",
        step1_title: "١. التخطيط والاستراتيجية",
        step1_desc: "دراسة فكرة المشروع، تحليل السوق السعودي، بناء خطة العمل وهندسة المتطلبات التقنية بدقة.",
        step1_deliv: "المخرج: وثيقة المواصفات الفنية ومخطط الرحلة.",
        step2_title: "٢. التصميم وتجربة المستخدم",
        step2_desc: "تصميم واجهات احترافية وجذابة (UI/UX) وبناء الهوية البصرية المتكاملة التي تعبر عن قيم مشروعك.",
        step2_deliv: "المخرج: النماذج الأولية التفاعلية والهوية البصرية.",
        step3_title: "٣. البرمجة والتطوير المخصص",
        step3_desc: "برمجة الأنظمة والمواقع وتطبيقات الأندرويد والـ iOS بأحدث التقنيات وأعلى معايير الحماية والأداء.",
        step3_deliv: "المخرج: الكود البرمجي النظيف والتطبيق الفعلي للأنظمة.",
        step4_title: "٤. التكامل السحابي والربط",
        step4_desc: "ربط الأنظمة ببوابات الدفع، مزودي الشحن، الـ APIs المختلفة، وتهيئة السيرفرات السحابية الآمنة.",
        step4_deliv: "المخرج: نظام متكامل ومربوط بالكامل وجاهز للتشغيل.",
        step5_title: "٥. التسويق الرقمي والنمو",
        step5_desc: "حملات تسويقية ذكية موجهة بالأداء، تحسين محركات البحث SEO، وإستراتيجيات النمو لزيادة مبيعاتك.",
        step5_deliv: "المخرج: مبيعات متزايدة، عائد استثماري، وتحليلات واضحة.",
        step6_title: "٦. الدعم والتطوير المستمر",
        step6_desc: "مراقبة الأداء، سد الثغرات الأمنية، التحديث المستمر وفق متطلبات السوق وتقييمات العملاء.",
        step6_deliv: "المخرج: استدامة التشغيل وتحديثات الأنظمة الدورية.",
        cta_title: "جاهز لتبدأ مسارك؟",
        cta_desc: "احجز استشارة مجانية الآن واكتشف كيف يمكننا أن نبني مسارك الرقمي المتكامل.",
        cta_btn: "احجز استشارة مجانية",
    },
    en: {
        page_title: "The Integrated Digital Pathway",
        page_subtitle: "Your technical project's lifecycle in a single connected path. Don't scatter yourself between coders and marketers; we cover the whole journey.",
        hero_badge: "🛤️ Complete Digital Journey",
        why_title: "Why an Integrated Track?",
        why_desc: "Companies working with scattered teams waste 40% of their time on coordination. With Digital Track, one path, fully integrated.",
        benefit1_title: "Save Time",
        benefit1_desc: "One team that knows your full project — no re-explaining, no delivery delays.",
        benefit2_title: "Consistent Quality",
        benefit2_desc: "Design that serves development, and development that serves marketing — everything built to work together.",
        benefit3_title: "Full Visibility",
        benefit3_desc: "Track your project from idea to results with periodic reports and complete transparency.",
        steps_title: "Your Digital Track Phases",
        step1_title: "1. Strategy & Blueprint",
        step1_desc: "Studying project concept, analyzing the Saudi market, drafting roadmap and engineering precise tech specifications.",
        step1_deliv: "Deliverable: Technical specifications document & blueprint.",
        step2_title: "2. UI/UX & Brand Identity",
        step2_desc: "Designing stunning, user-friendly interfaces (UI/UX) and creating a unified visual identity reflecting your brand values.",
        step2_deliv: "Deliverable: Interactive mockups and visual guidelines.",
        step3_title: "3. Custom Development",
        step3_desc: "Coding platforms, websites, Android & iOS mobile apps using modern tech, focusing on robust security and blazing performance.",
        step3_deliv: "Deliverable: Clean source code and running software systems.",
        step4_title: "4. Cloud Integration & Launch",
        step4_desc: "Connecting payment gateways, shipping providers, APIs, and provisioning secure cloud environments.",
        step4_deliv: "Deliverable: Fully integrated, launch-ready system.",
        step5_title: "5. Performance Marketing",
        step5_desc: "Smart performance-driven marketing campaigns, local SEO, and optimization strategies to multiply your sales.",
        step5_deliv: "Deliverable: Growing sales, ROI tracking, and analytics reports.",
        step6_title: "6. Evolution & Scaling Support",
        step6_desc: "Monitoring performance metrics, patching security flaws, and continuously updating systems based on user feedback.",
        step6_deliv: "Deliverable: Operational stability and periodic software updates.",
        cta_title: "Ready to Start Your Track?",
        cta_desc: "Book a free consultation now and discover how we can build your complete digital pathway.",
        cta_btn: "Book Free Consultation",
    }
};

const steps = [
    { icon: "📋", num: "1", keyPrefix: "step1", color: "#5B8DEF" },
    { icon: "🎨", num: "2", keyPrefix: "step2", color: "#06B6D4" },
    { icon: "💻", num: "3", keyPrefix: "step3", color: "#8B5CF6" },
    { icon: "🔗", num: "4", keyPrefix: "step4", color: "#10B981" },
    { icon: "📈", num: "5", keyPrefix: "step5", color: "#F59E0B" },
    { icon: "🔄", num: "6", keyPrefix: "step6", color: "#EF4444" },
];

export default function TrackPage() {
    const { lang, toggleLanguage } = useLang();
    const { theme, toggleTheme } = useTheme();
    const [visibleSteps, setVisibleSteps] = useState([]);
    const stepsRef = useRef([]);

    const t = (key) => translations[lang]?.[key] || key;

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const index = parseInt(entry.target.dataset.index);
                        setVisibleSteps(prev => [...new Set([...prev, index])]);
                    }
                });
            },
            { threshold: 0.2 }
        );

        stepsRef.current.forEach(ref => {
            if (ref) observer.observe(ref);
        });

        return () => observer.disconnect();
    }, []);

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
                <div className="page-hero-decoration">
                    <div className="floating-orb orb-1"></div>
                    <div className="floating-orb orb-2"></div>
                    <div className="floating-orb orb-3"></div>
                </div>
            </section>

            {/* Why Section */}
            <section className="track-why-section">
                <div className="container">
                    <div className="section-header text-center">
                        <h2 className="section-title">{t('why_title')}</h2>
                        <p className="section-subtitle">{t('why_desc')}</p>
                    </div>
                    <div className="benefits-grid">
                        <div className="benefit-card glass-card">
                            <div className="benefit-icon">⏱️</div>
                            <h3>{t('benefit1_title')}</h3>
                            <p>{t('benefit1_desc')}</p>
                        </div>
                        <div className="benefit-card glass-card">
                            <div className="benefit-icon">✨</div>
                            <h3>{t('benefit2_title')}</h3>
                            <p>{t('benefit2_desc')}</p>
                        </div>
                        <div className="benefit-card glass-card">
                            <div className="benefit-icon">🔍</div>
                            <h3>{t('benefit3_title')}</h3>
                            <p>{t('benefit3_desc')}</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Steps Timeline */}
            <section className="track-steps-section">
                <div className="container">
                    <div className="section-header text-center">
                        <h2 className="section-title">{t('steps_title')}</h2>
                    </div>
                    <div className="track-timeline">
                        <div className="timeline-line"></div>
                        {steps.map((step, i) => (
                            <div
                                key={i}
                                className={`timeline-item ${i % 2 === 0 ? 'left' : 'right'} ${visibleSteps.includes(i) ? 'visible' : ''}`}
                                data-index={i}
                                ref={el => stepsRef.current[i] = el}
                            >
                                <div className="timeline-dot" style={{ borderColor: step.color }}>
                                    <span>{step.num}</span>
                                </div>
                                <div className="timeline-card glass-card">
                                    <div className="timeline-icon">{step.icon}</div>
                                    <h3 style={{ color: step.color }}>{t(`${step.keyPrefix}_title`)}</h3>
                                    <p>{t(`${step.keyPrefix}_desc`)}</p>
                                    <div className="timeline-deliverable">
                                        <span>📌 {t(`${step.keyPrefix}_deliv`)}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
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
