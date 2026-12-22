import type { Locale } from './homepage';
import { portfolioProjects, projectImageUrl } from './projects';

export type ServiceDefinition = {
  id: string;
  tier: 'core' | 'supporting';
  icon: 'website' | 'maintenance' | 'performance' | 'search' | 'hosting' | 'workflow';
  title: Record<Locale, string>;
  summary: Record<Locale, string>;
  detail: Record<Locale, string>;
  deliverablesTitle: Record<Locale, string>;
  deliverables: Record<Locale, string[]>;
  platforms: string[];
  note?: Record<Locale, string>;
  projectSlugs: string[];
};

export const servicesPageCopy = {
  en: {
    metaTitle: 'WordPress & Duda Development, Technical SEO Services | Ahmed Maher',
    metaDescription: 'WordPress and Duda development, website maintenance, performance, technical SEO, bilingual Arabic/English RTL sites and hosting support by Ahmed Maher, remote from Cairo.',
    eyebrow: 'SERVICES',
    title: 'Your Website Should Do More Than Look Good. It Should Work for Your Business.',
    intro: 'Build, improve, and grow your digital presence with practical web solutions designed around your business goals.',
    primaryCta: 'Discuss Your Project',
    secondaryCta: 'Explore Services',
    overviewEyebrow: 'Ways I Can Help',
    overviewTitle: 'Choose the support your website needs.',
    overviewIntro: 'From a new business website to ongoing improvements, each service is shaped around a clear practical need.',
    detailsEyebrow: 'Service Details',
    detailsTitle: 'What each service can cover.',
    capabilities: 'Capabilities',
    platforms: 'Platforms and tools',
    related: 'Related documented work',
    openDetails: 'Explore service details',
    projectLink: 'View case study',
    selectorEyebrow: 'Start With Your Need',
    selectorTitle: 'What does your website need?',
    selectorIntro: 'Choose a starting point. Your selection only highlights a relevant service; it does not collect or send personal information.',
    selectorResult: 'A useful place to start:',
    selectorPrompt: 'Select an option to highlight the related service.',
    needs: [
      { label: 'Build a new website or landing page', serviceId: 'website-development' },
      { label: 'Improve or maintain an existing website', serviceId: 'website-management' },
      { label: 'Review speed or technical performance', serviceId: 'performance-optimization' },
      { label: 'Improve SEO or prepare content', serviceId: 'seo-content' },
      { label: 'Set up hosting or move a website', serviceId: 'hosting-technical-setup' },
      { label: 'Review design, get advice, or support a brand', serviceId: 'design-consulting-automation' },
      { label: 'Connect tools or automate a workflow', serviceId: 'design-consulting-automation' },
    ],
    contactCta: 'Discuss Your Project',
    processEyebrow: 'How We Work',
    processTitle: 'A clear path from the brief to handover.',
    finalEyebrow: 'The Next Step',
    finalTitle: 'Let’s discuss what your website needs.',
    finalBody: 'Share your goals and current challenges, and we can identify a practical next step together.',
    finalCta: 'Get in Touch',
    noRelated: 'No related case study is currently linked to this service.',
  },
  ar: {
    metaTitle: 'خدمات تطوير WordPress وDuda وSEO تقني | أحمد ماهر',
    metaDescription: 'تطوير WordPress وDuda، صيانة المواقع وأداؤها، SEO تقني، مواقع ثنائية اللغة عربي/إنجليزي RTL ودعم الاستضافة مع أحمد ماهر عن بُعد من القاهرة.',
    eyebrow: 'الخدمات',
    title: 'موقعك يستحق أكثر من مظهر جميل؛ ينبغي أن يخدم أهداف أعمالك.',
    intro: 'أنشئ حضورك الرقمي وطوّره وعزّزه بحلول عملية للمواقع تراعي أهداف أعمالك.',
    primaryCta: 'ناقش مشروعك',
    secondaryCta: 'استكشف الخدمات',
    overviewEyebrow: 'كيف يمكنني مساعدتك؟',
    overviewTitle: 'اختر الدعم الذي يحتاج إليه موقعك.',
    overviewIntro: 'من إنشاء موقع جديد إلى تحسينه ومتابعته، ترتبط كل خدمة بحاجة عملية واضحة.',
    detailsEyebrow: 'تفاصيل الخدمات',
    detailsTitle: 'ما الذي تتضمنه كل خدمة؟',
    capabilities: 'القدرات',
    platforms: 'المنصات والأدوات',
    related: 'أعمال موثقة ذات صلة',
    openDetails: 'استكشف تفاصيل الخدمة',
    projectLink: 'استعرض دراسة الحالة',
    selectorEyebrow: 'ابدأ من احتياجك',
    selectorTitle: 'ما الذي يحتاج إليه موقعك؟',
    selectorIntro: 'اختر نقطة البداية المناسبة. اختيارك يبرز الخدمة المرتبطة فقط، ولا يجمع معلومات شخصية أو يرسلها.',
    selectorResult: 'قد تكون هذه نقطة بداية مناسبة:',
    selectorPrompt: 'اختر أحد الخيارات لإبراز الخدمة المرتبطة به.',
    needs: [
      { label: 'إنشاء موقع أو صفحة هبوط جديدة', serviceId: 'website-development' },
      { label: 'تحسين موقع قائم أو إدارته', serviceId: 'website-management' },
      { label: 'مراجعة السرعة أو الأداء التقني', serviceId: 'performance-optimization' },
      { label: 'تحسين SEO أو إعداد المحتوى', serviceId: 'seo-content' },
      { label: 'إعداد الاستضافة أو نقل موقع', serviceId: 'hosting-technical-setup' },
      { label: 'مراجعة التصميم أو طلب استشارة ودعم للهوية', serviceId: 'design-consulting-automation' },
      { label: 'ربط الأدوات أو أتمتة مسار عمل', serviceId: 'design-consulting-automation' },
    ],
    contactCta: 'ناقش مشروعك',
    processEyebrow: 'آلية العمل',
    processTitle: 'خطوات واضحة من فهم المشروع إلى التسليم.',
    finalEyebrow: 'الخطوة التالية',
    finalTitle: 'لنتحدث عن احتياجات موقعك.',
    finalBody: 'شارك أهدافك والتحديات التي تواجهك، لنحدد معًا خطوة عملية تالية.',
    finalCta: 'تواصل معي',
    noRelated: 'لا توجد دراسة حالة مرتبطة بهذه الخدمة حاليًا.',
  },
} as const;

export const services: ServiceDefinition[] = [
  {
    id: 'website-development', tier: 'core', icon: 'website',
    title: { en: 'Website Design & Development', ar: 'تصميم المواقع وتطويرها' },
    summary: {
      en: 'Build or redesign a business website, from a clear page structure to responsive implementation and launch.',
      ar: 'إنشاء موقع أعمال أو إعادة تصميمه، من تنظيم الصفحات إلى التنفيذ المتجاوب والاستعداد للإطلاق.',
    },
    detail: {
      en: 'This service covers WordPress websites from setup through launch, custom-coded websites and WordPress themes, Elementor builds, Duda websites, bilingual Arabic–English RTL work, and focused landing pages or multi-step funnels. Custom features and search or comparison experiences are scoped to the documented project needs.',
      ar: 'تشمل الخدمة إنشاء مواقع ووردبريس من الإعداد حتى الإطلاق، والمواقع والقوالب المخصصة، والتنفيذ باستخدام Elementor أو Duda، والمواقع العربية والإنجليزية باتجاه RTL، وصفحات الهبوط والمسارات متعددة الخطوات. تُحدد الخصائص المخصصة وتجارب البحث أو المقارنة وفق نطاق المشروع.',
    },
    deliverablesTitle: { en: 'What this can include', ar: 'ما الذي قد يشمله العمل' },
    deliverables: {
      en: ['WordPress and custom-coded websites, themes, and features', 'Responsive implementation of Figma or PSD designs', 'Website redesigns that account for existing URLs and search visibility', 'Landing pages, conversion funnels, and Arabic–English RTL layouts'],
      ar: ['مواقع ووردبريس ومواقع وقوالب وخصائص مبرمجة حسب الحاجة', 'تنفيذ متجاوب لتصاميم Figma أو PSD', 'إعادة تصميم تراعي الروابط الحالية والظهور في البحث', 'صفحات هبوط ومسارات تحويل وتخطيطات عربية وإنجليزية باتجاه RTL'],
    },
    platforms: ['WordPress', 'PHP', 'HTML', 'CSS', 'JavaScript', 'Elementor', 'Duda'],
    note: { en: 'Webflow and Squarespace are junior-level capabilities and are not positioned at the same level as WordPress.', ar: 'القدرات في Webflow وSquarespace بمستوى مبتدئ، ولا تُعرض بمستوى الخبرة في ووردبريس.' },
    projectSlugs: ['logisty-logistics-customs-website', 'yara-refaat-seo-portfolio', 'smilecare-dental-clinic', 'dubai-property-advisor'],
  },
  {
    id: 'website-management', tier: 'core', icon: 'maintenance',
    title: { en: 'Website Management & Maintenance', ar: 'إدارة المواقع وصيانتها' },
    summary: {
      en: 'Keep an existing website current and dependable with practical updates, troubleshooting, and plugin support.',
      ar: 'الحفاظ على تحديث الموقع واستقراره من خلال تحديثات عملية ومعالجة المشكلات وإدارة الإضافات.',
    },
    detail: {
      en: 'Ongoing support can cover content, theme, plugin, and security updates; plugin management and customization; and investigation of common site errors. Work may include plugin conflicts, PHP errors, blank screens, server errors, redirects, and caching issues.',
      ar: 'قد يشمل الدعم المستمر تحديث المحتوى والقوالب والإضافات والأمان، وإدارة الإضافات وتخصيصها، وفحص المشكلات الشائعة. ومن ذلك تعارض الإضافات وأخطاء PHP والشاشة البيضاء وأخطاء الخادم والتحويلات المؤقتة والتخزين المؤقت.',
    },
    deliverablesTitle: { en: 'What this can include', ar: 'ما الذي قد يشمله العمل' },
    deliverables: {
      en: ['Content, theme, plugin, and security updates', 'Plugin configuration and customization', 'Troubleshooting and repair of documented website issues', 'Ongoing updates for business and agency-contribution websites'],
      ar: ['تحديث المحتوى والقوالب والإضافات والأمان', 'إعداد الإضافات وتخصيصها', 'فحص مشكلات الموقع الموثقة ومعالجتها', 'تحديثات مستمرة لمواقع الأعمال والمشاريع المنفذة ضمن مساهمات الوكالات'],
    },
    platforms: ['WordPress', 'Duda'],
    projectSlugs: ['auto-window-tinting-website', 'holistic-wellness-website', 'professional-real-estate-team-website'],
  },
  {
    id: 'performance-optimization', tier: 'core', icon: 'performance',
    title: { en: 'Performance Optimization', ar: 'تحسين أداء المواقع' },
    summary: {
      en: 'Review how a website performs and identify practical improvements to speed and Core Web Vitals.',
      ar: 'مراجعة أداء الموقع وتحديد تحسينات عملية للسرعة ومؤشرات Core Web Vitals.',
    },
    detail: {
      en: 'Performance work starts with measurement and analysis. It can include reviewing load behavior, Core Web Vitals, and implementation details, then prioritizing the issues found. Specific scores or percentage improvements are not promised in advance.',
      ar: 'يبدأ تحسين الأداء بالقياس والتحليل، وقد يشمل مراجعة سلوك التحميل ومؤشرات Core Web Vitals وتفاصيل التنفيذ، ثم ترتيب المشكلات التي يكشفها الفحص حسب الأولوية. لا تُضمن نتيجة رقمية أو نسبة تحسن مسبقًا.',
    },
    deliverablesTitle: { en: 'What this can include', ar: 'ما الذي قد يشمله العمل' },
    deliverables: {
      en: ['Performance review and prioritized findings', 'Core Web Vitals and loading analysis', 'Image and implementation review where relevant', 'Retesting after agreed changes'],
      ar: ['مراجعة الأداء ونتائج مرتبة حسب الأولوية', 'تحليل Core Web Vitals وسلوك التحميل', 'مراجعة الصور والتنفيذ عند ارتباطهما بالمشكلة', 'إعادة الفحص بعد التعديلات المتفق عليها'],
    },
    platforms: ['PageSpeed Insights', 'Lighthouse', 'Chrome DevTools'],
    projectSlugs: ['consultants-medical-group-landing-page', 'auto-window-tinting-website', 'residential-commercial-window-tinting-website'],
  },
  {
    id: 'seo-content', tier: 'core', icon: 'search',
    title: { en: 'SEO & Content Optimization', ar: 'تحسين محركات البحث والمحتوى' },
    summary: {
      en: 'Make site structure and content easier for people and search engines to understand.',
      ar: 'تنظيم بنية الموقع ومحتواه ليكونا أوضح للزوار ومحركات البحث.',
    },
    detail: {
      en: 'SEO and content support includes technical and on-page checks, keyword research, content writing and publishing, metadata, schema markup, internal linking, and image SEO. Arabic search content and common SEO plugin and Search Console setup are also within the documented scope.',
      ar: 'يشمل دعم SEO والمحتوى الفحص التقني وداخل الصفحات، وبحث الكلمات المفتاحية وكتابة المحتوى ونشره، والبيانات الوصفية والبيانات المنظمة والروابط الداخلية وتحسين الصور للبحث. ويشمل النطاق الموثق محتوى البحث العربي وإعداد إضافات SEO وSearch Console.',
    },
    deliverablesTitle: { en: 'What this can include', ar: 'ما الذي قد يشمله العمل' },
    deliverables: {
      en: ['Technical and on-page SEO review', 'Keyword research and structured SEO content', 'Metadata, schema, internal links, and image SEO', 'Rank Math or Yoast, sitemaps, and Google Search Console setup'],
      ar: ['مراجعة SEO التقنية وداخل الصفحات', 'بحث الكلمات المفتاحية وإعداد محتوى منظم للبحث', 'البيانات الوصفية والمنظمة والروابط الداخلية وتحسين الصور', 'إعداد Rank Math أو Yoast وخرائط الموقع وGoogle Search Console'],
    },
    platforms: ['Rank Math', 'Yoast', 'Google Search Console'],
    projectSlugs: ['auto-window-tinting-website', 'professional-real-estate-team-website', 'holistic-wellness-website'],
  },
  {
    id: 'hosting-technical-setup', tier: 'supporting', icon: 'hosting',
    title: { en: 'Hosting & Technical Setup', ar: 'الاستضافة والإعداد التقني' },
    summary: {
      en: 'Set up the technical foundations around a website, or help move it safely between hosting environments.',
      ar: 'إعداد الجوانب التقنية الأساسية للموقع أو المساعدة في نقله بين بيئات الاستضافة.',
    },
    detail: {
      en: 'Hosting support includes account and domain setup, DNS and SSL configuration, email records, backups and recovery, and transfers between hosting providers. The exact scope depends on the provider and access available for the project.',
      ar: 'يشمل دعم الاستضافة إعداد الحساب والنطاق، وضبط DNS وSSL وسجلات البريد الإلكتروني، والنسخ الاحتياطي والاستعادة، ونقل الموقع بين مزودي الاستضافة. ويتحدد النطاق وفق المزود والصلاحيات المتاحة للمشروع.',
    },
    deliverablesTitle: { en: 'What this can include', ar: 'ما الذي قد يشمله العمل' },
    deliverables: {
      en: ['Hosting setup with GoDaddy, Hostinger, cPanel, or hPanel', 'Domain, DNS, SSL, and email record configuration', 'Website backup and restoration', 'Migration between hosting providers'],
      ar: ['إعداد الاستضافة على GoDaddy أو Hostinger أو cPanel أو hPanel', 'ضبط النطاق وDNS وSSL وسجلات البريد الإلكتروني', 'نسخ الموقع احتياطيًا واستعادته', 'نقل الموقع بين مزودي الاستضافة'],
    },
    platforms: ['GoDaddy', 'Hostinger', 'cPanel', 'hPanel'],
    projectSlugs: ['yara-refaat-seo-portfolio', 'logisty-logistics-customs-website'],
  },
  {
    id: 'design-consulting-automation', tier: 'supporting', icon: 'workflow',
    title: { en: 'Design, Consulting & Automation', ar: 'التصميم والاستشارات والأتمتة' },
    summary: {
      en: 'Get visual design support, prioritized website recommendations, or connected workflows for repetitive tasks.',
      ar: 'احصل على دعم التصميم المرئي أو توصيات مرتبة للموقع أو مسارات مترابطة للمهام المتكررة.',
    },
    detail: {
      en: 'This supporting service brings together visual identity and marketing design, website layout design, UX/UI, content and SEO audits, troubleshooting AI-generated websites, and workflow automation. Automation can connect documented tools; AI-assisted workflows use Claude Code and Codex.',
      ar: 'تجمع هذه الخدمة المساندة بين الهوية والتصميم التسويقي، وتخطيطات المواقع، ومراجعة UX/UI والمحتوى وSEO، ومعالجة مشكلات المواقع المنشأة بالذكاء الاصطناعي، وأتمتة مسارات العمل. ويمكن للأتمتة ربط الأدوات المذكورة في نطاق العمل، مع استخدام Claude Code وCodex في مسارات مدعومة بالذكاء الاصطناعي.',
    },
    deliverablesTitle: { en: 'What this can include', ar: 'ما الذي قد يشمله العمل' },
    deliverables: {
      en: ['Visual identities, logos, marketing and social assets, and video edits', 'Website layouts and UX/UI, content, or SEO audits with prioritized recommendations', 'Review and repair of issues in AI-generated websites', 'n8n or Zapier workflows connecting Google Sheets, Telegram, or Gmail'],
      ar: ['هويات بصرية وشعارات ومواد تسويقية واجتماعية ومونتاج فيديو', 'تخطيطات مواقع ومراجعات UX/UI أو المحتوى أو SEO مع توصيات مرتبة', 'مراجعة المشكلات في المواقع المنشأة بالذكاء الاصطناعي ومعالجتها', 'مسارات n8n أو Zapier تربط Google Sheets أو Telegram أو Gmail'],
    },
    platforms: ['Canva', 'Figma', 'Google Stitch', 'n8n', 'Zapier', 'Claude Code', 'Codex'],
    projectSlugs: ['yara-refaat-seo-portfolio', 'logisty-logistics-customs-website'],
  },
];

export const relatedProjectsFor = (service: ServiceDefinition, locale: Locale) =>
  service.projectSlugs.flatMap((slug) => {
    const project = portfolioProjects.find((item) => item.slug === slug);
    if (!project) return [];
    const copy = project.copy[locale];
    return [{
      href: `/${locale}/projects/${project.slug}/`,
      image: projectImageUrl(project, project.cardImage),
      alt: `${copy.title} — ${locale === 'ar' ? 'صورة من المشروع' : 'project screenshot'}`,
      type: copy.category,
      title: copy.title,
      description: copy.summary,
      caseStudyLabel: locale === 'ar' ? 'استعرض دراسة الحالة' : 'View case study',
    }];
  });
