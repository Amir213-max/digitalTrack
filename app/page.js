"use client";

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import { useLang } from './components/useLang';
import { useTheme } from './components/useTheme';

// ==========================================
// Translation Dictionary (AR / EN)
// ==========================================
const translations = {
    ar: {
        meta_title: "ديجيتال تراك — المسار الرقمي المتكامل للشركات",
        meta_desc: "ديجيتال تراك هي وكالة رقمية سعودية تجمع بين تطوير البرمجيات والتسويق الإلكتروني المتكامل لتمكين الشركات من التحول الرقمي الكامل.",
        nav_home: "الرئيسية",
        nav_track: "المسار الرقمي",
        nav_services: "خدماتنا",
        nav_calc: "احسب مشروعك",
        nav_portfolio: "أعمالنا",
        nav_values: "قيمنا",
        nav_contact: "تواصل معنا",
        cta_start: "ابدأ مسارك",
        hero_badge: "⚡ المسار الرقمي الكامل لشركتك",
        hero_title_1: "نبرمج مسارك الرقمي",
        hero_title_2: "لنسوّق وننمّي أعمالك",
        hero_subtitle: "وكالة رقمية سعودية تجمع بين هندسة البرمجيات الاحترافية والتسويق الإلكتروني بالأداء الموجه للنمو. نتولى رحلتك التقنية كاملة من الفكرة إلى الريادة.",
        hero_cta_1: "اكتشف المسار الرقمي",
        hero_cta_2: "احسب تكلفة مشروعك",
        hero_status_label: "معدل التحول الرقمي",
        scroll_down: "اسحب للأسفل",
        track_title: "المسار الإلكتروني المتكامل",
        track_subtitle: "دورة حياة مشروعك التقني في مسار واحد متصل. لا تشتت نفسك بين المطورين والمسوقين؛ نحن نغطي الرحلة كاملة.",
        step1_title: "1. التخطيط والاستراتيجية",
        step1_desc: "دراسة فكرة المشروع، تحليل السوق السعودي، بناء خطة العمل وهندسة المتطلبات التقنية بدقة.",
        step1_deliv: "المخرج: وثيقة المواصفات الفنية ومخطط الرحلة.",
        step2_title: "2. التصميم وتجربة المستخدم",
        step2_desc: "تصميم واجهات احترافية وجذابة (UI/UX) وبناء الهوية البصرية المتكاملة التي تعبر عن قيم مشروعك.",
        step2_deliv: "المخرج: النماذج الأولية التفاعلية والهوية البصرية.",
        step3_title: "3. البرمجة والتطوير المخصص",
        step3_desc: "برمجة الأنظمة والمواقع وتطبيقات الأندرويد والـ iOS بأحدث التقنيات وأعلى معايير الحماية والأداء.",
        step3_deliv: "المخرج: الكود البرمجي النظيف والتطبيق الفعلي للأنظمة.",
        step4_title: "4. التكامل السحابي والربط",
        step4_desc: "ربط الأنظمة ببوابات الدفع، مزودي الشحن، الـ APIs المختلفة، وتهيئة السيرفرات السحابية الآمنة.",
        step4_deliv: "المخرج: نظام متكامل ومربوط بالكامل وجاهز للتشغيل.",
        step5_title: "5. التسويق الرقمي والنمو",
        step5_desc: "حملات تسويقية ذكية موجهة بالأداء، تحسين محركات البحث SEO، وإستراتيجيات النمو لزيادة مبيعاتك.",
        step5_deliv: "المخرج: مبيعات متزايدة، عائد استثماري، وتحليلات واضحة.",
        step6_title: "6. الدعم والتطوير المستمر",
        step6_desc: "مراقبة الأداء، سد الثغرات الأمنية، التحديث المستمر وفق متطلبات السوق وتقييمات العملاء.",
        step6_deliv: "المخرج: استدامة التشغيل وتحديثات الأنظمة الدورية.",
        services_title: "خدمات المسار الاحترافية",
        services_subtitle: "نقدم خدمات متكاملة تضمن انتقال مشروعك من مجرد فكرة إلى تطبيق ناجح وقابل للتوسع.",
        serv1_title: "تطوير البرمجيات والتطبيقات",
        serv1_desc: "بناء تطبيقات الجوال (iOS, Android)، المواقع والمنصات التفاعلية، وأنظمة الـ SaaS المتقدمة والمصممة لتتحمل ضغط ملايين الزوار بفضل كود نظيف وبنية تحتية سحابية ذكية.",
        serv1_b1: "تطبيقات الهواتف الذكية الهجينة والأصلية",
        serv1_b2: "مواقع ومتاجر إلكترونية عالية الأداء",
        serv1_b3: "أنظمة تخطيط الموارد ERP وأنظمة الـ SaaS",
        serv2_title: "التسويق بالأداء والنمو",
        serv2_desc: "نهج تسويقي علمي يعتمد على تحليل البيانات والأرقام. نصنع ونقود الحملات الإعلانية المدفوعة على السوشيال ميديا وجوجل، ونحسن ترتيبك في محركات البحث لزيادة المبيعات وعائد الاستثمار.",
        serv2_b1: "حملات إعلانية مدفوعة ومدروسة العائد",
        serv2_b2: "تحسين محركات البحث المحلي والعالمي SEO",
        serv2_b3: "تهيئة وإعداد قنوات وأدوات التحليل المتقدمة",
        serv3_title: "تصميم الهوية وتجربة المستخدم",
        serv3_desc: "نبتكر هويات بصرية لا تُنسى تبني الثقة لدى عملائك. نقوم بتصميم نماذج تجربة المستخدم (UI/UX) بعد دراسة دقيقة لسلوك المستخدم لضمان سهولة التصفح ورفع معدل المبيعات.",
        serv3_b1: "تصميم واجهات المستخدم للمواقع والتطبيقات",
        serv3_b2: "تطوير الهوية التجارية والأدلة البصرية للشركات",
        serv3_b3: "بناء النماذج الأولية واختبار قابلية الاستخدام",
        calc_badge: "🧮 شفافية كاملة",
        calc_title: "حاسبة المسار الرقمي والميزانية",
        calc_desc: "اختر الخدمات المطلوبة وحجم مشروعك لتقدير المدة الزمنية التقريبية والتكلفة الفورية. نؤمن بالشفافية الكاملة من اللحظة الأولى.",
        calc_h1_title: "تقدير زمني مرن",
        calc_h1_desc: "خطط زمنية واضحة للبدء والتسليم.",
        calc_h2_title: "تخصيص الميزانية",
        calc_h2_desc: "نوزع التكلفة بما يناسب تدفقاتك النقدية.",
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
        calc_scale_label: "حجم المنشأة ونطاق العمل",
        calc_scale_sm: "شركة ناشئة / متوسطة",
        calc_scale_md: "شركة متوسطة / قائمة",
        calc_scale_lg: "شركة كبرى / جهة حكومية",
        calc_scale_1: "ناشئة",
        calc_scale_2: "متوسطة",
        calc_scale_3: "كبرى / جهة حكومية",
        calc_res_time: "الزمن التقريبي للتنفيذ",
        calc_res_cost: "الميزانية التقديرية المقترحة",
        calc_weeks: "أسبوع",
        currency_sar: "ريال سعودي",
        calc_cta: "احجز هذا المسار الآن",
        port_title: "مشاريع رسمت مسار نجاحنا",
        port_subtitle: "نفخر بمساهمتنا في تطوير البنية الرقمية وإطلاق مسارات النمو لعدة شركات سعودية واعدة.",
        port_filter_all: "الكل",
        port_filter_dev: "تطوير وبرمجة",
        port_filter_mkt: "تسويق ونمو",
        port_filter_design: "تصميم وهوية",
        port_p1_stat: "زيادة سرعة التحميل",
        port_cat_dev: "تطوير برمجيات",
        port_p1_title: "منصة سلة الخدمات اللوجستية",
        port_p1_desc: "بناء لوحة تحكم سحابية لربط وإدارة الشحنات وخطوط النقل بالوقت الفعلي للشركات المحلية.",
        port_p2_stat: "نمو المبيعات العضوية",
        port_cat_mkt: "تسويق إلكتروني",
        port_p2_title: "حملة نمو شركة تمور فاخرة",
        port_p2_desc: "إعداد حملة تسويقية متكاملة وجدولة قنوات SEO مما ضاعف طلبات المتجر خلال شهرين فقط.",
        port_p3_stat: "توافق الهوية البصرية",
        port_cat_design: "تصميم وهويات",
        port_p3_title: "الهوية البصرية لشركة إمداد التقنية",
        port_p3_desc: "تصميم هوية بصرية متميزة مع تصميم واجهات نظام الموارد الداخلي لرفع كفاءة موظفيها.",
        val_title: "القيم التي تقود مسارنا",
        val_subtitle: "نلتزم بمعايير صارمة تضمن تقديم قيمة حقيقية وقابلة للقياس لكل شريك نجاح.",
        val1_title: "الثقة والشفافية",
        val1_desc: "نؤمن بالوضوح التام في التسعير وفي الأرقام المحققة من حملاتنا التسويقية والتقارير الدورية.",
        val2_title: "الابتكار التقني",
        val2_desc: "نوظف أحدث الأطر البرمجية والذكاء الاصطناعي لبناء حلول تنافسية ومستدامة.",
        val3_title: "تكامل الخدمات",
        val3_desc: "برمجة متينة وتصميم رائع متكامل مع تسويق قوي، تجتمع كلها تحت سقف واحد وفي مسار واحد.",
        val4_title: "شريك النمو",
        val4_desc: "لسنا مجرد منفذ كود، بل شركاء نجاح نهتم بنمو أعمالك ونقيس تميزنا بنسبة نجاحك المالي.",
        contact_title: "ابدأ مسارك الإلكتروني اليوم",
        contact_desc: "تواصل معنا الآن، وسيقوم مستشارنا التقني بمناقشة فكرتك وتحويلها إلى خريطة طريق واضحة خلال 24 ساعة.",
        form_label_name: "الاسم الكريم",
        form_label_email: "البريد الإلكتروني",
        form_label_phone: "رقم الجوال (مثال: +966 5xxxxxxxx)",
        form_label_msg: "تفاصيل المشروع أو مسار عملك المفضل...",
        form_submit: "إرسال تفاصيل المسار",
        form_success_title: "تم استلام طلبك بنجاح!",
        form_success_desc: "تم تسجيل مسارك الرقمي، وسنقوم بالاتصال بك هاتفياً خلال الساعات القادمة.",
        form_success_close: "إغلاق",
        contact_info_title: "معلومات الاتصال بالوكالة",
        contact_info_desc: "نرحب بزيارتكم في مقراتنا أو الاتصال بنا في أي وقت.",
        info_loc: "المقر الرئيسي",
        info_mail: "البريد الإلكتروني",
        info_phone: "الهاتف المباشر",
        vision_text: "شريك فخور في تحقيق رؤية المملكة 2030 بالتحول الرقمي",
        footer_home: "الرئيسية",
        footer_track: "المسار الرقمي",
        footer_serv: "الخدمات",
        footer_contact: "تواصل"
    },
    en: {
        meta_title: "Digital Track — Integrated Digital Pathway for Businesses",
        meta_desc: "Digital Track is a Saudi digital agency combining software development and integrated digital marketing to enable businesses to achieve complete digital transformation.",
        nav_home: "Home",
        nav_track: "Digital Track",
        nav_services: "Services",
        nav_calc: "Calculator",
        nav_portfolio: "Portfolio",
        nav_values: "Values",
        nav_contact: "Contact",
        cta_start: "Start Your Track",
        hero_badge: "⚡ Complete digital path for your business",
        hero_title_1: "We code your digital track,",
        hero_title_2: "to market & grow your business",
        hero_subtitle: "A Saudi digital agency combining professional software engineering with performance-driven marketing. We handle your technical journey from blueprint to market leadership.",
        hero_cta_1: "Discover The Track",
        hero_cta_2: "Estimate Project Cost",
        hero_status_label: "Digital Conversion Rate",
        scroll_down: "Scroll Down",
        track_title: "The Integrated Digital Pathway",
        track_subtitle: "Your technical project's lifecycle in a single connected path. Don't scatter yourself between coders and marketers; we cover the whole journey.",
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
        services_title: "Professional Track Services",
        services_subtitle: "We offer integrated services ensuring your project scales smoothly from a simple draft to a successful enterprise.",
        serv1_title: "Software & App Development",
        serv1_desc: "Building mobile apps (iOS, Android), responsive websites, and advanced SaaS systems designed to withstand millions of requests using clean code and scalable cloud infrastructure.",
        serv1_b1: "Hybrid and native mobile applications",
        serv1_b2: "High-performance websites & e-commerce",
        serv1_b3: "ERP systems and custom SaaS platforms",
        serv2_title: "Performance & Growth Marketing",
        serv2_desc: "A scientific marketing methodology rooted in data analytics. We build and manage advertising campaigns on Google/socials, and optimize SEO for maximum ROI.",
        serv2_b1: "Targeted paid advertising with measured returns",
        serv2_b2: "Local and international Search Engine Optimization",
        serv2_b3: "Advanced tracking setup and analytics configuration",
        serv3_title: "UI/UX & Brand Design",
        serv3_desc: "Creating memorable visual identities that build trust. We design interface wireframes and mockups based on user behavior analysis to increase sales conversions.",
        serv3_b1: "User interface design for websites and apps",
        serv3_b2: "Brand identity development & visual guidelines",
        serv3_b3: "Interactive prototyping and usability testing",
        calc_badge: "🧮 Full Transparency",
        calc_title: "Digital Track & Budget Calculator",
        calc_desc: "Select the required services and project size to get an instant estimate of timeline and budget. We believe in transparency from day one.",
        calc_h1_title: "Flexible Timeline",
        calc_h1_desc: "Clear timelines for milestones and final handoff.",
        calc_h2_title: "Budget Optimization",
        calc_h2_desc: "Distributing project costs to match your cashflow.",
        calc_type_label: "Core Project Type",
        calc_opt_web: "Website / SaaS System",
        calc_opt_app: "Mobile App (Android/iOS)",
        calc_opt_ecom: "Integrated E-Commerce",
        calc_opt_mkt: "Performance Marketing Pack",
        calc_feat_label: "Extra Track Features",
        calc_feat_lang: "Bilingual Support (AR/EN)",
        calc_feat_pay: "Payment Gateway Integration",
        calc_feat_dash: "Advanced Admin Dashboard",
        calc_feat_seo: "Professional SEO setup",
        calc_scale_label: "Enterprise Scale & Scope",
        calc_scale_sm: "Startup / Mid-Sized",
        calc_scale_md: "Established Business",
        calc_scale_lg: "Enterprise / Government Agency",
        calc_scale_1: "Startup",
        calc_scale_2: "Mid-Sized",
        calc_scale_3: "Enterprise / Gov",
        calc_res_time: "Approximate Development Time",
        calc_res_cost: "Suggested Budget Range",
        calc_weeks: "weeks",
        currency_sar: "SAR",
        calc_cta: "Book This Track Now",
        port_title: "Projects Drawing Our Success Track",
        port_subtitle: "We take pride in our contributions to building tech structures and starting growth paths for Saudi companies.",
        port_filter_all: "All",
        port_filter_dev: "Development",
        port_filter_mkt: "Marketing",
        port_filter_design: "Design",
        port_p1_stat: "Load Speed Increase",
        port_cat_dev: "Software Dev",
        port_p1_title: "Salla Logistics Operations Platform",
        port_p1_desc: "Building a cloud-based dashboard to manage and connect shipments and fleets in real-time.",
        port_p2_stat: "Organic Sales Growth",
        port_cat_mkt: "Digital Marketing",
        port_p2_title: "Premium Date Company Growth Campaign",
        port_p2_desc: "Developing integrated campaigns and setting up SEO channels, doubling store orders in two months.",
        port_p3_stat: "Brand Guidelines Sync",
        port_cat_design: "Branding & Design",
        port_p3_title: "Emdad Tech Visual Identity",
        port_p3_desc: "Designing a unique branding identity and wireframes for internal ERP systems to increase workspace efficiency.",
        val_title: "Values Leading Our Track",
        val_subtitle: "We hold ourselves to strict standards ensuring real, measurable value for every growth partner.",
        val1_title: "Trust & Transparency",
        val1_desc: "We ensure total clarity in pricing, campaign numbers, performance metrics, and regular reports.",
        val2_title: "Technical Innovation",
        val2_desc: "We utilize modern frameworks and AI services to build scalable, highly competitive systems.",
        val3_title: "Integrated Ecosystem",
        val3_desc: "Solid programming, stunning design, and smart marketing combined together under one single track.",
        val4_title: "Growth Partner",
        val4_desc: "We are not just code monkeys; we care about your financial returns and measure our success by your scaling.",
        contact_title: "Start Your Digital Track Today",
        contact_desc: "Reach out now, and our technical consultant will schedule a call to design your roadmap within 24 hours.",
        form_label_name: "Full Name",
        form_label_email: "Email Address",
        form_label_phone: "Phone Number (e.g. +966 5xxxxxxxx)",
        form_label_msg: "Describe your project or preferred path details...",
        form_submit: "Send Track Details",
        form_success_title: "Request Received Successfully!",
        form_success_desc: "Your digital track request has been recorded. Our team will contact you shortly.",
        form_success_close: "Close",
        contact_info_title: "Agency Contact Information",
        contact_info_desc: "You are welcome to visit our offices or contact us via channels below.",
        info_loc: "Headquarters",
        info_mail: "Email Us",
        info_phone: "Direct Phone",
        vision_text: "Proud partner in achieving Saudi Vision 2030 through digital scaling",
        footer_home: "Home",
        footer_track: "Track",
        footer_serv: "Services",
        footer_contact: "Contact"
    }
};

export default function Home() {
    // 1. Languages and Header Scrolling state
    const { lang, toggleLanguage } = useLang();
    const { theme, toggleTheme } = useTheme();
    const [activeSection, setActiveSection] = useState('hero');

    // 2. Active Milestones scroll detection state
    const [activeMilestones, setActiveMilestones] = useState(new Array(6).fill(false));

    // 3. Calculator State
    const [calcType, setCalcType] = useState('website');
    const [calcBaseCost, setCalcBaseCost] = useState(5000);
    const [calcBaseTime, setCalcBaseTime] = useState(4);
    const [features, setFeatures] = useState({
        multilang: false,
        payment: false,
        dashboard: false,
        seo: false
    });
    const [calcScale, setCalcScale] = useState(1); // 1 = Startup, 2 = Mid, 3 = Large

    // 4. Portfolio state
    const [portfolioFilter, setPortfolioFilter] = useState('all');

    // 5. Contact Form state
    const [formData, setFormData] = useState({ name: '', email: '', phone: '', message: '' });
    const [isFormSubmitted, setIsFormSubmitted] = useState(false);
    const [isFormSubmitting, setIsFormSubmitting] = useState(false);

    // Refs
    const glowingPathRef = useRef(null);
    const trackSectionRef = useRef(null);
    const calculatorSectionRef = useRef(null);

    // Textarea message ref for calculator injection
    const messageInputRef = useRef(null);

    // Dynamic strings translator helper
    const t = (key) => {
        return translations[lang][key] || key;
    };

    // ==========================================
    // Effects & Listeners
    // ==========================================


    // Header scrolling scroll spy
    useEffect(() => {
        const handleScroll = () => {
            // Scroll Spy
            const sections = document.querySelectorAll('section');
            let currentSec = 'hero';
            sections.forEach(sec => {
                const secTop = sec.offsetTop - 160;
                const secHeight = sec.offsetHeight;
                if (window.scrollY >= secTop && window.scrollY < secTop + secHeight) {
                    currentSec = sec.getAttribute('id');
                }
            });
            setActiveSection(currentSec);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);


    // Mouse Glow Grid Follower
    useEffect(() => {
        const handleMouseMove = (e) => {
            const xPercent = (e.clientX / window.innerWidth) * 100;
            const yPercent = (e.clientY / window.innerHeight) * 100;
            document.body.style.setProperty('--mouse-x', `${xPercent}%`);
            document.body.style.setProperty('--mouse-y', `${yPercent}%`);
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);

    // SVG scroll-driven line drawing
    useEffect(() => {
        const handlePathScroll = () => {
            const glowingPath = glowingPathRef.current;
            const trackSection = trackSectionRef.current;
            if (!glowingPath || !trackSection) return;

            const pathLength = glowingPath.getTotalLength();
            glowingPath.style.strokeDasharray = pathLength;

            const sectionRect = trackSection.getBoundingClientRect();
            const sectionHeight = trackSection.offsetHeight;
            const viewportHeight = window.innerHeight;

            const scrolledIntoSection = viewportHeight / 2 - sectionRect.top;
            let scrollFraction = scrolledIntoSection / (sectionHeight - viewportHeight / 2);
            scrollFraction = Math.max(0, Math.min(1, scrollFraction));

            const drawOffset = pathLength * (1 - scrollFraction);
            glowingPath.style.strokeDashoffset = drawOffset;
        };

        window.addEventListener('scroll', handlePathScroll);
        // Trigger initial paint
        setTimeout(handlePathScroll, 100);

        return () => window.removeEventListener('scroll', handlePathScroll);
    }, []);

    // Intersection Observer for milestone cards slide in
    useEffect(() => {
        const milestoneElements = document.querySelectorAll('.track-milestone');
        const observerOptions = {
            root: null,
            rootMargin: '0px 0px -20% 0px',
            threshold: 0.2
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const stepNum = parseInt(entry.target.getAttribute('data-index'));
                    setActiveMilestones(prev => {
                        const copy = [...prev];
                        copy[stepNum] = true;
                        return copy;
                    });
                }
            });
        }, observerOptions);

        milestoneElements.forEach(el => observer.observe(el));
        return () => observer.disconnect();
    }, []);

    // ==========================================
    // Calculator Math & Actions
    // ==========================================
    const featuresConfig = {
        multilang: { cost: 1000, time: 1 },
        payment: { cost: 1500, time: 1 },
        dashboard: { cost: 2500, time: 3 },
        seo: { cost: 1200, time: 2 }
    };

    // Calculate dynamic values
    let calculatedCost = calcBaseCost;
    let calculatedTime = calcBaseTime;

    Object.keys(features).forEach(feat => {
        if (features[feat]) {
            calculatedCost += featuresConfig[feat].cost;
            calculatedTime += featuresConfig[feat].time;
        }
    });

    let scaleMultiplier = 1.0;
    let scaleTimeModifier = 0;
    if (calcScale === 2) {
        scaleMultiplier = 1.4;
        scaleTimeModifier = 2;
    } else if (calcScale === 3) {
        scaleMultiplier = 2.0;
        scaleTimeModifier = 4;
    }

    calculatedCost = Math.round(calculatedCost * scaleMultiplier);
    calculatedTime = calculatedTime + scaleTimeModifier;

    const handleCalcTypeChange = (type, cost, time) => {
        setCalcType(type);
        setCalcBaseCost(cost);
        setCalcBaseTime(time);
    };

    const handleFeatureCheckbox = (feat) => {
        setFeatures(prev => ({ ...prev, [feat]: !prev[feat] }));
    };

    const handleCalculatorSubmit = () => {
        let projectLabel = '';
        if (calcType === 'website') projectLabel = lang === 'ar' ? 'موقع ويب / نظام SaaS' : 'Website / SaaS System';
        if (calcType === 'mobile') projectLabel = lang === 'ar' ? 'تطبيق جوال' : 'Mobile Application';
        if (calcType === 'ecommerce') projectLabel = lang === 'ar' ? 'متجر إلكتروني' : 'E-Commerce Website';
        if (calcType === 'marketing') projectLabel = lang === 'ar' ? 'حملة تسويقية' : 'Marketing Campaign';

        let selectedFeats = [];
        if (features.multilang) selectedFeats.push(t('calc_feat_lang'));
        if (features.payment) selectedFeats.push(t('calc_feat_pay'));
        if (features.dashboard) selectedFeats.push(t('calc_feat_dash'));
        if (features.seo) selectedFeats.push(t('calc_feat_seo'));

        const featsText = selectedFeats.length > 0
            ? (lang === 'ar' ? ` مع ميزات: [${selectedFeats.join(', ')}]` : ` with features: [${selectedFeats.join(', ')}]`)
            : '';

        const generatedMessage = lang === 'ar'
            ? `أرغب في حجز مسار رقمي للمشروع: ${projectLabel}${featsText}. المدة الزمنية: ${calculatedTime} أسابيع.`
            : `I want to book a digital track for project: ${projectLabel}${featsText}. Duration: ${calculatedTime} weeks.`;

        setFormData(prev => ({ ...prev, message: generatedMessage }));
        
        // Scroll to form
        const contactSection = document.getElementById('contact');
        if (contactSection) {
            contactSection.scrollIntoView({ behavior: 'smooth' });
        }
    };

    // ==========================================
    // 3D Tilt Card Effects
    // ==========================================
    const handleCardTilt = (e, cardRef) => {
        const card = cardRef.current;
        if (!card) return;

        const cardRect = card.getBoundingClientRect();
        const x = e.clientX - cardRect.left;
        const y = e.clientY - cardRect.top;

        card.style.setProperty('--glow-x', `${x}px`);
        card.style.setProperty('--glow-y', `${y}px`);

        const centerX = cardRect.width / 2;
        const centerY = cardRect.height / 2;
        const rotateX = ((centerY - y) / centerY) * 10;
        const rotateY = ((x - centerX) / centerX) * 10;

        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-5px)`;
    };

    const handleCardLeave = (cardRef) => {
        const card = cardRef.current;
        if (!card) return;
        card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateY(0)';
    };

    const cardRef1 = useRef(null);
    const cardRef2 = useRef(null);
    const cardRef3 = useRef(null);

    // ==========================================
    // Form handlers
    // ==========================================
    const handleFormSubmit = (e) => {
        e.preventDefault();
        setIsFormSubmitting(true);

        setTimeout(() => {
            setIsFormSubmitting(false);
            setIsFormSubmitted(true);
            setFormData({ name: '', email: '', phone: '', message: '' });
        }, 1000);
    };

    return (
        <main className={`${theme}-theme`}>
            
            {/* Background elements */}
            <div className="glow-bg"></div>
            <div className="mesh-grid"></div>

            {/* Navigation Header */}
            <Navbar lang={lang} toggleLanguage={toggleLanguage} theme={theme} toggleTheme={toggleTheme} />


            {/* Hero Section */}
            <section id="hero" className="hero-section">
                <div className="hero-container">
                    <div className="hero-content">
                        <div className="hero-badge">{t('hero_badge')}</div>
                        <h1 className="hero-title">
                            <span>{t('hero_title_1')}</span>
                            <span className="gradient-text">{t('hero_title_2')}</span>
                        </h1>
                        <p className="hero-subtitle">{t('hero_subtitle')}</p>
                        <div className="hero-actions">
                            <a href="#track-section" className="btn btn-primary btn-glow">{t('hero_cta_1')}</a>
                            <a href="#calculator" className="btn btn-secondary">{t('hero_cta_2')}</a>
                        </div>
                    </div>
                    
                    <div className="hero-visual">
                        <div className="visual-card">
                            <div className="visual-header">
                                <div className="dot red"></div>
                                <div className="dot yellow"></div>
                                <div className="dot green"></div>
                                <div className="tab-title">digital-track.js</div>
                            </div>
                            <div className="visual-body">
                                <pre><code>
<span className="code-keyword">const</span> <span className="code-variable">clientJourney</span> = &#123;<br/>
&nbsp;&nbsp;<span className="code-property">concept</span>: <span className="code-string">"Code"</span>,<br/>
&nbsp;&nbsp;<span className="code-property">strategy</span>: <span className="code-string">"Market"</span>,<br/>
&nbsp;&nbsp;<span className="code-property">scaling</span>: <span className="code-string">"Grow"</span>,<br/>
&nbsp;&nbsp;<span className="code-method">trackStatus</span>: () =&gt; <span className="code-string">"🚀 Accelerating"</span><br/>
&#125;;<br/><br/>
<span className="code-comment">// Saudi Arabia Vision 2030 Partner</span><br/>
<span className="code-keyword">export</span> <span className="code-keyword">default</span> <span className="code-variable">clientJourney</span>;
                                </code></pre>
                            </div>
                        </div>
                        
                        <div className="visual-status-card">
                            <div className="status-icon">📈</div>
                            <div className="status-info">
                                <span className="status-label">{t('hero_status_label')}</span>
                                <strong className="status-value">+240%</strong>
                            </div>
                        </div>
                        
                        <div className="visual-code-floating">
                            <span>&lt;div id=&quot;track&quot;&gt;</span>
                        </div>
                    </div>
                </div>
                
                <div className="scroll-indicator">
                    <span className="mouse-icon">
                        <span className="wheel"></span>
                    </span>
                    <span className="scroll-text">{t('scroll_down')}</span>
                </div>
            </section>

            {/* The Track Section */}
            <section id="track-section" className="track-section" ref={trackSectionRef}>
                <div className="section-header text-center">
                    <h2 className="section-title">{t('track_title')}</h2>
                    <p className="section-subtitle">{t('track_subtitle')}</p>
                </div>
                
                <div className="track-wrapper">
                    {/* SVG Curve lines */}
                    <div className="svg-track-container">
                        <svg id="svg-track-path" viewBox="0 0 1000 1600" fill="none" preserveAspectRatio="xMidYMin slice">
                            <path className="track-bg-line" d="M 500 0 C 800 250, 800 300, 500 500 C 200 700, 200 800, 500 1000 C 800 1200, 800 1300, 500 1600" />
                            <path className="track-glow-line" ref={glowingPathRef} id="glowing-path" d="M 500 0 C 800 250, 800 300, 500 500 C 200 700, 200 800, 500 1000 C 800 1200, 800 1300, 500 1600" />
                        </svg>
                    </div>
                    
                    {/* Step 1 */}
                    <div className={`track-milestone left ${activeMilestones[0] ? 'active' : ''}`} style={{ top: '10%' }} data-index="0">
                        <div className="milestone-dot">
                            <span className="milestone-number">1</span>
                        </div>
                        <div className="milestone-card">
                            <div className="milestone-icon">📋</div>
                            <h3>{t('step1_title')}</h3>
                            <p>{t('step1_desc')}</p>
                            <span className="milestone-deliverable">{t('step1_deliv')}</span>
                        </div>
                    </div>
                    
                    {/* Step 2 */}
                    <div className={`track-milestone right ${activeMilestones[1] ? 'active' : ''}`} style={{ top: '26%' }} data-index="1">
                        <div className="milestone-dot">
                            <span className="milestone-number">2</span>
                        </div>
                        <div className="milestone-card">
                            <div className="milestone-icon">🎨</div>
                            <h3>{t('step2_title')}</h3>
                            <p>{t('step2_desc')}</p>
                            <span className="milestone-deliverable">{t('step2_deliv')}</span>
                        </div>
                    </div>
                    
                    {/* Step 3 */}
                    <div className={`track-milestone left ${activeMilestones[2] ? 'active' : ''}`} style={{ top: '42%' }} data-index="2">
                        <div className="milestone-dot">
                            <span className="milestone-number">3</span>
                        </div>
                        <div className="milestone-card">
                            <div className="milestone-icon">💻</div>
                            <h3>{t('step3_title')}</h3>
                            <p>{t('step3_desc')}</p>
                            <span className="milestone-deliverable">{t('step3_deliv')}</span>
                        </div>
                    </div>
                    
                    {/* Step 4 */}
                    <div className={`track-milestone right ${activeMilestones[3] ? 'active' : ''}`} style={{ top: '58%' }} data-index="3">
                        <div className="milestone-dot">
                            <span className="milestone-number">4</span>
                        </div>
                        <div className="milestone-card">
                            <div className="milestone-icon">🔗</div>
                            <h3>{t('step4_title')}</h3>
                            <p>{t('step4_desc')}</p>
                            <span className="milestone-deliverable">{t('step4_deliv')}</span>
                        </div>
                    </div>
                    
                    {/* Step 5 */}
                    <div className={`track-milestone left ${activeMilestones[4] ? 'active' : ''}`} style={{ top: '74%' }} data-index="4">
                        <div className="milestone-dot">
                            <span className="milestone-number">5</span>
                        </div>
                        <div className="milestone-card">
                            <div className="milestone-icon">📈</div>
                            <h3>{t('step5_title')}</h3>
                            <p>{t('step5_desc')}</p>
                            <span className="milestone-deliverable">{t('step5_deliv')}</span>
                        </div>
                    </div>
                    
                    {/* Step 6 */}
                    <div className={`track-milestone right ${activeMilestones[5] ? 'active' : ''}`} style={{ top: '90%' }} data-index="5">
                        <div className="milestone-dot">
                            <span className="milestone-number">6</span>
                        </div>
                        <div className="milestone-card">
                            <div className="milestone-icon">🛡️</div>
                            <h3>{t('step6_title')}</h3>
                            <p>{t('step6_desc')}</p>
                            <span className="milestone-deliverable">{t('step6_deliv')}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Services Section */}
            <section id="services" className="services-section">
                <div className="section-header text-center">
                    <h2 className="section-title">{t('services_title')}</h2>
                    <p className="section-subtitle">{t('services_subtitle')}</p>
                </div>
                
                <div className="services-grid-container">
                    {/* Service 1: Software */}
                    <div 
                        className="service-card-3d border-cyan" 
                        ref={cardRef1}
                        onMouseMove={(e) => handleCardTilt(e, cardRef1)}
                        onMouseLeave={() => handleCardLeave(cardRef1)}
                    >
                        <div className="card-glow"></div>
                        <div className="service-icon-box cyan">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <polyline points="16 18 22 12 16 6"></polyline>
                                <polyline points="8 6 2 12 8 18"></polyline>
                            </svg>
                        </div>
                        <h3>{t('serv1_title')}</h3>
                        <p>{t('serv1_desc')}</p>
                        <ul className="service-bullets">
                            <li>{t('serv1_b1')}</li>
                            <li>{t('serv1_b2')}</li>
                            <li>{t('serv1_b3')}</li>
                        </ul>
                    </div>
                    
                    {/* Service 2: Marketing */}
                    <div 
                        className="service-card-3d border-emerald" 
                        ref={cardRef2}
                        onMouseMove={(e) => handleCardTilt(e, cardRef2)}
                        onMouseLeave={() => handleCardLeave(cardRef2)}
                    >
                        <div className="card-glow"></div>
                        <div className="service-icon-box emerald">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <line x1="18" y1="20" x2="18" y2="10"></line>
                                <line x1="12" y1="20" x2="12" y2="4"></line>
                                <line x1="6" y1="20" x2="6" y2="14"></line>
                            </svg>
                        </div>
                        <h3>{t('serv2_title')}</h3>
                        <p>{t('serv2_desc')}</p>
                        <ul className="service-bullets">
                            <li>{t('serv2_b1')}</li>
                            <li>{t('serv2_b2')}</li>
                            <li>{t('serv2_b3')}</li>
                        </ul>
                    </div>
                    
                    {/* Service 3: Branding */}
                    <div 
                        className="service-card-3d border-blue" 
                        ref={cardRef3}
                        onMouseMove={(e) => handleCardTilt(e, cardRef3)}
                        onMouseLeave={() => handleCardLeave(cardRef3)}
                    >
                        <div className="card-glow"></div>
                        <div className="service-icon-box blue">
                            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M12 2L2 7l10 5 10-5-10-5z"></path>
                                <path d="M2 17l10 5 10-5"></path>
                                <path d="M2 12l10 5 10-5"></path>
                            </svg>
                        </div>
                        <h3>{t('serv3_title')}</h3>
                        <p>{t('serv3_desc')}</p>
                        <ul className="service-bullets">
                            <li>{t('serv3_b1')}</li>
                            <li>{t('serv3_b2')}</li>
                            <li>{t('serv3_b3')}</li>
                        </ul>
                    </div>
                </div>
            </section>

            {/* Project Calculator Section */}
            <section id="calculator" className="calc-section" ref={calculatorSectionRef}>
                <div className="calc-container">
                    <div className="calc-info">
                        <div className="hero-badge">{t('calc_badge')}</div>
                        <h2>{t('calc_title')}</h2>
                        <p>{t('calc_desc')}</p>
                        
                        <div className="calc-highlights">
                            <div className="calc-highlight-item">
                                <span className="icon">⏱️</span>
                                <div>
                                    <h4>{t('calc_h1_title')}</h4>
                                    <p>{t('calc_h1_desc')}</p>
                                </div>
                            </div>
                            <div className="calc-highlight-item">
                                <span className="icon">📊</span>
                                <div>
                                    <h4>{t('calc_h2_title')}</h4>
                                    <p>{t('calc_h2_desc')}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <div className="calc-box">
                        {/* Option project type */}
                        <div className="calc-group">
                            <label className="calc-label">{t('calc_type_label')}</label>
                            <div className="calc-options-grid">
                                <div className={`calc-option ${calcType === 'website' ? 'active' : ''}`} onClick={() => handleCalcTypeChange('website', 5000, 4)}>
                                    <span className="opt-icon">🌐</span>
                                    <span>{t('calc_opt_web')}</span>
                                </div>
                                <div className={`calc-option ${calcType === 'mobile' ? 'active' : ''}`} onClick={() => handleCalcTypeChange('mobile', 12000, 8)}>
                                    <span className="opt-icon">📱</span>
                                    <span>{t('calc_opt_app')}</span>
                                </div>
                                <div className={`calc-option ${calcType === 'ecommerce' ? 'active' : ''}`} onClick={() => handleCalcTypeChange('ecommerce', 8000, 6)}>
                                    <span className="opt-icon">🛒</span>
                                    <span>{t('calc_opt_ecom')}</span>
                                </div>
                                <div className={`calc-option ${calcType === 'marketing' ? 'active' : ''}`} onClick={() => handleCalcTypeChange('marketing', 3000, 2)}>
                                    <span className="opt-icon">🚀</span>
                                    <span>{t('calc_opt_mkt')}</span>
                                </div>
                            </div>
                        </div>
                        
                        {/* Option Checkboxes features */}
                        <div className="calc-group">
                            <label className="calc-label">{t('calc_feat_label')}</label>
                            <div className="calc-checkbox-grid">
                                <label className="calc-checkbox">
                                    <input type="checkbox" checked={features.multilang} onChange={() => handleFeatureCheckbox('multilang')} />
                                    <span className="checkbox-custom"></span>
                                    <span>{t('calc_feat_lang')}</span>
                                </label>
                                <label className="calc-checkbox">
                                    <input type="checkbox" checked={features.payment} onChange={() => handleFeatureCheckbox('payment')} />
                                    <span className="checkbox-custom"></span>
                                    <span>{t('calc_feat_pay')}</span>
                                </label>
                                <label className="calc-checkbox">
                                    <input type="checkbox" checked={features.dashboard} onChange={() => handleFeatureCheckbox('dashboard')} />
                                    <span className="checkbox-custom"></span>
                                    <span>{t('calc_feat_dash')}</span>
                                </label>
                                <label className="calc-checkbox">
                                    <input type="checkbox" checked={features.seo} onChange={() => handleFeatureCheckbox('seo')} />
                                    <span className="checkbox-custom"></span>
                                    <span>{t('calc_feat_seo')}</span>
                                </label>
                            </div>
                        </div>
                        
                        {/* Option Slider scale */}
                        <div className="calc-group">
                            <div className="slider-header">
                                <label className="calc-label">{t('calc_scale_label')}</label>
                                <span className="slider-badge">
                                    {calcScale === 1 ? t('calc_scale_sm') : calcScale === 2 ? t('calc_scale_md') : t('calc_scale_lg')}
                                </span>
                            </div>
                            <input 
                                type="range" 
                                min="1" 
                                max="3" 
                                value={calcScale} 
                                onChange={(e) => setCalcScale(parseInt(e.target.value))} 
                                className="calc-slider" 
                            />
                            <div className="slider-labels">
                                <span>{t('calc_scale_1')}</span>
                                <span>{t('calc_scale_2')}</span>
                                <span>{t('calc_scale_3')}</span>
                            </div>
                        </div>
                        
                        {/* Results */}
                        <div className="calc-result-box">
                            <div className="res-item">
                                <span className="res-label">{t('calc_res_time')}</span>
                                <div className="res-val">
                                    <span>{calculatedTime}</span> <span>{t('calc_weeks')}</span>
                                </div>
                            </div>
                            <button className="btn btn-primary btn-block" onClick={handleCalculatorSubmit}>
                                {t('calc_cta')}
                            </button>
                        </div>
                    </div>
                </div>
            </section>

            {/* Portfolio Section */}
            <section id="portfolio" className="portfolio-section">
                <div className="section-header text-center">
                    <h2 className="section-title">{t('port_title')}</h2>
                    <p className="section-subtitle">{t('port_subtitle')}</p>
                    
                    <div className="portfolio-filters">
                        <button className={`filter-btn ${portfolioFilter === 'all' ? 'active' : ''}`} onClick={() => setPortfolioFilter('all')}>{t('port_filter_all')}</button>
                        <button className={`filter-btn ${portfolioFilter === 'dev' ? 'active' : ''}`} onClick={() => setPortfolioFilter('dev')}>{t('port_filter_dev')}</button>
                        <button className={`filter-btn ${portfolioFilter === 'marketing' ? 'active' : ''}`} onClick={() => setPortfolioFilter('marketing')}>{t('port_filter_mkt')}</button>
                        <button className={`filter-btn ${portfolioFilter === 'design' ? 'active' : ''}`} onClick={() => setPortfolioFilter('design')}>{t('port_filter_design')}</button>
                    </div>
                </div>
                
                <div className="portfolio-grid">
                    {/* Project 1 */}
                    {(portfolioFilter === 'all' || portfolioFilter === 'dev') && (
                        <div className="portfolio-item">
                            <div className="portfolio-image-wrapper">
                                <div className="portfolio-hover-overlay">
                                    <div className="project-stats">
                                        <span className="stat-number">+180%</span>
                                        <span className="stat-label">{t('port_p1_stat')}</span>
                                    </div>
                                </div>
                                <div className="fallback-project-img gradient-blue-mesh">
                                    <span className="proj-logo-text">SaaS Platform</span>
                                </div>
                            </div>
                            <div className="portfolio-info">
                                <span className="project-cat">{t('port_cat_dev')}</span>
                                <h3>{t('port_p1_title')}</h3>
                                <p>{t('port_p1_desc')}</p>
                            </div>
                        </div>
                    )}
                    
                    {/* Project 2 */}
                    {(portfolioFilter === 'all' || portfolioFilter === 'marketing') && (
                        <div className="portfolio-item">
                            <div className="portfolio-image-wrapper">
                                <div className="portfolio-hover-overlay">
                                    <div className="project-stats">
                                        <span className="stat-number stat-number-marketing">+310%</span>
                                        <span className="stat-label">{t('port_p2_stat')}</span>
                                    </div>
                                </div>
                                <div className="fallback-project-img gradient-emerald-mesh">
                                    <span className="proj-logo-text">Growth Hacking</span>
                                </div>
                            </div>
                            <div className="portfolio-info">
                                <span className="project-cat">{t('port_cat_mkt')}</span>
                                <h3>{t('port_p2_title')}</h3>
                                <p>{t('port_p2_desc')}</p>
                            </div>
                        </div>
                    )}
                    
                    {/* Project 3 */}
                    {(portfolioFilter === 'all' || portfolioFilter === 'design') && (
                        <div className="portfolio-item">
                            <div className="portfolio-image-wrapper">
                                <div className="portfolio-hover-overlay">
                                    <div className="project-stats">
                                        <span className="stat-number stat-number-design">100%</span>
                                        <span className="stat-label">{t('port_p3_stat')}</span>
                                    </div>
                                </div>
                                <div className="fallback-project-img gradient-purple-mesh">
                                    <span className="proj-logo-text">Brand Identity</span>
                                </div>
                            </div>
                            <div className="portfolio-info">
                                <span className="project-cat">{t('port_cat_design')}</span>
                                <h3>{t('port_p3_title')}</h3>
                                <p>{t('port_p3_desc')}</p>
                            </div>
                        </div>
                    )}
                </div>
            </section>

            {/* Values Section */}
            <section id="values" className="values-section">
                <div className="section-header text-center">
                    <h2 className="section-title">{t('val_title')}</h2>
                    <p className="section-subtitle">{t('val_subtitle')}</p>
                </div>
                
                <div className="values-grid">
                    <div className="value-card-visual">
                        <div className="val-icon">🛡️</div>
                        <h3>{t('val1_title')}</h3>
                        <p>{t('val1_desc')}</p>
                    </div>
                    <div className="value-card-visual">
                        <div className="val-icon">💡</div>
                        <h3>{t('val2_title')}</h3>
                        <p>{t('val2_desc')}</p>
                    </div>
                    <div className="value-card-visual">
                        <div className="val-icon">🔗</div>
                        <h3>{t('val3_title')}</h3>
                        <p>{t('val3_desc')}</p>
                    </div>
                    <div className="value-card-visual">
                        <div className="val-icon">📈</div>
                        <h3>{t('val4_title')}</h3>
                        <p>{t('val4_desc')}</p>
                    </div>
                </div>
            </section>

            {/* Contact Form Section */}
            <section id="contact" className="contact-section">
                <div className="contact-container">
                    <div className="contact-form-box">
                        <h2>{t('contact_title')}</h2>
                        <p>{t('contact_desc')}</p>
                        
                        <form id="contact-form" className="lead-form" onSubmit={handleFormSubmit}>
                            <div className="form-row">
                                <div className="form-group">
                                    <input 
                                        type="text" 
                                        id="form-name" 
                                        required 
                                        placeholder=" " 
                                        value={formData.name}
                                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                                        className={formData.name ? 'has-val' : ''}
                                    />
                                    <label htmlFor="form-name">{t('form_label_name')}</label>
                                </div>
                                <div className="form-group">
                                    <input 
                                        type="email" 
                                        id="form-email" 
                                        required 
                                        placeholder=" " 
                                        value={formData.email}
                                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                                        className={formData.email ? 'has-val' : ''}
                                    />
                                    <label htmlFor="form-email">{t('form_label_email')}</label>
                                </div>
                            </div>
                            <div className="form-group">
                                <input 
                                    type="tel" 
                                    id="form-phone" 
                                    required 
                                    placeholder=" " 
                                    value={formData.phone}
                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                    className={formData.phone ? 'has-val' : ''}
                                />
                                <label htmlFor="form-phone">{t('form_label_phone')}</label>
                            </div>
                            <div className="form-group">
                                <textarea 
                                    id="form-msg" 
                                    required 
                                    placeholder=" " 
                                    rows="4"
                                    ref={messageInputRef}
                                    value={formData.message}
                                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                                    className={formData.message ? 'has-val' : ''}
                                ></textarea>
                                <label htmlFor="form-msg">{t('form_label_msg')}</label>
                            </div>
                            
                            <button type="submit" className="btn btn-primary btn-block btn-glow" disabled={isFormSubmitting}>
                                {isFormSubmitting ? (lang === 'ar' ? 'جاري الإرسال...' : 'Sending...') : t('form_submit')}
                            </button>
                        </form>
                        
                        {/* Success Modal Overlay */}
                        <div className={`success-message-overlay ${isFormSubmitted ? 'active' : ''}`}>
                            <div className="success-box">
                                <span className="success-icon">✓</span>
                                <h3>{t('form_success_title')}</h3>
                                <p>{t('form_success_desc')}</p>
                                <button className="btn btn-secondary btn-sm" onClick={() => setIsFormSubmitted(false)}>
                                    {t('form_success_close')}
                                </button>
                            </div>
                        </div>
                    </div>
                    
                    <div className="contact-details">
                        <h3>{t('contact_info_title')}</h3>
                        <p>{t('contact_info_desc')}</p>
                        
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
                        </div>
                        
                        <div className="social-links-footer">
                            <a href="https://linkedin.com/company/digitaltrack" target="_blank" className="social-icon">LN</a>
                            <a href="https://x.com/digitaltrack_sa" target="_blank" className="social-icon">X</a>
                            <a href="https://instagram.com/digitaltrack.sa" target="_blank" className="social-icon">IG</a>
                        </div>
                        
                        <div className="saudi-vision-box">
                            <span className="vision-text">{t('vision_text')}</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <Footer lang={lang} />


        </main>
    );
}
