"use client";

import { useState } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { useLang } from '../components/useLang';
import { useTheme } from '../components/useTheme';

const translations = {
    ar: {
        hero_badge: "📬 نحن هنا لك",
        page_title: "ابدأ مسارك الإلكتروني اليوم",
        page_subtitle: "تواصل معنا الآن، وسيقوم مستشارنا التقني بمناقشة فكرتك وتحويلها إلى خريطة طريق واضحة خلال 24 ساعة.",
        form_title: "أرسل لنا تفاصيل مشروعك",
        form_label_name: "الاسم الكريم",
        form_label_email: "البريد الإلكتروني",
        form_label_phone: "رقم الجوال (مثال: +966 5xxxxxxxx)",
        form_label_service: "الخدمة المطلوبة",
        opt_default: "اختر الخدمة...",
        opt_web: "تطوير موقع أو نظام",
        opt_app: "تطوير تطبيق جوال",
        opt_mkt: "خدمات التسويق الرقمي",
        opt_design: "تصميم الهوية البصرية",
        opt_ai: "حلول الذكاء الاصطناعي",
        opt_other: "أخرى",
        form_label_msg: "تفاصيل المشروع أو مسار عملك المفضل...",
        form_submit: "إرسال تفاصيل المسار",
        form_success_title: "تم استلام طلبك بنجاح! ✅",
        form_success_desc: "تم تسجيل مسارك الرقمي، وسنقوم بالاتصال بك هاتفياً خلال الساعات القادمة.",
        form_success_close: "إرسال طلب آخر",
        contact_info_title: "معلومات الاتصال بالوكالة",
        contact_info_desc: "نرحب بزيارتكم في مقراتنا أو الاتصال بنا في أي وقت.",
        info_loc: "المقر الرئيسي",
        info_mail: "البريد الإلكتروني",
        info_phone: "الهاتف المباشر",
        info_hours: "ساعات العمل",
        hours_val: "الأحد — الخميس، ٩ ص — ٦ م",
        social_title: "تابعنا على السوشيال",
        vision_text: "شريك فخور في تحقيق رؤية المملكة 2030 بالتحول الرقمي",
        faq_title: "الأسئلة الشائعة",
        faq1_q: "كم تستغرق مدة تنفيذ المشروع؟",
        faq1_a: "تختلف المدة حسب نوع وحجم المشروع. يمكنك استخدام حاسبتنا للحصول على تقدير أولي دقيق.",
        faq2_q: "هل تعملون مع الشركات الناشئة؟",
        faq2_a: "نعم، نرحب بالشركات الناشئة ولدينا باقات مرنة تناسب الميزانيات المختلفة.",
        faq3_q: "ما طرق الدفع المتاحة؟",
        faq3_a: "نقبل التحويل البنكي، بطاقات الائتمان، ومدى. يمكن الدفع على مراحل متفق عليها.",
        faq4_q: "هل تقدمون خدمات الدعم بعد التسليم؟",
        faq4_a: "نعم، نوفر باقات دعم ما بعد التسليم تشمل الصيانة والتحديثات والمراقبة المستمرة.",
    },
    en: {
        hero_badge: "📬 We're Here For You",
        page_title: "Start Your Digital Track Today",
        page_subtitle: "Reach out now, and our technical consultant will schedule a call to design your roadmap within 24 hours.",
        form_title: "Send Us Your Project Details",
        form_label_name: "Full Name",
        form_label_email: "Email Address",
        form_label_phone: "Phone Number (e.g. +966 5xxxxxxxx)",
        form_label_service: "Required Service",
        opt_default: "Select service...",
        opt_web: "Website / System Development",
        opt_app: "Mobile App Development",
        opt_mkt: "Digital Marketing Services",
        opt_design: "Visual Identity Design",
        opt_ai: "AI Solutions",
        opt_other: "Other",
        form_label_msg: "Describe your project or preferred path details...",
        form_submit: "Send Track Details",
        form_success_title: "Request Received Successfully! ✅",
        form_success_desc: "Your digital track request has been recorded. Our team will contact you shortly.",
        form_success_close: "Send Another Request",
        contact_info_title: "Agency Contact Information",
        contact_info_desc: "You are welcome to visit our offices or contact us via any channel below.",
        info_loc: "Headquarters",
        info_mail: "Email Us",
        info_phone: "Direct Phone",
        info_hours: "Working Hours",
        hours_val: "Sun — Thu, 9 AM — 6 PM",
        social_title: "Follow Us On Social",
        vision_text: "Proud partner in achieving Saudi Vision 2030 through digital scaling",
        faq_title: "Frequently Asked Questions",
        faq1_q: "How long does a project take to complete?",
        faq1_a: "Duration varies by project type and size. Use our calculator for an accurate preliminary estimate.",
        faq2_q: "Do you work with startups?",
        faq2_a: "Yes, we welcome startups with flexible packages fitting various budget ranges.",
        faq3_q: "What payment methods are available?",
        faq3_a: "We accept bank transfers, credit cards, and Mada. Payments can be split into agreed milestones.",
        faq4_q: "Do you provide post-delivery support?",
        faq4_a: "Yes, we offer post-delivery support packages covering maintenance, updates, and continuous monitoring.",
    }
};

export default function ContactPage() {
    const { lang, toggleLanguage } = useLang();
    const { theme, toggleTheme } = useTheme();
    const t = (key) => translations[lang]?.[key] || key;
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', service: '', message: '' });
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [openFaq, setOpenFaq] = useState(null);

    const handleSubmit = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setTimeout(() => {
            setIsSubmitting(false);
            setIsSubmitted(true);
            setFormData({ name: '', email: '', phone: '', service: '', message: '' });
        }, 1200);
    };

    const faqs = [
        { q: 'faq1_q', a: 'faq1_a' },
        { q: 'faq2_q', a: 'faq2_a' },
        { q: 'faq3_q', a: 'faq3_a' },
        { q: 'faq4_q', a: 'faq4_a' },
    ];

    if (isSubmitted) {
        return (
            <main className={`${theme}-theme`}>
                <div className="glow-bg"></div>
                <div className="mesh-grid"></div>
                <Navbar lang={lang} toggleLanguage={toggleLanguage} theme={theme} toggleTheme={toggleTheme} />
                <section className="contact-success-page">
                    <div className="success-page-box glass-card">
                        <div className="success-icon-lg">✅</div>
                        <h2>{t('form_success_title')}</h2>
                        <p>{t('form_success_desc')}</p>
                        <button className="btn btn-primary btn-glow" onClick={() => setIsSubmitted(false)}>
                            {t('form_success_close')}
                        </button>
                    </div>
                </section>
                <Footer lang={lang} />
            </main>
        );
    }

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

            {/* Contact Layout */}
            <section className="contact-page-section">
                <div className="container">
                    <div className="contact-page-layout">
                        {/* Form */}
                        <div className="contact-form-side">
                            <div className="glass-card contact-form-card">
                                <h2>{t('form_title')}</h2>
                                <form onSubmit={handleSubmit} className="contact-page-form">
                                    <div className="form-row">
                                        <div className="form-group">
                                            <input
                                                type="text"
                                                id="contact-name"
                                                required
                                                placeholder=" "
                                                value={formData.name}
                                                onChange={e => setFormData({...formData, name: e.target.value})}
                                                className={formData.name ? 'has-val' : ''}
                                            />
                                            <label htmlFor="contact-name">{t('form_label_name')}</label>
                                        </div>
                                        <div className="form-group">
                                            <input
                                                type="email"
                                                id="contact-email"
                                                required
                                                placeholder=" "
                                                value={formData.email}
                                                onChange={e => setFormData({...formData, email: e.target.value})}
                                                className={formData.email ? 'has-val' : ''}
                                            />
                                            <label htmlFor="contact-email">{t('form_label_email')}</label>
                                        </div>
                                    </div>

                                    <div className="form-row">
                                        <div className="form-group">
                                            <input
                                                type="tel"
                                                id="contact-phone"
                                                required
                                                placeholder=" "
                                                value={formData.phone}
                                                onChange={e => setFormData({...formData, phone: e.target.value})}
                                                className={formData.phone ? 'has-val' : ''}
                                            />
                                            <label htmlFor="contact-phone">{t('form_label_phone')}</label>
                                        </div>
                                        <div className="form-group form-group-select">
                                            <select
                                                id="contact-service"
                                                value={formData.service}
                                                onChange={e => setFormData({...formData, service: e.target.value})}
                                                className={`contact-select ${formData.service ? 'has-val' : ''}`}
                                            >
                                                <option value="">{t('opt_default')}</option>
                                                <option value="web">{t('opt_web')}</option>
                                                <option value="app">{t('opt_app')}</option>
                                                <option value="mkt">{t('opt_mkt')}</option>
                                                <option value="design">{t('opt_design')}</option>
                                                <option value="ai">{t('opt_ai')}</option>
                                                <option value="other">{t('opt_other')}</option>
                                            </select>
                                            <label htmlFor="contact-service" className="select-label">{t('form_label_service')}</label>
                                        </div>
                                    </div>

                                    <div className="form-group">
                                        <textarea
                                            id="contact-msg"
                                            required
                                            placeholder=" "
                                            rows="5"
                                            value={formData.message}
                                            onChange={e => setFormData({...formData, message: e.target.value})}
                                            className={formData.message ? 'has-val' : ''}
                                        ></textarea>
                                        <label htmlFor="contact-msg">{t('form_label_msg')}</label>
                                    </div>

                                    <button
                                        type="submit"
                                        className="btn btn-primary btn-block btn-glow"
                                        disabled={isSubmitting}
                                    >
                                        {isSubmitting
                                            ? (lang === 'ar' ? 'جاري الإرسال...' : 'Sending...')
                                            : t('form_submit')
                                        }
                                    </button>
                                </form>
                            </div>
                        </div>

                        {/* Info Side */}
                        <div className="contact-info-side">
                            <div className="glass-card contact-info-card">
                                <h3>{t('contact_info_title')}</h3>
                                <p className="info-desc">{t('contact_info_desc')}</p>

                                <div className="contact-info-list">
                                    <div className="info-item">
                                        <span className="item-icon">📍</span>
                                        <div>
                                            <strong>{t('info_loc')}</strong>
                                            <span>الرياض، المملكة العربية السعودية</span>
                                        </div>
                                    </div>
                                    <div className="info-item">
                                        <span className="item-icon">✉️</span>
                                        <div>
                                            <strong>{t('info_mail')}</strong>
                                            <span>info@digitaltrack.sa</span>
                                        </div>
                                    </div>
                                    <div className="info-item">
                                        <span className="item-icon">📞</span>
                                        <div>
                                            <strong>{t('info_phone')}</strong>
                                            <span>+966 5X XXX XXXX</span>
                                        </div>
                                    </div>
                                    <div className="info-item">
                                        <span className="item-icon">🕘</span>
                                        <div>
                                            <strong>{t('info_hours')}</strong>
                                            <span>{t('hours_val')}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="social-contact-section">
                                    <h4>{t('social_title')}</h4>
                                    <div className="social-links-footer">
                                        <a href="https://linkedin.com/company/digitaltrack" target="_blank" className="social-icon" rel="noreferrer">LN</a>
                                        <a href="https://x.com/digitaltrack_sa" target="_blank" className="social-icon" rel="noreferrer">X</a>
                                        <a href="https://instagram.com/digitaltrack.sa" target="_blank" className="social-icon" rel="noreferrer">IG</a>
                                    </div>
                                </div>

                                <div className="saudi-vision-box">
                                    <span className="vision-text">{t('vision_text')}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* FAQ Section */}
                    <div className="faq-section">
                        <h2 className="section-title text-center">{t('faq_title')}</h2>
                        <div className="faq-list">
                            {faqs.map((faq, i) => (
                                <div key={i} className={`faq-item glass-card ${openFaq === i ? 'open' : ''}`}>
                                    <button className="faq-question" onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                                        <span>{t(faq.q)}</span>
                                        <span className="faq-icon">{openFaq === i ? '−' : '+'}</span>
                                    </button>
                                    <div className={`faq-answer ${openFaq === i ? 'open' : ''}`}>
                                        <p>{t(faq.a)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            <Footer lang={lang} />
        </main>
    );
}
