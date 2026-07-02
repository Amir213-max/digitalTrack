"use client";

import { useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLang } from '../components/useLang';
import { useTheme } from '../components/useTheme';

const translations = {
    ar: {
        hero_badge: "💡 خدمات متخصصة",
        page_title: "خدمات المسار الاحترافية",
        page_subtitle: "نقدم خدمات متكاملة تضمن انتقال مشروعك من مجرد فكرة إلى تطبيق ناجح وقابل للتوسع.",
        serv1_title: "تطوير البرمجيات والتطبيقات",
        serv1_desc: "بناء تطبيقات الجوال (iOS, Android)، المواقع والمنصات التفاعلية، وأنظمة الـ SaaS المتقدمة والمصممة لتتحمل ضغط ملايين الزوار.",
        serv1_b1: "تطبيقات الهواتف الذكية الهجينة والأصلية",
        serv1_b2: "مواقع ومتاجر إلكترونية عالية الأداء",
        serv1_b3: "أنظمة تخطيط الموارد ERP وأنظمة الـ SaaS",
        serv1_tech1: "React / Next.js",
        serv1_tech2: "Flutter / React Native",
        serv1_tech3: "Node.js / Python",
        serv2_title: "التسويق بالأداء والنمو",
        serv2_desc: "نهج تسويقي علمي يعتمد على تحليل البيانات والأرقام. نصنع ونقود الحملات الإعلانية المدفوعة على السوشيال ميديا وجوجل، ونحسن ترتيبك في محركات البحث.",
        serv2_b1: "حملات إعلانية مدفوعة ومدروسة العائد",
        serv2_b2: "تحسين محركات البحث المحلي والعالمي SEO",
        serv2_b3: "تهيئة وإعداد قنوات وأدوات التحليل المتقدمة",
        serv2_tech1: "Google Ads",
        serv2_tech2: "Meta Ads",
        serv2_tech3: "SEMrush / Ahrefs",
        serv3_title: "تصميم الهوية وتجربة المستخدم",
        serv3_desc: "نبتكر هويات بصرية لا تُنسى تبني الثقة لدى عملائك. نقوم بتصميم نماذج تجربة المستخدم (UI/UX) بعد دراسة دقيقة لسلوك المستخدم.",
        serv3_b1: "تصميم واجهات المستخدم للمواقع والتطبيقات",
        serv3_b2: "تطوير الهوية التجارية والأدلة البصرية للشركات",
        serv3_b3: "بناء النماذج الأولية واختبار قابلية الاستخدام",
        serv3_tech1: "Figma / Adobe XD",
        serv3_tech2: "Adobe Illustrator",
        serv3_tech3: "Framer",
        serv4_title: "الأتمتة والذكاء الاصطناعي",
        serv4_desc: "دمج حلول الذكاء الاصطناعي وأتمتة العمليات التجارية لرفع كفاءة أعمالك وتقليل التكاليف التشغيلية بشكل ملحوظ.",
        serv4_b1: "روبوتات المحادثة الذكية للدعم والمبيعات",
        serv4_b2: "أتمتة سير العمل وتكامل الأنظمة",
        serv4_b3: "تحليل البيانات والتقارير الذكية",
        serv4_tech1: "OpenAI API",
        serv4_tech2: "n8n / Zapier",
        serv4_tech3: "Python / LangChain",
        serv5_title: "الأمن السيبراني والبنية التحتية",
        serv5_desc: "حماية منظومتك الرقمية من التهديدات الإلكترونية وتأمين البيانات بأعلى معايير الحماية المعتمدة عالمياً.",
        serv5_b1: "اختبار الاختراق وتقييم الثغرات",
        serv5_b2: "تأمين الخوادم والبنية التحتية السحابية",
        serv5_b3: "مراقبة الأمن على مدار الساعة",
        serv5_tech1: "AWS / Azure",
        serv5_tech2: "Cloudflare",
        serv5_tech3: "SSL / VPN",
        serv6_title: "الدعم الفني والصيانة",
        serv6_desc: "فريق دعم تقني متاح على مدار الساعة لضمان استمرارية عمل أنظمتك وحل أي مشكلات فور ظهورها.",
        serv6_b1: "دعم تقني على مدار الساعة 24/7",
        serv6_b2: "تحديثات دورية وصيانة وقائية",
        serv6_b3: "نسخ احتياطي وتعافي من الكوارث",
        serv6_tech1: "SLA مضمون",
        serv6_tech2: "مراقبة حية",
        serv6_tech3: "تقارير شهرية",
        process_title: "كيف نعمل معك؟",
        process_step1: "استشارة مجانية",
        process_step2: "دراسة وتخطيط",
        process_step3: "تصميم وتطوير",
        process_step4: "اختبار وإطلاق",
        process_step5: "متابعة ونمو",
        cta_title: "اكتشف الخدمة المناسبة لمشروعك",
        cta_desc: "تحدث مع خبرائنا التقنيين مجاناً وسنبني لك مقترحاً يناسب احتياجاتك وميزانيتك.",
        cta_btn: "احصل على استشارة مجانية",
    },
    en: {
        hero_badge: "💡 Specialized Services",
        page_title: "Professional Track Services",
        page_subtitle: "We offer integrated services ensuring your project scales smoothly from a simple draft to a successful enterprise.",
        serv1_title: "Software & App Development",
        serv1_desc: "Building mobile apps (iOS, Android), responsive websites, and advanced SaaS systems designed to withstand millions of requests using clean code and scalable cloud infrastructure.",
        serv1_b1: "Hybrid and native mobile applications",
        serv1_b2: "High-performance websites & e-commerce",
        serv1_b3: "ERP systems and custom SaaS platforms",
        serv1_tech1: "React / Next.js",
        serv1_tech2: "Flutter / React Native",
        serv1_tech3: "Node.js / Python",
        serv2_title: "Performance & Growth Marketing",
        serv2_desc: "A scientific marketing methodology rooted in data analytics. We build and manage advertising campaigns on Google/socials, and optimize SEO for maximum ROI.",
        serv2_b1: "Targeted paid advertising with measured returns",
        serv2_b2: "Local and international Search Engine Optimization",
        serv2_b3: "Advanced tracking setup and analytics configuration",
        serv2_tech1: "Google Ads",
        serv2_tech2: "Meta Ads",
        serv2_tech3: "SEMrush / Ahrefs",
        serv3_title: "UI/UX & Brand Design",
        serv3_desc: "Creating memorable visual identities that build trust. We design interface wireframes and mockups based on user behavior analysis to increase sales conversions.",
        serv3_b1: "User interface design for websites and apps",
        serv3_b2: "Brand identity development & visual guidelines",
        serv3_b3: "Interactive prototyping and usability testing",
        serv3_tech1: "Figma / Adobe XD",
        serv3_tech2: "Adobe Illustrator",
        serv3_tech3: "Framer",
        serv4_title: "AI & Automation",
        serv4_desc: "Integrating AI solutions and automating business processes to boost your efficiency and significantly reduce operational costs.",
        serv4_b1: "Smart chatbots for support and sales",
        serv4_b2: "Workflow automation and system integration",
        serv4_b3: "Data analytics and smart reporting",
        serv4_tech1: "OpenAI API",
        serv4_tech2: "n8n / Zapier",
        serv4_tech3: "Python / LangChain",
        serv5_title: "Cybersecurity & Infrastructure",
        serv5_desc: "Protecting your digital ecosystem from cyber threats and securing data with the highest internationally recognized protection standards.",
        serv5_b1: "Penetration testing and vulnerability assessment",
        serv5_b2: "Server and cloud infrastructure hardening",
        serv5_b3: "24/7 security monitoring",
        serv5_tech1: "AWS / Azure",
        serv5_tech2: "Cloudflare",
        serv5_tech3: "SSL / VPN",
        serv6_title: "Technical Support & Maintenance",
        serv6_desc: "A technical support team available around the clock to ensure your systems keep running and resolve any issues as they arise.",
        serv6_b1: "24/7 technical support",
        serv6_b2: "Periodic updates and preventive maintenance",
        serv6_b3: "Backup and disaster recovery",
        serv6_tech1: "Guaranteed SLA",
        serv6_tech2: "Live monitoring",
        serv6_tech3: "Monthly reports",
        process_title: "How We Work With You",
        process_step1: "Free Consultation",
        process_step2: "Study & Planning",
        process_step3: "Design & Development",
        process_step4: "Testing & Launch",
        process_step5: "Follow-up & Growth",
        cta_title: "Find the Right Service for Your Project",
        cta_desc: "Talk to our technical experts for free and we'll build a tailored proposal matching your needs and budget.",
        cta_btn: "Get a Free Consultation",
    }
};

const services = [
    { keyPrefix: "serv1", icon: "💻", color: "#5B8DEF", gradient: "linear-gradient(135deg, #1E3A8A, #5B8DEF)" },
    { keyPrefix: "serv2", icon: "📈", color: "#06B6D4", gradient: "linear-gradient(135deg, #0C4A6E, #06B6D4)" },
    { keyPrefix: "serv3", icon: "🎨", color: "#8B5CF6", gradient: "linear-gradient(135deg, #4C1D95, #8B5CF6)" },
    { keyPrefix: "serv4", icon: "🤖", color: "#10B981", gradient: "linear-gradient(135deg, #064E3B, #10B981)" },
    { keyPrefix: "serv5", icon: "🔒", color: "#F59E0B", gradient: "linear-gradient(135deg, #78350F, #F59E0B)" },
    { keyPrefix: "serv6", icon: "🛠️", color: "#EF4444", gradient: "linear-gradient(135deg, #7F1D1D, #EF4444)" },
];

export default function ServicesPage() {
    const { lang, toggleLanguage } = useLang();
    const { theme, toggleTheme } = useTheme();
    const t = (key) => translations[lang]?.[key] || key;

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
                </div>
            </section>

            {/* Services Grid */}
            <section className="services-page-section">
                <div className="container">
                    <div className="services-page-grid">
                        {services.map((svc, i) => (
                            <div key={i} className="service-page-card glass-card" style={{ '--card-color': svc.color }}>
                                <div className="service-card-header" style={{ background: svc.gradient }}>
                                    <div className="service-icon-lg">{svc.icon}</div>
                                </div>
                                <div className="service-card-body">
                                    <h3 style={{ color: svc.color }}>{t(`${svc.keyPrefix}_title`)}</h3>
                                    <p>{t(`${svc.keyPrefix}_desc`)}</p>
                                    <ul className="service-features-list">
                                        <li>✓ {t(`${svc.keyPrefix}_b1`)}</li>
                                        <li>✓ {t(`${svc.keyPrefix}_b2`)}</li>
                                        <li>✓ {t(`${svc.keyPrefix}_b3`)}</li>
                                    </ul>
                                    <div className="service-tech-tags">
                                        <span className="tech-tag">{t(`${svc.keyPrefix}_tech1`)}</span>
                                        <span className="tech-tag">{t(`${svc.keyPrefix}_tech2`)}</span>
                                        <span className="tech-tag">{t(`${svc.keyPrefix}_tech3`)}</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Process Steps */}
            <section className="process-section">
                <div className="container">
                    <div className="section-header text-center">
                        <h2 className="section-title">{t('process_title')}</h2>
                    </div>
                    <div className="process-steps">
                        {['process_step1','process_step2','process_step3','process_step4','process_step5'].map((key, i) => (
                            <div key={i} className="process-step">
                                <div className="process-step-num">{i + 1}</div>
                                <p>{t(key)}</p>
                                {i < 4 && <div className="process-arrow">→</div>}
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
