import type { Locale } from './homepage';

export type SpecialtyCopy = {
  metaTitle: string; metaDescription: string; eyebrow: string; h1: string; intro: string;
  availability: string; cta: string; cvLabel?: string;
  deliverablesTitle: string; deliverables: string[];
  proofTitle: string; proofIntro: string;
  processTitle: string; process: { title: string; body: string }[];
  faqTitle: string; faqs: { q: string; a: string }[];
  relatedTitle: string;
};

export type Specialty = {
  slug: string;
  projectSlugs: string[];
  dudaCv?: boolean;
  copy: Record<Locale, SpecialtyCopy>;
};

const avail = {
  en: 'Available for full-time remote work from Cairo, covering US, EU and Gulf hours. Start immediately.',
  ar: 'متاح للعمل عن بُعد بدوام كامل من القاهرة، بتغطية ساعات أمريكا وأوروبا والخليج. أبدأ فورًا.',
};

export const specialties: Specialty[] = [
  {
    slug: 'duda-developer',
    dudaCv: true,
    projectSlugs: ['chiropractic-healthcare-website', 'auto-window-tinting-website', 'holistic-wellness-website'],
    copy: {
      en: {
        metaTitle: 'Duda Developer | Ahmed Maher, Duda & WordPress Developer',
        metaDescription: 'Hire a Duda developer with six agency-contribution Duda projects: Duda development, content, on-page SEO, blog publishing and performance, remote from Cairo.',
        eyebrow: 'Duda Developer',
        h1: 'Duda developer for agencies and client websites.',
        intro: 'I build and improve Duda websites as part of agency teams: page development, content structure, on-page SEO, blog publishing and performance checks, with the same care I bring to WordPress work.',
        availability: avail.en, cta: 'Discuss your Duda project', cvLabel: 'Download CV (Duda & WordPress)',
        deliverablesTitle: 'What I do on Duda',
        deliverables: ['Duda page builds and redesigns from approved designs', 'Content creation and page structure for local service businesses', 'On-page SEO: titles, headings, internal links, image alt text', 'Blog publishing and content updates', 'Responsive QA across desktop, tablet and mobile', 'Performance and Core Web Vitals checks before launch'],
        proofTitle: 'Proof: six Duda projects',
        proofIntro: 'These are agency contributions, honestly labelled: I worked on them as part of a U.S. agency team, not as solo builds. See all six on the Duda projects page.',
        processTitle: 'How I work',
        process: [
          { title: 'Brief and access', body: 'We agree the pages, content and design direction, then I work inside your Duda account or agency workflow.' },
          { title: 'Build and content', body: 'Pages are built responsively with clean structure, real content and on-page SEO baked in, not added later.' },
          { title: 'QA and launch', body: 'Links, forms, mobile layout and speed are checked before anything goes live.' },
        ],
        faqTitle: 'Duda questions',
        faqs: [
          { q: 'Are the Duda projects solo builds?', a: 'No. They are agency contributions: I contributed development, content, SEO and publishing work as part of a U.S. agency team. I label them honestly so you know exactly what I did.' },
          { q: 'Can you join an agency team remotely?', a: 'Yes. I work full-time remotely from Cairo, cover US, EU and Gulf hours, and can start immediately.' },
          { q: 'Do you also work on WordPress?', a: 'Yes. WordPress is my main platform alongside Duda, including custom themes, Elementor and technical SEO, so mixed agency workloads are fine.' },
        ],
        relatedTitle: 'Related specialties',
      },
      ar: {
        metaTitle: 'مطور Duda | أحمد ماهر، مطور Duda وWordPress',
        metaDescription: 'مطور Duda بستة مشاريع مساهمة وكالة: تطوير على Duda ومحتوى وSEO داخل الموقع ونشر مدونة وتحسين أداء، عن بُعد من القاهرة.',
        eyebrow: 'مطور Duda',
        h1: 'مطور Duda للوكالات ومواقع العملاء.',
        intro: 'أبني مواقع Duda وأطوّرها ضمن فرق الوكالات: تطوير الصفحات، هيكلة المحتوى، SEO داخل الموقع، نشر المدونة وفحوص الأداء، بنفس العناية التي أعمل بها على WordPress.',
        availability: avail.ar, cta: 'ناقش مشروع Duda', cvLabel: 'تحميل السيرة الذاتية (Duda وWordPress)',
        deliverablesTitle: 'ماذا أفعل على Duda',
        deliverables: ['بناء صفحات Duda وإعادة تصميمها من تصاميم معتمدة', 'إنشاء المحتوى وهيكلة الصفحات لأعمال الخدمات المحلية', 'SEO داخل الموقع: العناوين والروابط الداخلية والنصوص البديلة', 'نشر المدونة وتحديث المحتوى', 'فحص التجاوب على الحاسوب والتابلت والموبايل', 'فحوص الأداء وCore Web Vitals قبل الإطلاق'],
        proofTitle: 'الإثبات: ستة مشاريع Duda',
        proofIntro: 'هذه مساهمات وكالة مصنفة بأمانة: عملت عليها ضمن فريق وكالة أمريكية وليست بناءً منفردًا. شاهد الستة كلهم في صفحة مشاريع Duda.',
        processTitle: 'آلية العمل',
        process: [
          { title: 'المتطلبات والوصول', body: 'نتفق على الصفحات والمحتوى واتجاه التصميم، ثم أعمل داخل حساب Duda أو سير عمل وكالتك.' },
          { title: 'البناء والمحتوى', body: 'تُبنى الصفحات بتجاوب كامل وهيكل نظيف ومحتوى حقيقي وSEO مدمج من البداية.' },
          { title: 'الفحص والإطلاق', body: 'تُفحص الروابط والنماذج وتخطيط الموبايل والسرعة قبل النشر.' },
        ],
        faqTitle: 'أسئلة عن Duda',
        faqs: [
          { q: 'هل مشاريع Duda بناء منفرد؟', a: 'لا، هي مساهمات وكالة: ساهمت بالتطوير والمحتوى وSEO والنشر ضمن فريق وكالة أمريكية، وأصنفها بأمانة لتعرف دوري بالضبط.' },
          { q: 'هل تنضم لفريق وكالة عن بُعد؟', a: 'نعم، أعمل بدوام كامل عن بُعد من القاهرة بتغطية ساعات أمريكا وأوروبا والخليج وأبدأ فورًا.' },
          { q: 'هل تعمل على WordPress أيضًا؟', a: 'نعم، WordPress منصتي الأساسية بجانب Duda، بما فيه القوالب المخصصة وElementor وSEO التقني.' },
        ],
        relatedTitle: 'تخصصات ذات صلة',
      },
    },
  },
  {
    slug: 'wordpress-maintenance',
    projectSlugs: ['logisty-logistics-customs-website', 'smilecare-dental-clinic', 'consultants-medical-group-landing-page'],
    copy: {
      en: {
        metaTitle: 'WordPress Maintenance & Performance | Ahmed Maher',
        metaDescription: 'WordPress maintenance specialist: 250+ live client sites maintained at THE-ICONCEPTS, updates, speed, security checks, fixes and PageSpeed improvements up to +30%.',
        eyebrow: 'WordPress Maintenance',
        h1: 'WordPress maintenance and performance, handled reliably.',
        intro: 'At THE-ICONCEPTS I maintained 250+ live client sites for U.S. clients: updates, fixes, speed work and launch QA across a large portfolio. That is the standard I bring to every site I look after.',
        availability: avail.en, cta: 'Discuss maintenance support',
        deliverablesTitle: 'What maintenance covers',
        deliverables: ['Core, theme and plugin updates with checks after each round', 'Speed optimization: images, caching, PageSpeed and Core Web Vitals', 'Broken layouts, plugin conflicts and error fixes', 'Hosting, DNS, SSL and migration support', 'Content updates, landing pages and Elementor edits', 'Pre-launch QA: links, forms, mobile, SEO basics'],
        proofTitle: 'Proof from live sites',
        proofIntro: 'PageSpeed improvements up to +30% on maintained sites, and Logisty, a bilingual WordPress build scoring 93/92/100/92 on desktop PageSpeed.',
        processTitle: 'How I work',
        process: [
          { title: 'Audit first', body: 'I check updates, speed, errors and risks before changing anything, so fixes are prioritized by impact.' },
          { title: 'Safe changes', body: 'Updates and fixes are applied carefully and verified on the live site, page by page where it matters.' },
          { title: 'Clear reporting', body: 'You get a plain summary of what changed, what improved and what to watch next.' },
        ],
        faqTitle: 'Maintenance questions',
        faqs: [
          { q: 'How many sites have you maintained?', a: 'At THE-ICONCEPTS I maintained 250+ live client sites as part of an agency portfolio, alongside building 15+ websites and landing pages.' },
          { q: 'Can you fix a slow WordPress site?', a: 'Yes. Speed work is a core part of my maintenance work, with PageSpeed improvements up to +30% on sites I have optimized.' },
          { q: 'Do you work with Elementor sites?', a: 'Yes, Elementor is a daily tool for me, and my assisted Elementor workflow makes section builds and edits fast without cutting QA corners.' },
        ],
        relatedTitle: 'Related specialties',
      },
      ar: {
        metaTitle: 'صيانة WordPress والأداء | أحمد ماهر',
        metaDescription: 'متخصص صيانة WordPress: أكثر من 250 موقع عميل حي تمت صيانته في THE-ICONCEPTS، تحديثات وسرعة وفحوص أمان وإصلاحات وتحسين PageSpeed حتى +30%.',
        eyebrow: 'صيانة WordPress',
        h1: 'صيانة WordPress وأداؤها، بموثوقية كاملة.',
        intro: 'في THE-ICONCEPTS صنت أكثر من 250 موقع عميل حي لعملاء في أمريكا: تحديثات وإصلاحات وعمل سرعة وفحص إطلاق عبر محفظة كبيرة. هذا هو المعيار الذي أطبقه على كل موقع أتولاه.',
        availability: avail.ar, cta: 'ناقش دعم الصيانة',
        deliverablesTitle: 'ماذا تشمل الصيانة',
        deliverables: ['تحديثات النواة والقوالب والإضافات مع فحص بعد كل جولة', 'تحسين السرعة: الصور والتخزين المؤقت وPageSpeed وCore Web Vitals', 'إصلاح التخطيطات المكسورة وتعارض الإضافات والأخطاء', 'دعم الاستضافة وDNS وSSL والنقل', 'تحديث المحتوى وصفحات الهبوط وتعديلات Elementor', 'فحص قبل الإطلاق: الروابط والنماذج والموبايل وأساسيات SEO'],
        proofTitle: 'إثبات من مواقع حية',
        proofIntro: 'تحسينات PageSpeed حتى +30% على مواقع تمت صيانتها، وLogisty موقع WordPress ثنائي اللغة بدرجات 93/92/100/92 على PageSpeed للحاسوب.',
        processTitle: 'آلية العمل',
        process: [
          { title: 'التدقيق أولًا', body: 'أفحص التحديثات والسرعة والأخطاء والمخاطر قبل أي تغيير، لترتيب الإصلاحات حسب الأثر.' },
          { title: 'تغييرات آمنة', body: 'تُطبق التحديثات والإصلاحات بعناية وتُتحقق على الموقع الحي صفحة بصفحة حيث يهم.' },
          { title: 'تقارير واضحة', body: 'تحصل على ملخص بسيط بما تغير وما تحسن وما يجب متابعته.' },
        ],
        faqTitle: 'أسئلة الصيانة',
        faqs: [
          { q: 'كم موقعًا صنت؟', a: 'في THE-ICONCEPTS صنت أكثر من 250 موقع عميل حي ضمن محفظة وكالة، بجانب بناء أكثر من 15 موقعًا وصفحة هبوط.' },
          { q: 'هل تصلح موقع WordPress بطيئًا؟', a: 'نعم، عمل السرعة جزء أساسي من صيانتي، بتحسينات PageSpeed حتى +30% على مواقع حسّنتها.' },
          { q: 'هل تعمل على مواقع Elementor؟', a: 'نعم، Elementor أداة يومية عندي، وسير عملي المساعد يجعل بناء الأقسام وتعديلها سريعًا دون إهمال الفحص.' },
        ],
        relatedTitle: 'تخصصات ذات صلة',
      },
    },
  },
  {
    slug: 'bilingual-rtl-websites',
    projectSlugs: ['logisty-logistics-customs-website', 'egypt-talent-job-seeker-conversion-funnel', 'yummy-break-restaurant-website-brand-identity'],
    copy: {
      en: {
        metaTitle: 'Arabic/English Bilingual RTL Websites | Ahmed Maher',
        metaDescription: 'Bilingual Arabic/English RTL website developer, native Arabic speaker: Logisty bilingual WordPress site scoring 93/92/100/92, hreflang, RTL layout and Arabic SEO.',
        eyebrow: 'Bilingual RTL Websites',
        h1: 'Arabic and English websites that read naturally in both directions.',
        intro: 'As a native Arabic speaker building English-first sites for U.S. clients, I handle the details bilingual sites usually get wrong: RTL layout, Arabic typography, hreflang, translated structure and Arabic on-page SEO.',
        availability: avail.en, cta: 'Discuss your bilingual site',
        deliverablesTitle: 'What bilingual builds include',
        deliverables: ['Full Arabic RTL and English LTR versions of every page', 'hreflang and canonical setup so Google pairs the languages correctly', 'Arabic typography and spacing tuned for readability', 'Translated navigation, forms and calls to action', 'Arabic on-page SEO: titles, headings and internal linking', 'Elementor and custom-theme bilingual builds'],
        proofTitle: 'Proof: Logisty',
        proofIntro: 'Logisty is a bilingual Arabic/English WordPress site I built from logo to launch, scoring 93/92/100/92 on desktop PageSpeed, with a clear customer journey in both languages.',
        processTitle: 'How I work',
        process: [
          { title: 'Structure both languages', body: 'Page structure and URLs are planned for Arabic and English together, not translated as an afterthought.' },
          { title: 'Build RTL properly', body: 'Layout, icons, forms and motion are mirrored correctly and checked on real Arabic content.' },
          { title: 'SEO and launch QA', body: 'hreflang, sitemap and metadata are verified in both languages before launch.' },
        ],
        faqTitle: 'Bilingual questions',
        faqs: [
          { q: 'Is Arabic your native language?', a: 'Yes, Arabic is my native language and English is my professional working language, strongest in writing. That combination is exactly what bilingual sites need.' },
          { q: 'Can you add Arabic to an existing English site?', a: 'Yes. I can add a full RTL Arabic version to an existing WordPress site, including hreflang and Arabic SEO structure.' },
          { q: 'Which platforms do you build bilingual sites on?', a: 'Mainly WordPress with custom themes or Elementor, and Duda where the project fits.' },
        ],
        relatedTitle: 'Related specialties',
      },
      ar: {
        metaTitle: 'مواقع عربي/إنجليزي RTL | أحمد ماهر',
        metaDescription: 'مطور مواقع ثنائية اللغة عربي/إنجليزي RTL، عربي أصيل: موقع Logisty ثنائي اللغة بدرجات 93/92/100/92، وhreflang وتخطيط RTL وSEO عربي.',
        eyebrow: 'مواقع ثنائية اللغة RTL',
        h1: 'مواقع عربية وإنجليزية تُقرأ بطبيعية في الاتجاهين.',
        intro: 'بصفتي ناطقًا أصيلًا بالعربية أبني مواقع إنجليزية لعملاء أمريكا، أتولى التفاصيل التي تخطئ فيها المواقع ثنائية اللغة عادة: تخطيط RTL والخطوط العربية وhreflang والهيكل المترجم وSEO العربي داخل الموقع.',
        availability: avail.ar, cta: 'ناقش موقعك ثنائي اللغة',
        deliverablesTitle: 'ماذا تشمل المواقع ثنائية اللغة',
        deliverables: ['نسختان كاملتان عربية RTL وإنجليزية LTR لكل صفحة', 'إعداد hreflang وcanonical ليربط جوجل اللغتين صح', 'خطوط عربية ومسافات مضبوطة لسهولة القراءة', 'تنقل ونماذج ودعوات إجراء مترجمة', 'SEO عربي داخل الموقع: عناوين وروابط داخلية', 'بناء ثنائي اللغة بـElementor والقوالب المخصصة'],
        proofTitle: 'الإثبات: Logisty',
        proofIntro: 'Logisty موقع WordPress ثنائي اللغة عربي/إنجليزي بنيته من الشعار إلى الإطلاق، بدرجات 93/92/100/92 على PageSpeed للحاسوب، ورحلة عميل واضحة باللغتين.',
        processTitle: 'آلية العمل',
        process: [
          { title: 'هيكلة اللغتين معًا', body: 'تُخطط بنية الصفحات والروابط للعربية والإنجليزية معًا، لا كترجمة لاحقة.' },
          { title: 'بناء RTL صحيح', body: 'يُعكس التخطيط والأيقونات والنماذج والحركة صح وتُفحص على محتوى عربي حقيقي.' },
          { title: 'SEO وفحص الإطلاق', body: 'يُتحقق من hreflang والسايت ماب والبيانات الوصفية باللغتين قبل الإطلاق.' },
        ],
        faqTitle: 'أسئلة المواقع ثنائية اللغة',
        faqs: [
          { q: 'هل العربية لغتك الأم؟', a: 'نعم، العربية لغتي الأم والإنجليزية لغة عملي الاحترافية وأقوى في الكتابة، وهذا بالضبط ما تحتاجه المواقع ثنائية اللغة.' },
          { q: 'هل تضيف العربية لموقع إنجليزي قائم؟', a: 'نعم، أضيف نسخة عربية RTL كاملة لموقع WordPress قائم مع hreflang وهيكل SEO عربي.' },
          { q: 'على أي منصات تبني المواقع ثنائية اللغة؟', a: 'أساسًا WordPress بقوالب مخصصة أو Elementor، وDuda حيث يناسب المشروع.' },
        ],
        relatedTitle: 'تخصصات ذات صلة',
      },
    },
  },
  {
    slug: 'technical-seo',
    projectSlugs: ['logisty-logistics-customs-website', 'consultants-medical-group-landing-page', 'yara-refaat-seo-portfolio', 'egypt-talent-job-seeker-conversion-funnel'],
    copy: {
      en: {
        metaTitle: 'Technical SEO Specialist | Ahmed Maher',
        metaDescription: 'Technical SEO specialist who also builds the site: crawlability, schema, Core Web Vitals, Search Console, sitemaps and on-page SEO for WordPress and Duda.',
        eyebrow: 'Technical SEO',
        h1: 'Technical SEO from a developer who can implement the fixes.',
        intro: 'Most SEO audits end in a document. Mine end in shipped fixes, because I build and maintain the sites too: structure, schema, speed and indexation handled in the code, not just reported.',
        availability: avail.en, cta: 'Discuss technical SEO',
        deliverablesTitle: 'What technical SEO covers',
        deliverables: ['Crawlability and indexation: robots, sitemaps, canonicals, redirects', 'Structured data: Person, Service, FAQ, Breadcrumb and CreativeWork schema', 'Core Web Vitals and PageSpeed optimization', 'Search Console setup, verification and sitemap submission', 'On-page SEO: titles, headings, internal linking, image optimization', 'Bilingual SEO: hreflang and Arabic/English structure'],
        proofTitle: 'Proof in production',
        proofIntro: 'This portfolio itself runs the playbook: generated sitemap with hreflang, verified in Search Console, schema on every page type and subset fonts. Logisty scores 93/92/100/92 on desktop PageSpeed, and the Consultants Medical Group landing page reached 98 Performance on desktop PageSpeed with structured medical service content and on-page SEO structure.',
        processTitle: 'How I work',
        process: [
          { title: 'Audit with evidence', body: 'I check crawl, indexation, schema, speed and structure on the live site and rank issues by impact.' },
          { title: 'Implement fixes', body: 'Fixes go into the site directly: templates, metadata, schema, images and performance.' },
          { title: 'Verify and monitor', body: 'Search Console and PageSpeed confirm the change, and I report what moved.' },
        ],
        faqTitle: 'Technical SEO questions',
        faqs: [
          { q: 'Do you only audit, or also implement?', a: 'Both. I audit and then implement the fixes myself in WordPress, Duda or the site code, which is faster than handing a document to another developer.' },
          { q: 'Which SEO tools do you use?', a: 'Google Search Console and PageSpeed Insights daily, plus structured-data and crawl checks. I am honest about tools I have not used professionally.' },
          { q: 'Can you handle Arabic SEO?', a: 'Yes. Arabic is my native language, and bilingual hreflang structure is part of my technical SEO work.' },
        ],
        relatedTitle: 'Related specialties',
      },
      ar: {
        metaTitle: 'متخصص SEO تقني | أحمد ماهر',
        metaDescription: 'متخصص SEO تقني يبني الموقع أيضًا: قابلية الزحف والسكيما وCore Web Vitals وSearch Console والسايت ماب وSEO داخل الموقع لـWordPress وDuda.',
        eyebrow: 'SEO تقني',
        h1: 'SEO تقني من مطور يستطيع تنفيذ الإصلاحات.',
        intro: 'معظم تدقيقات SEO تنتهي بمستند. تدقيقاتي تنتهي بإصلاحات منشورة، لأني أبني المواقع وأصونها أيضًا: الهيكل والسكيما والسرعة والفهرسة تُعالج في الكود لا في التقارير فقط.',
        availability: avail.ar, cta: 'ناقش SEO التقني',
        deliverablesTitle: 'ماذا يشمل SEO التقني',
        deliverables: ['قابلية الزحف والفهرسة: robots والسايت ماب وcanonical وإعادة التوجيه', 'البيانات المنظمة: سكيما Person وService وFAQ وBreadcrumb وCreativeWork', 'تحسين Core Web Vitals وPageSpeed', 'إعداد Search Console والتحقق وإرسال السايت ماب', 'SEO داخل الموقع: عناوين وروابط داخلية وتحسين صور', 'SEO ثنائي اللغة: hreflang وهيكل عربي/إنجليزي'],
        proofTitle: 'إثبات على الإنتاج',
        proofIntro: 'هذا البرتفوليو نفسه يطبق الخطة: سايت ماب مولد بـhreflang، موثق في Search Console، سكيما على كل نوع صفحة وخطوط مصغرة. Logisty بدرجات 93/92/100/92 على PageSpeed سطح المكتب، وصفحة Consultants Medical Group وصلت 98 في الأداء على PageSpeed سطح المكتب مع محتوى خدمات طبية منظم وهيكل SEO داخل الصفحة.',
        processTitle: 'آلية العمل',
        process: [
          { title: 'تدقيق بالأدلة', body: 'أفحص الزحف والفهرسة والسكيما والسرعة والهيكل على الموقع الحي وأرتب المشاكل حسب الأثر.' },
          { title: 'تنفيذ الإصلاحات', body: 'تدخل الإصلاحات الموقع مباشرة: القوالب والبيانات الوصفية والسكيما والصور والأداء.' },
          { title: 'التحقق والمتابعة', body: 'يؤكد Search Console وPageSpeed التغيير، وأبلغك بما تحرك.' },
        ],
        faqTitle: 'أسئلة SEO التقني',
        faqs: [
          { q: 'هل تدقق فقط أم تنفذ أيضًا؟', a: 'الاثنان. أدقق ثم أنفذ الإصلاحات بنفسي في WordPress أو Duda أو كود الموقع، وهو أسرع من تسليم مستند لمطور آخر.' },
          { q: 'ما أدوات SEO التي تستخدمها؟', a: 'Google Search Console وPageSpeed Insights يوميًا مع فحوص البيانات المنظمة والزحف، وأنا صريح بشأن الأدوات التي لم أستخدمها احترافيًا.' },
          { q: 'هل تتولى SEO العربي؟', a: 'نعم، العربية لغتي الأم وهيكل hreflang ثنائي اللغة جزء من عملي في SEO التقني.' },
        ],
        relatedTitle: 'تخصصات ذات صلة',
      },
    },
  },
];
