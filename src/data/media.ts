import type { BilingualString, ProjectItem } from './types';
import rawPortfolioData from './portfolio_content.json';
import { getCaseStudyContent, projectIndustryAr } from './translations';

export type MediaSlot =
  | 'hero'
  | 'before'
  | 'decision-1'
  | 'decision-2'
  | 'decision-3'
  | 'flow'
  | 'system'
  | 'final-1'
  | 'final-2'
  | 'final-3'
  | 'final-4'
  | 'final-5'
  | 'final-6';

export type MediaSchematic =
  | 'marketplace'
  | 'matrix'
  | 'mobile-split'
  | 'mobile'
  | 'website';

export interface ProjectMediaItem {
  slot: MediaSlot;
  src: string;
  alt: BilingualString;
  caption: BilingualString;
  decisionLabel?: BilingualString;
  width: number;
  height: number;
  schematic?: MediaSchematic;
}

export interface ProjectMediaManifestEntry {
  slug: string;
  images: ProjectMediaItem[];
}

function imgItem(
  slug: string,
  slot: MediaSlot,
  width: number,
  height: number,
  alt: BilingualString,
  caption: BilingualString,
  schematic: MediaSchematic,
  decisionLabel?: BilingualString
): ProjectMediaItem {
  return {
    slot,
    src: `/projects/${slug}/${slot}.webp`,
    alt,
    caption,
    ...(decisionLabel ? { decisionLabel } : {}),
    width,
    height,
    schematic,
  };
}

const explicitManifest: Record<string, ProjectMediaItem[]> = {
  '3keys': [
    imgItem(
      '3keys',
      'hero',
      1600,
      900,
      {
        en: '3KEYS homepage and agent dashboard shown side by side in the dark theme',
        ar: 'الصفحة الرئيسية لمنصة 3KEYS ولوحة تحكم الوسيط معاً في المظهر الداكن',
      },
      {
        en: 'Hero · Homepage and agent dashboard together in the dark theme',
        ar: 'اللقطة الرئيسية · الصفحة الرئيسية ولوحة تحكم الوسيط معاً في المظهر الداكن',
      },
      'marketplace'
    ),
    imgItem(
      '3keys',
      'decision-1',
      1600,
      1000,
      {
        en: '3KEYS property card and listing detail with annotated Call and WhatsApp buttons',
        ar: 'بطاقة العقار وتفاصيله في 3KEYS مع توضيح أزرار الاتصال وواتساب',
      },
      {
        en: 'Decision 01 · Property card and detail with the Call and WhatsApp buttons, annotated',
        ar: 'القرار ٠١ · بطاقة العقار وصفحة التفاصيل مع أزرار الاتصال وواتساب مُعلّقة بالتوضيح',
      },
      'marketplace',
      {
        en: 'One tap logs a lead',
        ar: 'نقرة واحدة تسجّل العميل المحتمل',
      }
    ),
    imgItem(
      '3keys',
      'decision-2',
      1600,
      1000,
      {
        en: '3KEYS 3-step agent verification flow',
        ar: 'مسار التحقق من الوسيط العقاري في ٣ خطوات في 3KEYS',
      },
      {
        en: 'Decision 02 · The 3-step agent verification flow',
        ar: 'القرار ٠٢ · مسار التحقق من الوسيط في ٣ خطوات',
      },
      'matrix',
      {
        en: 'Three steps verify every agent before listing',
        ar: 'ثلاث خطوات للتحقق من كل وسيط قبل النشر',
      }
    ),
    imgItem(
      '3keys',
      'decision-3',
      1600,
      1000,
      {
        en: '3KEYS Special Request screen for bespoke luxury buyer briefs',
        ar: 'شاشة الطلب الخاص في 3KEYS لطلبات المشترين العقارية الخاصة',
      },
      {
        en: 'Decision 03 · The Special Request screen',
        ar: 'القرار ٠٣ · شاشة الطلب الخاص',
      },
      'website',
      {
        en: 'Structured buyer briefs go straight to sales',
        ar: 'طلبات المشتري المنظمة تصل مباشرة للمبيعات',
      }
    ),
    imgItem(
      '3keys',
      'flow',
      1600,
      1000,
      {
        en: '3KEYS agent leads page separating phone calls and WhatsApp inquiries',
        ar: 'صفحة العملاء المحتملين للوسيط في 3KEYS مع فصل المكالمات عن رسائل واتساب',
      },
      {
        en: 'User flow · The agent leads page (calls versus WhatsApp)',
        ar: 'تدفق العمل · صفحة العملاء المحتملين للوسيط (المكالمات مقابل واتساب)',
      },
      'mobile-split'
    ),
    imgItem(
      '3keys',
      'system',
      1600,
      1000,
      {
        en: '3KEYS Arabic RTL and English LTR layouts shown side by side',
        ar: 'واجهات 3KEYS بالعربية RTL والإنجليزية LTR جنباً إلى جنب',
      },
      {
        en: 'System · Arabic and English side by side',
        ar: 'النظام · العربية والإنجليزية جنباً إلى جنب',
      },
      'matrix'
    ),
    imgItem(
      '3keys',
      'final-1',
      1600,
      1200,
      { en: '3KEYS final homepage', ar: 'الصفحة الرئيسية النهائية لـ 3KEYS' },
      { en: 'Final 01 · Homepage', ar: 'الشاشة النهائية ٠١ · الصفحة الرئيسية' },
      'website'
    ),
    imgItem(
      '3keys',
      'final-2',
      1600,
      1200,
      { en: '3KEYS property search and filters', ar: 'البحث والتصفية العقارية في 3KEYS' },
      { en: 'Final 02 · Search', ar: 'الشاشة النهائية ٠٢ · البحث' },
      'marketplace'
    ),
    imgItem(
      '3keys',
      'final-3',
      1600,
      1200,
      { en: '3KEYS add-property multi-step wizard', ar: 'معالج إضافة عقار في 3KEYS' },
      { en: 'Final 03 · Add-property wizard', ar: 'الشاشة النهائية ٠٣ · معالج إضافة عقار' },
      'matrix'
    ),
    imgItem(
      '3keys',
      'final-4',
      1600,
      1200,
      { en: '3KEYS admin listing approval queue', ar: 'قائمة اعتماد العقارات في لوحة 3KEYS' },
      { en: 'Final 04 · Approval queue', ar: 'الشاشة النهائية ٠٤ · قائمة الاعتماد' },
      'matrix'
    ),
    imgItem(
      '3keys',
      'final-5',
      1600,
      1200,
      { en: '3KEYS agent and admin reports', ar: 'تقارير الوسيط والإدارة في 3KEYS' },
      { en: 'Final 05 · Reports', ar: 'الشاشة النهائية ٠٥ · التقارير' },
      'marketplace'
    ),
    imgItem(
      '3keys',
      'final-6',
      1600,
      1200,
      { en: '3KEYS responsive mobile screens', ar: 'شاشات الجوال المتجاوبة في 3KEYS' },
      { en: 'Final 06 · Mobile', ar: 'الشاشة النهائية ٠٦ · الجوال' },
      'mobile'
    ),
  ],

  'mixed-miles': [
    imgItem(
      'mixed-miles',
      'hero',
      1600,
      900,
      {
        en: 'Mixed Miles Explore feed, event details, and Premium Member QR card',
        ar: 'واجهة الاستكشاف وتفاصيل الفعالية وبطاقة العضوية المميزة QR في Mixed Miles',
      },
      {
        en: 'Hero · Explore feed, event details and the Premium Member QR card',
        ar: 'اللقطة الرئيسية · واجهة الاستكشاف وتفاصيل الفعالية وبطاقة QR للعضو المميز',
      },
      'mobile-split'
    ),
    imgItem(
      'mixed-miles',
      'decision-1',
      1600,
      1000,
      {
        en: 'Mixed Miles event detail states: Join Now, Request to Join, Attend 3 to Unlock, Identity Verification Needed',
        ar: 'حالات تفاصيل الفعالية في Mixed Miles: انضم الآن، طلب انضمام، احضر ٣ لفتح الميزة، مطلوب توثيق الهوية',
      },
      {
        en: 'Decision 01 · Event detail states: Join Now, Request to Join, Attend 3 to Unlock, Identity Verification Needed',
        ar: 'القرار ٠١ · حالات تفاصيل الفعالية: انضم الآن، طلب انضمام، احضر ٣ لفتح الميزة، توثيق الهوية',
      },
      'mobile',
      {
        en: 'One button reveals the exact access rule',
        ar: 'زر واحد يوضّح شرط الدخول بدقة',
      }
    ),
    imgItem(
      'mixed-miles',
      'decision-2',
      1600,
      1000,
      {
        en: 'Mixed Miles event checkout and generated QR ticket',
        ar: 'إتمام الدفع وتذكرة QR في Mixed Miles',
      },
      {
        en: 'Decision 02 · Checkout and the QR ticket',
        ar: 'القرار ٠٢ · الدفع وتذكرة QR',
      },
      'mobile',
      {
        en: 'Checkout resolves straight into the QR pass',
        ar: 'الدفع ينتهي مباشرة ببطاقة QR للدخول',
      }
    ),
    imgItem(
      'mixed-miles',
      'system',
      1600,
      1000,
      {
        en: 'Mixed Miles semantic color tokens, type scale, and 11 core components',
        ar: 'متغيّرات الألوان الدلالية ومقياس الخطوط و١١ مكوّناً أساسياً في Mixed Miles',
      },
      {
        en: 'System · Tokens and the 11 core components',
        ar: 'النظام · المتغيّرات و١١ مكوّناً أساسياً',
      },
      'matrix'
    ),
    imgItem(
      'mixed-miles',
      'final-1',
      1600,
      1200,
      { en: 'Mixed Miles splash and onboarding screens', ar: 'شاشات البداية والتعريف في Mixed Miles' },
      { en: 'Final 01 · Splash and onboarding', ar: 'الشاشة النهائية ٠١ · البداية والتعريف' },
      'mobile'
    ),
    imgItem(
      'mixed-miles',
      'final-2',
      1600,
      1200,
      { en: 'Mixed Miles sign up and OTP verification', ar: 'التسجيل والتحقق برمز OTP في Mixed Miles' },
      { en: 'Final 02 · Sign up and OTP', ar: 'الشاشة النهائية ٠٢ · التسجيل ورمز التحقق' },
      'mobile'
    ),
    imgItem(
      'mixed-miles',
      'final-3',
      1600,
      1200,
      { en: 'Mixed Miles member profile setup', ar: 'إعداد ملف العضو في Mixed Miles' },
      { en: 'Final 03 · Profile setup', ar: 'الشاشة النهائية ٠٣ · إعداد الملف الشخصي' },
      'mobile'
    ),
    imgItem(
      'mixed-miles',
      'final-4',
      1600,
      1200,
      { en: 'Mixed Miles Explore events feed', ar: 'خلاصة استكشاف الفعاليات في Mixed Miles' },
      { en: 'Final 04 · Explore', ar: 'الشاشة النهائية ٠٤ · الاستكشاف' },
      'mobile'
    ),
    imgItem(
      'mixed-miles',
      'final-5',
      1600,
      1200,
      { en: 'Mixed Miles membership subscription plans', ar: 'خطط الاشتراك والعضوية في Mixed Miles' },
      { en: 'Final 05 · Subscription plans', ar: 'الشاشة النهائية ٠٥ · خطط الاشتراك' },
      'mobile'
    ),
    imgItem(
      'mixed-miles',
      'final-6',
      1600,
      1200,
      { en: 'Mixed Miles member QR event ticket', ar: 'تذكرة الفعالية QR في Mixed Miles' },
      { en: 'Final 06 · Ticket', ar: 'الشاشة النهائية ٠٦ · التذكرة' },
      'mobile'
    ),
  ],

  'mini-market': [
    imgItem(
      'mini-market',
      'hero',
      1600,
      900,
      {
        en: 'Mini Market mobile app and merchant inventory dashboard together',
        ar: 'تطبيق Mini Market ولوحة إدارة المخزون معاً',
      },
      {
        en: 'Hero · The app and the dashboard together',
        ar: 'اللقطة الرئيسية · التطبيق ولوحة التحكم معاً',
      },
      'mobile-split'
    ),
    imgItem(
      'mini-market',
      'before',
      1600,
      1000,
      {
        en: 'Mini Market early user flows and low-fidelity wireframes',
        ar: 'تدفقات المستخدم الأولية والإطارات السلكية منخفضة الدقة في Mini Market',
      },
      {
        en: 'Before · User flows and low-fidelity wireframes',
        ar: 'قبل التصميم النهائي · تدفقات المستخدم والإطارات السلكية الأولية',
      },
      'website'
    ),
    imgItem(
      'mini-market',
      'decision-1',
      1600,
      1000,
      {
        en: 'Mini Market annotated chat order flow showing live order status inside conversation',
        ar: 'تدفق طلبات المحادثة في Mini Market مع توضيح حالة الطلب داخل الدردشة',
      },
      {
        en: 'Decision 01 · The chat order flow with status, annotated',
        ar: 'القرار ٠١ · تدفق الطلب عبر المحادثة مع الحالة، مُعلّقاً بالتوضيح',
      },
      'mobile',
      {
        en: 'Order status updates live inside chat',
        ar: 'حالة الطلب تتحدّث مباشرة داخل المحادثة',
      }
    ),
    imgItem(
      'mini-market',
      'decision-3',
      1600,
      1000,
      {
        en: 'Mini Market operations dashboard tracking stock levels and expiry dates',
        ar: 'لوحة تحكم Mini Market لمتابعة المخزون وتواريخ الصلاحية',
      },
      {
        en: 'Decision 03 · The dashboard: stock and expiry',
        ar: 'القرار ٠٣ · لوحة التحكم: المخزون وتواريخ الصلاحية',
      },
      'matrix',
      {
        en: 'Expiry alerts surface before stock spoils',
        ar: 'تنبيهات الصلاحية تظهر قبل تلف المخزون',
      }
    ),
    imgItem(
      'mini-market',
      'system',
      1600,
      1000,
      {
        en: 'Mini Market design system sheet covering mobile and web primitives',
        ar: 'ملخص نظام التصميم في Mini Market لعناصر الجوال ولوحة الويب',
      },
      {
        en: 'System · Design system sheet',
        ar: 'النظام · ورقة نظام التصميم',
      },
      'matrix'
    ),
    imgItem(
      'mini-market',
      'final-1',
      1600,
      1200,
      { en: 'Mini Market final app screen 01', ar: 'الشاشة النهائية ٠١ لتطبيق Mini Market' },
      { en: 'Final 01 · Customer storefront & categories', ar: 'الشاشة النهائية ٠١ · واجهة المتجر والتصنيفات' },
      'mobile'
    ),
    imgItem(
      'mini-market',
      'final-2',
      1600,
      1200,
      { en: 'Mini Market final app screen 02', ar: 'الشاشة النهائية ٠٢ لتطبيق Mini Market' },
      { en: 'Final 02 · Product detail & quick add', ar: 'الشاشة النهائية ٠٢ · تفاصيل المنتج والإضافة السريعة' },
      'mobile'
    ),
    imgItem(
      'mini-market',
      'final-3',
      1600,
      1200,
      { en: 'Mini Market final app screen 03', ar: 'الشاشة النهائية ٠٣ لتطبيق Mini Market' },
      { en: 'Final 03 · Cart & shop selection', ar: 'الشاشة النهائية ٠٣ · السلة واختيار المتجر' },
      'mobile'
    ),
    imgItem(
      'mini-market',
      'final-4',
      1600,
      1200,
      { en: 'Mini Market final app screen 04', ar: 'الشاشة النهائية ٠٤ لتطبيق Mini Market' },
      { en: 'Final 04 · Live customer-to-shop order chat', ar: 'الشاشة النهائية ٠٤ · محادثة الطلب المباشرة' },
      'mobile'
    ),
    imgItem(
      'mini-market',
      'final-5',
      1600,
      1200,
      { en: 'Mini Market final app screen 05', ar: 'الشاشة النهائية ٠٥ لتطبيق Mini Market' },
      { en: 'Final 05 · Shop owner order management', ar: 'الشاشة النهائية ٠٥ · إدارة طلبات صاحب المتجر' },
      'mobile-split'
    ),
    imgItem(
      'mini-market',
      'final-6',
      1600,
      1200,
      { en: 'Mini Market final app screen 06', ar: 'الشاشة النهائية ٠٦ لتطبيق Mini Market' },
      { en: 'Final 06 · Stock & expiry dashboard view', ar: 'الشاشة النهائية ٠٦ · لوحة المخزون والصلاحية' },
      'matrix'
    ),
  ],
};

function buildDefaultMediaForProject(project: ProjectItem): ProjectMediaItem[] {
  const content = getCaseStudyContent(project);
  const industryAr = projectIndustryAr[project.industry] ?? project.industry;
  const primarySchematic: MediaSchematic = project.category.includes('platforms')
    ? 'matrix'
    : project.category.includes('mobile')
    ? 'mobile'
    : 'website';

  const items: ProjectMediaItem[] = [
    imgItem(
      project.slug,
      'hero',
      1600,
      900,
      {
        en: `${project.title} — ${project.industry} overview`,
        ar: `${project.title} — نظرة عامة (${industryAr})`,
      },
      content.imageCaptions.hero,
      project.category.includes('platforms') ? 'matrix' : 'marketplace'
    ),
    imgItem(
      project.slug,
      'before',
      1600,
      1000,
      {
        en: `${project.title} context and initial problem structure`,
        ar: `سياق المشروع وهيكل المشكلة في ${project.title}`,
      },
      content.imageCaptions.problemOrBefore,
      'website'
    ),
    imgItem(
      project.slug,
      'decision-1',
      1600,
      1000,
      {
        en: `${project.title} primary workflow decision`,
        ar: `القرار الأول في تدفق العمل لـ ${project.title}`,
      },
      content.imageCaptions.decision1,
      primarySchematic,
      {
        en: 'Core structure maps directly to user roles',
        ar: 'البنية الأساسية تتطابق مباشرة مع أدوار المستخدمين',
      }
    ),
    imgItem(
      project.slug,
      'decision-2',
      1600,
      1000,
      {
        en: `${project.title} hierarchy and navigation decision`,
        ar: `قرار التسلسل البصري والتنقل في ${project.title}`,
      },
      content.imageCaptions.decision2,
      'marketplace',
      {
        en: 'Clear hierarchy keeps primary actions visible',
        ar: 'التسلسل الواضح يُبقي الإجراءات الرئيسية ظاهرة',
      }
    ),
    imgItem(
      project.slug,
      'decision-3',
      1600,
      1000,
      {
        en: `${project.title} responsive and component consistency`,
        ar: `اتساق المكوّنات والحالات المتجاوبة في ${project.title}`,
      },
      content.imageCaptions.decision3,
      primarySchematic,
      {
        en: 'States stay consistent across screens',
        ar: 'الحالات تبقى متسقة عبر جميع الشاشات',
      }
    ),
    imgItem(
      project.slug,
      'flow',
      1600,
      1000,
      {
        en: `${project.title} end-to-end user flow`,
        ar: `تدفق المستخدم الكامل في ${project.title}`,
      },
      content.imageCaptions.flow,
      'mobile-split'
    ),
    imgItem(
      project.slug,
      'system',
      1600,
      1000,
      {
        en: `${project.title} design system and reusable primitives`,
        ar: `نظام التصميم والعناصر القابلة لإعادة الاستخدام في ${project.title}`,
      },
      content.imageCaptions.designSystem,
      'matrix'
    ),
  ];

  const finalSlots: MediaSlot[] = ['final-1', 'final-2', 'final-3'];
  content.imageCaptions.finalScreens.slice(0, 3).forEach((caption, idx) => {
    items.push(
      imgItem(
        project.slug,
        finalSlots[idx],
        1600,
        1200,
        {
          en: `${project.title} final screen 0${idx + 1}`,
          ar: `الشاشة النهائية 0${idx + 1} لمشروع ${project.title}`,
        },
        caption,
        project.category.includes('mobile') ? 'mobile' : 'marketplace'
      )
    );
  });

  return items;
}

const projectsList = rawPortfolioData.projects as ProjectItem[];

export const mediaManifest: Record<string, ProjectMediaManifestEntry> =
  Object.fromEntries(
    projectsList.map((project) => [
      project.slug,
      {
        slug: project.slug,
        images: explicitManifest[project.slug] ?? buildDefaultMediaForProject(project),
      },
    ])
  );

export function getProjectMedia(slug: string): ProjectMediaItem[] {
  return mediaManifest[slug]?.images ?? [];
}

export function getMediaSlot(slug: string, slot: MediaSlot): ProjectMediaItem | undefined {
  return getProjectMedia(slug).find((item) => item.slot === slot);
}

export function getFinalMediaGallery(slug: string): ProjectMediaItem[] {
  return getProjectMedia(slug).filter((item) => item.slot.startsWith('final-'));
}
