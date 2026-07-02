"use client";

import { useState, useEffect, useRef } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLang } from '../components/useLang';
import { useTheme } from '../components/useTheme';

const translations = {
    ar: {
        hero_badge: "💎 ما نؤمن به",
        page_title: "القيم التي تقود مسارنا",
        page_subtitle: "نلتزم بمعايير صارمة تضمن تقديم قيمة حقيقية وقابلة للقياس لكل شريك نجاح.",
        val1_title: "الثقة والشفافية",
        val1_desc: "نؤمن بالوضوح التام في التسعير وفي الأرقام المحققة من حملاتنا التسويقية والتقارير الدورية.",
        val1_detail: "كل ريال تنفقه معنا له تقرير واضح وشفاف. لا أرقام مضخمة، لا وعود فارغة — فقط نتائج حقيقية يمكنك قياسها.",
        val2_title: "الابتكار التقني",
        val2_desc: "نوظف أحدث الأطر البرمجية والذكاء الاصطناعي لبناء حلول تنافسية ومستدامة.",
        val2_detail: "نتابع أحدث التقنيات عالمياً ونطبقها على مشاريعنا السعودية. من الذكاء الاصطناعي إلى Cloud Native — دائماً في الطليعة.",
        val3_title: "تكامل الخدمات",
        val3_desc: "برمجة متينة وتصميم رائع متكامل مع تسويق قوي، تجتمع كلها تحت سقف واحد وفي مسار واحد.",
        val3_detail: "لا نفصل التصميم عن البرمجة، ولا البرمجة عن التسويق. كل عنصر في مسارك يتكامل مع الآخر لخدمة هدف واحد: نجاح أعمالك.",
        val4_title: "شريك النمو",
        val4_desc: "لسنا مجرد منفذ كود، بل شركاء نجاح نهتم بنمو أعمالك ونقيس تميزنا بنسبة نجاحك المالي.",
        val4_detail: "نجاحك هو نجاحنا. نبني علاقات طويلة الأمد قائمة على الثقة والنتائج، ونشارك شركاءنا في كل مرحلة من رحلة النمو.",
        val5_title: "الجودة بلا تنازل",
        val5_desc: "كل مشروع يمر بمراحل مراجعة صارمة قبل التسليم لضمان أعلى معايير الجودة والأداء.",
        val5_detail: "نعتمد معايير دولية للكود البرمجي، ونتبع منهجيات Agile في الإدارة، ونختبر كل تفصيلة قبل أن تصل لعميلنا.",
        val6_title: "الالتزام بالمواعيد",
        val6_desc: "نحترم وقتك ونلتزم بالجداول الزمنية المتفق عليها مع مرونة كافية لمتطلبات التطوير.",
        val6_detail: "90% من مشاريعنا تُسلَّم في الموعد المحدد أو قبله. التأخير استثناء عندنا وليس قاعدة، ونخبرك دائماً مسبقاً.",
        team_title: "فريق يقود مسارك",
        team_subtitle: "خبرات متنوعة ومتكاملة تضمن تغطية كل جانب من جوانب مسارك الرقمي.",
        role1: "المدير التقني",
        role2: "مطور برمجيات أول",
        role3: "مصمم UI/UX",
        role4: "خبير التسويق الرقمي",
        cta_title: "تشارك قيمنا؟ انضم إلى مسارنا",
        cta_desc: "نعمل مع شركاء يؤمنون بالجودة والشفافية والنمو المستدام.",
        cta_btn: "ابدأ شراكتك معنا",
    },
    en: {
        hero_badge: "💎 What We Believe In",
        page_title: "Values Leading Our Track",
        page_subtitle: "We hold ourselves to strict standards ensuring real, measurable value for every growth partner.",
        val1_title: "Trust & Transparency",
        val1_desc: "We ensure total clarity in pricing, campaign numbers, performance metrics, and regular reports.",
        val1_detail: "Every riyal you spend with us has a clear, transparent report. No inflated numbers, no empty promises — only real results you can measure.",
        val2_title: "Technical Innovation",
        val2_desc: "We utilize modern frameworks and AI services to build scalable, highly competitive systems.",
        val2_detail: "We track the latest global tech trends and apply them to Saudi projects. From AI to Cloud Native — always at the forefront.",
        val3_title: "Integrated Ecosystem",
        val3_desc: "Solid programming, stunning design, and smart marketing combined together under one single track.",
        val3_detail: "We don't separate design from development, or development from marketing. Every element of your track integrates to serve one goal: your business success.",
        val4_title: "Growth Partner",
        val4_desc: "We are not just code executors; we care about your financial returns and measure our success by your scaling.",
        val4_detail: "Your success is our success. We build long-term trust-based relationships and stand alongside our partners at every growth stage.",
        val5_title: "Uncompromised Quality",
        val5_desc: "Every project passes strict review stages before delivery to ensure the highest quality and performance standards.",
        val5_detail: "We apply international code standards, follow Agile methodologies, and test every detail before it reaches our client.",
        val6_title: "On-Time Commitment",
        val6_desc: "We respect your time and adhere to agreed timelines with enough flexibility for development requirements.",
        val6_detail: "90% of our projects are delivered on or before schedule. Delays are exceptions with us, not the rule — and we always notify you in advance.",
        team_title: "The Team Leading Your Track",
        team_subtitle: "Diverse and complementary expertise ensuring full coverage of every aspect of your digital pathway.",
        role1: "Chief Technology Officer",
        role2: "Senior Software Developer",
        role3: "UI/UX Designer",
        role4: "Digital Marketing Expert",
        cta_title: "Share Our Values? Join Our Track",
        cta_desc: "We work with partners who believe in quality, transparency, and sustainable growth.",
        cta_btn: "Start Your Partnership",
    }
};

const values = [
    { keyPrefix: 'val1', icon: '🤝', color: '#5B8DEF' },
    { keyPrefix: 'val2', icon: '🚀', color: '#06B6D4' },
    { keyPrefix: 'val3', icon: '🔗', color: '#8B5CF6' },
    { keyPrefix: 'val4', icon: '📈', color: '#10B981' },
    { keyPrefix: 'val5', icon: '⭐', color: '#F59E0B' },
    { keyPrefix: 'val6', icon: '⏰', color: '#EF4444' },
];

const team = [
    { emoji: '👨‍💼', roleKey: 'role1', color: '#5B8DEF', exp: '8+' },
    { emoji: '👨‍💻', roleKey: 'role2', color: '#06B6D4', exp: '6+' },
    { emoji: '🧑‍🎨', roleKey: 'role3', color: '#8B5CF6', exp: '5+' },
    { emoji: '📊', roleKey: 'role4', color: '#10B981', exp: '7+' },
];

export default function ValuesPage() {
    const { lang, toggleLanguage } = useLang();
    const { theme, toggleTheme } = useTheme();
    const t = (key) => translations[lang]?.[key] || key;
    const [activeVal, setActiveVal] = useState(null);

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

            {/* Values Grid */}
            <section className="values-page-section">
                <div className="container">
                    <div className="values-page-grid">
                        {values.map((val, i) => (
                            <div
                                key={i}
                                className={`value-page-card glass-card ${activeVal === i ? 'expanded' : ''}`}
                                onClick={() => setActiveVal(activeVal === i ? null : i)}
                                style={{ '--val-color': val.color }}
                            >
                                <div className="value-card-icon" style={{ background: `${val.color}20`, borderColor: `${val.color}40` }}>
                                    <span>{val.icon}</span>
                                </div>
                                <h3 style={{ color: val.color }}>{t(`${val.keyPrefix}_title`)}</h3>
                                <p className="val-desc">{t(`${val.keyPrefix}_desc`)}</p>
                                <div className={`val-detail ${activeVal === i ? 'visible' : ''}`}>
                                    <p>{t(`${val.keyPrefix}_detail`)}</p>
                                </div>
                                <button className="val-expand-btn" style={{ color: val.color }}>
                                    {activeVal === i ? '▲' : '▼'}
                                </button>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Team Section */}
            <section className="team-section">
                <div className="container">
                    <div className="section-header text-center">
                        <h2 className="section-title">{t('team_title')}</h2>
                        <p className="section-subtitle">{t('team_subtitle')}</p>
                    </div>
                    <div className="team-grid">
                        {team.map((member, i) => (
                            <div key={i} className="team-card glass-card">
                                <div className="team-avatar" style={{ background: `${member.color}20`, borderColor: `${member.color}50` }}>
                                    <span className="team-emoji">{member.emoji}</span>
                                </div>
                                <div className="team-info">
                                    <p className="team-role" style={{ color: member.color }}>{t(member.roleKey)}</p>
                                    <span className="team-exp">{member.exp} {lang === 'ar' ? 'سنوات خبرة' : 'Years Exp.'}</span>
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
