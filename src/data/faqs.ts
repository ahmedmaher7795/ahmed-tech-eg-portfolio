import type { Locale } from './homepage';

export type FAQPage = 'home' | 'projects' | 'services' | 'about';
export type FAQItem = { question: string; answer: string };
export type FAQContent = { eyebrow: string; title: string; subtitle: string; items: FAQItem[] };

export const pageFaqs: Record<Locale, Record<FAQPage, FAQContent>> = {
  en: {
    home: {
      eyebrow: 'FAQ', title: 'Frequently Asked Questions',
      subtitle: 'Answers to common questions about my services, platforms, and working process.',
      items: [
        { question: 'What types of websites do you build?', answer: 'I build professional websites for businesses, startups, service providers, and personal brands, including business websites, landing pages, portfolios, and eCommerce experiences.' },
        { question: 'Which platforms do you work with?', answer: 'I work with WordPress, Duda, Webflow, and Squarespace, choosing the right platform based on your project requirements, goals, and long-term needs.' },
        { question: 'Can you improve an existing website instead of building a new one?', answer: 'Absolutely. I can redesign existing websites, improve their performance, fix usability issues, and optimize their structure without necessarily rebuilding everything.' },
        { question: 'Do you work with clients remotely?', answer: 'Yes. I work remotely with clients and teams, managing communication, project updates, and delivery through a clear and organized workflow.' },
        { question: 'Are you available for a full-time remote role, and when can you start?', answer: 'Yes. I am available for full-time remote work and can start immediately. I also take on freelance website projects when the scope fits.' },
        { question: 'Which time zones do you cover from Cairo?', answer: 'I work remotely from Cairo, Egypt, and cover US, EU, and Gulf business hours, including overlap with U.S. teams as I did at THE-ICONCEPTS.' },
        { question: 'How is your English?', answer: 'Arabic is my native language. My English is at professional working proficiency, strongest in writing, and I use it daily in remote agency and client work.' },
        { question: 'Which tools do you use day to day?', answer: 'WordPress with Elementor and custom themes, Duda, HTML/CSS/JavaScript, technical SEO tools, Figma, Canva, Google Stitch, n8n and Zapier for automation, and AI-assisted workflows with Claude Code and Codex.' },
        { question: 'How can I start a project with you?', answer: "Simply share your project details through the contact form or WhatsApp. I'll review your requirements and help identify the right approach for your goals." },
      ],
    },
    projects: {
      eyebrow: 'FAQ', title: 'Questions About My Projects',
      subtitle: 'Learn more about my portfolio, case studies, and project experience.',
      items: [
        { question: 'Are these real client projects or personal demos?', answer: 'The portfolio includes both client projects and independent demo projects. Each project is clearly identified so you can understand its context.' },
        { question: 'What can I learn from each project case study?', answer: "Case studies highlight the project's objectives, challenges, implementation approach, technologies used, and key decisions behind the final result." },
        { question: 'What was your role in these projects?', answer: 'My responsibilities vary by project and may include website development, responsive implementation, customization, performance optimization, and SEO improvements.' },
        { question: 'Can you build a website similar to one of the projects?', answer: 'Yes. I can use a project as a starting reference and adapt its structure, functionality, and visual direction to your brand and business requirements.' },
        { question: 'Can I see a live version of a project?', answer: "Where a live demo is available, you'll find a link on its project page. Some projects may have limited previews or documented screenshots instead." },
      ],
    },
    services: {
      eyebrow: 'FAQ', title: 'Service Questions',
      subtitle: 'Find answers about website development, optimization, and ongoing support.',
      items: [
        { question: 'Which platform is best for my business website?', answer: "It depends on your goals, required functionality, budget, and future plans. I'll help you choose between WordPress, Duda, Webflow, and Squarespace based on your actual needs." },
        { question: 'Can you redesign my website without losing its existing content?', answer: 'Yes. I can work with your existing content and structure, planning the redesign carefully to preserve important pages, URLs, and SEO value wherever possible.' },
        { question: 'Do your services include mobile optimization?', answer: 'Yes. Responsive design is part of the development process, ensuring your website works smoothly across mobile phones, tablets, and desktops.' },
        { question: "Can you improve my website's speed and SEO?", answer: 'Yes. I work on technical and on-page improvements, including performance optimization, image handling, page structure, metadata, and other SEO fundamentals.' },
        { question: 'Do you provide ongoing website maintenance?', answer: 'Yes. Ongoing support can include content updates, technical maintenance, security checks, performance monitoring, and general website improvements based on an agreed scope.' },
      ],
    },
    about: {
      eyebrow: 'FAQ', title: 'A Little More About Me',
      subtitle: 'Learn more about my experience, approach, and how I work with clients.',
      items: [
        { question: 'What is your experience in web development?', answer: "I'm a Web Specialist with hands-on experience building and optimizing websites using WordPress, Duda, and other modern website platforms." },
        { question: 'What makes your approach different?', answer: 'I focus on more than visual design. I consider performance, usability, SEO, maintainability, and business objectives when building or improving websites.' },
        { question: 'Do you work independently or with agencies?', answer: 'I have experience working independently and collaborating with remote agency teams, supporting both individual projects and ongoing website operations.' },
        { question: 'Do you work with clients outside Egypt?', answer: "Yes. I'm open to working with clients and businesses internationally through remote collaboration." },
        { question: 'What happens after a project is completed?', answer: "After handover, you'll receive the agreed deliverables and relevant guidance. Additional maintenance and optimization support can also be arranged when needed." },
      ],
    },
  },
  ar: {
    home: {
      eyebrow: 'الأسئلة الشائعة', title: 'إجابات عن أسئلتك',
      subtitle: 'إجابات عن خدماتي والمنصات التي أعمل بها وطريقة تنفيذ المشاريع.',
      items: [
        { question: 'ما أنواع المواقع التي تنفذها؟', answer: 'أنفذ مواقع احترافية للشركات والشركات الناشئة ومقدمي الخدمات والعلامات الشخصية، ومنها مواقع الأعمال والصفحات التعريفية والمحافظ الإلكترونية وتجارب التجارة الإلكترونية.' },
        { question: 'ما المنصات التي تعمل بها؟', answer: 'أعمل باستخدام WordPress وDuda وWebflow وSquarespace، وأختار المنصة المناسبة وفق متطلبات المشروع وأهدافه واحتياجاته المستقبلية.' },
        { question: 'هل يمكنك تحسين موقع قائم بدلًا من إنشاء موقع جديد؟', answer: 'بالتأكيد. يمكنني إعادة تصميم المواقع القائمة وتحسين أدائها ومعالجة مشكلات سهولة الاستخدام وتطوير بنيتها، من دون الحاجة بالضرورة إلى إعادة بنائها بالكامل.' },
        { question: 'هل تعمل عن بُعد مع العملاء؟', answer: 'نعم. أعمل عن بُعد مع العملاء والفرق، وأنظم التواصل وتحديثات المشروع والتسليم من خلال سير عمل واضح ومنظم.' },
        { question: 'هل أنت متاح لوظيفة ريموت كاملة، ومتى يمكنك البدء؟', answer: 'نعم. متاح لعمل ريموت كامل ويمكنني البدء فورًا. وأستقبل أيضًا مشاريع مواقع حرة عندما يناسبني نطاقها.' },
        { question: 'ما المناطق الزمنية التي تغطيها من القاهرة؟', answer: 'أعمل عن بُعد من القاهرة، مصر، وأغطي ساعات عمل أمريكا وأوروبا والخليج، بما فيها التداخل مع فرق أمريكية كما عملت في THE-ICONCEPTS.' },
        { question: 'ما مستوى لغتك الإنجليزية؟', answer: 'العربية لغتي الأم. إنجليزيتي بمستوى عمل احترافي، وأقوى ما تكون في الكتابة، وأستخدمها يوميًا في العمل عن بُعد مع الوكالات والعملاء.' },
        { question: 'ما الأدوات التي تستخدمها يوميًا؟', answer: 'WordPress مع Elementor وقوالب مخصصة، وDuda، وHTML/CSS/JavaScript، وأدوات SEO تقني، وFigma وCanva وGoogle Stitch، وn8n وZapier للأتمتة، ومسارات عمل مدعومة بالذكاء الاصطناعي عبر Claude Code وCodex.' },
        { question: 'كيف يمكنني بدء مشروع معك؟', answer: 'أرسل تفاصيل مشروعك عبر نموذج التواصل أو واتساب. سأراجع متطلباتك وأساعدك على تحديد النهج الأنسب لأهدافك.' },
      ],
    },
    projects: {
      eyebrow: 'الأسئلة الشائعة', title: 'أسئلة عن مشاريعي',
      subtitle: 'تعرّف أكثر على معرض الأعمال ودراسات الحالة والخبرات المعروضة.',
      items: [
        { question: 'هل هذه مشاريع عملاء حقيقية أم نماذج تجريبية شخصية؟', answer: 'يضم المعرض مشاريع لعملاء ونماذج تجريبية مستقلة. ويُوضَّح سياق كل مشروع حتى تتمكن من معرفة نوعه.' },
        { question: 'ما الذي توضحه دراسة الحالة لكل مشروع؟', answer: 'تستعرض دراسات الحالة أهداف المشروع وتحدياته ونهج تنفيذه والتقنيات المستخدمة، إلى جانب أبرز القرارات التي ساهمت في الوصول إلى النتيجة النهائية.' },
        { question: 'ما دوري في هذه المشاريع؟', answer: 'تختلف مسؤولياتي بحسب المشروع، وقد تشمل تطوير الموقع وتنفيذه ليتناسب مع الشاشات المختلفة، والتخصيص، وتحسين الأداء، وتحسين محركات البحث.' },
        { question: 'هل يمكنك تنفيذ موقع مشابه لأحد هذه المشاريع؟', answer: 'نعم. يمكن الاستفادة من أحد المشاريع كنقطة انطلاق، ثم تكييف بنيته ووظائفه واتجاهه البصري بما يناسب علامتك التجارية ومتطلبات عملك.' },
        { question: 'هل يمكنني مشاهدة نسخة حية من أحد المشاريع؟', answer: 'عندما تتوفر نسخة تجريبية مباشرة، ستجد رابطها في صفحة المشروع. وقد تقتصر معاينة بعض المشاريع على لقطات شاشة موثقة أو عرض محدود.' },
      ],
    },
    services: {
      eyebrow: 'الأسئلة الشائعة', title: 'أسئلة عن الخدمات',
      subtitle: 'إجابات عن تطوير المواقع وتحسينها والدعم المستمر.',
      items: [
        { question: 'ما المنصة الأنسب لموقع عملي؟', answer: 'يعتمد ذلك على أهدافك والوظائف المطلوبة والميزانية والخطط المستقبلية. سأساعدك على الاختيار بين WordPress وDuda وWebflow وSquarespace وفق احتياجاتك الفعلية.' },
        { question: 'هل يمكنك إعادة تصميم موقعي مع الحفاظ على محتواه الحالي؟', answer: 'نعم. يمكنني العمل على المحتوى والبنية الحاليين، مع التخطيط لإعادة التصميم بعناية للحفاظ قدر الإمكان على الصفحات المهمة وعناوينها وقيمتها في تحسين محركات البحث.' },
        { question: 'هل تشمل خدماتك تحسين الموقع للهواتف؟', answer: 'نعم. التصميم المتجاوب جزء من عملية التطوير، لضمان عمل الموقع بسلاسة على الهواتف والأجهزة اللوحية وأجهزة الكمبيوتر.' },
        { question: 'هل يمكنك تحسين سرعة موقعي وتهيئته لمحركات البحث؟', answer: 'نعم. أعمل على تحسينات تقنية وتحسينات داخل الصفحة، تشمل الأداء والتعامل مع الصور وبنية الصفحات والبيانات الوصفية وغيرها من أساسيات تحسين محركات البحث.' },
        { question: 'هل تقدم صيانة مستمرة للمواقع؟', answer: 'نعم. قد يشمل الدعم المستمر تحديث المحتوى والصيانة التقنية وفحوصات الأمان ومتابعة الأداء والتحسينات العامة، وفق نطاق عمل متفق عليه.' },
      ],
    },
    about: {
      eyebrow: 'الأسئلة الشائعة', title: 'معلومات إضافية عني',
      subtitle: 'تعرّف أكثر على خبرتي ونهجي وطريقة تعاوني مع العملاء.',
      items: [
        { question: 'ما خبرتك في تطوير المواقع؟', answer: 'أنا متخصص في الويب، ولدي خبرة عملية في إنشاء المواقع وتحسينها باستخدام WordPress وDuda ومنصات مواقع حديثة أخرى.' },
        { question: 'ما الذي يميز نهجك في العمل؟', answer: 'لا أركز على الشكل البصري وحده؛ بل أراعي الأداء وسهولة الاستخدام وتحسين محركات البحث وقابلية الصيانة وأهداف العمل عند إنشاء المواقع أو تحسينها.' },
        { question: 'هل تعمل بشكل مستقل أم مع الوكالات؟', answer: 'لدي خبرة في العمل المستقل والتعاون مع فرق وكالات عن بُعد، لدعم المشاريع الفردية وتشغيل المواقع المستمر.' },
        { question: 'هل تعمل مع عملاء خارج مصر؟', answer: 'نعم. أرحب بالتعاون عن بُعد مع العملاء والشركات على المستوى الدولي.' },
        { question: 'ماذا يحدث بعد اكتمال المشروع؟', answer: 'بعد التسليم، ستحصل على المخرجات المتفق عليها والإرشادات اللازمة. ويمكن أيضًا ترتيب دعم إضافي للصيانة والتحسين عند الحاجة.' },
      ],
    },
  },
};
