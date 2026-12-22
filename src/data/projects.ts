import type { Locale } from './homepage';

/**
 * The Markdown records in Web Development Technologies/MD Projects Files are
 * the source of truth. This file is the localized presentation layer used by
 * the site; update it only from facts present in those records.
 *
 * Live project URLs are intentionally omitted because the documented links
 * are previews, historical case studies, or still awaiting verification.
 */
export type ProjectGalleryImage = {
  file: string;
  alt: Record<Locale, string>;
};

export type ProjectCopy = {
  title: string;
  category: string;
  summary: string;
  challenge: string;
  approach: string;
  scopeTitle: string;
  scope: string[];
  technologies: string[];
  role?: string;
  results?: string[];
  note?: string;
};

export type PortfolioProject = {
  slug: string;
  sourceId: string;
  folder: string;
  cardImage: string;
  heroImage: string;
  featured: boolean;
  liveUrl?: string;
  githubUrl?: string;
  copy: Record<Locale, ProjectCopy>;
  gallery: ProjectGalleryImage[];
};

const image = (folder: string, file: string) =>
  `/images/optimized/projects/${encodeURI(folder)}/${encodeURI(file)}`;

export const portfolioProjects: PortfolioProject[] = [
  {
    slug: 'logisty-logistics-customs-website',
    liveUrl: 'https://logisty.net',
    sourceId: 'logisty-logistics-customs-website',
    folder: 'Logisty',
    cardImage: 'hero-sec-card.webp',
    heroImage: 'hero-sec.webp',
    featured: true,
    copy: {
      en: {
        title: 'Logisty — Logistics & Customs',
        category: 'Client project',
        summary: 'A bilingual WordPress website for a logistics and customs company, with responsive service pages and structured Arabic and English content.',
        challenge: 'Create a coherent digital presence when the project record described no existing logo, visual identity, website, or organized service content.',
        approach: 'Develop the brand and content structure, then build a responsive bilingual WordPress site with dedicated service pages, navigation, and contact forms.',
        scopeTitle: 'Documented scope',
        scope: ['Brand identity and logo design', 'Arabic-English website structure and content', 'Responsive WordPress pages with dedicated service information', 'Contact forms, metadata, schema markup, and sitemap'],
        technologies: ['WordPress', 'Schema markup', 'Metadata', 'Sitemap'],
        role: 'Independent delivery by Ahmed: hosting, brand identity and logo, design, development, content, SEO, service pages, and contact form.',
        results: ['Live bilingual website at logisty.net (12 pages, Arabic and English)', 'PageSpeed desktop: Performance 93, Accessibility 92, Best Practices 100, SEO 92', 'Built from logo to launch: identity, content structure, and service pages'],
      },
      ar: {
        title: 'لوچيستي — الخدمات اللوجستية والتخليص الجمركي',
        category: 'مشروع لعميل',
        summary: 'موقع ووردبريس ثنائي اللغة لشركة لوجستية، يضم صفحات خدمات متجاوبة ومحتوى منظمًا بالعربية والإنجليزية.',
        challenge: 'إنشاء حضور رقمي متماسك في ظل عدم وجود شعار أو هوية بصرية أو موقع أو محتوى منظم للخدمات وفق سجل المشروع.',
        approach: 'تطوير الهوية وهيكل المحتوى، ثم إنشاء موقع ووردبريس متجاوب باللغتين مع صفحات خدمات مخصصة وتنقّل ونماذج تواصل.',
        scopeTitle: 'نطاق العمل الموثق',
        scope: ['تصميم الهوية البصرية والشعار', 'هيكل ومحتوى للموقع بالعربية والإنجليزية', 'صفحات ووردبريس متجاوبة ومعلومات مخصصة للخدمات', 'نماذج تواصل وبيانات وصفية وبيانات Schema وخريطة للموقع'],
        technologies: ['WordPress', 'Schema markup', 'البيانات الوصفية', 'خريطة الموقع'],
        role: 'تنفيذ مستقل من أحمد: الاستضافة والهوية والشعار والتصميم والتطوير والمحتوى وSEO وصفحات الخدمات ونموذج التواصل.',
        results: ['موقع حي ثنائي اللغة على logisty.net (١٢ صفحة بالعربية والإنجليزية)', 'PageSpeed على سطح المكتب: الأداء 93، إمكانية الوصول 92، أفضل الممارسات 100، SEO 92', 'بناء كامل من الشعار إلى الإطلاق: الهوية وهيكل المحتوى وصفحات الخدمات'],
      },
    },
    gallery: [
      { file: 'Our Services.webp', alt: { en: 'Logisty services section', ar: 'قسم خدمات لوچيستي' } },
      { file: 'Professional Logistics.webp', alt: { en: 'Logisty logistics content section', ar: 'قسم المحتوى اللوجستي في موقع لوچيستي' } },
      { file: 'Request A Quote Or Ask A Question.webp', alt: { en: 'Logisty inquiry section', ar: 'قسم الاستفسار وطلب عرض سعر في لوچيستي' } },
      { file: 'Our Advantages.webp', alt: { en: 'Logisty advantages section', ar: 'قسم مزايا لوچيستي' } },
    ],
  },
  {
    slug: 'smilecare-dental-clinic',
    githubUrl: 'https://github.com/ahmedmaher7795/smilecare-dental-clinic',
    sourceId: 'smilecare-dental-clinic',
    folder: 'SmileCare Dental Clinic',
    cardImage: 'homepage-desktop-card.webp',
    heroImage: 'homepage-desktop.webp',
    featured: true,
    copy: {
      en: {
        title: 'SmileCare Dental Clinic',
        category: 'Fictional WordPress theme demo',
        summary: 'A custom WordPress theme demo for a fictional clinic, with a responsive single-page experience, an appointment request demonstration, and a local rule-based assistant.',
        challenge: 'Organize clinic services and supporting information into a clear page while demonstrating the theme’s interactions without presenting sample clinic details as real.',
        approach: 'Build the homepage from modular WordPress sections, keep its interface and motion settings centralized, and make the request form and assistant local demonstrations.',
        scopeTitle: 'Theme features',
        scope: ['Modular front-page sections for services, team, FAQs, and contact', 'Fictional appointment request workflow stored for local administrator review', 'Deterministic assistant with local sample knowledge', 'Responsive layouts, local WebP imagery, and reduced-motion support'],
        technologies: ['WordPress', 'PHP', 'HTML', 'CSS', 'Vanilla JavaScript'],
        note: 'This is a fictional clinic theme demo, not a live clinic or scheduling service. Sample ratings, profiles, testimonials, and contact details are fictional. The appointment form does not book appointments; the assistant is not an AI model.',
      },
      ar: {
        title: 'عيادة سمايل كير لطب الأسنان',
        category: 'نموذج تجريبي لقالب ووردبريس خيالي',
        summary: 'نموذج لقالب ووردبريس مخصص لعيادة خيالية، يضم تجربة متجاوبة من صفحة واحدة ونموذجًا تجريبيًا لطلبات المواعيد ومساعدًا محليًا قائمًا على قواعد ثابتة.',
        challenge: 'تنظيم خدمات العيادة ومعلوماتها في صفحة واضحة، مع عرض تفاعلات القالب دون تقديم بيانات العيادة التجريبية على أنها حقيقية.',
        approach: 'إنشاء الصفحة الرئيسية من أقسام ووردبريس مستقلة، وتوحيد إعدادات الواجهة والحركة، وجعل نموذج الطلب والمساعد تجربتين محليتين.',
        scopeTitle: 'خصائص القالب',
        scope: ['أقسام مستقلة للخدمات والفريق والأسئلة الشائعة والتواصل', 'مسار تجريبي لطلبات المواعيد يُحفظ لمراجعة المسؤول محليًا', 'مساعد حتمي يعتمد على معلومات تجريبية محلية', 'تخطيطات متجاوبة وصور WebP محلية ودعم تفضيل تقليل الحركة'],
        technologies: ['WordPress', 'PHP', 'HTML', 'CSS', 'JavaScript دون مكتبات'],
        note: 'هذا نموذج لقالب عيادة خيالية وليس عيادة حقيقية أو خدمة حجز. التقييمات والملفات الشخصية والآراء وبيانات التواصل تجريبية. لا يحجز النموذج مواعيد، والمساعد ليس نموذج ذكاء اصطناعي.',
      },
    },
    gallery: [
      { file: 'dental-services.webp', alt: { en: 'SmileCare demo service cards and section', ar: 'بطاقات الخدمات وقسمها في نموذج سمايل كير' } },
      { file: 'dental-experience.webp', alt: { en: 'Fictional clinic experience section from the theme demo', ar: 'قسم تجربة العيادة الخيالي في نموذج القالب' } },
      { file: 'dental-team.webp', alt: { en: 'Fictional team profiles in the SmileCare theme demo', ar: 'ملفات الفريق الخيالية في نموذج قالب سمايل كير' } },
      { file: 'appointment-form.webp', alt: { en: 'Sample appointment request form with demo context', ar: 'نموذج طلب موعد تجريبي موضح ضمن سياق النموذج' } },
    ],
  },
  {
    slug: 'dubai-property-advisor',
    liveUrl: 'https://nd5wkzdioezk.run.agentplace.io/',
    sourceId: 'dubai-property-advisor-final-report',
    folder: 'Dubai Property Advisor',
    cardImage: 'hero-sec-card.webp',
    heroImage: 'hero-sec.webp',
    featured: true,
    copy: {
      en: {
        title: 'Dubai Property Advisor',
        category: 'Independent demo',
        summary: 'A fictional real-estate demonstration built around a fixed catalog of six Dubai listings and a conversational advisor. It is not a live listings platform.',
        challenge: 'Make a small sample catalog easy to explore while keeping the limits of the fictional listings and demo request flow clear to visitors.',
        approach: 'Pair a fixed property dataset with local search filters, listing details, and an advisor grounded in the documented demo inventory.',
        scopeTitle: 'Demo experience',
        scope: ['Editorial landing page and fictional property cards', 'Local filters for purpose, area, budget, property type, and bedrooms', 'Conversational advisor and listing detail disclosures', 'A viewing or callback recap that visitors prepare and copy themselves'],
        technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Agentplace'],
        note: 'All listings, prices, and availability are fictional demo data. The project does not connect to live inventory, book viewings, or send leads.',
      },
      ar: {
        title: 'مستشار عقارات دبي',
        category: 'تجربة مستقلة',
        summary: 'تجربة عقارية خيالية تعتمد على مجموعة ثابتة من ستة عروض في دبي ومستشار محادثة. المشروع ليس منصة عقارية تعرض قوائم حية.',
        challenge: 'تسهيل استكشاف مجموعة تجريبية صغيرة، مع توضيح أن العقارات وبياناتها ومسار طلب التواصل تجريبية.',
        approach: 'ربط مجموعة عقارات ثابتة بمرشحات بحث محلية وتفاصيل للعروض ومستشار يستند إلى بيانات التجربة الموثقة.',
        scopeTitle: 'تجربة العرض التجريبي',
        scope: ['صفحة افتتاحية تحريرية وبطاقات لعقارات خيالية', 'مرشحات محلية حسب الغرض والمنطقة والميزانية ونوع العقار وعدد الغرف', 'مستشار محادثة وتفاصيل قابلة للفتح لكل عرض', 'ملخص طلب معاينة أو معاودة اتصال يجهزه الزائر وينسخه بنفسه'],
        technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Agentplace'],
        note: 'جميع العقارات والأسعار والتوافر بيانات تجريبية خيالية. لا يتصل المشروع بقوائم حية ولا يحجز معاينات أو يرسل طلبات عملاء.',
      },
    },
    gallery: [
      { file: 'Featured properties.webp', alt: { en: 'Fictional property cards in the Dubai Property Advisor demo', ar: 'بطاقات العقارات الخيالية في تجربة مستشار عقارات دبي' } },
      { file: 'Search the demo collection.webp', alt: { en: 'Local search controls for the demo property catalog', ar: 'عناصر البحث المحلي في مجموعة العقارات التجريبية' } },
      { file: 'Ask the advisor.webp', alt: { en: 'Conversational advisor interface in the demo', ar: 'واجهة المستشار الحواري في التجربة' } },
      { file: 'How the demo works.webp', alt: { en: 'A section explaining the demonstration flow', ar: 'قسم يشرح آلية عمل التجربة' } },
    ],
  },
  {
    slug: 'egypt-talent-job-seeker-conversion-funnel',
    sourceId: 'egypt-talent-job-seeker-conversion-funnel',
    folder: 'Egypt Talent',
    cardImage: 'home-sec-card.webp',
    heroImage: 'home-sec.webp',
    featured: false,
    copy: {
      en: {
        title: 'Egypt Talent — Job Seeker Funnel',
        category: 'WordPress project',
        summary: 'A three-step WordPress experience that guides job seekers from discovering remote opportunities toward a focused next action.',
        challenge: 'Reduce the effort of choosing among job opportunities and give visitors a clearer path from discovery to action.',
        approach: 'Organize the journey into an introduction, a job-discovery bot page, and a strategy-program page focused on CV and application preparation.',
        scopeTitle: 'Documented scope',
        scope: ['Three connected landing pages', 'Guided job-discovery flow', 'Strategy program page for CV and application preparation', 'Responsive layouts and focused calls to action'],
        technologies: ['WordPress'],
      },
      ar: {
        title: 'إيجيبت تالنت — مسار الباحثين عن عمل',
        category: 'مشروع ووردبريس',
        summary: 'تجربة من ثلاث خطوات على ووردبريس تنقل الباحثين عن عمل من اكتشاف الفرص إلى إجراء تالٍ واضح.',
        challenge: 'تقليل الجهد المطلوب للاختيار بين الفرص، وتوفير مسار أوضح من اكتشاف الوظائف إلى اتخاذ خطوة عملية.',
        approach: 'تنظيم الرحلة في صفحة تعريفية، وصفحة لاكتشاف الوظائف عبر روبوت، وصفحة لبرنامج استراتيجي يركز على السيرة الذاتية والتقديم.',
        scopeTitle: 'نطاق العمل الموثق',
        scope: ['ثلاث صفحات هبوط مترابطة', 'مسار إرشادي لاكتشاف الوظائف', 'صفحة برنامج استراتيجي لإعداد السيرة الذاتية والتقديم', 'تخطيطات متجاوبة ودعوات واضحة لاتخاذ إجراء'],
        technologies: ['WordPress'],
      },
    },
    gallery: [
      { file: 'landing-page-bot.webp', alt: { en: 'Egypt Talent job discovery bot page', ar: 'صفحة روبوت اكتشاف الوظائف في إيجيبت تالنت' } },
      { file: 'landing-page-sprint.webp', alt: { en: 'Egypt Talent strategy program landing page', ar: 'صفحة البرنامج الاستراتيجي في إيجيبت تالنت' } },
      { file: 'landing-bot.webp', alt: { en: 'Egypt Talent job discovery experience', ar: 'تجربة اكتشاف الوظائف في إيجيبت تالنت' } },
    ],
  },
  {
    slug: 'consultants-medical-group-landing-page',
    sourceId: 'consultants-medical-group-landing-page',
    folder: 'Consultants Medical Group',
    cardImage: 'hero-sec-card.webp',
    heroImage: 'hero-sec.webp',
    featured: false,
    copy: {
      en: {
        title: 'Consultants Medical Group',
        category: 'WordPress medical landing page',
        summary: 'A WordPress landing page for a U.S. medical organization, with structured service content and a responsive presentation of independent medical evaluations.',
        challenge: 'Present specialized services clearly and establish a professional information flow for legal, insurance, and healthcare visitors.',
        approach: 'Organize the service categories and page content, build responsive sections, and apply performance and accessibility improvements documented for the project.',
        scopeTitle: 'Documented scope',
        scope: ['Medical service overview and category structure', 'Dedicated independent medical evaluation content', 'Responsive WordPress layout', 'Content strategy and performance-focused implementation'],
        technologies: ['WordPress'],
      },
      ar: {
        title: 'كونسلتنتس ميديكال جروب',
        category: 'صفحة هبوط طبية على ووردبريس',
        summary: 'صفحة هبوط على ووردبريس لمنظمة طبية أمريكية، بمحتوى منظم للخدمات وعرض متجاوب لخدمات التقييم الطبي المستقل.',
        challenge: 'تقديم الخدمات المتخصصة بوضوح وبناء تسلسل معلومات احترافي للزوار من المجالات القانونية والتأمين والرعاية الصحية.',
        approach: 'تنظيم فئات الخدمات ومحتوى الصفحة، وإنشاء أقسام متجاوبة، وتطبيق تحسينات الأداء وإمكانية الوصول المذكورة في سجل المشروع.',
        scopeTitle: 'نطاق العمل الموثق',
        scope: ['نظرة عامة على الخدمات الطبية وهيكل لفئاتها', 'محتوى مخصص لخدمات التقييم الطبي المستقل', 'تخطيط متجاوب على ووردبريس', 'استراتيجية محتوى وتنفيذ يراعي الأداء'],
        technologies: ['WordPress'],
      },
    },
    gallery: [
      { file: 'OUR SERVICES.webp', alt: { en: 'Consultants Medical Group services section', ar: 'قسم خدمات كونسلتنتس ميديكال جروب' } },
      { file: 'Multi-State Medical Evaluation Services.webp', alt: { en: 'Medical evaluation services content', ar: 'محتوى خدمات التقييم الطبي' } },
      { file: 'How Our Evaluation Process Works.webp', alt: { en: 'Medical evaluation process section', ar: 'قسم خطوات التقييم الطبي' } },
      { file: 'footer.webp', alt: { en: 'Consultants Medical Group page footer', ar: 'تذييل صفحة كونسلتنتس ميديكال جروب' } },
    ],
  },
  {
    slug: 'yara-refaat-seo-portfolio',
    sourceId: 'yara-refaat-seo-portfolio',
    folder: 'Yara Refaat SEO Portfolio',
    cardImage: 'hero-sec-card.webp',
    heroImage: 'hero-sec.webp',
    featured: false,
    copy: {
      en: {
        title: 'Yara Refaat — SEO Specialist Portfolio',
        category: 'WordPress portfolio website',
        summary: 'A custom WordPress portfolio for SEO specialist Yara Refaat, presenting her profile, services, selected projects, and contact options across five pages.',
        challenge: 'Bring the specialist’s identity, SEO services, selected work, and contact path together in a clear portfolio structure.',
        approach: 'Plan five pages, design the visual identity and logo, implement the WordPress website with Elementor, prepare the content and project portfolio, then configure hosting and launch.',
        scopeTitle: 'Project deliverables',
        scope: ['Five pages: Home, About, Services, Projects, and Contact', 'Visual identity and logo design', 'Custom website UI and WordPress implementation', 'Content preparation and project portfolio integration', 'Contact form, hosting configuration, and launch'],
        technologies: ['WordPress', 'Elementor', 'Hello Elementor', 'Elementor Free', 'Royal Elementor Addons'],
        note: 'Independently delivered by Ahmed from initial setup through launch. No verified traffic, search-ranking, performance, or conversion results were provided.',
      },
      ar: {
        title: 'يارا رفعت — موقع أخصائية SEO',
        category: 'موقع تعريفي على ووردبريس',
        summary: 'موقع ووردبريس مخصص لأخصائية SEO يارا رفعت، يعرض نبذة عنها وخدماتها ومشاريعها ووسائل التواصل عبر خمس صفحات.',
        challenge: 'جمع هوية الأخصائية وخدمات SEO وأعمالها ومسار التواصل ضمن بنية واضحة وسهلة التصفح.',
        approach: 'تخطيط خمس صفحات، وتصميم الهوية والشعار، وتنفيذ الموقع باستخدام Elementor، وتجهيز المحتوى ومشاريع المعرض، ثم إعداد الاستضافة وإطلاق الموقع.',
        scopeTitle: 'مخرجات المشروع',
        scope: ['خمس صفحات: الرئيسية، من أنا، الخدمات، المشاريع، والتواصل', 'تصميم الهوية البصرية والشعار', 'تصميم واجهة الموقع وتنفيذها على ووردبريس', 'إعداد المحتوى ودمج مشاريع المعرض', 'تنفيذ نموذج التواصل وإعداد الاستضافة وإطلاق الموقع'],
        technologies: ['WordPress', 'Elementor', 'Hello Elementor', 'Elementor Free', 'Royal Elementor Addons'],
        note: 'أنجز أحمد المشروع بشكل مستقل من الإعداد الأولي حتى الإطلاق. لم تُقدَّم بيانات موثقة عن الزيارات أو ترتيب البحث أو الأداء أو التحويلات.',
      },
    },
    gallery: [
      { file: 'about-yara.webp', alt: { en: 'About page introducing Yara and her SEO work', ar: 'صفحة نبذة تعرّف بيارا وعملها في SEO' } },
      { file: 'WHAT I DO.webp', alt: { en: 'SEO services section from Yara’s portfolio', ar: 'قسم خدمات SEO في معرض أعمال يارا' } },
      { file: 'CONNECT.webp', alt: { en: 'Contact section and inquiry form in Yara’s portfolio', ar: 'قسم التواصل ونموذج الاستفسار في معرض أعمال يارا' } },
    ],
  },
  {
    slug: 'auto-window-tinting-website',
    sourceId: 'auto-window-tinting-website',
    folder: 'Auto Window Tinting - Duda',
    cardImage: 'hero-sec-card.webp',
    heroImage: 'hero-sec.webp',
    featured: false,
    copy: {
      en: {
        title: 'Auto Window Tinting & Paint Protection',
        category: 'Duda agency contribution',
        summary: 'A Duda website contribution for an automotive protection business, covering service-page structure, local SEO content, image work, and ongoing improvements.',
        challenge: 'Explain local automotive protection services clearly and support estimate inquiries through a straightforward service journey.',
        approach: 'Contribute to service-page layouts and SEO content, improve metadata and internal links, and maintain site content over time.',
        scopeTitle: 'Ahmed’s documented contribution',
        scope: ['Service landing-page layouts', 'Local SEO content and metadata', 'Image optimization and internal linking', 'Blog publishing and ongoing website improvements'],
        technologies: ['Duda', 'Local SEO', 'Metadata', 'Internal linking', 'Image optimization'],
        note: 'Agency client work. The record describes a contribution made with a U.S.-based digital agency.',
      },
      ar: {
        title: 'تظليل نوافذ السيارات وحماية الطلاء',
        category: 'مساهمة في مشروع وكالة على Duda',
        summary: 'مساهمة في موقع على Duda لنشاط حماية السيارات، شملت هيكل صفحات الخدمات ومحتوى SEO المحلي وتحسين الصور والتطوير المستمر.',
        challenge: 'شرح خدمات حماية السيارات المحلية بوضوح ودعم طلب عروض الأسعار عبر مسار خدمة مباشر.',
        approach: 'المساهمة في تخطيطات صفحات الخدمات ومحتوى SEO، وتحسين البيانات الوصفية والروابط الداخلية، ومواصلة تحديث المحتوى.',
        scopeTitle: 'مساهمة أحمد الموثقة',
        scope: ['تخطيطات صفحات هبوط الخدمات', 'محتوى SEO محلي وبيانات وصفية', 'تحسين الصور والروابط الداخلية', 'نشر المدونة وتحسينات مستمرة للموقع'],
        technologies: ['Duda', 'SEO محلي', 'البيانات الوصفية', 'الربط الداخلي', 'تحسين الصور'],
        note: 'عمل لعميل ضمن وكالة. يصف السجل مساهمة نُفذت بالتعاون مع وكالة رقمية أمريكية.',
      },
    },
    gallery: [
      { file: 'Auto Window Tinting.webp', alt: { en: 'Automotive window tinting service page', ar: 'صفحة خدمة تظليل نوافذ السيارات' } },
      { file: 'consistent-layouts.webp', alt: { en: 'Consistent service-page layout', ar: 'تخطيط متناسق لصفحات الخدمات' } },
    ],
  },
  {
    slug: 'holistic-wellness-website',
    sourceId: 'holistic-wellness-website',
    folder: 'Holistic Wellness - Duda',
    cardImage: 'hero-sec-card.webp',
    heroImage: 'hero-sec.webp',
    featured: false,
    copy: {
      en: {
        title: 'Holistic Wellness Website',
        category: 'Duda agency contribution',
        summary: 'A patient-focused wellness website contribution with organized service information, local SEO updates, appointment calls to action, and responsive layouts.',
        challenge: 'Present wellness services in a clear and reassuring way while helping visitors find information and appointment options.',
        approach: 'Organize patient-focused service content, improve navigation and responsive layouts, and support ongoing SEO and blog updates.',
        scopeTitle: 'Ahmed’s documented contribution',
        scope: ['Healthcare homepage and service overview', 'Service pages with clear navigation', 'Local SEO, metadata, and internal linking', 'Blog management and ongoing website maintenance'],
        technologies: ['Duda', 'Local SEO', 'Metadata', 'Internal linking', 'Blog management'],
        note: 'Agency client work contributed to while working with a U.S.-based digital agency.',
      },
      ar: {
        title: 'موقع للعافية الشاملة',
        category: 'مساهمة في مشروع وكالة على Duda',
        summary: 'مساهمة في موقع للعافية يركز على المريض، مع معلومات منظمة للخدمات وتحديثات SEO محلية ودعوات لحجز موعد وتخطيطات متجاوبة.',
        challenge: 'عرض خدمات العافية بأسلوب واضح ومطمئن، ومساعدة الزوار في العثور على المعلومات وخيارات المواعيد.',
        approach: 'تنظيم محتوى الخدمات حول احتياجات المريض، وتحسين التنقّل والتخطيطات المتجاوبة، ودعم تحديثات SEO والمدونة.',
        scopeTitle: 'مساهمة أحمد الموثقة',
        scope: ['الصفحة الرئيسية ونظرة عامة على خدمات الرعاية', 'صفحات خدمات بتنقّل واضح', 'SEO محلي وبيانات وصفية وروابط داخلية', 'إدارة المدونة وصيانة الموقع المستمرة'],
        technologies: ['Duda', 'SEO محلي', 'البيانات الوصفية', 'الربط الداخلي', 'إدارة المدونة'],
        note: 'عمل لعميل ضمن مساهمة نُفذت مع وكالة رقمية أمريكية.',
      },
    },
    gallery: [
      { file: 'trust-building-layout.webp', alt: { en: 'Trust-focused wellness page layout', ar: 'تخطيط صفحة للعافية يركز على بناء الثقة' } },
      { file: 'easy-navigation.webp', alt: { en: 'Wellness website navigation and service layout', ar: 'تنقّل وتخطيط الخدمات في موقع العافية' } },
      { file: 'Why Choose Agapé Healing & Wellness.webp', alt: { en: 'Agapé Healing & Wellness information section', ar: 'قسم معلومات أغابي للعلاج والعافية' } },
    ],
  },
  {
    slug: 'chiropractic-healthcare-website',
    sourceId: 'chiropractic-healthcare-website',
    folder: 'Chiropractic & Healthcare',
    cardImage: 'hero-sec-card.webp',
    heroImage: 'hero-sec.webp',
    featured: false,
    copy: {
      en: {
        title: 'Chiropractic & Healthcare Website',
        category: 'Duda agency contribution',
        summary: 'A multi-location healthcare website migration from WordPress to Duda, with organized service and clinic pages, appointment forms, and patient-oriented navigation.',
        challenge: 'Move a large healthcare site while retaining its information and making treatments, clinic locations, and appointment options easier to navigate.',
        approach: 'Contribute to the migration and organize treatment, patient-resource, and clinic-location pages with local maps and contact details.',
        scopeTitle: 'Ahmed’s documented contribution',
        scope: ['WordPress-to-Duda migration support', 'Healthcare and treatment page structure', 'Clinic location pages with maps and contact information', 'Appointment forms and responsive layouts'],
        technologies: ['Duda', 'Google Maps', 'Appointment forms'],
        note: 'Agency client work. The project record describes Ahmed’s contribution within a U.S.-based agency team.',
      },
      ar: {
        title: 'موقع للعلاج بتقويم العمود الفقري والرعاية الصحية',
        category: 'مساهمة في مشروع وكالة على Duda',
        summary: 'ترحيل موقع رعاية صحية متعدد المواقع من WordPress إلى Duda، مع تنظيم صفحات الخدمات والعيادات ونماذج المواعيد والتنقّل المراعي للمرضى.',
        challenge: 'نقل موقع صحي كبير مع الحفاظ على معلوماته، وتسهيل التنقّل بين العلاجات ومواقع العيادات وخيارات المواعيد.',
        approach: 'المساهمة في الترحيل وتنظيم صفحات العلاج وموارد المرضى ومواقع العيادات، مع خرائط محلية وبيانات التواصل.',
        scopeTitle: 'مساهمة أحمد الموثقة',
        scope: ['دعم الترحيل من WordPress إلى Duda', 'هيكل لصفحات الرعاية الصحية والعلاجات', 'صفحات مواقع العيادات مع الخرائط وبيانات التواصل', 'نماذج مواعيد وتخطيطات متجاوبة'],
        technologies: ['Duda', 'Google Maps', 'نماذج المواعيد'],
        note: 'عمل لعميل ضمن وكالة. يصف سجل المشروع مساهمة أحمد ضمن فريق وكالة أمريكية.',
      },
    },
    gallery: [
      { file: 'WHY CHOOSE ESSENTIAL CHIROCARE.webp', alt: { en: 'Essential Chirocare overview section', ar: 'قسم تعريفي بإيسنشال كايروكير' } },
      { file: 'ESSENTIAL CHIROCARE\'S CHIROPRACTIC SERVICES.webp', alt: { en: 'Chiropractic services content', ar: 'محتوى خدمات العلاج بتقويم العمود الفقري' } },
      { file: 'Schedule Your Consultation.webp', alt: { en: 'Consultation scheduling section', ar: 'قسم طلب الاستشارة' } },
      { file: 'contact-information.webp', alt: { en: 'Clinic contact information section', ar: 'قسم بيانات التواصل مع العيادة' } },
    ],
  },
  {
    slug: 'residential-commercial-window-tinting-website',
    sourceId: 'residential-commercial-window-tinting-website',
    folder: 'Residential & Commercial Tinting - Duda',
    cardImage: 'hero-sec-card.webp',
    heroImage: 'hero-sec.webp',
    featured: false,
    copy: {
      en: {
        title: 'Residential & Commercial Window Tinting',
        category: 'Duda agency contribution',
        summary: 'A multi-service Duda website contribution covering residential, commercial, and automotive tinting, paint protection pages, local SEO content, and ongoing updates.',
        challenge: 'Organize several service categories into a clear journey and make it easier for visitors to find relevant information and request estimates.',
        approach: 'Contribute to service-page structure, metadata, internal links, image optimization, and continuing content updates.',
        scopeTitle: 'Ahmed’s documented contribution',
        scope: ['Residential, commercial, and automotive service pages', 'Paint protection product information', 'Local SEO content and internal linking', 'Image optimization and ongoing site improvements'],
        technologies: ['Duda', 'Local SEO', 'Metadata', 'Internal linking', 'Image optimization'],
        note: 'Agency client work contributed to with a U.S.-based digital agency.',
      },
      ar: {
        title: 'تظليل النوافذ السكنية والتجارية',
        category: 'مساهمة في مشروع وكالة على Duda',
        summary: 'مساهمة في موقع متعدد الخدمات على Duda تشمل تظليل النوافذ السكنية والتجارية والسيارات وصفحات حماية الطلاء ومحتوى SEO محليًا وتحديثات مستمرة.',
        challenge: 'تنظيم فئات متعددة من الخدمات في رحلة واضحة، ومساعدة الزوار على العثور على المعلومات المناسبة وطلب عروض الأسعار.',
        approach: 'المساهمة في هيكل صفحات الخدمات والبيانات الوصفية والروابط الداخلية وتحسين الصور وتحديث المحتوى.',
        scopeTitle: 'مساهمة أحمد الموثقة',
        scope: ['صفحات خدمات سكنية وتجارية وللسيارات', 'معلومات منتجات حماية الطلاء', 'محتوى SEO محلي وربط داخلي', 'تحسين الصور والتطوير المستمر للموقع'],
        technologies: ['Duda', 'SEO محلي', 'البيانات الوصفية', 'الربط الداخلي', 'تحسين الصور'],
        note: 'عمل لعميل ضمن مساهمة نُفذت مع وكالة رقمية أمريكية.',
      },
    },
    gallery: [
      { file: 'product-pages.webp', alt: { en: 'Product pages for window and paint protection services', ar: 'صفحات المنتجات لخدمات تظليل النوافذ وحماية الطلاء' } },
      { file: 'commercial-services.webp', alt: { en: 'Commercial window tinting services section', ar: 'قسم خدمات تظليل النوافذ التجارية' } },
      { file: 'conversion-focused-sections.webp', alt: { en: 'Service sections with estimate calls to action', ar: 'أقسام الخدمات ودعوات طلب عروض الأسعار' } },
    ],
  },
  {
    slug: 'pool-patio-protection-products-website',
    sourceId: 'pool-patio-protection-products-website',
    folder: 'Pool & Patio Protection - Duda',
    cardImage: 'hero-sec-card.webp',
    heroImage: 'hero-sec.webp',
    featured: false,
    copy: {
      en: {
        title: 'Pool & Patio Protection Products',
        category: 'Duda agency contribution',
        summary: 'A product showcase website contribution for pool, patio, and surface-protection products, with organized product pages, supporting resources, and content updates.',
        challenge: 'Make a growing product catalog easier to browse and keep product information and supporting resources organized.',
        approach: 'Contribute to catalog and detail-page organization, publish content updates, and maintain responsive browsing layouts.',
        scopeTitle: 'Ahmed’s documented contribution',
        scope: ['Homepage product showcase and catalog structure', 'Detailed product pages and supporting information', 'Product resource and data-sheet sections', 'Blog publishing, content updates, and website maintenance'],
        technologies: ['Duda', 'Product catalog management', 'Content management', 'Blog publishing'],
        note: 'Agency client work contributed to with a U.S.-based digital agency.',
      },
      ar: {
        title: 'منتجات حماية المسابح والباحات',
        category: 'مساهمة في مشروع وكالة على Duda',
        summary: 'مساهمة في موقع لعرض منتجات حماية المسابح والباحات والأسطح، مع صفحات منتجات منظمة وموارد مساندة وتحديثات للمحتوى.',
        challenge: 'تسهيل تصفح مجموعة منتجات متنامية وتنظيم معلومات المنتجات والموارد الداعمة.',
        approach: 'المساهمة في تنظيم الكتالوج وصفحات التفاصيل، ونشر تحديثات المحتوى، وصيانة تخطيطات تصفح متجاوبة.',
        scopeTitle: 'مساهمة أحمد الموثقة',
        scope: ['واجهة عرض المنتجات وهيكل الكتالوج', 'صفحات تفصيلية للمنتجات ومعلوماتها', 'أقسام الموارد وأوراق بيانات المنتجات', 'نشر المدونة وتحديث المحتوى وصيانة الموقع'],
        technologies: ['Duda', 'إدارة كتالوج المنتجات', 'إدارة المحتوى', 'نشر المدونة'],
        note: 'عمل لعميل ضمن مساهمة نُفذت مع وكالة رقمية أمريكية.',
      },
    },
    gallery: [
      { file: 'product-information.webp', alt: { en: 'Product information section', ar: 'قسم معلومات المنتجات' } },
      { file: 'detailed-descriptions.webp', alt: { en: 'Detailed product descriptions', ar: 'أوصاف المنتجات التفصيلية' } },
      { file: 'supporting-materials.webp', alt: { en: 'Product support materials', ar: 'مواد مساندة للمنتجات' } },
    ],
  },
  {
    slug: 'professional-real-estate-team-website',
    sourceId: 'professional-real-estate-team-website',
    folder: 'Professional Real Estate Team - Duda',
    cardImage: 'hero-sec-card.webp',
    heroImage: 'hero-sec.webp',
    featured: false,
    copy: {
      en: {
        title: 'Professional Real Estate Team Website',
        category: 'Duda agency contribution',
        summary: 'A real-estate website contribution focused on property presentation, community pages, local SEO, content management, and clear paths for buyers and sellers.',
        challenge: 'Present property and community information clearly while keeping local search content and site updates organized.',
        approach: 'Contribute to listing and community-page layouts, metadata and internal links, blog publishing, and ongoing content improvements.',
        scopeTitle: 'Ahmed’s documented contribution',
        scope: ['Property listings and community pages', 'Local SEO content and internal linking', 'Blog and market-report publishing', 'Ongoing website updates and optimization'],
        technologies: ['Duda', 'Local SEO', 'Metadata', 'Internal linking', 'Content management'],
        note: 'Agency client work contributed to with a U.S.-based digital agency.',
      },
      ar: {
        title: 'موقع فريق عقاري محترف',
        category: 'مساهمة في مشروع وكالة على Duda',
        summary: 'مساهمة في موقع عقاري تركز على عرض العقارات وصفحات المجتمعات وSEO المحلي وإدارة المحتوى ومسارات واضحة للمشترين والبائعين.',
        challenge: 'تقديم معلومات العقارات والمجتمعات بوضوح مع تنظيم محتوى البحث المحلي وتحديثات الموقع.',
        approach: 'المساهمة في تخطيطات القوائم وصفحات المجتمعات والبيانات الوصفية والروابط الداخلية ونشر المدونة وتحسين المحتوى.',
        scopeTitle: 'مساهمة أحمد الموثقة',
        scope: ['قوائم العقارات وصفحات المجتمعات', 'محتوى SEO محلي وربط داخلي', 'نشر المدونة وتقارير السوق', 'تحديثات وتحسينات مستمرة للموقع'],
        technologies: ['Duda', 'SEO محلي', 'البيانات الوصفية', 'الربط الداخلي', 'إدارة المحتوى'],
        note: 'عمل لعميل ضمن مساهمة نُفذت مع وكالة رقمية أمريكية.',
      },
    },
    gallery: [
      { file: 'featured-listings.webp', alt: { en: 'Featured real-estate listings section', ar: 'قسم العقارات المميزة' } },
      { file: 'trust-focused-layout.webp', alt: { en: 'Trust-focused real-estate layout', ar: 'تخطيط عقاري يركز على بناء الثقة' } },
      { file: 'blog-publishing.webp', alt: { en: 'Real-estate blog publishing section', ar: 'قسم نشر مقالات العقارات' } },
    ],
  },
  {
    slug: 'yummy-break-restaurant-website-brand-identity',
    sourceId: 'yummy-break-restaurant-website-brand-identity',
    folder: 'Yummy Break',
    cardImage: 'hero-sec-card.webp',
    heroImage: 'hero-sec.webp',
    featured: false,
    copy: {
      en: {
        title: 'Yummy Break — Restaurant Website & Identity',
        category: 'Student graduation project',
        summary: 'A restaurant graduation project combining a visual identity, responsive WordPress website, digital menu, and WhatsApp ordering flow.',
        challenge: 'Create the restaurant’s digital presence and brand from the beginning, with a menu and ordering experience suited to mobile visitors.',
        approach: 'Design a visual identity, organize menu and offer sections, and connect the site’s ordering calls to action with WhatsApp.',
        scopeTitle: 'Documented scope',
        scope: ['Logo and visual identity', 'Responsive WordPress restaurant website', 'Digital and printable menu materials', 'WhatsApp ordering and storytelling content'],
        technologies: ['WordPress', 'WhatsApp links', 'QR ordering support'],
      },
      ar: {
        title: 'يَمي بريك — موقع وهوية مطعم',
        category: 'مشروع تخرج طلابي',
        summary: 'مشروع تخرج لمطعم يجمع هوية بصرية وموقع ووردبريس متجاوبًا وقائمة رقمية ومسار طلب عبر واتساب.',
        challenge: 'إنشاء الحضور الرقمي والهوية للمطعم من البداية، مع قائمة وتجربة طلب مناسبة لزوار الهاتف.',
        approach: 'تصميم الهوية البصرية وتنظيم أقسام القائمة والعروض وربط دعوات الطلب في الموقع بواتساب.',
        scopeTitle: 'نطاق العمل الموثق',
        scope: ['الشعار والهوية البصرية', 'موقع مطعم متجاوب على ووردبريس', 'مواد قائمة رقمية وقابلة للطباعة', 'طلب عبر واتساب ومحتوى قصصي'],
        technologies: ['WordPress', 'روابط WhatsApp', 'دعم الطلب عبر QR'],
      },
    },
    gallery: [
      { file: 'Interactive-restaurant-menu.webp', alt: { en: 'Yummy Break restaurant menu section', ar: 'قسم قائمة مطعم يمي بريك' } },
      { file: 'restaurant-story-section.webp', alt: { en: 'Yummy Break restaurant story section', ar: 'قسم قصة مطعم يمي بريك' } },
      { file: 'Offres.webp', alt: { en: 'Yummy Break offers section', ar: 'قسم العروض في يمي بريك' } },
      { file: 'contact-yummy.webp', alt: { en: 'Yummy Break contact and ordering section', ar: 'قسم التواصل والطلب في يمي بريك' } },
    ],
  },
];

export const getPortfolioProject = (slug: string) =>
  portfolioProjects.find((project) => project.slug === slug);

export const projectImageUrl = (project: PortfolioProject, file: string) =>
  image(project.folder, file);

export const projectSourceIds = portfolioProjects.map((project) => project.sourceId);

/**
 * Duda projects are derived from the single data source above.
 * To add a future Duda project: add one entry to `portfolioProjects`
 * with category 'Duda agency contribution' (EN) and it will appear
 * automatically on the /[locale]/duda-projects/ page and in the sitemap
 * case-study routes. To change which three show on the homepage,
 * edit `featuredDudaSlugs` below.
 */
export const dudaProjects = portfolioProjects.filter((project) =>
  project.copy.en.category.toLowerCase().includes('duda'));

const featuredDudaSlugs = [
  'chiropractic-healthcare-website',
  'auto-window-tinting-website',
  'holistic-wellness-website',
];

export const featuredDudaProjects = featuredDudaSlugs
  .map((slug) => dudaProjects.find((project) => project.slug === slug))
  .filter((project): project is PortfolioProject => Boolean(project));
