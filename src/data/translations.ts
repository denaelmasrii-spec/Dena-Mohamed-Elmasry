import type { BilingualString, CaseStudyContent, Locale, ProjectItem } from './types';

export const uiCopy = {
  skipToContent: { en: 'Skip to main content', ar: 'انتقل إلى المحتوى الرئيسي' },
  menuOpen: { en: 'Open navigation menu', ar: 'فتح قائمة التنقل' },
  menuClose: { en: 'Close navigation menu', ar: 'إغلاق قائمة التنقل' },
  langSwitchLabel: { en: 'Switch language to Arabic', ar: 'التبديل إلى اللغة الإنجليزية' },
  sections: {
    selectedWorkEyebrow: { en: 'Selected work', ar: 'أعمال مختارة' },
    selectedWorkTitle: { en: 'Three products, structured from roles out.', ar: 'ثلاثة منتجات، بُنيت انطلاقاً من الأدوار.' },
    moreWorkEyebrow: { en: 'Archive · 16 case studies', ar: 'الأرشيف · ١٦ دراسة حالة' },
    moreWorkTitle: { en: 'More work', ar: 'المزيد من الأعمال' },
    approachEyebrow: { en: 'Approach', ar: 'منهجية العمل' },
    approachTitle: { en: 'How complexity becomes clear.', ar: 'كيف يتحوّل التعقيد إلى وضوح.' },
    aboutEyebrow: { en: 'About', ar: 'عني' },
    whatIDoTitle: { en: 'What I do', ar: 'ما أقدّمه' },
    toolsTitle: { en: 'Tools', ar: 'الأدوات' },
    languagesTitle: { en: 'Languages', ar: 'اللغات' },
    experienceTitle: { en: 'Experience', ar: 'الخبرات المهنية' },
    educationTitle: { en: 'Education and learning', ar: 'التعليم والتعلّم المستمر' },
    contactEyebrow: { en: 'Contact', ar: 'تواصل' },
  },
  diagram: {
    title: { en: 'Roles-by-permissions matrix', ar: 'مصفوفة الأدوار والصلاحيات' },
    subtitle: { en: 'Select or hover a role to inspect visible workspace modules.', ar: 'اختر دوراً أو مرّر فوقه لمعاينة الوحدات المرئية له.' },
    roleColumn: { en: 'Role', ar: 'الدور' },
    visibleLabel: { en: 'Visible', ar: 'مرئي' },
    restrictedLabel: { en: 'Hidden', ar: 'مخفي' },
    modulesShown: { en: 'modules accessible', ar: 'وحدات متاحة' },
  },
  cards: {
    readCaseStudy: { en: 'Read case study', ar: 'اقرأ دراسة الحالة' },
    liveBadge: { en: 'Live', ar: 'مُطلق' },
    noResults: { en: 'No projects match this filter.', ar: 'لا توجد مشاريع مطابقة لهذا التصنيف.' },
    resetFilter: { en: 'Show all projects', ar: 'عرض كل المشاريع' },
    portraitCaption: {
      en: 'Portrait · Dena Mohamed Elmasry · Alexandria, Egypt (/dena.jpg)',
      ar: 'صورة شخصية · دينا محمد المصري · الإسكندرية، مصر (/dena.jpg)',
    },
  },
  contact: {
    copyEmail: { en: 'Copy email', ar: 'نسخ البريد' },
    copied: { en: 'Copied!', ar: 'تم النسخ!' },
    sendMessage: { en: 'Send a message', ar: 'أرسل رسالة' },
    getInTouch: { en: 'Get in touch', ar: 'تواصل معي' },
    emailLabel: { en: 'Email', ar: 'البريد الإلكتروني' },
    linksLabel: { en: 'Profiles', ar: 'الروابط المهنية' },
    copyright: {
      en: 'Dena Mohamed Elmasry · Senior UX/UI & Product Designer',
      ar: 'دينا محمد المصري · مصممة UX/UI ومنتجات رقمية',
    },
  },
  caseStudy: {
    backToWork: { en: 'Back to all work', ar: 'العودة إلى كل الأعمال' },
    viewLive: { en: 'View live', ar: 'معاينة المنتج الحي' },
    metaClient: { en: 'Client', ar: 'العميل' },
    metaBusiness: { en: 'Business', ar: 'النشاط' },
    metaRole: { en: 'My role', ar: 'دوري' },
    metaPlatforms: { en: 'Platforms', ar: 'المنصات' },
    metaScope: { en: 'Scope', ar: 'النطاق' },
    metaTimeline: { en: 'Timeline', ar: 'المدة الزمنية' },
    metaIndustry: { en: 'Industry', ar: 'المجال' },
    metaCompany: { en: 'Company', ar: 'الشركة' },
    metaStatus: { en: 'Status', ar: 'الحالة' },
    calloutPattern: { en: 'Pattern', ar: 'النمط' },
    calloutStructure: { en: 'Structure', ar: 'الهيكل' },
    calloutSystem: { en: 'System', ar: 'النظام' },
    theIdeaTitle: { en: 'The idea', ar: 'الفكرة الأساسية' },
    onThisPage: { en: 'On this page', ar: 'في هذه الصفحة' },
    prevProject: { en: 'Previous project', ar: 'المشروع السابق' },
    nextProject: { en: 'Next project', ar: 'المشروع التالي' },
    toc: {
      context: { en: 'Context', ar: 'السياق' },
      research: { en: 'Research and discovery', ar: 'البحث والاستكشاف' },
      approach: { en: 'Approach', ar: 'المنهجية' },
      solution: { en: 'Solution', ar: 'الحل التصميمي' },
      outcome: { en: 'Outcome', ar: 'النتيجة' },
      reflection: { en: 'Reflection', ar: 'التأمّل والدروس' },
    },
    noMetricsBadge: {
      en: 'No performance metrics reported',
      ar: 'لا توجد مؤشرات أداء منشورة',
    },
    lightbox: {
      openLabel: { en: 'Open full view', ar: 'عرض الصورة بالحجم الكامل' },
      closeLabel: { en: 'Close lightbox', ar: 'إغلاق العارض' },
      prevLabel: { en: 'Previous figure', ar: 'الشكل السابق' },
      nextLabel: { en: 'Next figure', ar: 'الشكل التالي' },
      escapeHint: { en: 'Esc to close', ar: 'Esc للإغلاق' },
      awaitingExport: {
        en: 'Export slot ready · Place .webp asset to preview live',
        ar: 'مساحة التصدير جاهزة · أضف ملف .webp للمعاينة الحية',
      },
    },
  },
} as const;

export const arabicBioParagraphs: string[] = [
  'تتنوع أعمالي بين نظام حكومي للجان القانونية، ومنصة صحية لتجربة المرضى، إلى متاجر إلكترونية، وتطبيق مجتمعي، ومنصة عقارية. أعمل كثيراً كمصممة وحيدة على المنتج، فأتولى الرحلة كاملةً من تحليل المتطلبات وتدفقات المستخدمين إلى نظام التصميم والشاشات النهائية والتسليم للمطوّرين.',
  'انتقلت إلى التصميم من خلفية علمية: درست الميكروبيولوجي والكيمياء، ثم تعلّمت تجربة المستخدم عبر تدريب منظّم شمل شهادة Google UX Design الاحترافية قبل أول وظيفة لي في المجال. ومنذ ذلك الحين واصلت التعلّم، بدءاً من أساسيات الواجهات الأمامية لأتعاون بشكل أفضل مع المطوّرين، وصولاً إلى أدوات الذكاء الاصطناعي التي تسرّع عملي مع بقاء قرارات التصميم بيدي.',
  'لغتي الأم هي العربية، وأعمل باحترافية باللغة الإنجليزية.',
];

export const arabicEducationIntro =
  'دخلت مجال التصميم من خلفية علمية. تعلّمت تجربة المستخدم عبر تدريب منهجي قبل وظيفتي الأولى، ثم واصلت التعلّم مع توسّع عملي: أساسيات التطوير الأمامي للتعاون الأفضل مع المطوّرين، والذكاء الاصطناعي لتسريع الإنجاز دون التنازل عن الحكم التصميمي.';

export const arabicExperienceTranslations: Record<string, { role: string; summary: string }> = {
  'AL Master': {
    role: 'مصممة تجربة مستخدم أولى',
    summary: 'تصميم منصة 3KEYS العقارية السعودية بالعربية (RTL) والإنجليزية، من تدفقات المستخدم إلى النماذج عالية الدقة، مع التوثيق والتسليم للمطوّرين.',
  },
  'Mixed Miles (for Mihsad Company)': {
    role: 'مصممة منتجات رقمية',
    summary: 'تصميم تطبيق الهاتف للنسخة الأولية MVP1 ونظام التصميم الخاص به: متغيّرات ألوان دلالية، ومقياس خطوط، و١١ مكوّناً أساسياً.',
  },
  'United Diamond Technology': {
    role: 'مصممة منتجات رقمية (دوام جزئي)',
    summary: 'منصة PEIP الصحية بثلاثة أدوار ونظام تصميم مبني على المتغيّرات مع نسخة عاملة بأدوات الذكاء الاصطناعي؛ وتطبيق Smart Shopping للتجزئة المُختبر مع المستخدمين؛ ومنصة لوجستية بلوحات تحكم حسب الدور؛ ولوحة إدارة Petarea.',
  },
  ProCrew: {
    role: 'مصممة UX/UI أولى',
    summary: 'منصة Qa3aa لقاعات المناسبات؛ وتطبيقا Mini Market وGlimsy المتاحان على App Store؛ ونظام Wessam للخدمات القانونية لوزارة سعودية، كمصممة وحيدة في سباقات أسبوعية على مدار ٣.٥ أشهر.',
  },
  'Skills Bank Middle East': {
    role: 'مصممة منتجات رقمية (عمل حر)',
    summary: 'تصميم الموقع الكامل لشركة Skills Bank بالإنجليزية والعربية والعمل مع المطوّرين حتى الإطلاق.',
  },
  'Blue Holding Co': {
    role: 'مصممة UI/UX',
    summary: 'العمل ضمن فريق متعدد التخصصات على Vocacy (جميع الصفحات ونظام التصميم v1.0)، وJeddahderm، وIntelligencia، ومشاريع عملاء أخرى.',
  },
  Freelance: {
    role: 'مصممة UI/UX',
    summary: 'تصميم مواقع وتطبيقات جوال لعملاء دوليين عبر Upwork والتوصيات.',
  },
};

export const arabicEducationStages: Record<string, { stage: string; items: string[] }> = {
  'Foundations · 2022–2023': {
    stage: 'التأسيس · ٢٠٢٢–٢٠٢٣',
    items: [
      'شهادة Google UX Design الاحترافية (٧ مساقات، أُتمّت في يناير ٢٠٢٣)',
      'معهد CalArts (٤ مساقات): أساسيات تصميم UX؛ تصميم الويب: الاستراتيجية وهندسة المعلومات؛ من الإطارات السلكية إلى النماذج؛ العناصر البصرية لواجهة المستخدم',
      'Meta: مبادئ تصميم UX/UI',
      'مشروع موجّه: البداية مع Figma',
    ],
  },
  'Front-end · 2024': {
    stage: 'الواجهات الأمامية · ٢٠٢٤',
    items: [
      'Meta: HTML وCSS بعمق',
      'Meta: مقدمة في تطوير الواجهات الأمامية',
      'مشروع: بناء موقع متكامل باستخدام WordPress',
    ],
  },
  'Going deeper · 2025': {
    stage: 'التعمّق · ٢٠٢٥',
    items: [
      'Microsoft: التصميم لتجربة المستخدم (فبراير ٢٠٢٥)',
      'UX والذكاء الاصطناعي (ديسمبر ٢٠٢٥): استراتيجيات UX متقدمة لمديري المنتجات؛ تصميم UX: البحث والنماذج والتفاعلات الميسّرة؛ الذكاء الاصطناعي التوليدي لمصممي UX؛ أساسيات الذكاء الاصطناعي والتفكير التصميمي',
    ],
  },
};

export const projectStatusAr: Record<string, string> = {
  Live: 'حي ومُطلق',
  'Design handed over; implementation status not confirmed': 'تم تسليم التصميم؛ حالة التنفيذ غير مؤكدة',
  'Live on the iOS App Store': 'حي على متجر iOS App Store',
  'Live on App Store, Google Play and AppGallery': 'حي على App Store وGoogle Play وAppGallery',
  'Not live': 'غير مُطلق',
  'Design handed over to developers; I also made a working build with Lovable and Codex': 'تم تسليم التصميم للمطوّرين؛ وأنشأت أيضاً نسخة عاملة عبر Lovable وCodex',
  'Design being finalised; not launched': 'التصميم قيد اللمسات الأخيرة؛ لم يُطلق بعد',
  'Interactive prototype, tested with 3 to 5 users': 'نموذج تفاعلي مُختبَر مع ٣ إلى ٥ مستخدمين',
  'Delivered to the client; no access to the final product': 'تم التسليم للعميل؛ دون صلاحية وصول للمنتج النهائي',
  'Design delivered; no public link': 'تم تسليم التصميم؛ لا يوجد رابط عام',
  'No public link': 'لا يوجد رابط عام',
  'Implemented after handoff; no public link': 'تم التنفيذ بعد التسليم؛ لا يوجد رابط عام',
  'Concept, tested with 3 users': 'مفهوم أولي مُختبَر مع ٣ مستخدمين',
};

export const projectRoleAr: Record<string, string> = {
  'Senior UX/UI Designer, end-to-end': 'مصممة UX/UI أولى، من البداية حتى التسليم',
  'Sole UX/UI Designer and Researcher': 'مصممة وباحثة UX/UI وحيدة',
  'Sole UX/UI Product Designer': 'مصممة منتجات UX/UI وحيدة',
  'UX/UI Product Designer': 'مصممة منتجات UX/UI',
  'UX/UI Designer': 'مصممة UX/UI',
  'Lead freelance UX/UI Designer': 'مصممة UX/UI رئيسية (عمل حر)',
  'UI Designer, in a team': 'مصممة واجهات UI ضمن فريق',
  'UX/UI Designer, sole designer': 'مصممة UX/UI وحيدة',
  'UI/UX Designer': 'مصممة UI/UX',
  'Junior UI/UX Designer, UX team': 'مصممة UI/UX مبتدئة ضمن فريق UX',
  'UX/UI Designer, full process': 'مصممة UX/UI، العملية الكاملة',
  'Product Designer': 'مصممة منتجات رقمية',
};

export const projectIndustryAr: Record<string, string> = {
  'Real estate marketplace': 'سوق عقاري',
  'Legal services · multi-role': 'خدمات قانونية · متعددة الأدوار',
  'Grocery e-commerce': 'تجارة البقالة الإلكترونية',
  Social: 'تطبيق اجتماعي',
  'Events marketplace': 'سوق قاعات المناسبات',
  Healthcare: 'الرعاية الصحية',
  'Community and events': 'مجتمع وفعاليات',
  Training: 'التدريب المؤسسي',
  'Corporate L&D': 'تطوير المواهب والتعلّم المؤسسي',
  Retail: 'التجزئة والتسوق',
  Logistics: 'اللوجستيات والشحن',
  'Pet care and e-commerce': 'رعاية الحيوانات الأليفة والتجارة الإلكترونية',
  'Medical events': 'فعاليات ومؤتمرات طبية',
  'IT solutions': 'حلول تقنية المعلومات',
  Banking: 'الخدمات المصرفية',
  'Procurement / E-Tendering': 'المشتريات والمناقصات الإلكترونية',
};

export const projectClientAr: Record<string, string> = {
  'Saudi real estate client': 'عميل عقاري في السعودية',
  'A Saudi government ministry': 'وزارة حكومية سعودية',
  Amami: 'Amami',
  'A healthcare client (name not known)': 'عميل في القطاع الصحي (الاسم غير مُعلن)',
  'Confidential Healthcare Enterprise': 'عميل في القطاع الصحي (الاسم غير مُعلن)',
  Mihsad: 'Mihsad',
  'Skills Bank': 'Skills Bank',
  Vocacy: 'Vocacy',
  'United Diamond Technology': 'United Diamond Technology',
  'Global Company': 'شركة عالمية',
  Petarea: 'Petarea',
  'Jeddah Dermatology & Cosmetics Conference': 'مؤتمر جدة للأمراض الجلدية والتجميل',
  Intelligencia: 'Intelligencia',
  Concept: 'مشروع مفاهيمي',
  Buyzo: 'Buyzo',
};

export const projectDurationAr: Record<string, string> = {
  '2 months': 'شهران',
  '3.5 months, in weekly sprints': '٣.٥ أشهر · سباقات أسبوعية',
  '90 days': '٩٠ يوماً',
  '3 weeks': '٣ أسابيع',
  'Under 2 months': 'أقل من شهرين',
  '1.5 months': '١.٥ شهر',
  '1 month': 'شهر واحد',
  '4+ months': '+٤ أشهر',
};

export function localizeField(value: string, map: Record<string, string>, locale: Locale): string {
  if (locale === 'en') return value;
  return map[value] ?? value;
}

const detailedCaseStudies: Record<string, CaseStudyContent> = {
  '3keys': {
    leadOverride: {
      en: 'A bilingual Saudi luxury real estate marketplace uniting editorial property discovery, a 3-step Rega agent verification flow, and structured lead routing—designed end-to-end and shipped live on 3keysco.com.',
      ar: 'منصة عقارات فاخرة تتحوّل فيها كل نقرة تواصل إلى عميل محتمل.',
    },
    callouts: {
      pattern: {
        en: 'Lead-capture marketplace flow where every contact action registers structured buyer intent.',
        ar: 'تدفق سوق عقاري يلتقط الاهتمام، بحيث يسجّل كل إجراء تواصل نية المشتري بشكل منظم.',
      },
      structure: {
        en: 'B2B and B2C real estate directory with high-trust listing detail pages and inquiry routing.',
        ar: 'دليل عقاري لقطاعي B2B وB2C بصفحات تفاصيل موثوقة وتوجيه مباشر للاستفسارات.',
      },
      system: {
        en: 'Bilingual Arabic (RTL) and English interface specifications handed off with interactive prototypes.',
        ar: 'واجهات ثنائية اللغة بالعربية (RTL) والإنجليزية مع نماذج تفاعلية ومواصفات تسليم للمطوّرين.',
      },
    },
    theIdea: {
      en: 'Every contact tap in a luxury property journey should feel effortless to the buyer while giving sales teams an actionable, structured lead.',
      ar: 'كل نقرة تواصل في رحلة البحث عن عقار فاخر يجب أن تبدو سلسة للمشتري، وفي الوقت نفسه تمنح فريق المبيعات عميلاً محتملاً منظّماً وقابلاً للمتابعة.',
    },
    sections: {
      context: [
        {
          en: '3KEYS is a Saudi luxury real estate marketplace built for client Al Nasser over a focused two-month engagement in 2026.',
          ar: '3KEYS هي منصة عقارات فاخرة سعودية صُمّمت لصالح AL Master خلال شهرين من العمل المركز في ٢٠٢٦.',
        },
        {
          en: 'Serving both B2B brokerages and B2C high-intent property buyers, the platform needed to present curated listings with calm editorial clarity in Arabic (RTL) and English (LTR) while converting every Call, WhatsApp, and Special Request touchpoint into a structured, trackable sales lead.',
          ar: 'تخدم المنصة مسارات B2B وB2C، وكان المطلوب عرض العقارات الفاخرة بوضوح بالعربية (RTL) والإنجليزية وتحويل إجراءات التواصل إلى عملاء محتملين.',
        },
      ],
      research: [
        {
          en: 'Working end-to-end as the Senior UX/UI & Product Designer, I audited high-end regional property portals alongside broker lead-handling workflows to identify where buyer trust and sales attribution broke down.',
          ar: 'عملت كمصممة UX/UI أولى من البداية حتى التسليم، بدءاً من تحليل المتطلبات ومسارات استكشاف العقارات.',
        },
        {
          en: 'Mapping how buyers evaluate luxury listings revealed two core friction points: unverified listings eroded buyer confidence early, and fragmented contact triggers left agencies unable to distinguish direct phone calls from WhatsApp inquiries or high-intent custom property briefs.',
          ar: 'كشف تتبع رحلة المشتري عند تقييم العقارات الفاخرة عن تشتت نقاط التواصل وعدم اتساق التخطيطات ثنائية اللغة.',
        },
      ],
      approach: [
        {
          en: 'I mapped the complete ecosystem flows first so property browsing, side-by-side comparison, agent Rega verification, and lead attribution stayed tightly connected across both roles.',
          ar: 'رسمت تدفقات المستخدم أولاً ليبقى تصفّح العقارات والمقارنة وإرسال طلب التواصل مترابطة دون انقطاع.',
        },
        {
          en: 'Arabic RTL layout rules, bidirectional typography, and English LTR parity were defined together from the wireframe stage onward to guarantee zero visual regression across languages.',
          ar: 'حددت قواعد التخطيط العربي RTL وتوازي الإنجليزية LTR معاً منذ مرحلة الإطارات السلكية.',
        },
      ],
      solution: [
        {
          en: 'High-fidelity prototypes covered editorial listing discovery, advanced search filtering, property detail pages, a 3-step Rega agent onboarding wizard, and unified contact triggers that capture source-listing context automatically.',
          ar: 'غطّت النماذج عالية الدقة استكشاف القوائم وصفحات تفاصيل العقار وأزرار التواصل الموحدة التي تلتقط سياق الطلب تلقائياً.',
        },
        {
          en: 'Complete UI specifications, bilingual component rules, and developer handoff documentation supported engineering through to live production launch on 3keysco.com.',
          ar: 'تم تسليم المواصفات الكاملة ووثائق التسليم للمطوّرين لدعم التنفيذ حتى الإطلاق الحي على 3keysco.com.',
        },
      ],
      outcome: [
        {
          en: '3KEYS launched on schedule within the two-month engagement and is live in production at https://3keysco.com as a complete bilingual real estate platform.',
          ar: 'المنصة حيّة حالياً على 3keysco.com/ar كسوق عقاري ثنائي اللغة.',
        },
      ],
      reflection: [
        {
          en: 'Treating contact triggers as structured product states rather than afterthought forms kept the editorial property presentation calm while giving agencies actionable lead attribution.',
          ar: 'التعامل مع نقاط التواصل كحالات منتج مهيكلة وليس كنماذج إضافية حافظ على هدوء العرض العقاري وجاهزيته للتحويل.',
        },
        {
          en: 'The central design trade-off was enforcing strict 3-step Rega license verification during onboarding without creating drop-off for legitimate brokerages. Looking ahead, the clearest next iteration is testing saved search alerts for repeat buyers and measuring conversion differences between direct calls and WhatsApp inquiries across property tiers.',
          ar: '',
        },
      ],
    },
    hasPerformanceMetrics: false,
    hideOutcomeNotice: true,
    outcomeCallout: {
      title: {
        en: 'Shipped live in production at 3keysco.com',
        ar: 'لا توجد مؤشرات أداء منشورة',
      },
      body: {
        en: 'Delivered end-to-end within a two-month timeline as a unified bilingual marketplace—connecting buyer discovery, Rega-verified agency onboarding, and real-time Call vs. WhatsApp lead tracking.',
        ar: 'لا توجد مؤشرات أداء منشورة. المنتج متاح بشكل حي، ولا تُعرض هنا أرقام تحليلات بعد الإطلاق.',
      },
      footer: {
        en: 'Status: Live at https://3keysco.com · Delivered in 2 months',
        ar: 'الحالة: حي ومُطلق',
      },
      placement: 'afterAll',
    },
    outcomeNotice: {
      en: 'No performance metrics reported. The product is live, and no post-launch analytics figures are published here.',
      ar: 'لا توجد مؤشرات أداء منشورة. المنتج متاح بشكل حي، ولا تُعرض هنا أرقام تحليلات بعد الإطلاق.',
    },
    imageCaptions: {
      hero: { en: 'Hero frame · 3KEYS bilingual luxury real estate marketplace', ar: 'لقطة رئيسية · منصة 3KEYS العقارية الفاخرة ثنائية اللغة' },
      problemOrBefore: { en: 'Flow audit · Fragmented buyer contact paths before unification', ar: 'تدقيق التدفق · تشتت مسارات تواصل المشتري قبل التوحيد' },
      decision1: { en: 'Decision 01 · Property discovery grid & bilingual filtering', ar: 'القرار ٠١ · شبكة استكشاف العقارات والتصفية ثنائية اللغة' },
      decision2: { en: 'Decision 02 · High-trust listing detail & lead capture trigger', ar: 'القرار ٠٢ · صفحة تفاصيل العقار ونقطة التقاط العميل المحتمل' },
      decision3: { en: 'Decision 03 · RTL / LTR parity across responsive breakpoints', ar: 'القرار ٠٣ · توازن RTL وLTR عبر المقاسات المتجاوبة' },
      flow: { en: 'User flow · Discovery to structured lead handoff', ar: 'تدفق المستخدم · من الاستكشاف إلى تسجيل الطلب' },
      designSystem: { en: 'Specifications · Bilingual components & developer handoff notes', ar: 'المواصفات · مكوّنات ثنائية اللغة وملاحظات التسليم للمطوّرين' },
      finalScreens: [
        { en: 'Final screen 01 · Arabic RTL marketplace home', ar: 'الشاشة النهائية ٠١ · الصفحة الرئيسية بالعربية RTL' },
        { en: 'Final screen 02 · Property detail & contact sheet', ar: 'الشاشة النهائية ٠٢ · تفاصيل العقار وبطاقة التواصل' },
        { en: 'Final screen 03 · English LTR responsive view', ar: 'الشاشة النهائية ٠٣ · العرض المتجاوب بالإنجليزية LTR' },
      ],
    },
  },
  wessam: {
    leadOverride: {
      en: 'A multi-role government legal-services portal designed for a Saudi ministry—uniting blind competitive bidding for external law firms with role-isolated oversight, deliverable audits, and full Arabic RTL clarity.',
      ar: 'نظام خدمات قانونية لوزارة سعودية، تتنافس فيه مكاتب المحاماة، ويرى كل دور عمله فقط.',
    },
    callouts: {
      pattern: {
        en: 'Strict role-scoped visibility where each legal actor sees only its assigned cases and actions.',
        ar: 'رؤية محكومة بالدور بصرامة، حيث يرى كل طرف قانوني القضايا والإجراءات المخصّصة له فقط.',
      },
      structure: {
        en: 'Multi-role government legal-services system supporting competitive bidding between law firms.',
        ar: 'نظام خدمات قانونية حكومي متعدد الأدوار يدعم التنافس بين مكاتب المحاماة.',
      },
      system: {
        en: 'Weekly sprint design delivery across 3.5 months as sole UX/UI Designer and Researcher.',
        ar: 'تسليم تصميمي عبر سباقات أسبوعية لمدة ٣.٥ أشهر كمصممة وباحثة UX/UI وحيدة.',
      },
    },
    theIdea: {
      en: 'Before drawing a single screen, map exactly who can see, bid on, review, and approve each legal case.',
      ar: 'قبل رسم أي شاشة، نحدّد بدقة من يحق له رؤية كل قضية قانونية، أو التقدّم بعرض لها، أو مراجعتها، أو اعتمادها.',
    },
    sections: {
      context: [
        {
          en: 'Wessam is a multi-role government legal-services platform designed at ProCrew for a Saudi ministry over a 3.5-month engagement in 2025.',
          ar: 'Wessam هو نظام خدمات قانونية صُمّم في ProCrew لصالح وزارة حكومية سعودية على مدار ٣.٥ أشهر في ٢٠٢٥.',
        },
        {
          en: 'The system coordinates external law firms competing on legal assignments alongside internal ministry reviewers and supervisors—requiring strict tenant isolation so each organization sees only its own bids, cases, and confidential documents.',
          ar: 'ينسّق النظام عمل مكاتب المحاماة الخارجية المتنافسة على المهام إلى جانب الأدوار الداخلية في الوزارة.',
        },
      ],
      research: [
        {
          en: 'As the Senior UX/UI & Product Designer and Researcher, I began by mapping ministry governance workflows and auditing confidentiality boundaries across every internal and external actor role.',
          ar: 'بصفتي المصممة والباحثة الوحيدة، بدأت بتحليل متطلبات الوزارة وفصل الصلاحيات عبر الأدوار المختلفة.',
        },
        {
          en: 'Stakeholder interviews and workflow analysis revealed that role isolation could not be treated as a backend setting—every navigation state, tender card, and case queue had to visually enforce blind bidding and zero cross-firm data exposure.',
          ar: 'حتمت حدود السرية أن يكون عزل الأدوار متطلباً أساسياً للثقة وسهولة الاستخدام وليس إعداداً ثانوياً.',
        },
      ],
      approach: [
        {
          en: 'Working in weekly sprints, I architected the role-based permissions matrix first before structuring case queues, blind tender submission flows, and multi-tier review states.',
          ar: 'بالعمل في سباقات أسبوعية، رسمت مصفوفة الأدوار والصلاحيات أولاً قبل هيكلة قوائم القضايا ومسارات المنافسة وحالات المراجعة.',
        },
        {
          en: 'Defining shared status tokens and Arabic RTL table hierarchy early kept complex legal lifecycles predictable for both ministry supervisors and external legal teams.',
          ar: '',
        },
      ],
      solution: [
        {
          en: 'Each actor logs into a tailored workspace showing strictly the cases, blind proposals, deliverables, and approval actions within their permission scope.',
          ar: 'يدخل كل دور إلى مساحة عمل مخصّصة تعرض له فقط القضايا والعروض والاعتمادات التابعة لنطاقه.',
        },
        {
          en: 'Complete high-fidelity prototypes, role-permission specifications, and RTL component guidelines were delivered at the conclusion of the 3.5-month sprint cycle.',
          ar: 'تم تسليم كامل مواصفات التصميم في نهاية دورة العمل التي استمرت ٣.٥ أشهر.',
        },
      ],
      outcome: [
        {
          en: 'Complete product specifications, interactive role-based prototypes, and developer handoff documentation were delivered on schedule after 3.5 months of weekly sprints.',
          ar: 'تم تسليم التصميم بعد ٣.٥ أشهر من السباقات الأسبوعية؛ وحالة التنفيذ النهائي غير مؤكدة.',
        },
      ],
      reflection: [
        {
          en: 'Establishing the permissions boundary model before drawing screens eliminated ambiguity during weekly ministry reviews and kept dense legal states scannable.',
          ar: 'إرساء نموذج الصلاحيات مبكراً أزال الغموض أثناء المراجعات الأسبوعية وأبقى الحالات القانونية المعقدة سهلة المسح البصري.',
        },
        {
          en: 'The primary architectural trade-off was balancing strict audit trail depth for government compliance with fast, low-friction deliverable submissions for external law firms. Looking ahead, the clearest next step is validating bulk tender comparison tools for ministry committees and automated SLA deadline reminders for active legal cases.',
          ar: '',
        },
      ],
    },
    hasPerformanceMetrics: false,
    hideOutcomeNotice: true,
    outcomeCallout: {
      title: {
        en: 'Complete multi-role governance & handoff delivered',
        ar: 'لا توجد مؤشرات أداء منشورة',
      },
      body: {
        en: 'Delivered a full-scale Arabic RTL design system, blind bidding workflows, and role-scoped workspaces across 3.5 months of weekly sprints—ready for engineering execution with zero permission ambiguity.',
        ar: 'لا توجد مؤشرات أداء منشورة. تم تسليم التصميم، وحالة التنفيذ غير مؤكدة.',
      },
      footer: {
        en: 'Status: Completed & handed off to engineering · 3.5-month sprint delivery',
        ar: 'الحالة: تم تسليم التصميم؛ حالة التنفيذ غير مؤكدة',
      },
      placement: 'afterAll',
    },
    outcomeNotice: {
      en: 'No performance metrics reported. Design was handed over; implementation status is not confirmed.',
      ar: 'لا توجد مؤشرات أداء منشورة. تم تسليم التصميم، وحالة التنفيذ غير مؤكدة.',
    },
    imageCaptions: {
      hero: { en: 'Hero frame · Wessam multi-role government legal workspace', ar: 'لقطة رئيسية · مساحة عمل Wessam الحكومية متعددة الأدوار' },
      problemOrBefore: { en: 'Permissions boundary · Mapping actor isolation across ministry & law firms', ar: 'حدود الصلاحيات · عزل البيانات بين الوزارة ومكاتب المحاماة' },
      decision1: { en: 'Decision 01 · Role-based workspace scoping', ar: 'القرار ٠١ · تخصيص مساحة العمل حسب الدور' },
      decision2: { en: 'Decision 02 · Law firm competitive bidding flow', ar: 'القرار ٠٢ · مسار تنافس مكاتب المحاماة' },
      decision3: { en: 'Decision 03 · Case status tracking & audit clarity', ar: 'القرار ٠٣ · تتبع حالة القضايا ووضوح المراجعة' },
      flow: { en: 'System flow · End-to-end legal assignment lifecycle', ar: 'تدفق النظام · دورة حياة التكليف القانوني كاملة' },
      designSystem: { en: 'UI architecture · Dense tables, status badges & Arabic RTL hierarchy', ar: 'معمارية الواجهة · جداول البيانات والتسلسل البصري العربي' },
      finalScreens: [
        { en: 'Final screen 01 · Ministry oversight queue', ar: 'الشاشة النهائية ٠١ · قائمة متابعة الوزارة' },
        { en: 'Final screen 02 · Law firm bid submission view', ar: 'الشاشة النهائية ٠٢ · واجهة تقديم عرض مكتب المحاماة' },
        { en: 'Final screen 03 · Role permissions matrix', ar: 'الشاشة النهائية ٠٣ · مصفوفة صلاحيات الأدوار' },
      ],
    },
  },
  'mini-market': {
    leadOverride: {
      en: 'A two-sided neighborhood grocery platform connecting real-time customer ordering and live shop-owner chat with an expiry-aware inventory dashboard—designed end-to-end and shipped live on iOS in 90 days.',
      ar: 'تطبيق بقالة يطلب فيه العملاء ويتحدثون مع أصحاب المتاجر، مع لوحة لمتابعة المخزون وتواريخ الصلاحية.',
    },
    industryOverride: {
      en: 'Grocery E-commerce',
      ar: 'تجارة البقالة الإلكترونية',
    },
    calloutLabels: {
      system: {
        en: 'Scope',
        ar: 'النظام',
      },
    },
    callouts: {
      pattern: {
        en: 'Two-sided grocery ordering paired with direct customer-to-shop chat.',
        ar: 'طلب بقالة ثنائي الطرف مقترن بمحادثة مباشرة بين العميل وصاحب المتجر.',
      },
      structure: {
        en: 'A customer mobile app connected to a merchant operations dashboard for stock and product expiry tracking.',
        ar: 'تطبيق عملاء مترابط مع لوحة تشغيل للمتجر تتابع المخزون وتواريخ الصلاحية.',
      },
      system: {
        en: 'End-to-end product design delivered within 90 days, with the customer app launched on the iOS App Store.',
        ar: 'نُفّذ من البداية للنهاية خلال ٩٠ يوماً كمصممة منتجات وحيدة، وأُطلق على متجر iOS.',
      },
    },
    theIdea: {
      en: 'Connecting neighborhood grocery ordering directly with shop owners while keeping product availability and expiry tracking within one connected system.',
      ar: 'ربط طلبات البقالة المحلية مباشرةً بمحادثة فورية مع صاحب المتجر وإدارة للمخزون تراقب تواريخ الصلاحية.',
    },
    sections: {
      context: [
        {
          en: 'Mini Market is a two-sided grocery e-commerce ecosystem designed at ProCrew for client Amani over a focused 90-day delivery timeline in 2025.',
          ar: 'Mini Market هو منتج تجارة بقالة إلكترونية B2C صُمّم في ProCrew لصالح العميل Amami خلال ٩٠ يوماً في ٢٠٢٥.',
        },
        {
          en: 'Unlike standard catalog-only grocery apps, neighborhood shops rely on personal trust and fast substitutions when items run out. The product had to unite a fast bilingual consumer mobile app with an operational merchant dashboard capable of tracking stock levels and upcoming product expiry dates before spoilage occurs.',
          ar: 'يجمع بين تطبيق جوال للعملاء وأصحاب المتاجر للطلب والمحادثة، ولوحة تحكم لمتابعة المخزون وتواريخ الصلاحية.',
        },
      ],
      research: [
        {
          en: 'As the Senior UX/UI & Product Designer, I started by mapping the end-to-end fulfillment friction between local shoppers and independent grocery store owners within the 90-day constraint.',
          ar: 'بصفتي مصممة المنتجات الوحيدة، نظّمت رحلة طلب المستهلك ومتطلبات جرد التاجر ضمن جدول زمني مدته ٩٠ يوماً.',
        },
        {
          en: 'Analyzing how neighborhood orders actually happen revealed two critical failure points: static catalogs broke down whenever fresh items went out of stock mid-order, and shop owners lost margin because expiry dates were tracked manually on paper rather than surfaced proactively during daily operations.',
          ar: '',
        },
      ],
      approach: [
        {
          en: 'Rather than treating customer ordering and inventory management as disconnected tools, I architected them around a single shared order-and-stock lifecycle.',
          ar: 'أدمجت التواصل داخل دورة الطلب حتى تتم استفسارات البدائل والتوفّر مباشرة بين العميل وصاحب المتجر.',
        },
        {
          en: 'I embedded live order status updates and item-substitution prompts directly inside the in-app chat thread so shoppers and merchants resolve out-of-stock items in seconds, while structuring the web dashboard around time-sensitive expiry tiers so staff prioritize near-expiry stock first.',
          ar: '',
        },
      ],
      solution: [
        {
          en: 'The consumer mobile app streamlines category browsing, quick cart building, and contextual chat tied to active orders, while the companion web dashboard gives shop owners real-time order queues, stock controls, and color-coded expiry alerts.',
          ar: 'يتولى التطبيق التصفح والطلب والمحادثة الفورية، بينما تبرز لوحة التحكم مستويات المخزون وتنبيهات انتهاء الصلاحية بوضوح.',
        },
      ],
      outcome: [
        {
          en: 'Mini Market shipped on schedule within the 90-day engagement and is live on the iOS App Store as a complete, production-ready two-sided product.',
          ar: 'أُطلق Mini Market وهو متاح حالياً على متجر iOS App Store.',
        },
        {
          en: 'Delivering a unified design system across both the mobile app and merchant web dashboard enabled engineering to build both interfaces in parallel, eliminating handoff ambiguity and giving store owners immediate visibility into expiring stock from day one.',
          ar: '',
        },
      ],
      reflection: [
        {
          en: 'Designing the consumer app and merchant dashboard as one connected system prevented the classic gap between what customers order and what stores actually have on the shelf.',
          ar: 'تصميم تطبيق الهاتف ولوحة التاجر كمنظومة واحدة متصلة منع الفجوات بين ما يطلبه العميل وما يتابعه المتجر.',
        },
        {
          en: 'The key architectural trade-off was keeping merchant order handling lightweight enough for busy shop counters without sacrificing expiry-tracking depth. Looking ahead, the clearest next iteration is validating automated push reminders for recurring household baskets and testing barcode-scan restocking on mobile to further reduce manual dashboard entry.',
          ar: '',
        },
      ],
    },
    hasPerformanceMetrics: false,
    hideOutcomeNotice: true,
    outcomeCallout: {
      title: {
        en: 'Shipped live on the iOS App Store',
        ar: 'لا توجد مؤشرات أداء منشورة',
      },
      body: {
        en: 'Delivered end-to-end within a 90-day timeline as a connected two-sided ecosystem—uniting the consumer mobile app and the expiry-aware merchant web dashboard in production.',
        ar: 'لا توجد مؤشرات أداء منشورة. التطبيق متاح على iOS App Store، وتم استبعاد أي أرقام تقديرية غير موثقة.',
      },
      footer: {
        en: 'Status: Live on the iOS App Store · Delivered in 90 days',
        ar: 'الحالة: حي على متجر iOS App Store',
      },
      placement: 'afterFirst',
    },
    outcomeNotice: {
      en: 'No performance metrics reported. App is live on the iOS App Store; placeholder pitch statistics are intentionally excluded.',
      ar: 'لا توجد مؤشرات أداء منشورة. التطبيق متاح على iOS App Store، وتم استبعاد أي أرقام تقديرية غير موثقة.',
    },
    imageCaptions: {
      hero: { en: 'Hero frame · Mini Market mobile app & operations dashboard', ar: 'لقطة رئيسية · تطبيق Mini Market ولوحة العمليات' },
      problemOrBefore: { en: 'System scope · Bridging customer orders with merchant stock state', ar: 'نطاق النظام · ربط طلبات العملاء بحالة مخزون المتجر' },
      decision1: { en: 'Decision 01 · Grocery browsing & basket flow', ar: 'القرار ٠١ · تصفح البقالة وتدفق السلة' },
      decision2: { en: 'Decision 02 · Integrated customer & shop-owner chat', ar: 'القرار ٠٢ · المحادثة المدمجة بين العميل وصاحب المتجر' },
      decision3: { en: 'Decision 03 · Stock & expiry monitoring dashboard', ar: 'القرار ٠٣ · لوحة مراقبة المخزون وتواريخ الصلاحية' },
      flow: { en: 'Dual flow · Order lifecycle from cart to merchant fulfillment', ar: 'التدفق المزدوج · دورة الطلب من السلة حتى تجهيز المتجر' },
      designSystem: { en: 'Component kit · Shared mobile & web dashboard primitives', ar: 'مجموعة المكوّنات · عناصر مشتركة لتطبيق الجوال ولوحة الويب' },
      finalScreens: [
        { en: 'Final screen 01 · Mobile storefront & categories', ar: 'الشاشة النهائية ٠١ · واجهة المتجر والتصنيفات' },
        { en: 'Final screen 02 · Order chat thread', ar: 'الشاشة النهائية ٠٢ · محادثة الطلب' },
        { en: 'Final screen 03 · Expiry-tracking table view', ar: 'الشاشة النهائية ٠٣ · جدول تتبع الصلاحية' },
      ],
    },
  },
  'mixed-miles': {
    leadOverride: {
      en: 'A B2C community membership mobile app connecting expats through curated local gatherings, access-controlled event tiers, instant QR member passes, and partner perks—built on a semantic design token system in 1.5 months.',
      ar: 'تطبيق عضوية يربط المغتربين عبر الفعاليات المحلية واللقاءات وخصومات الأعضاء.',
    },
    callouts: {
      pattern: {
        en: 'Community membership architecture connecting expats via local events, gatherings, and perks.',
        ar: 'هيكلة عضوية مجتمعية تربط المغتربين عبر الفعاليات المحلية واللقاءات وخصومات الأعضاء.',
      },
      structure: {
        en: 'MVP1 mobile app focused on discovery, event participation, and member discount redemption.',
        ar: 'تطبيق جوال للنسخة الأولية MVP1 يركّز على الاستكشاف والمشاركة في الفعاليات واستفادة الأعضاء من الخصومات.',
      },
      system: {
        en: 'Foundational design system with semantic color tokens, a defined type scale, and 11 core components.',
        ar: 'نظام تصميم تأسيسي يضم متغيّرات ألوان دلالية، ومقياس خطوط واضح، و١١ مكوّناً أساسياً.',
      },
    },
    theIdea: {
      en: 'A clean, token-driven MVP1 foundation so expats discover gatherings effortlessly and the product scales cleanly past launch.',
      ar: 'أساس MVP1 نظيف ومبني على المتغيّرات يتيح للمغتربين اكتشاف اللقاءات بسلاسة ويهيّئ المنتج للتوسّع بعد الإطلاق.',
    },
    sections: {
      context: [
        {
          en: 'Mixed Miles is a B2C community and membership mobile application designed for Mihead Company over a focused 1.5-month engagement in 2026.',
          ar: 'Mixed Miles هو تطبيق عضوية مجتمعية B2C صُمّم لشركة Mihsad خلال شهر ونصف في ٢٠٢٦.',
        },
        {
          en: 'Positioned as a digital town square for globally curious expats, the MVP1 release needed to unite local event discovery, tiered community access rules, and scannable member discount passes inside a warm, trustworthy mobile experience.',
          ar: '',
        },
      ],
      research: [
        {
          en: 'As the Senior UX/UI & Product Designer, I audited social meetup platforms alongside private membership clubs to understand how newcomers discover trusted gatherings and how hosts control event access.',
          ar: 'التركيز على نطاق MVP1 عنى منح الأولوية لرحلات العضو الأساسية—اكتشاف الفعاليات القريبة والانضمام للقاءات والوصول للخصومات—دون تضخم في الميزات.',
        },
        {
          en: 'User flow mapping revealed two critical MVP1 priorities: members needed immediate clarity on whether an event was open, approval-gated, or required identity verification—and checkout had to convert directly into an offline-ready QR pass without extra steps.',
          ar: '',
        },
      ],
      approach: [
        {
          en: 'I structured the MVP1 experience around explicit access-state triggers (Join Now, Request to Join, Location Locked, and Identity Verification Needed) paired with a streamlined 3-step checkout-to-QR pass flow.',
          ar: 'بالتوازي مع شاشات التطبيق، بنيت نظام التصميم مبكراً بمتغيّرات ألوان دلالية ومقياس خطوط متناسق و١١ مكوّناً أساسياً قابلاً لإعادة الاستخدام.',
        },
        {
          en: 'In parallel with the mobile screens, I established the foundational design system early—defining semantic color tokens, a modular typography scale, and 11 core reusable components so engineering could build rapidly and scale post-launch.',
          ar: '',
        },
      ],
      solution: [
        {
          en: 'The final MVP1 mobile product covers onboarding, OTP verification, profile setup, curated event exploration, tiered membership plans, and an in-app wallet housing active QR event tickets and partner discount cards.',
          ar: 'توازن تجربة MVP1 بين بطاقات الفعاليات وتفاصيل اللقاءات ومزايا الأعضاء ضمن مكتبة مكوّنات متماسكة.',
        },
        {
          en: 'Complete design token documentation, component state specifications, and interactive prototypes supported engineering handoff.',
          ar: '',
        },
      ],
      outcome: [
        {
          en: 'Complete MVP1 mobile flows, interactive prototypes, and a semantic token-driven design system were delivered on schedule within the 1.5-month engagement.',
          ar: 'التصميم حالياً في مرحلة اللمسات النهائية قبل الإطلاق.',
        },
      ],
      reflection: [
        {
          en: 'Keeping MVP1 tightly scoped around 11 core components and semantic color tokens gave engineering a clean, predictable starting point while preserving visual warmth across event and membership states.',
          ar: 'إبقاء نطاق MVP1 منضبطاً حول ١١ مكوّناً أساسياً منح فريق التطوير نقطة انطلاق واضحة وقابلة للتنبؤ.',
        },
        {
          en: 'The key design trade-off was surfacing multi-tier membership and verification rules directly on the event detail CTA without making discovery feel restrictive for first-time expats. Looking ahead, the clearest next iteration is validating host check-in QR scanning tools and post-gathering community feedback loops.',
          ar: '',
        },
      ],
    },
    hasPerformanceMetrics: false,
    hideOutcomeNotice: true,
    outcomeCallout: {
      title: {
        en: 'MVP1 product flows & semantic design system delivered',
        ar: 'لا توجد مؤشرات أداء منشورة',
      },
      body: {
        en: 'Delivered end-to-end mobile UX/UI specifications, access-rule state logic, and a foundational library of 11 core components backed by semantic color tokens—giving engineering a scalable, production-ready foundation.',
        ar: 'لا توجد مؤشرات أداء منشورة. التصميم قيد اللمسات الأخيرة ولم يُطلق بعد.',
      },
      footer: {
        en: 'Status: MVP1 design system & flows completed · Delivered in 1.5 months',
        ar: 'الحالة: التصميم قيد اللمسات الأخيرة؛ لم يُطلق بعد',
      },
      placement: 'afterAll',
    },
    outcomeNotice: {
      en: 'No performance metrics reported. Design is being finalised and has not yet launched.',
      ar: 'لا توجد مؤشرات أداء منشورة. التصميم قيد اللمسات الأخيرة ولم يُطلق بعد.',
    },
    imageCaptions: {
      hero: { en: 'Hero frame · Mixed Miles MVP1 community membership app', ar: 'لقطة رئيسية · تطبيق Mixed Miles للعضوية المجتمعية' },
      problemOrBefore: { en: 'MVP1 scoping · Prioritising events, gatherings & member perks', ar: 'تحديد نطاق MVP1 · ترتيب أولويات الفعاليات واللقاءات والخصومات' },
      decision1: { en: 'Decision 01 · Local events & gathering discovery', ar: 'القرار ٠١ · استكشاف الفعاليات واللقاءات المحلية' },
      decision2: { en: 'Decision 02 · Member discount pass & redemption', ar: 'القرار ٠٢ · بطاقة خصومات الأعضاء وتفعيلها' },
      decision3: { en: 'Decision 03 · 11 core components & semantic tokens', ar: 'القرار ٠٣ · ١١ مكوّناً أساسياً ومتغيّرات لونية دلالية' },
      flow: { en: 'Member flow · Onboarding to event RSVP', ar: 'تدفق العضو · من التسجيل حتى تأكيد حضور الفعالية' },
      designSystem: { en: 'Design system · Semantic color tokens, type scale & 11 components', ar: 'نظام التصميم · متغيّرات الألوان ومقياس الخطوط و١١ مكوّناً' },
      finalScreens: [
        { en: 'Final screen 01 · Events feed', ar: 'الشاشة النهائية ٠١ · خلاصة الفعاليات' },
        { en: 'Final screen 02 · Gathering details', ar: 'الشاشة النهائية ٠٢ · تفاصيل اللقاء' },
        { en: 'Final screen 03 · Member perks directory', ar: 'الشاشة النهائية ٠٣ · دليل خصومات الأعضاء' },
      ],
    },
  },
  'skills-bank': {
    leadOverride: {
      en: 'A bilingual (English & Arabic RTL) website redesign for a B2B corporate training company—uniting structured enterprise learning tracks with an interactive, bookable workshops calendar shipped live in production.',
      ar: 'إعادة تصميم ثنائية اللغة لشركة تدريب، مع تقويم ورش عمل قابل للحجز.',
    },
    callouts: {
      pattern: {
        en: 'B2B workflow tailored for training.',
        ar: 'تدفق عمل B2B مصمّم خصيصاً لمجال التدريب المؤسسي.',
      },
      structure: {
        en: 'Designed at Skills Bank Middle East (freelance) (2025) with clear role and information hierarchy.',
        ar: 'صُمّم في Skills Bank Middle East (freelance) (2025) بهيكل واضح للمعلومات والأدوار.',
      },
      system: {
        en: 'Role: Lead freelance UX/UI Designer. Status: Live.',
        ar: 'الدور: مصممة UX/UI رئيسية (عمل حر). الحالة: حي ومُطلق.',
      },
    },
    theIdea: {
      en: 'A bilingual redesign for a corporate training company, with a bookable workshops calendar.',
      ar: 'إعادة تصميم ثنائية اللغة لشركة تدريب، مع تقويم ورش عمل قابل للحجز.',
    },
    sections: {
      context: [
        {
          en: 'Skills Bank is a B2B corporate training platform redesigned during my role with Skills Bank Middle East (Freelance) over a focused one-month engagement in 2025.',
          ar: 'Skills Bank هو مشروع في مجال التدريب المؤسسي (B2B) لصالح Skills Bank، صُمّم خلال عملي مع Skills Bank Middle East (freelance) في 2025 خلال مدة 1 month.',
        },
        {
          en: 'Serving both HR decision-makers seeking tailored corporate tracks and professionals looking to register for scheduled public sessions, the site required crystal-clear bilingual parity across English (LTR) and Arabic (RTL) alongside a frictionless workshop booking experience.',
          ar: 'إعادة تصميم ثنائية اللغة لشركة تدريب، مع تقويم ورش عمل قابل للحجز.',
        },
      ],
      research: [
        {
          en: "Working as Lead UX/UI & Product Designer, I audited the legacy site's content architecture and mapped the two distinct visitor intents—custom B2B enterprise inquiries versus direct individual workshop bookings.",
          ar: 'بصفتي مصممة UX/UI رئيسية (عمل حر)، ركّزت مرحلة الاستكشاف على هيكلة رحلات المستخدم ووضوح المحتوى ومتطلبات مجال التدريب المؤسسي.',
        },
        {
          en: 'Content analysis revealed that dense program descriptions and static PDF schedules forced visitors into manual email back-and-forth just to check upcoming dates, language availability, or seat openings.',
          ar: '',
        },
      ],
      approach: [
        {
          en: 'I restructured the information architecture around two clear, scannable entry paths—separating multi-module corporate training tracks from an interactive, date-driven workshops calendar.',
          ar: 'التفاصيل السردية الكاملة لمشروع Skills Bank قيد الإعداد من وثائق المشروع. اعتمدت كل خطوة تصميمية على وضوح الهيكل قبل التفاصيل البصرية.',
        },
        {
          en: 'Defining shared bilingual layout tokens, mirrored RTL navigation rules, and unified session status indicators early ensured both English and Arabic experiences maintained identical hierarchy and visual calm.',
          ar: '',
        },
      ],
      solution: [
        {
          en: 'The redesigned platform delivers a clean bilingual experience featuring scannable program syllabi, an interactive bookable workshops calendar with clear date, duration, and language metadata, and streamlined B2B consultation triggers.',
          ar: 'تم تسليم معمارية الواجهات الكاملة التي تغطي التدفقات الأساسية لمشروع Skills Bank (B2B).',
        },
        {
          en: 'Complete responsive specifications, reusable UI tokens, and bilingual component guidelines supported engineering through to live production release.',
          ar: '',
        },
      ],
      outcome: [
        {
          en: 'Skills Bank launched on schedule within the one-month engagement and is live in production as a unified bilingual corporate training platform.',
          ar: 'الحالة الحالية: حي ومُطلق.',
        },
      ],
      reflection: [
        {
          en: 'Separating custom B2B training tracks from date-based public workshops eliminated navigation clutter and kept primary booking actions visible above the fold.',
          ar: 'ساعدت البنية الواضحة وقرارات النظام القابلة لإعادة الاستخدام على اتساق مشروع Skills Bank عبر الشاشات والتسليم.',
        },
        {
          en: 'The key design trade-off was keeping the interactive workshops calendar compact and scannable on mobile screens without hiding essential session metadata like language and duration. Looking ahead, the clearest next step is validating multi-seat team reservations for corporate HR coordinators and automated calendar-invite (.ics) downloads upon booking.',
          ar: '',
        },
      ],
    },
    hasPerformanceMetrics: false,
    hideOutcomeNotice: true,
    outcomeCallout: {
      title: {
        en: 'Shipped live in production as a bilingual B2B training portal',
        ar: 'لا توجد مؤشرات أداء منشورة',
      },
      body: {
        en: 'Delivered end-to-end within a one-month timeline—uniting structured corporate training tracks, an interactive bookable workshops calendar, and full English/Arabic RTL layout parity.',
        ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
      },
      footer: {
        en: 'Status: Live in production · Delivered in 1 month',
        ar: 'الحالة: حي ومُطلق',
      },
      placement: 'afterAll',
    },
    outcomeNotice: {
      en: 'No performance metrics reported. Only verified project metadata and status are presented.',
      ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
    },
    imageCaptions: {
      hero: { en: 'Hero frame · Skills Bank (Training)', ar: 'لقطة رئيسية · Skills Bank (التدريب المؤسسي)' },
      problemOrBefore: { en: 'Problem framing · Skills Bank scope and user structure', ar: 'تأطير المشكلة · نطاق Skills Bank وبنية المستخدمين' },
      decision1: { en: 'Decision 01 · Primary workflow architecture', ar: 'القرار ٠١ · معمارية التدفق الأساسي' },
      decision2: { en: 'Decision 02 · Information hierarchy and navigation', ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل' },
      decision3: { en: 'Decision 03 · Component consistency across states', ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات' },
      flow: { en: 'User flow · Core Skills Bank journeys', ar: 'تدفق المستخدم · الرحلات الأساسية في Skills Bank' },
      designSystem: { en: 'Design system · Reusable tokens and UI primitives', ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام' },
      finalScreens: [
        { en: 'Final screen 01 · Skills Bank primary view', ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ Skills Bank' },
        { en: 'Final screen 02 · Skills Bank detail workflow', ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في Skills Bank' },
        { en: 'Final screen 03 · Skills Bank responsive state', ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ Skills Bank' },
      ],
    },
  },
  glimsy: {
    leadOverride: {
      en: 'An Arabic-first B2C social mobile app uniting real-time home feeds, ephemeral stories, interest-based communities, direct chat, and voice/video calls—designed end-to-end and shipped live across iOS, Android, and Huawei.',
      ar: 'تطبيق اجتماعي عربي أولاً، فيه خلاصة وقصص ومجتمعات ومحادثات ومكالمات.',
    },
    callouts: {
      pattern: {
        en: 'B2C workflow tailored for social.',
        ar: 'تدفق عمل B2C مصمّم خصيصاً لمجال تطبيق اجتماعي.',
      },
      structure: {
        en: 'Designed at ProCrew (2026) with clear role and information hierarchy.',
        ar: 'صُمّم في ProCrew (2026) بهيكل واضح للمعلومات والأدوار.',
      },
      system: {
        en: 'Role: UX/UI Product Designer. Status: Live on App Store, Google Play and AppGallery.',
        ar: 'الدور: مصممة منتجات UX/UI. الحالة: حي على App Store وGoogle Play وAppGallery.',
      },
    },
    theIdea: {
      en: 'An Arabic-first social app with feed, stories, communities, chat and calls.',
      ar: 'تطبيق اجتماعي عربي أولاً، فيه خلاصة وقصص ومجتمعات ومحادثات ومكالمات.',
    },
    sections: {
      context: [
        {
          en: 'Glimsy is an Arabic-first B2C social networking application designed at ProCrew for client Amani over a fast-paced 3-week sprint in 2025.',
          ar: 'Glimsy هو مشروع في مجال تطبيق اجتماعي (B2C) لصالح Amami، صُمّم خلال عملي مع ProCrew في 2026 خلال مدة 3 weeks.',
        },
        {
          en: 'Built for mobile-native social interaction, the product needed to unite five distinct communication modes—public feeds, 24-hour stories, topic communities, direct messaging, and real-time voice/video calls—inside a cohesive right-to-left (RTL) experience.',
          ar: 'تطبيق اجتماعي عربي أولاً، فيه خلاصة وقصص ومجتمعات ومحادثات ومكالمات.',
        },
      ],
      research: [
        {
          en: 'As the Senior UX/UI & Product Designer, I audited leading social and messaging apps alongside Arabic RTL usability patterns to see how users switch between passive content browsing and active real-time conversations.',
          ar: 'بصفتي مصممة منتجات UX/UI، ركّزت مرحلة الاستكشاف على هيكلة رحلات المستخدم ووضوح المحتوى ومتطلبات مجال تطبيق اجتماعي.',
        },
        {
          en: 'Mapping daily social habits revealed that cramming feeds, communities, and calls into separate menus caused navigation fatigue—users needed one-thumb switching between public discovery and private chat without losing their active thread.',
          ar: '',
        },
      ],
      approach: [
        {
          en: 'I structured the core navigation around a streamlined Arabic-first bottom tab bar paired with a scannable top stories strip, keeping content consumption and instant creation triggers within natural thumb reach.',
          ar: 'التفاصيل السردية الكاملة لمشروع Glimsy قيد الإعداد من وثائق المشروع. اعتمدت كل خطوة تصميمية على وضوح الهيكل قبل التفاصيل البصرية.',
        },
        {
          en: 'Establishing reusable design tokens, unified avatar status rings, and consistent reaction/call states early allowed all five social modules to scale harmoniously within the tight 3-week delivery window.',
          ar: '',
        },
      ],
      solution: [
        {
          en: 'The final mobile experience delivers a vibrant, high-contrast Arabic RTL interface covering home feed discovery, interactive stories, community discussions, rich direct messaging, and seamless in-app voice and video calling.',
          ar: 'تم تسليم معمارية الواجهات الكاملة التي تغطي التدفقات الأساسية لمشروع Glimsy (B2C).',
        },
        {
          en: 'Complete component libraries, interaction state specifications, and developer handoff documentation supported engineering through to multi-platform store release.',
          ar: '',
        },
      ],
      outcome: [
        {
          en: 'Glimsy shipped on schedule following the 3-week design sprint and is live in production across the Apple App Store, Google Play, and Huawei AppGallery.',
          ar: 'الحالة الحالية: حي على App Store وGoogle Play وAppGallery.',
        },
      ],
      reflection: [
        {
          en: 'Defining reusable primitives—such as story status rings, reaction pills, and live call indicators—before scaling individual screens kept the five social pillars visually cohesive under a tight timeline.',
          ar: 'ساعدت البنية الواضحة وقرارات النظام القابلة لإعادة الاستخدام على اتساق مشروع Glimsy عبر الشاشات والتسليم.',
        },
        {
          en: 'The key product trade-off was keeping the primary feed uncluttered while still surfacing live community activity and instant call triggers. Looking ahead, the clearest next step is validating creator monetization tools and audio-room moderation controls for growing communities.',
          ar: '',
        },
      ],
    },
    hasPerformanceMetrics: false,
    hideOutcomeNotice: true,
    outcomeCallout: {
      title: {
        en: 'Shipped live across App Store, Google Play & AppGallery',
        ar: 'لا توجد مؤشرات أداء منشورة',
      },
      body: {
        en: 'Delivered end-to-end within a focused 3-week sprint—uniting feed, stories, communities, direct chat, and voice/video calling into a unified Arabic-first design system.',
        ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
      },
      footer: {
        en: 'Status: Live on App Store, Google Play & AppGallery · Delivered in 3 weeks',
        ar: 'الحالة: حي على App Store وGoogle Play وAppGallery',
      },
      placement: 'afterAll',
    },
    outcomeNotice: {
      en: 'No performance metrics reported. Only verified project metadata and status are presented.',
      ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
    },
    imageCaptions: {
      hero: { en: 'Hero frame · Glimsy (Social)', ar: 'لقطة رئيسية · Glimsy (تطبيق اجتماعي)' },
      problemOrBefore: { en: 'Problem framing · Glimsy scope and user structure', ar: 'تأطير المشكلة · نطاق Glimsy وبنية المستخدمين' },
      decision1: { en: 'Decision 01 · Primary workflow architecture', ar: 'القرار ٠١ · معمارية التدفق الأساسي' },
      decision2: { en: 'Decision 02 · Information hierarchy and navigation', ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل' },
      decision3: { en: 'Decision 03 · Component consistency across states', ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات' },
      flow: { en: 'User flow · Core Glimsy journeys', ar: 'تدفق المستخدم · الرحلات الأساسية في Glimsy' },
      designSystem: { en: 'Design system · Reusable tokens and UI primitives', ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام' },
      finalScreens: [
        { en: 'Final screen 01 · Glimsy primary view', ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ Glimsy' },
        { en: 'Final screen 02 · Glimsy detail workflow', ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في Glimsy' },
        { en: 'Final screen 03 · Glimsy responsive state', ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ Glimsy' },
      ],
    },
  },
  vocacy: {
    leadOverride: {
      en: 'A corporate web platform for a B2B talent and organizational-development company—uniting clear enterprise program discovery, structured demo requests, and a scalable component design system shipped live in production.',
      ar: 'موقع لشركة تطوير مواهب وتطوير مؤسسي، مبني على نظام تصميم.',
    },
    callouts: {
      pattern: {
        en: 'B2B workflow tailored for corporate l&d.',
        ar: 'تدفق عمل B2B مصمّم خصيصاً لمجال تطوير المواهب والتعلّم المؤسسي.',
      },
      structure: {
        en: 'Designed at Blue Holding (2023) with clear role and information hierarchy.',
        ar: 'صُمّم في Blue Holding (2023) بهيكل واضح للمعلومات والأدوار.',
      },
      system: {
        en: 'Role: UI Designer, in a team. Status: Live.',
        ar: 'الدور: مصممة واجهات UI ضمن فريق. الحالة: حي ومُطلق.',
      },
    },
    theIdea: {
      en: 'A corporate website for a talent and organisational-development company, built on a design system.',
      ar: 'موقع لشركة تطوير مواهب وتطوير مؤسسي، مبني على نظام تصميم.',
    },
    sections: {
      context: [
        {
          en: 'Vocacy is a B2B corporate talent and organizational-development web platform designed during my role at Blue Holding in 2023.',
          ar: 'Vocacy هو مشروع في مجال تطوير المواهب والتعلّم المؤسسي (B2B) لصالح Vocacy، صُمّم خلال عملي مع Blue Holding في 2023.',
        },
        {
          en: 'Positioned for enterprise HR leaders and corporate learning teams, the platform needed to translate complex organizational consulting services into clear, high-trust digital journeys backed by a reusable UI design system.',
          ar: 'موقع لشركة تطوير مواهب وتطوير مؤسسي، مبني على نظام تصميم.',
        },
      ],
      research: [
        {
          en: 'Collaborating closely within a cross-functional product team, I focused on auditing enterprise L&D portals and structuring the information architecture around two primary audience intents—Enterprise HR Directors evaluating organizational solutions and Corporate Teams exploring learning programs.',
          ar: 'بصفتي مصممة واجهات UI ضمن فريق، ركّزت مرحلة الاستكشاف على هيكلة رحلات المستخدم ووضوح المحتوى ومتطلبات مجال تطوير المواهب والتعلّم المؤسسي.',
        },
        {
          en: 'Mapping visitor entry points revealed that dense consulting copy without clear program categorization slowed enterprise evaluation and buried primary demo-booking triggers.',
          ar: '',
        },
      ],
      approach: [
        {
          en: 'I structured the page hierarchy around scannable capability pillars, clear audience segmentation, and a unified B2B discovery and demo-request funnel that keeps next steps visible across every service view.',
          ar: 'التفاصيل السردية الكاملة لمشروع Vocacy قيد الإعداد من وثائق المشروع. اعتمدت كل خطوة تصميمية على وضوح الهيكل قبل التفاصيل البصرية.',
        },
        {
          en: 'Establishing Design System v1.0 early—with standardized color tokens, modular typography scales, and responsive grid primitives—allowed the team to design and iterate across desktop, tablet, and mobile breakpoints with zero visual drift.',
          ar: '',
        },
      ],
      solution: [
        {
          en: "The final responsive web platform presents Vocacy's talent development offerings through clean editorial hierarchy, interactive program breakdowns, and streamlined enterprise consultation flows.",
          ar: 'تم تسليم معمارية الواجهات الكاملة التي تغطي التدفقات الأساسية لمشروع Vocacy (B2B).',
        },
        {
          en: 'Complete UI component libraries, responsive breakpoint rules, and developer handoff specifications supported engineering through to live production release.',
          ar: '',
        },
      ],
      outcome: [
        {
          en: 'Vocacy launched into production as a cohesive, responsive corporate platform powered by a reusable component design system.',
          ar: 'الحالة الحالية: حي ومُطلق.',
        },
      ],
      reflection: [
        {
          en: 'Building a shared component foundation before scaling individual service pages kept visual hierarchy consistent across team contributors and accelerated developer handoff.',
          ar: 'ساعدت البنية الواضحة وقرارات النظام القابلة لإعادة الاستخدام على اتساق مشروع Vocacy عبر الشاشات والتسليم.',
        },
        {
          en: 'The key design trade-off was balancing authoritative enterprise depth for HR decision-makers with fast, scannable program cards on mobile viewports. Looking ahead, the clearest next iteration is testing interactive ROI/training-needs calculators to qualify enterprise leads earlier in the funnel.',
          ar: '',
        },
      ],
    },
    hasPerformanceMetrics: false,
    hideOutcomeNotice: true,
    outcomeCallout: {
      title: {
        en: 'Shipped live in production with Design System v1.0',
        ar: 'لا توجد مؤشرات أداء منشورة',
      },
      body: {
        en: 'Delivered a responsive corporate web experience and reusable UI component system in collaboration with the product team—unifying enterprise program discovery and B2B demo conversion flows.',
        ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
      },
      footer: {
        en: 'Status: Live in production · Built on Design System v1.0',
        ar: 'الحالة: حي ومُطلق',
      },
      placement: 'afterAll',
    },
    outcomeNotice: {
      en: 'No performance metrics reported. Only verified project metadata and status are presented.',
      ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
    },
    imageCaptions: {
      hero: { en: 'Hero frame · Vocacy (Corporate L&D)', ar: 'لقطة رئيسية · Vocacy (تطوير المواهب والتعلّم المؤسسي)' },
      problemOrBefore: { en: 'Problem framing · Vocacy scope and user structure', ar: 'تأطير المشكلة · نطاق Vocacy وبنية المستخدمين' },
      decision1: { en: 'Decision 01 · Primary workflow architecture', ar: 'القرار ٠١ · معمارية التدفق الأساسي' },
      decision2: { en: 'Decision 02 · Information hierarchy and navigation', ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل' },
      decision3: { en: 'Decision 03 · Component consistency across states', ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات' },
      flow: { en: 'User flow · Core Vocacy journeys', ar: 'تدفق المستخدم · الرحلات الأساسية في Vocacy' },
      designSystem: { en: 'Design system · Reusable tokens and UI primitives', ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام' },
      finalScreens: [
        { en: 'Final screen 01 · Vocacy primary view', ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ Vocacy' },
        { en: 'Final screen 02 · Vocacy detail workflow', ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في Vocacy' },
        { en: 'Final screen 03 · Vocacy responsive state', ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ Vocacy' },
      ],
    },
  },
  peip: {
    leadOverride: {
      en: 'A B2B healthcare SaaS feedback platform that automates post-visit patient surveys via AI voice calls and SMS—uniting real-time sentiment analytics across three role-scoped workspaces for clinic staff, quality managers, and system admins.',
      ar: 'منصة صحية تجمع آراء المرضى عبر مكالمات الذكاء الاصطناعي والرسائل، بثلاثة أدوار للمستخدمين.',
    },
    callouts: {
      pattern: {
        en: 'B2B · SaaS workflow tailored for healthcare.',
        ar: 'تدفق عمل B2B · SaaS مصمّم خصيصاً لمجال الرعاية الصحية.',
      },
      structure: {
        en: 'Designed at United Diamond Technology (2026) with clear role and information hierarchy.',
        ar: 'صُمّم في United Diamond Technology (2026) بهيكل واضح للمعلومات والأدوار.',
      },
      system: {
        en: 'Role: UX/UI Product Designer. Status: Design handed over to developers; I also made a working build with Lovable and Codex.',
        ar: 'الدور: مصممة منتجات UX/UI. الحالة: تم تسليم التصميم للمطوّرين؛ وأنشأت أيضاً نسخة عاملة عبر Lovable وCodex.',
      },
    },
    theIdea: {
      en: 'A healthcare feedback platform that collects patient feedback by AI call and SMS, with three user roles.',
      ar: 'منصة صحية تجمع آراء المرضى عبر مكالمات الذكاء الاصطناعي والرسائل، بثلاثة أدوار للمستخدمين.',
    },
    sections: {
      context: [
        {
          en: 'PEIP is a B2B healthcare SaaS feedback platform designed during my role at United Diamond Technology (UDT) over a focused 1.5-month engagement in 2026.',
          ar: 'PEIP هو مشروع في مجال الرعاية الصحية (B2B · SaaS) لصالح عميل في القطاع الصحي (الاسم غير مُعلن)، صُمّم خلال عملي مع United Diamond Technology في 2026 خلال مدة 1.5 months.',
        },
        {
          en: 'Healthcare organizations needed a faster, higher-response alternative to manual paper forms—capturing patient feedback automatically through AI voice calls and SMS while routing insights to three distinct operational roles without overwhelming clinical staff.',
          ar: 'منصة صحية تجمع آراء المرضى عبر مكالمات الذكاء الاصطناعي والرسائل، بثلاثة أدوار للمستخدمين.',
        },
      ],
      research: [
        {
          en: 'As the Senior UX/UI & Product Designer, I mapped post-visit patient touchpoints alongside internal hospital quality-assurance workflows to understand how feedback gets collected, triaged, and resolved.',
          ar: 'بصفتي مصممة منتجات UX/UI، ركّزت مرحلة الاستكشاف على هيكلة رحلات المستخدم ووضوح المحتوى ومتطلبات مجال الرعاية الصحية.',
        },
        {
          en: 'Workflow discovery showed that clinical staff needed immediate visibility into urgent negative sentiment, quality managers required aggregated cross-department trends, and system admins needed granular control over AI call scripts and SMS triggers.',
          ar: '',
        },
      ],
      approach: [
        {
          en: 'I architected the platform around three role-scoped workspaces—tailoring navigation, dashboard KPIs, and permissions for Clinic Staff, Quality Managers, and System Admins while keeping a unified patient feedback timeline.',
          ar: 'التفاصيل السردية الكاملة لمشروع PEIP قيد الإعداد من وثائق المشروع. اعتمدت كل خطوة تصميمية على وضوح الهيكل قبل التفاصيل البصرية.',
        },
        {
          en: 'Standardizing channel badges and status tokens early allowed AI call transcripts, audio summaries, and two-way SMS threads to live side-by-side with clear clinical hierarchy.',
          ar: '',
        },
      ],
      solution: [
        {
          en: 'The final SaaS platform delivers role-tailored clinical dashboards, automated AI call and SMS campaign builders, searchable call transcripts with sentiment scoring, and mobile-responsive patient survey flows.',
          ar: 'تم تسليم معمارية الواجهات الكاملة التي تغطي التدفقات الأساسية لمشروع PEIP (B2B · SaaS).',
        },
        {
          en: 'Complete UI component specifications, semantic healthcare color tokens, and an interactive working prototype build supported engineering handoff.',
          ar: '',
        },
      ],
      outcome: [
        {
          en: 'Complete product specifications, a reusable healthcare design system, and a functional interactive build were delivered on schedule within the 1.5-month timeline.',
          ar: 'الحالة الحالية: تم تسليم التصميم للمطوّرين؛ وأنشأت أيضاً نسخة عاملة عبر Lovable وCodex.',
        },
      ],
      reflection: [
        {
          en: 'Designing separate role views on top of a single feedback data model kept clinical workflows focused for frontline staff while preserving full analytical depth for quality leadership.',
          ar: 'ساعدت البنية الواضحة وقرارات النظام القابلة لإعادة الاستخدام على اتساق مشروع PEIP عبر الشاشات والتسليم.',
        },
        {
          en: 'The key design trade-off was surfacing dense AI voice transcripts and sentiment indicators without cluttering daily follow-up queues. Looking ahead, the clearest next iteration is validating automated escalation rules that route critical patient complaints directly to department heads in real time.',
          ar: '',
        },
      ],
    },
    hasPerformanceMetrics: false,
    hideOutcomeNotice: true,
    outcomeCallout: {
      title: {
        en: 'Handed off to engineering with a functional interactive build',
        ar: 'لا توجد مؤشرات أداء منشورة',
      },
      body: {
        en: 'Delivered end-to-end UX/UI specifications across three healthcare user roles alongside a working code-backed prototype—accelerating engineering alignment and validating AI call and SMS workflows.',
        ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
      },
      footer: {
        en: 'Status: Design handed over to developers · Accompanied by a working interactive build',
        ar: 'الحالة: تم تسليم التصميم للمطوّرين؛ وأنشأت أيضاً نسخة عاملة عبر Lovable وCodex',
      },
      placement: 'afterAll',
    },
    outcomeNotice: {
      en: 'No performance metrics reported. Only verified project metadata and status are presented.',
      ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
    },
    imageCaptions: {
      hero: { en: 'Hero frame · PEIP (Healthcare)', ar: 'لقطة رئيسية · PEIP (الرعاية الصحية)' },
      problemOrBefore: { en: 'Problem framing · PEIP scope and user structure', ar: 'تأطير المشكلة · نطاق PEIP وبنية المستخدمين' },
      decision1: { en: 'Decision 01 · Primary workflow architecture', ar: 'القرار ٠١ · معمارية التدفق الأساسي' },
      decision2: { en: 'Decision 02 · Information hierarchy and navigation', ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل' },
      decision3: { en: 'Decision 03 · Component consistency across states', ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات' },
      flow: { en: 'User flow · Core PEIP journeys', ar: 'تدفق المستخدم · الرحلات الأساسية في PEIP' },
      designSystem: { en: 'Design system · Reusable tokens and UI primitives', ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام' },
      finalScreens: [
        { en: 'Final screen 01 · PEIP primary view', ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ PEIP' },
        { en: 'Final screen 02 · PEIP detail workflow', ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في PEIP' },
        { en: 'Final screen 03 · PEIP responsive state', ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ PEIP' },
      ],
    },
  },
  qa3aa: {
    leadOverride: {
      en: 'A B2C & B2B event-hall marketplace uniting a customer venue-discovery and booking mobile app with dedicated web portals for venue owners, event service providers, and platform admins—designed end-to-end in under two months.',
      ar: 'سوق لقاعات المناسبات، بتطبيق للعملاء ولوحات تحكم للملّاك ومقدّمي الخدمات والمشرف.',
    },
    callouts: {
      pattern: {
        en: 'B2C & B2B workflow tailored for events marketplace.',
        ar: 'تدفق عمل B2C & B2B مصمّم خصيصاً لمجال سوق قاعات المناسبات.',
      },
      structure: {
        en: 'Designed at ProCrew (2025) with clear role and information hierarchy.',
        ar: 'صُمّم في ProCrew (2025) بهيكل واضح للمعلومات والأدوار.',
      },
      system: {
        en: 'Role: Senior UX/UI Designer, end-to-end. Status: Complete multi-role handoff & design system.',
        ar: 'الدور: مصممة UX/UI أولى، من البداية حتى التسليم. الحالة: غير مُطلق.',
      },
    },
    theIdea: {
      en: 'An event-hall marketplace with a customer app and dashboards for owners, providers and admin.',
      ar: 'سوق لقاعات المناسبات، بتطبيق للعملاء ولوحات تحكم للملّاك ومقدّمي الخدمات والمشرف.',
    },
    sections: {
      context: [
        {
          en: 'Qa3aa is a B2C & B2B event-hall and hospitality marketplace designed during my role at ProCrew for client Amani over a focused two-month engagement in 2025.',
          ar: 'Qa3aa هو مشروع في مجال سوق قاعات المناسبات (B2C & B2B) لصالح Amami، صُمّم خلال عملي مع ProCrew في 2025 خلال مدة Under 2 months.',
        },
        {
          en: 'Coordinating high-stakes event bookings required uniting four distinct user groups—event hosts searching for halls on mobile, venue owners managing availability calendars, third-party service providers offering add-on packages, and platform administrators overseeing verification and payouts.',
          ar: 'سوق لقاعات المناسبات، بتطبيق للعملاء ولوحات تحكم للملّاك ومقدّمي الخدمات والمشرف.',
        },
      ],
      research: [
        {
          en: 'As the Senior UX/UI & Product Designer, I mapped the end-to-end event booking lifecycle across all four roles to uncover where availability conflicts, package customization, and approval bottlenecks occurred.',
          ar: 'بصفتي مصممة UX/UI أولى، من البداية حتى التسليم، ركّزت مرحلة الاستكشاف على هيكلة رحلات المستخدم ووضوح المحتوى ومتطلبات مجال سوق قاعات المناسبات.',
        },
        {
          en: 'Workflow discovery revealed that booking an event venue is rarely a single-item checkout—hosts needed to filter by date, guest capacity, and bundled catering/decor add-ons simultaneously while venue owners needed real-time calendar lockouts to prevent double-bookings.',
          ar: '',
        },
      ],
      approach: [
        {
          en: 'I architected the ecosystem around a shared booking-and-availability state model—ensuring date selections, guest counts, and add-on service packages stayed synchronized between the customer mobile app and the three B2B web dashboards.',
          ar: 'التفاصيل السردية الكاملة لمشروع Qa3aa قيد الإعداد من وثائق المشروع. اعتمدت كل خطوة تصميمية على وضوح الهيكل قبل التفاصيل البصرية.',
        },
        {
          en: 'Defining a modular Arabic-first RTL design system early allowed venue cards, multi-tier pricing breakdowns, and booking status badges to scale consistently across mobile and desktop workspaces.',
          ar: '',
        },
      ],
      solution: [
        {
          en: 'The final ecosystem combines a streamlined customer mobile app for venue filtering, hall comparison, and bundled service booking with role-tailored web portals for venue owners, service providers, and platform admins.',
          ar: 'تم تسليم معمارية الواجهات الكاملة التي تغطي التدفقات الأساسية لمشروع Qa3aa (B2C & B2B).',
        },
        {
          en: 'Complete responsive prototypes, reusable Arabic/English component libraries, and developer handoff specifications supported engineering execution across all four interfaces.',
          ar: '',
        },
      ],
      outcome: [
        {
          en: 'Complete multi-role UX/UI specifications, interactive prototypes, and a unified design system covering all four marketplace portals were delivered on schedule within two months.',
          ar: 'الحالة الحالية: غير مُطلق.',
        },
      ],
      reflection: [
        {
          en: 'Designing the four actor workspaces around one shared booking lifecycle prevented status mismatches between what event hosts reserve on mobile and what venue owners confirm on web.',
          ar: 'ساعدت البنية الواضحة وقرارات النظام القابلة لإعادة الاستخدام على اتساق مشروع Qa3aa عبر الشاشات والتسليم.',
        },
        {
          en: 'The primary design trade-off was keeping bundled service add-ons intuitive on compact mobile screens while giving venue owners granular calendar and pricing control. Looking ahead, the clearest next iteration is validating split-payment deposit milestones and automated post-event vendor reviews.',
          ar: '',
        },
      ],
    },
    hasPerformanceMetrics: false,
    hideOutcomeNotice: true,
    outcomeCallout: {
      title: {
        en: 'Complete 4-role marketplace architecture & design system delivered',
        ar: 'لا توجد مؤشرات أداء منشورة',
      },
      body: {
        en: 'Delivered end-to-end product specifications uniting the customer booking mobile app with dedicated web portals for venue owners, service providers, and admins—ready for engineering implementation with unified booking states.',
        ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
      },
      footer: {
        en: 'Status: Completed & handed off to engineering · Delivered in under 2 months',
        ar: 'الحالة: غير مُطلق',
      },
      placement: 'afterAll',
    },
    outcomeNotice: {
      en: 'No performance metrics reported. Only verified project metadata and status are presented.',
      ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
    },
    imageCaptions: {
      hero: { en: 'Hero frame · Qa3aa (Events marketplace)', ar: 'لقطة رئيسية · Qa3aa (سوق قاعات المناسبات)' },
      problemOrBefore: { en: 'Problem framing · Qa3aa scope and user structure', ar: 'تأطير المشكلة · نطاق Qa3aa وبنية المستخدمين' },
      decision1: { en: 'Decision 01 · Primary workflow architecture', ar: 'القرار ٠١ · معمارية التدفق الأساسي' },
      decision2: { en: 'Decision 02 · Information hierarchy and navigation', ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل' },
      decision3: { en: 'Decision 03 · Component consistency across states', ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات' },
      flow: { en: 'User flow · Core Qa3aa journeys', ar: 'تدفق المستخدم · الرحلات الأساسية في Qa3aa' },
      designSystem: { en: 'Design system · Reusable tokens and UI primitives', ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام' },
      finalScreens: [
        { en: 'Final screen 01 · Qa3aa primary view', ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ Qa3aa' },
        { en: 'Final screen 02 · Qa3aa detail workflow', ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في Qa3aa' },
        { en: 'Final screen 03 · Qa3aa responsive state', ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ Qa3aa' },
      ],
    },
  },
  petarea: {
    leadOverride: {
      en: 'A centralized B2B operations admin panel for a pet-care and e-commerce ecosystem—uniting product inventory, retail order fulfillment, service appointment scheduling, and a reusable table-and-token design system.',
      ar: 'لوحة إدارة لتطبيق رعاية الحيوانات الأليفة والتجارة الإلكترونية، بجداول بيانات وسير عمل ومكوّنات قابلة لإعادة الاستخدام.',
    },
    callouts: {
      pattern: {
        en: 'B2B · Admin workflow tailored for pet care and e-commerce.',
        ar: 'تدفق عمل B2B · Admin مصمّم خصيصاً لمجال رعاية الحيوانات الأليفة والتجارة الإلكترونية.',
      },
      structure: {
        en: 'Designed at United Diamond Technology (2024) with clear role and information hierarchy.',
        ar: 'صُمّم في United Diamond Technology (2024) بهيكل واضح للمعلومات والأدوار.',
      },
      system: {
        en: 'Role: UI/UX Designer. Status: Internal admin system delivered to engineering.',
        ar: 'الدور: مصممة UI/UX. الحالة: تم تسليم التصميم؛ لا يوجد رابط عام.',
      },
    },
    theIdea: {
      en: 'An admin panel for a pet-care and e-commerce app, with data tables, workflows and reusable components.',
      ar: 'لوحة إدارة لتطبيق رعاية الحيوانات الأليفة والتجارة الإلكترونية، بجداول بيانات وسير عمل ومكوّنات قابلة لإعادة الاستخدام.',
    },
    sections: {
      context: [
        {
          en: 'Petarea is a B2B admin operations platform for a pet-care and e-commerce product designed during my role at United Diamond Technology (UDT) in 2024.',
          ar: 'Petarea هو مشروع في مجال رعاية الحيوانات الأليفة والتجارة الإلكترونية (B2B · Admin) لصالح Petarea، صُمّم خلال عملي مع United Diamond Technology في 2024.',
        },
        {
          en: 'Operations teams needed a single control center to manage two distinct business lines—physical pet-supply e-commerce orders alongside time-sensitive grooming, veterinary, and pet-care service bookings—without switching between disconnected tools.',
          ar: 'لوحة إدارة لتطبيق رعاية الحيوانات الأليفة والتجارة الإلكترونية، بجداول بيانات وسير عمل ومكوّنات قابلة لإعادة الاستخدام.',
        },
      ],
      research: [
        {
          en: 'As the Senior UX/UI & Product Designer, I audited operational workflows across e-commerce fulfillment and appointment-based service desks to identify where daily admin triage slowed down.',
          ar: 'بصفتي مصممة UI/UX، ركّزت مرحلة الاستكشاف على هيكلة رحلات المستخدم ووضوح المحتوى ومتطلبات مجال رعاية الحيوانات الأليفة والتجارة الإلكترونية.',
        },
        {
          en: 'Workflow mapping revealed that mixing retail inventory tables with time-slot service bookings created cognitive overload—admins needed clear domain separation in the sidebar paired with standardized status badges and bulk filtering across every queue.',
          ar: '',
        },
      ],
      approach: [
        {
          en: 'I structured the admin architecture around a role-mapped sidebar separating Analytics, E-Commerce Catalog & Orders, Pet-Care Service Bookings, and Users & Roles—keeping high-frequency actions anchored at the top of every view.',
          ar: 'التفاصيل السردية الكاملة لمشروع Petarea قيد الإعداد من وثائق المشروع. اعتمدت كل خطوة تصميمية على وضوح الهيكل قبل التفاصيل البصرية.',
        },
        {
          en: 'Defining reusable data-table primitives, semantic status tokens, and consistent drawer/modal patterns early allowed dense operational screens to remain scannable across light and dark themes.',
          ar: '',
        },
      ],
      solution: [
        {
          en: 'The final admin panel delivers executive KPI overviews, filterable product and order management tables, service provider scheduling queues, and customer-support resolution workflows.',
          ar: 'تم تسليم معمارية الواجهات الكاملة التي تغطي التدفقات الأساسية لمشروع Petarea (B2B · Admin).',
        },
        {
          en: 'Complete UI specifications, semantic color and status tokens, and responsive admin breakpoints supported engineering handoff.',
          ar: '',
        },
      ],
      outcome: [
        {
          en: 'Complete admin UX/UI specifications, interactive operational flows, and a reusable component design system were delivered on schedule to engineering.',
          ar: 'الحالة الحالية: تم تسليم التصميم؛ لا يوجد رابط عام.',
        },
      ],
      reflection: [
        {
          en: 'Standardizing data tables, filter bars, and status pills before scaling individual modules kept e-commerce and service-booking workflows visually unified for daily operations teams.',
          ar: 'ساعدت البنية الواضحة وقرارات النظام القابلة لإعادة الاستخدام على اتساق مشروع Petarea عبر الشاشات والتسليم.',
        },
        {
          en: 'The key design trade-off was displaying rich order and appointment metadata inside compact table rows without overwhelming operators with horizontal scrolling. Looking ahead, the clearest next iteration is validating keyboard-driven bulk actions and automated low-stock alerts for high-turnover pet supplies.',
          ar: '',
        },
      ],
    },
    hasPerformanceMetrics: false,
    hideOutcomeNotice: true,
    outcomeCallout: {
      title: {
        en: 'Complete admin operations system & UI library delivered',
        ar: 'لا توجد مؤشرات أداء منشورة',
      },
      body: {
        en: 'Delivered end-to-end B2B dashboard specifications uniting e-commerce inventory management and pet-care service scheduling—built on reusable data-table primitives and semantic status tokens.',
        ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
      },
      footer: {
        en: 'Status: Completed & handed off to engineering · Internal operations portal',
        ar: 'الحالة: تم تسليم التصميم؛ لا يوجد رابط عام',
      },
      placement: 'afterAll',
    },
    outcomeNotice: {
      en: 'No performance metrics reported. Only verified project metadata and status are presented.',
      ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
    },
    imageCaptions: {
      hero: { en: 'Hero frame · Petarea (Pet care and e-commerce)', ar: 'لقطة رئيسية · Petarea (رعاية الحيوانات الأليفة والتجارة الإلكترونية)' },
      problemOrBefore: { en: 'Problem framing · Petarea scope and user structure', ar: 'تأطير المشكلة · نطاق Petarea وبنية المستخدمين' },
      decision1: { en: 'Decision 01 · Primary workflow architecture', ar: 'القرار ٠١ · معمارية التدفق الأساسي' },
      decision2: { en: 'Decision 02 · Information hierarchy and navigation', ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل' },
      decision3: { en: 'Decision 03 · Component consistency across states', ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات' },
      flow: { en: 'User flow · Core Petarea journeys', ar: 'تدفق المستخدم · الرحلات الأساسية في Petarea' },
      designSystem: { en: 'Design system · Reusable tokens and UI primitives', ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام' },
      finalScreens: [
        { en: 'Final screen 01 · Petarea primary view', ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ Petarea' },
        { en: 'Final screen 02 · Petarea detail workflow', ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في Petarea' },
        { en: 'Final screen 03 · Petarea responsive state', ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ Petarea' },
      ],
    },
  },
  intelligencia: {
    leadOverride: {
      en: 'A corporate web platform for an enterprise IT and AI solutions provider—structuring 12+ specialized services into four clear capability pillars backed by a high-contrast monochrome design system and responsive layouts.',
      ar: 'موقع شركة حلول تقنية، بتخطيطات متجاوبة ونظام تصميم.',
    },
    callouts: {
      pattern: {
        en: 'B2B workflow tailored for it solutions.',
        ar: 'تدفق عمل B2B مصمّم خصيصاً لمجال حلول تقنية المعلومات.',
      },
      structure: {
        en: 'Designed at Blue Holding (2023) with clear role and information hierarchy.',
        ar: 'صُمّم في Blue Holding (2023) بهيكل واضح للمعلومات والأدوار.',
      },
      system: {
        en: 'Role: UI/UX Designer, UX team · Status: Implemented after engineering handoff',
        ar: 'الدور: مصممة UI/UX مبتدئة ضمن فريق UX. الحالة: تم التنفيذ بعد التسليم؛ لا يوجد رابط عام.',
      },
    },
    theIdea: {
      en: 'A corporate website for an IT solutions company, with responsive layouts and a design system.',
      ar: 'موقع شركة حلول تقنية، بتخطيطات متجاوبة ونظام تصميم.',
    },
    sections: {
      context: [
        {
          en: 'Intelligencia is a B2B enterprise IT and artificial intelligence solutions website designed during my role with Blue Holding in 2023.',
          ar: 'Intelligencia هو مشروع في مجال حلول تقنية المعلومات (B2B) لصالح Intelligencia، صُمّم خلال عملي مع Blue Holding في 2023.',
        },
        {
          en: 'Positioned for technical decision-makers and enterprise buyers, the platform needed to organize more than twelve specialized IT and AI offerings into an intuitive, high-trust digital experience across desktop and mobile viewports.',
          ar: 'موقع شركة حلول تقنية، بتخطيطات متجاوبة ونظام تصميم.',
        },
      ],
      research: [
        {
          en: 'Collaborating as a UI/UX Designer within the UX team, I focused on auditing enterprise technology portals and mapping how prospective clients evaluate complex AI, cloud, and software engineering services.',
          ar: 'بصفتي مصممة UI/UX مبتدئة ضمن فريق UX، ركّزت مرحلة الاستكشاف على هيكلة رحلات المستخدم ووضوح المحتوى ومتطلبات مجال حلول تقنية المعلومات.',
        },
        {
          en: 'Content discovery revealed that listing over a dozen technical services flatly created cognitive overload—decision-makers needed services grouped into four logical capability pillars with direct scoping paths from every service view.',
          ar: '',
        },
      ],
      approach: [
        {
          en: 'I structured the information architecture around four core capability pillars—guiding visitors smoothly from high-level technical positioning into detailed service breakdowns and enterprise consultation triggers.',
          ar: 'التفاصيل السردية الكاملة لمشروع Intelligencia قيد الإعداد من وثائق المشروع. اعتمدت كل خطوة تصميمية على وضوح الهيكل قبل التفاصيل البصرية.',
        },
        {
          en: 'Using deliberate dark-to-light section contrast and a monochrome design system with modular typography scales and grid tokens kept dense technical specifications scannable across desktop, tablet, and mobile breakpoints.',
          ar: '',
        },
      ],
      solution: [
        {
          en: "The final responsive corporate website presents Intelligencia's 12+ IT and AI services through bold editorial contrast, structured capability matrices, interactive discovery flows, and streamlined B2B contact triggers.",
          ar: 'تم تسليم معمارية الواجهات الكاملة التي تغطي التدفقات الأساسية لمشروع Intelligencia (B2B).',
        },
        {
          en: 'Complete design token documentation, responsive UI primitives, and developer handoff specifications supported engineering through implementation.',
          ar: '',
        },
      ],
      outcome: [
        {
          en: 'Complete responsive UI specifications, reusable design tokens, and developer handoff documentation were delivered and implemented by engineering.',
          ar: 'الحالة الحالية: تم التنفيذ بعد التسليم؛ لا يوجد رابط عام.',
        },
      ],
      reflection: [
        {
          en: 'Grouping 12+ specialized services into four clear capability pillars and establishing monochrome design tokens early kept visual hierarchy consistent across team contributors and screens.',
          ar: 'ساعدت البنية الواضحة وقرارات النظام القابلة لإعادة الاستخدام على اتساق مشروع Intelligencia عبر الشاشات والتسليم.',
        },
        {
          en: 'The key design trade-off was pairing a dramatic dark hero atmosphere with bright, high-readability white content blocks so long technical descriptions remained effortless to scan. Looking ahead, the clearest next iteration is testing interactive solution-scoping questionnaires to pre-qualify enterprise leads before consultation.',
          ar: '',
        },
      ],
    },
    hasPerformanceMetrics: false,
    hideOutcomeNotice: true,
    outcomeCallout: {
      title: {
        en: 'Implemented in production following engineering handoff',
        ar: 'لا توجد مؤشرات أداء منشورة',
      },
      body: {
        en: 'Delivered end-to-end responsive layouts, a structured taxonomy for 12+ IT and AI services, and a reusable monochrome design system—successfully built and implemented by the engineering team.',
        ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
      },
      footer: {
        en: 'Status: Implemented after engineering handoff · Responsive web & design system',
        ar: 'الحالة: تم التنفيذ بعد التسليم؛ لا يوجد رابط عام',
      },
      placement: 'afterAll',
    },
    outcomeNotice: {
      en: 'No performance metrics reported. Only verified project metadata and status are presented.',
      ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
    },
    imageCaptions: {
      hero: { en: 'Hero frame · Intelligencia (IT solutions)', ar: 'لقطة رئيسية · Intelligencia (حلول تقنية المعلومات)' },
      problemOrBefore: { en: 'Problem framing · Intelligencia scope and user structure', ar: 'تأطير المشكلة · نطاق Intelligencia وبنية المستخدمين' },
      decision1: { en: 'Decision 01 · Primary workflow architecture', ar: 'القرار ٠١ · معمارية التدفق الأساسي' },
      decision2: { en: 'Decision 02 · Information hierarchy and navigation', ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل' },
      decision3: { en: 'Decision 03 · Component consistency across states', ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات' },
      flow: { en: 'User flow · Core Intelligencia journeys', ar: 'تدفق المستخدم · الرحلات الأساسية في Intelligencia' },
      designSystem: { en: 'Design system · Reusable tokens and UI primitives', ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام' },
      finalScreens: [
        { en: 'Final screen 01 · Intelligencia primary view', ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ Intelligencia' },
        { en: 'Final screen 02 · Intelligencia detail workflow', ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في Intelligencia' },
        { en: 'Final screen 03 · Intelligencia responsive state', ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ Intelligencia' },
      ],
    },
  },
  jeddahderm: {
    leadOverride: {
      en: 'A medical conference web platform for JeddaDerm—uniting multi-track scientific agenda discovery, keynote speaker directories, and tiered attendee and exhibitor registration across three responsive screen sizes and a unified design system.',
      ar: 'موقع مؤتمر طبي، بنظام تصميم وثلاثة أحجام شاشات.',
    },
    callouts: {
      pattern: {
        en: 'B2B · Events workflow tailored for medical events.',
        ar: 'تدفق عمل B2B · Events مصمّم خصيصاً لمجال فعاليات ومؤتمرات طبية.',
      },
      structure: {
        en: 'Designed at Blue Holding (2023) with clear role and information hierarchy.',
        ar: 'صُمّم في Blue Holding (2023) بهيكل واضح للمعلومات والأدوار.',
      },
      system: {
        en: 'Role: UI Designer, UX team · Status: Complete responsive system delivered',
        ar: 'الدور: مصممة واجهات UI ضمن فريق. الحالة: لا يوجد رابط عام.',
      },
    },
    theIdea: {
      en: 'The website of a medical conference, with a design system and three screen sizes.',
      ar: 'موقع مؤتمر طبي، بنظام تصميم وثلاثة أحجام شاشات.',
    },
    sections: {
      context: [
        {
          en: 'Jeddah Dermatology & Cosmetics Conference (JeddaDerm) is an international medical events web platform designed during my role with Blue Holding in 2023.',
          ar: 'Jeddah Dermatology & Cosmetics Conference هو مشروع في مجال فعاليات ومؤتمرات طبية (B2B · Events) لصالح مؤتمر جدة للأمراض الجلدية والتجميل، صُمّم خلال عملي مع Blue Holding في 2023.',
        },
        {
          en: 'Serving three distinct conference audiences—dermatologists and aesthetic physicians seeking CME sessions, medical exhibitors and sponsors, and conference organizers—the platform needed to organize dense scientific schedules into a calm, high-trust digital gateway.',
          ar: 'موقع مؤتمر طبي، بنظام تصميم وثلاثة أحجام شاشات.',
        },
      ],
      research: [
        {
          en: 'Collaborating as a UI Designer within the UX team, I audited international medical congress portals and mapped how physicians, speakers, and commercial sponsors navigate multi-day conference programs.',
          ar: 'بصفتي مصممة واجهات UI ضمن فريق، ركّزت مرحلة الاستكشاف على هيكلة رحلات المستخدم ووضوح المحتوى ومتطلبات مجال فعاليات ومؤتمرات طبية.',
        },
        {
          en: 'Discovery showed that mixing clinical session schedules with sponsor inquiries caused early drop-off—attendees needed specialty-based agenda filtering and clear speaker credentials, while exhibitors needed a dedicated sponsorship registration track.',
          ar: '',
        },
      ],
      approach: [
        {
          en: 'I structured the navigation and page hierarchy around four clear pillars—Scientific Program & Agenda, Keynote Speakers, Exhibitors & Sponsors, and Tiered Registration—keeping primary pass-booking actions visible across every view.',
          ar: 'التفاصيل السردية الكاملة لمشروع Jeddah Dermatology & Cosmetics Conference قيد الإعداد من وثائق المشروع. اعتمدت كل خطوة تصميمية على وضوح الهيكل قبل التفاصيل البصرية.',
        },
        {
          en: 'Establishing a clinical teal-and-gold design system early—with reusable speaker cards, schedule time-slot rows, and interactive state tokens—ensured seamless visual consistency across desktop, tablet, and mobile breakpoints.',
          ar: '',
        },
      ],
      solution: [
        {
          en: 'The final responsive web platform delivers a scannable scientific agenda with specialty filters, structured keynote speaker profiles, dedicated exhibitor onboarding, and a streamlined multi-tier conference registration flow.',
          ar: 'تم تسليم معمارية الواجهات الكاملة التي تغطي التدفقات الأساسية لمشروع Jeddah Dermatology & Cosmetics Conference (B2B · Events).',
        },
        {
          en: 'Complete UI specifications, responsive layouts across three screen sizes, and reusable component libraries supported engineering handoff.',
          ar: '',
        },
      ],
      outcome: [
        {
          en: 'Complete responsive UI specifications across three screen sizes, interactive registration flows, and a reusable medical-event design system were delivered on schedule.',
          ar: 'الحالة الحالية: لا يوجد رابط عام.',
        },
      ],
      reflection: [
        {
          en: 'Separating physician registration from exhibitor sponsorship tracks and standardizing schedule components early kept dense medical conference content effortless to scan across devices.',
          ar: 'ساعدت البنية الواضحة وقرارات النظام القابلة لإعادة الاستخدام على اتساق مشروع Jeddah Dermatology & Cosmetics Conference عبر الشاشات والتسليم.',
        },
        {
          en: "The key design trade-off was displaying rich session times, hall locations, and speaker credentials inside compact schedule rows without crowding mobile screens. Looking ahead, the clearest next iteration is validating personalized 'My Agenda' bookmarking with calendar sync for registered physicians.",
          ar: '',
        },
      ],
    },
    hasPerformanceMetrics: false,
    hideOutcomeNotice: true,
    outcomeCallout: {
      title: {
        en: 'Complete multi-role conference portal & design system delivered',
        ar: 'لا توجد مؤشرات أداء منشورة',
      },
      body: {
        en: 'Delivered end-to-end responsive layouts across desktop, tablet, and mobile breakpoints—uniting scientific agenda discovery, speaker directories, and tiered attendee and exhibitor registration flows.',
        ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
      },
      footer: {
        en: 'Status: Completed & handed off to engineering · 3 responsive breakpoints & design system',
        ar: 'الحالة: لا يوجد رابط عام',
      },
      placement: 'afterAll',
    },
    outcomeNotice: {
      en: 'No performance metrics reported. Only verified project metadata and status are presented.',
      ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
    },
    imageCaptions: {
      hero: { en: 'Hero frame · Jeddah Dermatology & Cosmetics Conference (Medical events)', ar: 'لقطة رئيسية · Jeddah Dermatology & Cosmetics Conference (فعاليات ومؤتمرات طبية)' },
      problemOrBefore: { en: 'Problem framing · Jeddah Dermatology & Cosmetics Conference scope and user structure', ar: 'تأطير المشكلة · نطاق Jeddah Dermatology & Cosmetics Conference وبنية المستخدمين' },
      decision1: { en: 'Decision 01 · Primary workflow architecture', ar: 'القرار ٠١ · معمارية التدفق الأساسي' },
      decision2: { en: 'Decision 02 · Information hierarchy and navigation', ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل' },
      decision3: { en: 'Decision 03 · Component consistency across states', ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات' },
      flow: { en: 'User flow · Core Jeddah Dermatology & Cosmetics Conference journeys', ar: 'تدفق المستخدم · الرحلات الأساسية في Jeddah Dermatology & Cosmetics Conference' },
      designSystem: { en: 'Design system · Reusable tokens and UI primitives', ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام' },
      finalScreens: [
        { en: 'Final screen 01 · Jeddah Dermatology & Cosmetics Conference primary view', ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ Jeddah Dermatology & Cosmetics Conference' },
        { en: 'Final screen 02 · Jeddah Dermatology & Cosmetics Conference detail workflow', ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في Jeddah Dermatology & Cosmetics Conference' },
        { en: 'Final screen 03 · Jeddah Dermatology & Cosmetics Conference responsive state', ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ Jeddah Dermatology & Cosmetics Conference' },
      ],
    },
  },
  logistics: {
    leadOverride: {
      en: 'An end-to-end B2B cargo and fleet management ecosystem for Global Company—uniting a public logistics web portal, customer shipment dashboards, a driver mobile app, and a fleet admin control center designed over 4+ months.',
      ar: 'منصة لوجستية بصفحة تعريفية وتطبيق جوال ولوحات تحكم للمشرف والناقل والعميل.',
    },
    callouts: {
      pattern: {
        en: 'B2B workflow tailored for logistics.',
        ar: 'تدفق عمل B2B مصمّم خصيصاً لمجال اللوجستيات والشحن.',
      },
      structure: {
        en: 'Designed at United Diamond Technology (2024) with clear role and information hierarchy.',
        ar: 'صُمّم في United Diamond Technology (2024) بهيكل واضح للمعلومات والأدوار.',
      },
      system: {
        en: 'Role: Senior UX/UI & Product Designer · Status: Complete multi-platform handoff delivered',
        ar: 'الدور: مصممة UX/UI وحيدة. الحالة: تم التسليم للعميل؛ دون صلاحية وصول للمنتج النهائي.',
      },
    },
    theIdea: {
      en: 'A logistics platform with a landing page, a mobile app and dashboards for admin, transporter and customer.',
      ar: 'منصة لوجستية بصفحة تعريفية وتطبيق جوال ولوحات تحكم للمشرف والناقل والعميل.',
    },
    sections: {
      context: [
        {
          en: 'Global Logistics Platform is a B2B freight and supply-chain ecosystem designed for Global Company during my role at United Diamond Technology (UDT) over a 4+ month engagement in 2024.',
          ar: 'Global Logistics Platform هو مشروع في مجال اللوجستيات والشحن (B2B) لصالح شركة عالمية، صُمّم خلال عملي مع United Diamond Technology في 2024 خلال مدة 4+ months.',
        },
        {
          en: 'Coordinating cross-border and regional cargo movement required uniting four distinct operational experiences—a public service portal, customer shipment tracking dashboards, a field mobile app for transporters and drivers, and a centralized fleet admin dashboard.',
          ar: 'منصة لوجستية بصفحة تعريفية وتطبيق جوال ولوحات تحكم للمشرف والناقل والعميل.',
        },
      ],
      research: [
        {
          en: 'As the Senior UX/UI & Product Designer, I mapped the end-to-end cargo lifecycle—from shipment booking and carrier assignment to live GPS transit tracking and proof-of-delivery handoff.',
          ar: 'بصفتي مصممة UX/UI وحيدة، ركّزت مرحلة الاستكشاف على هيكلة رحلات المستخدم ووضوح المحتوى ومتطلبات مجال اللوجستيات والشحن.',
        },
        {
          en: 'Workflow analysis revealed that disconnected web portals and manual driver phone check-ins created shipment blind spots—customers needed real-time milestone visibility while dispatchers needed unified fleet and order controls.',
          ar: '',
        },
      ],
      approach: [
        {
          en: 'I architected the platform around a shared shipment-state model—ensuring dispatch actions on the admin dashboard, live route updates on the transporter mobile app, and status timelines on the customer portal stayed synchronized.',
          ar: 'التفاصيل السردية الكاملة لمشروع Global Logistics Platform قيد الإعداد من وثائق المشروع. اعتمدت كل خطوة تصميمية على وضوح الهيكل قبل التفاصيل البصرية.',
        },
        {
          en: 'Establishing a cross-platform design system early—with standardized color tokens, dense operational data tables, and high-contrast mobile driver controls—kept complex logistics workflows scannable across desktop and field environments.',
          ar: '',
        },
      ],
      solution: [
        {
          en: 'The final ecosystem delivers a corporate logistics landing portal, self-service customer shipment booking and tracking dashboards, a task-focused mobile app for drivers and transporters, and a comprehensive fleet admin command center.',
          ar: 'تم تسليم معمارية الواجهات الكاملة التي تغطي التدفقات الأساسية لمشروع Global Logistics Platform (B2B).',
        },
        {
          en: 'Complete cross-platform UI specifications, reusable component libraries, and developer handoff documentation were delivered across the 4+ month engagement.',
          ar: '',
        },
      ],
      outcome: [
        {
          en: 'Complete multi-platform UX/UI specifications, interactive flows, and a cross-platform design system covering web portals, admin dashboards, and the driver mobile app were delivered on schedule after 4+ months.',
          ar: 'الحالة الحالية: تم التسليم للعميل؛ دون صلاحية وصول للمنتج النهائي.',
        },
      ],
      reflection: [
        {
          en: 'Designing the customer portal, driver mobile app, and admin dashboard around one shared shipment lifecycle prevented status mismatches between dispatchers and field transporters.',
          ar: 'ساعدت البنية الواضحة وقرارات النظام القابلة لإعادة الاستخدام على اتساق مشروع Global Logistics Platform عبر الشاشات والتسليم.',
        },
        {
          en: 'The key design trade-off was keeping the mobile driver interface focused on single-tap trip milestones for on-the-road usability while supporting rich multi-column shipment analytics on desktop admin views. Looking ahead, the clearest next iteration is validating automated delay-alert notifications and digital signature/photo proof-of-delivery flows.',
          ar: '',
        },
      ],
    },
    hasPerformanceMetrics: false,
    hideOutcomeNotice: true,
    outcomeCallout: {
      title: {
        en: 'Complete 4-surface logistics ecosystem & design system delivered',
        ar: 'لا توجد مؤشرات أداء منشورة',
      },
      body: {
        en: 'Delivered end-to-end product specifications uniting the public web portal, customer shipment dashboard, transporter mobile app, and fleet admin center—backed by reusable cross-platform UI primitives.',
        ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
      },
      footer: {
        en: 'Status: Completed & handed off to client engineering · 4+ month engagement',
        ar: 'الحالة: تم التسليم للعميل؛ دون صلاحية وصول للمنتج النهائي',
      },
      placement: 'afterAll',
    },
    outcomeNotice: {
      en: 'No performance metrics reported. Only verified project metadata and status are presented.',
      ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
    },
    imageCaptions: {
      hero: { en: 'Hero frame · Global Logistics Platform (Logistics)', ar: 'لقطة رئيسية · Global Logistics Platform (اللوجستيات والشحن)' },
      problemOrBefore: { en: 'Problem framing · Global Logistics Platform scope and user structure', ar: 'تأطير المشكلة · نطاق Global Logistics Platform وبنية المستخدمين' },
      decision1: { en: 'Decision 01 · Primary workflow architecture', ar: 'القرار ٠١ · معمارية التدفق الأساسي' },
      decision2: { en: 'Decision 02 · Information hierarchy and navigation', ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل' },
      decision3: { en: 'Decision 03 · Component consistency across states', ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات' },
      flow: { en: 'User flow · Core Global Logistics Platform journeys', ar: 'تدفق المستخدم · الرحلات الأساسية في Global Logistics Platform' },
      designSystem: { en: 'Design system · Reusable tokens and UI primitives', ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام' },
      finalScreens: [
        { en: 'Final screen 01 · Global Logistics Platform primary view', ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ Global Logistics Platform' },
        { en: 'Final screen 02 · Global Logistics Platform detail workflow', ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في Global Logistics Platform' },
        { en: 'Final screen 03 · Global Logistics Platform responsive state', ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ Global Logistics Platform' },
      ],
    },
  },
  'banque-misr': {
    leadOverride: {
      en: 'An independent B2C mobile banking UX case study focused on redesigning domestic and recurring money transfers—simplifying beneficiary selection, transfer confirmation, and OTP security into a guided 3-step Arabic RTL flow validated with users.',
      ar: 'دراسة حالة UX حول تحويل الأموال في تطبيق بنكي، من البحث إلى نموذج أولي مُختبَر.',
    },
    callouts: {
      pattern: {
        en: 'B2C · Banking workflow tailored for banking.',
        ar: 'تدفق عمل B2C · Banking مصمّم خصيصاً لمجال الخدمات المصرفية.',
      },
      structure: {
        en: 'Designed at Design challenge (not affiliated with the bank) (2022) with clear role and information hierarchy.',
        ar: 'صُمّم في Design challenge (not affiliated with the bank) (2022) بهيكل واضح للمعلومات والأدوار.',
      },
      system: {
        en: 'Role: UX/UI Designer, full process. Status: Concept, tested with 3 users.',
        ar: 'الدور: مصممة UX/UI، العملية الكاملة. الحالة: مفهوم أولي مُختبَر مع ٣ مستخدمين.',
      },
    },
    theIdea: {
      en: 'A UX case study on a banking app’s money transfers, from research to a tested prototype.',
      ar: 'دراسة حالة UX حول تحويل الأموال في تطبيق بنكي، من البحث إلى نموذج أولي مُختبَر.',
    },
    sections: {
      context: [
        {
          en: 'Banque Misr is an independent B2C mobile banking UX case study completed as a self-initiated design challenge (not affiliated with the bank) in 2022.',
          ar: 'Banque Misr هو مشروع في مجال الخدمات المصرفية (B2C · Banking) لصالح مشروع مفاهيمي، صُمّم خلال عملي مع Design challenge (not affiliated with the bank) في 2022.',
        },
        {
          en: 'Focusing specifically on everyday money transfers, the goal was to eliminate navigation clutter and transfer anxiety for three distinct user groups—everyday retail customers, recurring senders, and security-conscious users—through a clear, Arabic-first mobile experience.',
          ar: 'دراسة حالة UX حول تحويل الأموال في تطبيق بنكي، من البحث إلى نموذج أولي مُختبَر.',
        },
      ],
      research: [
        {
          en: 'Leading the full UX/UI process end-to-end, I audited regional mobile banking apps and mapped existing money-transfer journeys to identify where users hesitated or abandoned transactions.',
          ar: 'بصفتي مصممة UX/UI، العملية الكاملة، ركّزت مرحلة الاستكشاف على هيكلة رحلات المستخدم ووضوح المحتوى ومتطلبات مجال الخدمات المصرفية.',
        },
        {
          en: 'Journey analysis and user interviews revealed three recurring pain points: buried transfer triggers on crowded home screens, repetitive manual IBAN/account entry for frequent recipients, and ambiguous fee/recipient summaries before final OTP confirmation.',
          ar: '',
        },
      ],
      approach: [
        {
          en: 'I restructured the transfer experience into a focused 3-step guided flow—Transfer Type Selection, Saved Beneficiary or Bank Picker, and Transparent Review & OTP Confirmation—supported by one-tap shortcuts for recurring recipients.',
          ar: 'التفاصيل السردية الكاملة لمشروع Banque Misr قيد الإعداد من وثائق المشروع. اعتمدت كل خطوة تصميمية على وضوح الهيكل قبل التفاصيل البصرية.',
        },
        {
          en: 'Establishing a high-contrast burgundy-and-gold fintech design system early—with clear balance hierarchy, explicit fee breakdowns, and standardized security states—reduced cognitive load across every step.',
          ar: '',
        },
      ],
      solution: [
        {
          en: 'The final mobile banking prototype delivers a calm, high-trust Arabic RTL interface featuring prominent quick-transfer actions, saved beneficiary chips, transparent fee and exchange previews, and instant PDF/image receipt sharing upon completion.',
          ar: 'تم تسليم معمارية الواجهات الكاملة التي تغطي التدفقات الأساسية لمشروع Banque Misr (B2C · Banking).',
        },
        {
          en: 'Complete interactive user flows, reusable fintech UI primitives, and usability-tested prototypes documented the end-to-end solution.',
          ar: '',
        },
      ],
      outcome: [
        {
          en: 'Complete end-to-end UX research, a guided 3-step transfer architecture, and an interactive mobile banking prototype were delivered and validated through moderated user testing.',
          ar: 'الحالة الحالية: مفهوم أولي مُختبَر مع ٣ مستخدمين.',
        },
      ],
      reflection: [
        {
          en: 'Testing the guided 3-step transfer flow with 3 users confirmed that separating beneficiary selection from amount entry and surfacing a dedicated recipient-and-fee review screen directly reduced hesitation before OTP verification.',
          ar: 'ساعدت البنية الواضحة وقرارات النظام القابلة لإعادة الاستخدام على اتساق مشروع Banque Misr عبر الشاشات والتسليم.',
        },
        {
          en: 'The key design trade-off was keeping the confirmation screen scannable on mobile viewports while still displaying full IBAN, bank, and fee details for financial peace of mind. Looking ahead, the clearest next iteration is testing biometric passkey approval for trusted recurring beneficiaries and voice-assisted transfer entry for accessibility.',
          ar: '',
        },
      ],
    },
    hasPerformanceMetrics: false,
    hideOutcomeNotice: true,
    outcomeCallout: {
      title: {
        en: 'Usability-validated 3-step money transfer prototype',
        ar: 'لا توجد مؤشرات أداء منشورة',
      },
      body: {
        en: 'Completed full end-to-end UX research, information architecture, and a reusable fintech design system—validating faster beneficiary selection and confident transfer confirmation across moderated testing sessions with 3 users.',
        ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
      },
      footer: {
        en: 'Status: Independent UX concept · Tested with 3 users',
        ar: 'الحالة: مفهوم أولي مُختبَر مع ٣ مستخدمين',
      },
      placement: 'afterAll',
    },
    outcomeNotice: {
      en: 'No performance metrics reported. Only verified project metadata and status are presented.',
      ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
    },
    imageCaptions: {
      hero: { en: 'Hero frame · Banque Misr (Banking)', ar: 'لقطة رئيسية · Banque Misr (الخدمات المصرفية)' },
      problemOrBefore: { en: 'Problem framing · Banque Misr scope and user structure', ar: 'تأطير المشكلة · نطاق Banque Misr وبنية المستخدمين' },
      decision1: { en: 'Decision 01 · Primary workflow architecture', ar: 'القرار ٠١ · معمارية التدفق الأساسي' },
      decision2: { en: 'Decision 02 · Information hierarchy and navigation', ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل' },
      decision3: { en: 'Decision 03 · Component consistency across states', ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات' },
      flow: { en: 'User flow · Core Banque Misr journeys', ar: 'تدفق المستخدم · الرحلات الأساسية في Banque Misr' },
      designSystem: { en: 'Design system · Reusable tokens and UI primitives', ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام' },
      finalScreens: [
        { en: 'Final screen 01 · Banque Misr primary view', ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ Banque Misr' },
        { en: 'Final screen 02 · Banque Misr detail workflow', ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في Banque Misr' },
        { en: 'Final screen 03 · Banque Misr responsive state', ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ Banque Misr' },
      ],
    },
  },
  'smart-shopping': {
    leadOverride: {
      en: 'A B2C in-mall shopping companion app uniting location-aware live offers, indoor store search, family safety group tracking, and interactive reward quizzes—validated through moderated usability testing with users.',
      ar: 'تطبيق للتسوق داخل المول يضم العروض وسلامة الأسرة والمسابقات والبحث داخل المول، واختُبر مع مستخدمين.',
    },
    callouts: {
      pattern: {
        en: 'B2C workflow tailored for retail.',
        ar: 'تدفق عمل B2C مصمّم خصيصاً لمجال التجزئة والتسوق.',
      },
      structure: {
        en: 'Designed at United Diamond Technology (2024) with clear role and information hierarchy.',
        ar: 'صُمّم في United Diamond Technology (2024) بهيكل واضح للمعلومات والأدوار.',
      },
      system: {
        en: 'Role: UX/UI Product Designer. Status: Interactive prototype, tested with 3 to 5 users.',
        ar: 'الدور: مصممة منتجات UX/UI. الحالة: نموذج تفاعلي مُختبَر مع ٣ إلى ٥ مستخدمين.',
      },
    },
    theIdea: {
      en: 'A mall shopping app with offers, family safety, quizzes and in-mall search, tested with users.',
      ar: 'تطبيق للتسوق داخل المول يضم العروض وسلامة الأسرة والمسابقات والبحث داخل المول، واختُبر مع مستخدمين.',
    },
    sections: {
      context: [
        {
          en: 'Smart Shopping is a B2C retail and in-mall experience mobile application designed during my role at United Diamond Technology (UDT) over a focused two-month engagement in 2024.',
          ar: 'Smart Shopping هو مشروع في مجال التجزئة والتسوق (B2C) لصالح United Diamond Technology، صُمّم خلال عملي مع United Diamond Technology في 2024 خلال مدة 2 months.',
        },
        {
          en: 'Built for physical shopping malls, the app needed to serve three overlapping visitor motivations—deal-seeking shoppers hunting live store promotions, parents keeping track of family members in crowded concourses, and engaged visitors earning instant rewards through interactive mall quizzes.',
          ar: 'تطبيق للتسوق داخل المول يضم العروض وسلامة الأسرة والمسابقات والبحث داخل المول، واختُبر مع مستخدمين.',
        },
      ],
      research: [
        {
          en: 'As the Senior UX/UI & Product Designer, I mapped real-world mall visitor journeys and conducted moderated usability testing sessions with 3 to 5 target users on interactive prototypes to uncover friction points in indoor navigation and offer redemption.',
          ar: 'بصفتي مصممة منتجات UX/UI، ركّزت مرحلة الاستكشاف على هيكلة رحلات المستخدم ووضوح المحتوى ومتطلبات مجال التجزئة والتسوق.',
        },
        {
          en: 'User testing and journey mapping revealed that shoppers abandoned multi-step coupon forms while walking—visitors needed auto-detected mall context, one-tap QR offer redemption at checkout, and glanceable family safety status without leaving the primary discovery flow.',
          ar: '',
        },
      ],
      approach: [
        {
          en: 'I structured the mobile architecture around four clear pillars—In-Mall Search & Map Discovery, Live Store Offers, Family Safety Group Status, and Interactive Reward Quizzes—keeping primary search and QR wallet actions anchored within thumb reach.',
          ar: 'التفاصيل السردية الكاملة لمشروع Smart Shopping قيد الإعداد من وثائق المشروع. اعتمدت كل خطوة تصميمية على وضوح الهيكل قبل التفاصيل البصرية.',
        },
        {
          en: 'Establishing a high-contrast red-and-slate design system early—with reusable offer cards, interactive state tokens, and scannable map pins—ensured visual clarity under bright retail lighting conditions.',
          ar: '',
        },
      ],
      solution: [
        {
          en: 'The final mobile experience delivers auto-detected mall entry, real-time store and deal search, live family member location status, interactive quiz challenges for bonus points, and instant QR offer redemption at checkout.',
          ar: 'تم تسليم معمارية الواجهات الكاملة التي تغطي التدفقات الأساسية لمشروع Smart Shopping (B2C).',
        },
        {
          en: 'Complete interactive prototypes, usability-refined screen flows, and reusable UI component specifications supported engineering handoff.',
          ar: '',
        },
      ],
      outcome: [
        {
          en: 'Complete interactive prototypes, usability-validated user flows, and a reusable retail design system were delivered on schedule within the two-month engagement.',
          ar: 'الحالة الحالية: نموذج تفاعلي مُختبَر مع ٣ إلى ٥ مستخدمين.',
        },
      ],
      reflection: [
        {
          en: 'Testing interactive flows early with 3 to 5 users surfaced real-world walking-and-browsing constraints—prompting simpler one-tap QR offer redemption and clearer family safety status indicators.',
          ar: 'ساعدت البنية الواضحة وقرارات النظام القابلة لإعادة الاستخدام على اتساق مشروع Smart Shopping عبر الشاشات والتسليم.',
        },
        {
          en: 'The key design trade-off was balancing playful quiz engagement and live deal cards with calm, trustworthy family safety controls on the home screen. Looking ahead, the clearest next iteration is validating indoor Bluetooth/Wi-Fi turn-by-turn store routing and personalized push alerts when passing saved favorite brands.',
          ar: '',
        },
      ],
    },
    hasPerformanceMetrics: false,
    hideOutcomeNotice: true,
    outcomeCallout: {
      title: {
        en: 'Usability-validated interactive prototype & design system delivered',
        ar: 'لا توجد مؤشرات أداء منشورة',
      },
      body: {
        en: 'Delivered end-to-end B2C mobile UX/UI specifications uniting in-mall search, live offers, family safety tracking, and interactive reward quizzes—validated through hands-on usability testing with 3 to 5 users.',
        ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
      },
      footer: {
        en: 'Status: Interactive prototype validated with 3–5 users · Delivered in 2 months',
        ar: 'الحالة: نموذج تفاعلي مُختبَر مع ٣ إلى ٥ مستخدمين',
      },
      placement: 'afterAll',
    },
    outcomeNotice: {
      en: 'No performance metrics reported. Only verified project metadata and status are presented.',
      ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
    },
    imageCaptions: {
      hero: { en: 'Hero frame · Smart Shopping (Retail)', ar: 'لقطة رئيسية · Smart Shopping (التجزئة والتسوق)' },
      problemOrBefore: { en: 'Problem framing · Smart Shopping scope and user structure', ar: 'تأطير المشكلة · نطاق Smart Shopping وبنية المستخدمين' },
      decision1: { en: 'Decision 01 · Primary workflow architecture', ar: 'القرار ٠١ · معمارية التدفق الأساسي' },
      decision2: { en: 'Decision 02 · Information hierarchy and navigation', ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل' },
      decision3: { en: 'Decision 03 · Component consistency across states', ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات' },
      flow: { en: 'User flow · Core Smart Shopping journeys', ar: 'تدفق المستخدم · الرحلات الأساسية في Smart Shopping' },
      designSystem: { en: 'Design system · Reusable tokens and UI primitives', ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام' },
      finalScreens: [
        { en: 'Final screen 01 · Smart Shopping primary view', ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ Smart Shopping' },
        { en: 'Final screen 02 · Smart Shopping detail workflow', ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في Smart Shopping' },
        { en: 'Final screen 03 · Smart Shopping responsive state', ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ Smart Shopping' },
      ],
    },
  },
  buyzo: {
    subtitle: {
      en: 'Designing a Connected Tender Management Experience',
      ar: 'تصميم تجربة متكاملة لإدارة المناقصات الإلكترونية',
    },
    metaOverrides: {
      business: { en: 'B2B Procurement / E-Tendering', ar: 'المشتريات والمناقصات الإلكترونية B2B' },
      role: { en: 'Product Designer', ar: 'مصممة منتجات رقمية' },
      platforms: { en: 'Web Platform & Mobile Application', ar: 'منصة ويب وتطبيق جوال' },
      scope: {
        en: 'Product UX/UI Design, User Flows, Interface Design, Design System',
        ar: 'تصميم تجربة وواجهة المنتج، تدفقات المستخدم، تصميم الواجهات، نظام التصميم',
      },
    },
    callouts: {
      pattern: {
        en: 'Connected multi-role e-tendering lifecycle spanning discovery, authoring, inquiry, payment, proposal submission, and award.',
        ar: 'دورة حياة مترابطة للمناقصات الإلكترونية متعددة الأدوار تشمل الاستكشاف والإنشاء والاستفسار والدفع وتقديم العروض والترسية.',
      },
      structure: {
        en: 'Role-separated web workspaces paired with a focused mobile companion app for suppliers and individuals.',
        ar: 'مساحات عمل ويب مفصولة حسب الدور مدعومة بتطبيق جوال مركّز للموردين والأفراد.',
      },
      system: {
        en: 'Reusable design tokens and cross-platform UI primitives built for dense tables, statuses, and guided multi-step flows.',
        ar: 'متغيّرات تصميم وعناصر قابلة لإعادة الاستخدام مصمّمة للجداول الكثيفة والحالات والتدفقات متعددة الخطوات.',
      },
    },
    theIdea: {
      en: 'A B2B e-tendering platform designed to connect issuing entities with suppliers through a structured digital journey — from tender discovery and participation to proposal submission, evaluation, and award.',
      ar: 'منصة مناقصات إلكترونية B2B مصمّمة لربط الجهات الطارحة بالموردين عبر رحلة رقمية منظّمة — من استكشاف المناقصة والمشاركة حتى تقديم العروض والتقييم والترسية.',
    },
    sections: {
      context: [
        {
          en: 'Buyzo brings issuing entities and suppliers together inside a single digital procurement ecosystem serving three primary user groups: organizations publishing tenders, supplier companies competing for opportunities, and individual professionals participating independently without a company account.',
          ar: 'تجمع منصة Buyzo الجهات الطارحة والموردين في منظومة مشتريات رقمية واحدة تخدم ثلاث فئات رئيسية من المستخدمين: المؤسسات التي تطرح المناقصات، وشركات الموردين المتنافسة على الفرص، والمتخصصين الأفراد المشاركين بشكل مستقل.',
        },
        {
          en: 'Rather than treating procurement as isolated forms, the platform structures every stage into a connected sequence spanning discovery, clarification, participation, compliant submission, evaluation, and timely updates across web and mobile.',
          ar: 'بدلاً من التعامل مع المشتريات كنماذج متفرقة، تنظّم المنصة كل مرحلة ضمن تسلسل مترابط يشمل الاستكشاف والتوضيح والمشاركة والتقديم المطابق والتقييم والتحديثات الفورية عبر الويب والجوال.',
        },
      ],
      research: [
        {
          en: 'Before designing screens, I mapped the distinct responsibilities, information needs, and decision checkpoints of every participant across the tender lifecycle to eliminate ambiguity between authoring and bidding.',
          ar: 'قبل تصميم الشاشات، قمت برسم المسؤوليات واحتياجات المعلومات ونقاط القرار لكل مشارك عبر دورة حياة المناقصة لإزالة اللبس بين مهام الطرح ومهام التنافس.',
        },
      ],
      approach: [
        {
          en: 'I approached Buyzo as a multi-role product ecosystem rather than a collection of independent screens. The design decisions focused on simplifying complex workflows, making important information easier to understand, and ensuring that actions remained contextual to each stage of the process.',
          ar: 'تعاملت مع Buyzo كمنظومة منتج متعددة الأدوار وليس كمجموعة شاشات مستقلة. ركّزت قرارات التصميم على تبسيط التدفقات المعقّدة وجعل المعلومات المهمة أسهل للفهم وضمان بقاء الإجراءات مرتبطة بسياق كل مرحلة.',
        },
      ],
      solution: [
        {
          en: 'A connected web and mobile experience: the web platform anchors complex tender authoring, compliance submissions, and proposal evaluation, while the mobile application keeps suppliers informed with discovery, quick inquiries, and deadline alerts.',
          ar: 'تجربة ويب وجوال مترابطة: تحتضن منصة الويب مهام إنشاء المناقصات وتقديم الملفات وتقييم العروض، بينما يُبقي تطبيق الجوال الموردين على اطلاع عبر الاستكشاف والاستفسارات السريعة وتنبيهات المواعيد النهائية.',
        },
      ],
      outcome: [
        {
          en: 'The resulting experience replaces fragmented manual coordination with a clear, role-aware digital tender lifecycle designed for speed, transparency, and procurement compliance.',
          ar: 'تستبدل التجربة الناتجة التنسيق اليدوي المتفرّق بدورة حياة رقمية واضحة قائمة على الأدوار ومصمّمة للسرعة والشفافية والامتثال.',
        },
      ],
      reflection: [
        {
          en: 'Designing Buyzo reinforced that complex B2B workflows rarely fail because a single button is hidden — they fail when too many roles, requirements, and lifecycle states compete for attention on the same screen.',
          ar: 'أكّد تصميم Buyzo أن تدفقات B2B المعقّدة لا تفشل غالباً بسبب زر واحد مخفي، بل عندما تتنافس عدة أدوار ومتطلبات وحالات على انتباه المستخدم في الشاشة نفسها.',
        },
        {
          en: 'Separating entity authoring from supplier participation, introducing reviewable AI-assisted extraction instead of opaque automation, and anchoring status and deadlines everywhere made a dense multi-platform system feel approachable and trustworthy.',
          ar: 'إن فصل مهام الجهات الطارحة عن مشاركة الموردين، وتقديم الاستخراج بالذكاء الاصطناعي بشكل قابل للمراجعة بدلاً من الأتمتة المبهمة، وتثبيت الحالات والمواعيد في كل شاشة جعل نظاماً كثيفاً متعدد المنصات يبدو واضحاً وموثوقاً.',
        },
      ],
    },
    hasPerformanceMetrics: false,
    hideOutcomeNotice: true,
    outcomeCallout: {
      title: {
        en: 'Complete multi-role e-tendering ecosystem & design system delivered',
        ar: 'لا توجد مؤشرات أداء منشورة',
      },
      body: {
        en: 'Delivered end-to-end UX/UI specifications uniting the desktop procurement platform and mobile companion app—covering AI-assisted tender creation, structured technical/financial submissions, and cross-platform UI primitives ready for engineering execution.',
        ar: 'هذه فوائد منتج مستهدفة مبنية على التجربة المصمّمة، وليست نتائج مقيسة بعد الإطلاق.',
      },
      footer: {
        en: 'Status: Completed & handed off to engineering · Web & Mobile design system',
        ar: 'الحالة: Product design (not yet launched)',
      },
      placement: 'afterExtras',
    },
    outcomeNotice: {
      en: 'These are intended product benefits based on the designed experience, not measured post-launch results.',
      ar: 'هذه فوائد منتج مستهدفة مبنية على التجربة المصمّمة، وليست نتائج مقيسة بعد الإطلاق.',
    },
    imageCaptions: {
      hero: {
        en: 'Hero frame · Buyzo (Web Platform & Mobile App)',
        ar: 'لقطة رئيسية · Buyzo (منصة الويب وتطبيق الجوال)',
      },
      problemOrBefore: {
        en: 'Problem framing · Buyzo multi-role scope and tender ecosystem',
        ar: 'تأطير المشكلة · نطاق Buyzo متعدد الأدوار ومنظومة المناقصات',
      },
      decision1: {
        en: 'Decision 01 · Role-based product architecture',
        ar: 'القرار ٠١ · معمارية منتج قائمة على الأدوار',
      },
      decision2: {
        en: 'Decision 02 · Structured tender information & status visibility',
        ar: 'القرار ٠٢ · هيكلة بيانات المناقصة ووضوح الحالات',
      },
      decision3: {
        en: 'Decision 03 · AI-assisted tender creation & proposal submission',
        ar: 'القرار ٠٣ · إنشاء المناقصات بالذكاء الاصطناعي وتقديم العروض',
      },
      flow: {
        en: 'User flow · End-to-end tender lifecycle across web and mobile',
        ar: 'تدفق المستخدم · دورة حياة المناقصة الكاملة عبر الويب والجوال',
      },
      designSystem: {
        en: 'Design system · Reusable tokens and multi-platform UI primitives',
        ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام متعددة المنصات',
      },
      finalScreens: [
        {
          en: 'Final screen 01 · Buyzo web tender discovery & details',
          ar: 'الشاشة النهائية ٠١ · استكشاف المناقصات وتفاصيلها على الويب',
        },
        {
          en: 'Final screen 02 · AI-assisted tender creation & evaluation workspace',
          ar: 'الشاشة النهائية ٠٢ · مساحة إنشاء المناقصات بالذكاء الاصطناعي والتقييم',
        },
        {
          en: 'Final screen 03 · Buyzo supplier mobile application',
          ar: 'الشاشة النهائية ٠٣ · تطبيق الموردين للجوال',
        },
      ],
    },
  },
};

export function getCaseStudyContent(project: ProjectItem): CaseStudyContent {
  if (detailedCaseStudies[project.slug]) {
    return detailedCaseStudies[project.slug];
  }

  const industryAr = localizeField(project.industry, projectIndustryAr, 'ar');
  const roleAr = localizeField(project.role, projectRoleAr, 'ar');
  const statusAr = localizeField(project.status, projectStatusAr, 'ar');
  const clientAr = localizeField(project.client, projectClientAr, 'ar');
  const durationTextEn = project.duration ? ` over ${project.duration}` : '';
  const durationTextAr = project.duration ? ` خلال مدة ${project.duration}` : '';

  return {
    callouts: {
      pattern: {
        en: `${project.business} workflow tailored for ${project.industry.toLowerCase()}.`,
        ar: `تدفق عمل ${project.business} مصمّم خصيصاً لمجال ${industryAr}.`,
      },
      structure: {
        en: `Designed at ${project.company} (${project.year}) with clear role and information hierarchy.`,
        ar: `صُمّم في ${project.company} (${project.year}) بهيكل واضح للمعلومات والأدوار.`,
      },
      system: {
        en: `Role: ${project.role}. Status: ${project.status}.`,
        ar: `الدور: ${roleAr}. الحالة: ${statusAr}.`,
      },
    },
    theIdea: {
      en: project.oneLiner.en,
      ar: project.oneLiner.ar,
    },
    sections: {
      context: [
        {
          en: `${project.title} is a ${project.business} ${project.industry.toLowerCase()} project for ${project.client}, designed during my work with ${project.company} in ${project.year}${durationTextEn}.`,
          ar: `${project.title} هو مشروع في مجال ${industryAr} (${project.business}) لصالح ${clientAr}، صُمّم خلال عملي مع ${project.company} في ${project.year}${durationTextAr}.`,
        },
        {
          en: project.oneLiner.en,
          ar: project.oneLiner.ar,
        },
      ],
      research: [
        {
          en: `Working as ${project.role}, the discovery phase focused on structuring user journeys, content clarity, and domain requirements for ${project.industry.toLowerCase()}.`,
          ar: `بصفتي ${roleAr}، ركّزت مرحلة الاستكشاف على هيكلة رحلات المستخدم ووضوح المحتوى ومتطلبات مجال ${industryAr}.`,
        },
      ],
      approach: [
        {
          en: `Full written narrative for ${project.title} is being prepared from the project documentation. Every structural decision followed a clear hierarchy before visual styling.`,
          ar: `التفاصيل السردية الكاملة لمشروع ${project.title} قيد الإعداد من وثائق المشروع. اعتمدت كل خطوة تصميمية على وضوح الهيكل قبل التفاصيل البصرية.`,
        },
      ],
      solution: [
        {
          en: `Delivered end-to-end interface architecture covering key workflows for ${project.title} (${project.business}).`,
          ar: `تم تسليم معمارية الواجهات الكاملة التي تغطي التدفقات الأساسية لمشروع ${project.title} (${project.business}).`,
        },
      ],
      outcome: [
        {
          en: `Current status: ${project.status}.`,
          ar: `الحالة الحالية: ${statusAr}.`,
        },
      ],
      reflection: [
        {
          en: `Clear structure and reusable system decisions kept ${project.title} consistent across screens and handoff deliverables.`,
          ar: `ساعدت البنية الواضحة وقرارات النظام القابلة لإعادة الاستخدام على اتساق مشروع ${project.title} عبر الشاشات والتسليم.`,
        },
      ],
    },
    hasPerformanceMetrics: false,
    outcomeNotice: {
      en: 'No performance metrics reported. Only verified project metadata and status are presented.',
      ar: 'لا توجد مؤشرات أداء منشورة. تُعرض هنا فقط البيانات والحالة الموثّقة للمشروع.',
    },
    imageCaptions: {
      hero: { en: `Hero frame · ${project.title} (${project.industry})`, ar: `لقطة رئيسية · ${project.title} (${industryAr})` },
      problemOrBefore: { en: `Problem framing · ${project.title} scope and user structure`, ar: `تأطير المشكلة · نطاق ${project.title} وبنية المستخدمين` },
      decision1: { en: `Decision 01 · Primary workflow architecture`, ar: `القرار ٠١ · معمارية التدفق الأساسي` },
      decision2: { en: `Decision 02 · Information hierarchy and navigation`, ar: `القرار ٠٢ · تسلسل المعلومات والتنقل` },
      decision3: { en: `Decision 03 · Component consistency across states`, ar: `القرار ٠٣ · اتساق المكوّنات عبر الحالات` },
      flow: { en: `User flow · Core ${project.title} journeys`, ar: `تدفق المستخدم · الرحلات الأساسية في ${project.title}` },
      designSystem: { en: `Design system · Reusable tokens and UI primitives`, ar: `نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام` },
      finalScreens: [
        { en: `Final screen 01 · ${project.title} primary view`, ar: `الشاشة النهائية ٠١ · الواجهة الرئيسية لـ ${project.title}` },
        { en: `Final screen 02 · ${project.title} detail workflow`, ar: `الشاشة النهائية ٠٢ · مسار التفاصيل في ${project.title}` },
        { en: `Final screen 03 · ${project.title} responsive state`, ar: `الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ ${project.title}` },
      ],
    },
  };
}

export const bstring = (val: BilingualString, locale: Locale): string => val[locale];
