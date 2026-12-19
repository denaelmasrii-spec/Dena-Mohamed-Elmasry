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
  customSrc?: string;
  surfaceVariant?: 'light' | 'dark';
  surfaceBg?: string;
  borderClass?: string;
  brightnessClass?: string;
  hoverScale?: '1.02' | '1.03';
  rounded?: boolean;
  imageFit?: 'cover' | 'contain';
  imagePaddingClass?: 'p-0' | 'p-2' | 'p-3' | 'p-4';
  expandBackdrop?: 'frosted';
  diagramId?: 'wessam-permissions';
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
    {
      ...imgItem(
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
      customSrc: '/assets/aistudio/hero_aba250a0.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#111010',
      borderClass: 'border-[#2E2C2A] hover:border-zinc-500',
      brightnessClass: 'brightness-[1.08]',
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        '3keys',
        'decision-1',
        1600,
        900,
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
      customSrc: '/assets/aistudio/decesion1_0c47170e.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#111010',
      brightnessClass: 'brightness-[1.08]',
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        '3keys',
        'decision-2',
        1600,
        900,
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
      customSrc: '/assets/aistudio/decesion_2_bce3a1ba.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#111010',
      brightnessClass: 'brightness-[1.08]',
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        '3keys',
        'decision-3',
        1600,
        900,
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
      customSrc: '/assets/aistudio/decesion_3_05741779.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#111010',
      brightnessClass: 'brightness-[1.08]',
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        '3keys',
        'flow',
        1600,
        900,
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
      customSrc: '/assets/aistudio/Creating_UX_showcase_graphic_d6a239a2_74b0f279.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#111010',
      borderClass: 'border-[#2E2C2A] hover:border-zinc-500',
      brightnessClass: 'brightness-[1.08]',
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        '3keys',
        'system',
        1600,
        900,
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
      customSrc: '/assets/aistudio/System_Arabic_and_English_side_by_side_1ea542cc.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#111010',
      borderClass: 'border-[#2E2C2A] hover:border-zinc-500',
      brightnessClass: 'brightness-[1.08]',
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        '3keys',
        'final-1',
        1600,
        1000,
        { en: '3KEYS final homepage', ar: 'الصفحة الرئيسية النهائية لـ 3KEYS' },
        { en: 'Final 01 · Homepage', ar: 'الشاشة النهائية ٠١ · الصفحة الرئيسية' },
        'website'
      ),
      customSrc: '/assets/aistudio/Final_01__Homepage_63c48d83.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#111010',
      borderClass: 'border-[#2E2C2A] hover:border-zinc-500',
      brightnessClass: 'brightness-[1.08]',
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        '3keys',
        'final-2',
        1600,
        1000,
        { en: '3KEYS property search and filters', ar: 'البحث والتصفية العقارية في 3KEYS' },
        { en: 'Final 02 · Search', ar: 'الشاشة النهائية ٠٢ · البحث' },
        'marketplace'
      ),
      customSrc: '/assets/aistudio/Final_02_Search_0973000c.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#111010',
      borderClass: 'border-[#2E2C2A] hover:border-zinc-500',
      brightnessClass: 'brightness-[1.08]',
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        '3keys',
        'final-3',
        1600,
        1000,
        { en: '3KEYS add-property multi-step wizard', ar: 'معالج إضافة عقار في 3KEYS' },
        { en: 'Final 03 · Add-property wizard', ar: 'الشاشة النهائية ٠٣ · معالج إضافة عقار' },
        'matrix'
      ),
      customSrc: '/assets/aistudio/UI_presentation_card_for_propert__dbcc17b0_156a97e5.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#121010',
      borderClass: 'border-[#2E2C2A] hover:border-zinc-500',
      brightnessClass: 'brightness-[1.08]',
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        '3keys',
        'final-4',
        1600,
        1000,
        { en: '3KEYS admin listing approval queue', ar: 'قائمة اعتماد العقارات في لوحة 3KEYS' },
        { en: 'Final 04 · Approval queue', ar: 'الشاشة النهائية ٠٤ · قائمة الاعتماد' },
        'matrix'
      ),
      customSrc: '/assets/aistudio/agency_approval_queue_6b45c756.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#121010',
      borderClass: 'border-[#2E2C2A] hover:border-zinc-500',
      brightnessClass: 'brightness-[1.08]',
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        '3keys',
        'final-5',
        1600,
        1000,
        { en: '3KEYS agent and admin reports', ar: 'تقارير الوسيط والإدارة في 3KEYS' },
        { en: 'Final 05 · Reports', ar: 'الشاشة النهائية ٠٥ · التقارير' },
        'marketplace'
      ),
      customSrc: '/assets/aistudio/report_and_analytics_16x10.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#121010',
      borderClass: 'border-[#2E2C2A] hover:border-zinc-500',
      brightnessClass: 'brightness-[1.08]',
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        '3keys',
        'final-6',
        1600,
        1000,
        { en: '3KEYS responsive mobile screens', ar: 'شاشات الجوال المتجاوبة في 3KEYS' },
        { en: 'Final 06 · Mobile', ar: 'الشاشة النهائية ٠٦ · الجوال' },
        'mobile'
      ),
      customSrc: '/assets/aistudio/frame_6_f0b6b5be.png',
      surfaceVariant: 'dark',
      surfaceBg: '#111010',
      borderClass: 'border-[#2E2C2A] hover:border-zinc-500',
      brightnessClass: 'brightness-[1.08]',
      hoverScale: '1.02',
    },
  ],

  'mixed-miles': [
    {
      ...imgItem(
        'mixed-miles',
        'hero',
        1600,
        900,
        {
          en: 'Mixed Miles 3-phone hero showcase displaying the Explore feed, Digital Nomads Meetup card, and the Premium Member QR pass',
          ar: 'لقطة رئيسية لتطبيق Mixed Miles تعرض واجهة الاستكشاف وتفاصيل الفعالية وبطاقة QR للعضو المميز',
        },
        {
          en: 'Hero · Explore feed, event details and the Premium Member QR card',
          ar: 'اللقطة الرئيسية · واجهة الاستكشاف وتفاصيل الفعالية وبطاقة QR للعضو المميز',
        },
        'mobile-split'
      ),
      customSrc: '/assets/aistudio/Creating_UI_presentation_hero_ba__18af751f_2K_9d0d2453.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'mixed-miles',
        'decision-1',
        1600,
        900,
        {
          en: 'Mixed Miles Decision 01 access-rule driven event detail states: Join Now, Request to Join, Where it is (Locked), and Identity Verification Needed',
          ar: 'القرار ٠١ في Mixed Miles لحالات تفاصيل الفعالية المرتبطة بشروط الدخول: انضم الآن، طلب انضمام، أين يقع (مغلق)، ومطلوب توثيق الهوية',
        },
        {
          en: 'Decision 01 · Event detail states: Join Now, Request to Join, Where it is (Locked), Identity Verification Needed',
          ar: 'القرار ٠١ · حالات تفاصيل الفعالية: انضم الآن، طلب انضمام، أين يقع (مغلق)، مطلوب توثيق الهوية',
        },
        'mobile',
        {
          en: 'One button reveals the exact access rule',
          ar: 'زر واحد يوضّح شرط الدخول بدقة',
        }
      ),
      customSrc: '/assets/aistudio/Mobile_UX_access_rule_comparison_12dbb73f_2K_164109f5.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'mixed-miles',
        'decision-2',
        1600,
        900,
        {
          en: 'Mixed Miles Decision 02 frictionless event checkout flow resolving directly into an instant scannable QR ticket pass',
          ar: 'القرار ٠٢ في Mixed Miles لمسار الدفع السلس الذي ينتهي مباشرة بإصدار تذكرة QR للدخول',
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
      customSrc: '/assets/aistudio/Create_mobile_UX_flow_presentation_c593a455_2K_a0920448.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'mixed-miles',
        'system',
        1600,
        900,
        {
          en: 'Mixed Miles design system showcase detailing semantic color tokens, mobile typography scale, 8px spatial grid, and the 11 core reusable components',
          ar: 'نظام تصميم Mixed Miles يوضّح متغيّرات الألوان الدلالية ومقياس الخطوط والشبكة و١١ مكوّناً أساسياً قابلاً لإعادة الاستخدام',
        },
        {
          en: 'System · Tokens and the 11 core components',
          ar: 'النظام · المتغيّرات و١١ مكوّناً أساسياً',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/Design_system_showcase_slide_cre__d6468dbf_2K_1f35a8ad.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'mixed-miles',
        'final-1',
        1600,
        1200,
        { en: 'Mixed Miles splash screen and dual onboarding showcase screens', ar: 'شاشات البداية والتعريف في تطبيق Mixed Miles' },
        { en: 'Final 01 · Splash and onboarding', ar: 'الشاشة النهائية ٠١ · البداية والتعريف' },
        'mobile'
      ),
      customSrc: '/assets/aistudio/Mobile_UI_presentation_mockup_d6da33aa_2K_1a1e72ed.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'mixed-miles',
        'final-2',
        1600,
        1200,
        { en: 'Mixed Miles account registration and 6-digit OTP email verification screens', ar: 'شاشات التسجيل والتحقق برمز OTP في تطبيق Mixed Miles' },
        { en: 'Final 02 · Sign up and OTP', ar: 'الشاشة النهائية ٠٢ · التسجيل ورمز التحقق' },
        'mobile'
      ),
      customSrc: '/assets/aistudio/Mobile_UI_presentation_mockup_di__b4a6af30_2K_003f2da4.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'mixed-miles',
        'final-3',
        1600,
        1200,
        { en: 'Mixed Miles member profile editing and account settings screens', ar: 'شاشات إعداد وتعديل الملف الشخصي وإعدادات الحساب في Mixed Miles' },
        { en: 'Final 03 · Profile setup', ar: 'الشاشة النهائية ٠٣ · إعداد الملف الشخصي' },
        'mobile'
      ),
      customSrc: '/assets/aistudio/Mobile_UI_presentation_mockup_d7286ce4_2K_03544353.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'mixed-miles',
        'final-4',
        1600,
        1200,
        { en: 'Mixed Miles Explore events and gatherings feed screen with category filters', ar: 'واجهة استكشاف الفعاليات والتجمعات مع فلاتر التصنيف في Mixed Miles' },
        { en: 'Final 04 · Explore', ar: 'الشاشة النهائية ٠٤ · الاستكشاف' },
        'mobile'
      ),
      customSrc: '/assets/aistudio/Mixed_Miles_UI_presentation_mockup_34a90ab4_2K_87aee8ea.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'mixed-miles',
        'final-5',
        1600,
        1200,
        { en: 'Mixed Miles membership subscription plans comparing monthly and annual member benefits with QR pass confirmation', ar: 'خطط الاشتراك والعضوية في Mixed Miles مع مقارنة مزايا الاشتراك الشهري والسنوي وتأكيد بطاقة QR' },
        { en: 'Final 05 · Subscription plans', ar: 'الشاشة النهائية ٠٥ · خطط الاشتراك' },
        'mobile'
      ),
      customSrc: '/assets/aistudio/Membership_subscription_plans_UI__66211333_2K_7172f7f2.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'mixed-miles',
        'final-6',
        1600,
        1200,
        { en: 'Mixed Miles booking flow from Explore and event detail into the scannable QR ticket screen', ar: 'مسار الحجز وإصدار تذكرة الفعالية QR في Mixed Miles' },
        { en: 'Final 06 · Ticket', ar: 'الشاشة النهائية ٠٦ · التذكرة' },
        'mobile'
      ),
      customSrc: '/assets/aistudio/Mobile_UI_ticket_presentation_mo__400f1751_2K_0208205a.jpg',
      imageFit: 'contain',
      imagePaddingClass: 'p-0',
      surfaceVariant: 'light',
      surfaceBg: '#FAF5FA',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
  ],

  'mini-market': [
    {
      ...imgItem(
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
      customSrc: '/assets/aistudio/Mini_Market_UI_presentation_show__30729f6a_25f0a376.jpg',
      surfaceVariant: 'light',
      rounded: true,
    },
    {
      ...imgItem(
        'mini-market',
        'before',
        1600,
        900,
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
      customSrc: '/assets/aistudio/image_55237109.png',
      surfaceVariant: 'light',
      rounded: true,
    },
    {
      ...imgItem(
        'mini-market',
        'decision-1',
        1600,
        900,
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
      customSrc: '/assets/aistudio/image_56a4b866.png',
      surfaceVariant: 'light',
      surfaceBg: '#F4F7F5',
    },
    {
      ...imgItem(
        'mini-market',
        'decision-3',
        1600,
        900,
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
      customSrc: '/assets/aistudio/image_9da03304.png',
      surfaceVariant: 'light',
      surfaceBg: '#F4F7F5',
    },
    {
      ...imgItem(
        'mini-market',
        'system',
        1600,
        900,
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
      customSrc: '/assets/aistudio/image_adab3f66.png',
      surfaceVariant: 'light',
      surfaceBg: '#F4F7F5',
    },
    {
      ...imgItem(
        'mini-market',
        'final-1',
        1600,
        900,
        { en: 'Mini Market final app screen 01', ar: 'الشاشة النهائية ٠١ لتطبيق Mini Market' },
        { en: 'Final 01 · Customer storefront & categories', ar: 'الشاشة النهائية ٠١ · واجهة المتجر والتصنيفات' },
        'mobile'
      ),
      customSrc: '/assets/aistudio/image_da45d349.png',
      surfaceVariant: 'light',
      surfaceBg: '#F4F7F5',
      hoverScale: '1.03',
    },
    {
      ...imgItem(
        'mini-market',
        'final-2',
        1600,
        900,
        { en: 'Mini Market final app screen 02', ar: 'الشاشة النهائية ٠٢ لتطبيق Mini Market' },
        { en: 'Final 02 · Product detail & quick add', ar: 'الشاشة النهائية ٠٢ · تفاصيل المنتج والإضافة السريعة' },
        'mobile'
      ),
      customSrc: '/assets/aistudio/image_880c2f77.png',
      surfaceVariant: 'light',
      surfaceBg: '#F4F7F5',
      hoverScale: '1.03',
    },
    {
      ...imgItem(
        'mini-market',
        'final-3',
        1600,
        900,
        { en: 'Mini Market final app screen 03', ar: 'الشاشة النهائية ٠٣ لتطبيق Mini Market' },
        { en: 'Final 03 · Cart & shop selection', ar: 'الشاشة النهائية ٠٣ · السلة واختيار المتجر' },
        'mobile'
      ),
      customSrc: '/assets/aistudio/image_31182628.png',
      surfaceVariant: 'light',
      surfaceBg: '#F4F7F5',
      hoverScale: '1.03',
    },
    {
      ...imgItem(
        'mini-market',
        'final-4',
        1600,
        900,
        { en: 'Mini Market final app screen 04', ar: 'الشاشة النهائية ٠٤ لتطبيق Mini Market' },
        { en: 'Final 04 · Live customer-to-shop order chat', ar: 'الشاشة النهائية ٠٤ · محادثة الطلب المباشرة' },
        'mobile'
      ),
      customSrc: '/assets/aistudio/image_391470e7.png',
      surfaceVariant: 'light',
      surfaceBg: '#F4F7F5',
      hoverScale: '1.03',
    },
    {
      ...imgItem(
        'mini-market',
        'final-5',
        1600,
        900,
        { en: 'Mini Market final app screen 05', ar: 'الشاشة النهائية ٠٥ لتطبيق Mini Market' },
        { en: 'Final 05 · Shop owner order management', ar: 'الشاشة النهائية ٠٥ · إدارة طلبات صاحب المتجر' },
        'mobile-split'
      ),
      customSrc: '/assets/aistudio/image_927481cc.png',
      surfaceVariant: 'light',
      surfaceBg: '#F4F7F5',
      hoverScale: '1.03',
    },
    {
      ...imgItem(
        'mini-market',
        'final-6',
        1600,
        900,
        { en: 'Mini Market final app screen 06', ar: 'الشاشة النهائية ٠٦ لتطبيق Mini Market' },
        { en: 'Final 06 · Stock & expiry dashboard view', ar: 'الشاشة النهائية ٠٦ · لوحة المخزون والصلاحية' },
        'matrix'
      ),
      customSrc: '/assets/aistudio/Mini_Market_Product_Details_Dashboard_60ab91bd.png',
      surfaceVariant: 'light',
      surfaceBg: '#F4F7F5',
      hoverScale: '1.03',
    },
  ],

  glimsy: [
    {
      ...imgItem(
        'glimsy',
        'hero',
        1600,
        900,
        {
          en: 'Glimsy Arabic-first social app hero showcase featuring stories, feed, community chat, and live calls',
          ar: 'لقطة رئيسية لتطبيق Glimsy الاجتماعي العربي تعرض القصص والخلاصة والمجتمعات والمحادثات والمكالمات المباشرة',
        },
        {
          en: 'Hero frame · Glimsy (Social)',
          ar: 'لقطة رئيسية · Glimsy (تطبيق اجتماعي)',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/hero_frame_8a5aa590.jpg',
      surfaceVariant: 'light',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'glimsy',
        'before',
        1600,
        900,
        {
          en: 'Glimsy scope and product structure mapping Home Feed, Stories, Communities, Direct Chat, and Voice & Video Calls',
          ar: 'نطاق Glimsy وبنية المنتج التي تربط الخلاصة الرئيسية والقصص والمجتمعات والمحادثات والمكالمات الصوتية والمرئية',
        },
        {
          en: 'Problem framing · Glimsy scope and user structure',
          ar: 'تأطير المشكلة · نطاق Glimsy وبنية المستخدمين',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/02___Problem_framing___Glimsy_scope_and_user_structure_f0869295.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8F7FC',
      rounded: true,
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        'glimsy',
        'decision-1',
        1600,
        900,
        {
          en: 'Glimsy primary workflow architecture highlighting Arabic-first RTL flow and bottom-bar clarity',
          ar: 'معمارية التدفق الأساسي في Glimsy التي توضّح القراءة العربية RTL ووضوح شريط التنقل السفلي',
        },
        {
          en: 'Decision 01 · Primary workflow architecture',
          ar: 'القرار ٠١ · معمارية التدفق الأساسي',
        },
        'mobile',
        {
          en: 'Core structure maps directly to user roles',
          ar: 'البنية الأساسية تتطابق مباشرة مع أدوار المستخدمين',
        }
      ),
      customSrc: '/assets/aistudio/primary_workflow_decesion_1_72a4e426.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8F7FC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'glimsy',
        'decision-2',
        1600,
        1200,
        {
          en: 'Glimsy information hierarchy and navigation with top stories strip and prominent primary creation CTA',
          ar: 'تسلسل المعلومات والتنقل في Glimsy مع شريط القصص العلوي وزر الإنشاء الأساسي في متناول اليد',
        },
        {
          en: 'Decision 02 · Information hierarchy and navigation',
          ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل',
        },
        'marketplace',
        {
          en: 'Clear hierarchy keeps primary actions visible',
          ar: 'التسلسل الواضح يُبقي الإجراءات الرئيسية ظاهرة',
        }
      ),
      customSrc: '/assets/aistudio/information_hierachy_db811efc.jpg',
      imageFit: 'contain',
      surfaceVariant: 'light',
      surfaceBg: '#F8F7FC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'glimsy',
        'decision-3',
        1600,
        1200,
        {
          en: 'Glimsy component consistency across messages and chat info with unified action controls and live status states',
          ar: 'اتساق المكوّنات في Glimsy عبر شاشات الرسائل وتفاصيل المحادثة مع عناصر تحكم موحدة وحالات اتصال حية',
        },
        {
          en: 'Decision 03 · Component consistency across states',
          ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات',
        },
        'mobile',
        {
          en: 'States stay consistent across screens',
          ar: 'الحالات تبقى متسقة عبر جميع الشاشات',
        }
      ),
      customSrc: '/assets/aistudio/Creating_mobile_UI_showcase_card_33357f4e_2K_8962a54d.jpg',
      imageFit: 'contain',
      surfaceVariant: 'light',
      surfaceBg: '#F3F2F8',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'glimsy',
        'flow',
        1600,
        900,
        {
          en: 'Glimsy core user journeys across content discovery, community engagement, and real-time connection',
          ar: 'الرحلات الأساسية في Glimsy عبر استكشاف المحتوى والتفاعل المجتمعي والتواصل الفوري',
        },
        {
          en: 'User flow · Core Glimsy journeys',
          ar: 'تدفق المستخدم · الرحلات الأساسية في Glimsy',
        },
        'mobile-split'
      ),
      customSrc: '/assets/aistudio/06___User_flow___Core_Glimsy_journeys_e9ce3238.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8F7FC',
      rounded: true,
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        'glimsy',
        'system',
        1600,
        900,
        {
          en: 'Glimsy design system v1.0 covering brand color tokens, Arabic RTL typography scale, social primitives, and chat & call controls',
          ar: 'نظام تصميم Glimsy v1.0 الذي يضم متغيّرات الألوان ومقياس الخطوط العربية RTL والعناصر الاجتماعية وعناصر المحادثة والمكالمات',
        },
        {
          en: 'Design system · Reusable tokens and UI primitives',
          ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/design_system_000b13f0.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8F7FC',
      rounded: true,
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        'glimsy',
        'final-1',
        1600,
        1000,
        {
          en: 'Glimsy final screen 01 showing primary feed and fullscreen story view',
          ar: 'الشاشة النهائية ٠١ لتطبيق Glimsy التي تعرض الخلاصة الرئيسية وعرض القصص',
        },
        {
          en: 'Final screen 01 · Glimsy primary view',
          ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ Glimsy',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/primary_screen_solution_01_cc01d6d3.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8F7FC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'glimsy',
        'final-2',
        1600,
        1000,
        {
          en: 'Glimsy final screen 02 showing Group Info and Chat Info detail workflows',
          ar: 'الشاشة النهائية ٠٢ لتطبيق Glimsy التي تعرض تفاصيل المجموعة وتفاصيل المحادثة',
        },
        {
          en: 'Final screen 02 · Glimsy detail workflow',
          ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في Glimsy',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/detail_workflow_solution_02_59d74354.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8F7FC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'glimsy',
        'final-3',
        1600,
        1000,
        {
          en: 'Glimsy final screen 03 showing My Profile and Messages available states',
          ar: 'الشاشة النهائية ٠٣ لتطبيق Glimsy التي تعرض الملف الشخصي والرسائل',
        },
        {
          en: 'Final screen 03 · Glimsy responsive state',
          ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ Glimsy',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/10___Final_screen_03___Glimsy_profile_and_available_states_2975a20d.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8F7FC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
  ],

  qa3aa: [
    {
      ...imgItem(
        'qa3aa',
        'hero',
        1600,
        900,
        {
          en: 'Qa3aa Arabic-first events marketplace mobile app and owner dashboard showcase',
          ar: 'لقطة رئيسية لمنصة قاعة لحجز القاعات تعرض تطبيق العملاء ولوحة تحكم مالك القاعة',
        },
        {
          en: 'Hero frame · Qa3aa (Events marketplace)',
          ar: 'لقطة رئيسية · Qa3aa (سوق قاعات المناسبات)',
        },
        'mobile-split'
      ),
      customSrc: '/assets/aistudio/hero_frame__2__23790893.jpg',
      surfaceVariant: 'light',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'qa3aa',
        'before',
        1600,
        900,
        {
          en: 'Qa3aa scope and user structure connecting marketplace core with Customers, Venue Owners, Service Providers, and Platform Admin',
          ar: 'نطاق قاعة وبنية المستخدمين التي تربط نواة السوق بالعملاء ومُلّاك القاعات ومقدّمي الخدمات وإدارة المنصة',
        },
        {
          en: 'Problem framing · Qa3aa scope and user structure',
          ar: 'تأطير المشكلة · نطاق Qa3aa وبنية المستخدمين',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/scope_problem_framing_12f816f2.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#FAF9F6',
      rounded: true,
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        'qa3aa',
        'decision-1',
        1600,
        900,
        {
          en: 'Qa3aa primary workflow architecture highlighting role-tailored workspaces and unified booking context',
          ar: 'معمارية التدفق الأساسي في قاعة التي توضّح مساحات العمل المخصّصة حسب الدور وسياق الحجز الموحّد',
        },
        {
          en: 'Decision 01 · Primary workflow architecture',
          ar: 'القرار ٠١ · معمارية التدفق الأساسي',
        },
        'mobile',
        {
          en: 'Core structure maps directly to user roles',
          ar: 'البنية الأساسية تتطابق مباشرة مع أدوار المستخدمين',
        }
      ),
      customSrc: '/assets/aistudio/Decision_01___Primary_workflow_architecture_527045d7.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#FAF9F6',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'qa3aa',
        'decision-2',
        1600,
        1200,
        {
          en: 'Qa3aa information hierarchy and navigation with scannable venue specs and persistent booking CTA',
          ar: 'تسلسل المعلومات والتنقل في قاعة مع مواصفات القاعة الواضحة وزر الحجز الثابت',
        },
        {
          en: 'Decision 02 · Information hierarchy and navigation',
          ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل',
        },
        'marketplace',
        {
          en: 'Clear hierarchy keeps primary actions visible',
          ar: 'التسلسل الواضح يُبقي الإجراءات الرئيسية ظاهرة',
        }
      ),
      customSrc: '/assets/aistudio/04_decision_02_hierarchy.png___Decision_02___Information_hierarchy_and_ed2aa711.jpg',
      imageFit: 'contain',
      surfaceVariant: 'light',
      surfaceBg: '#FAF9F6',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'qa3aa',
        'decision-3',
        1600,
        1200,
        {
          en: 'Qa3aa component consistency across owner request queue and detailed booking view',
          ar: 'اتساق المكوّنات في قاعة عبر قائمة طلبات المالك وصفحة تفاصيل الحجز',
        },
        {
          en: 'Decision 03 · Component consistency across states',
          ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات',
        },
        'matrix',
        {
          en: 'States stay consistent across screens',
          ar: 'الحالات تبقى متسقة عبر جميع الشاشات',
        }
      ),
      customSrc: '/assets/aistudio/5._05_decision_03_consistency.png___Decision_03___Component_consistency_across_states_4bcb496d.jpg',
      imageFit: 'contain',
      surfaceVariant: 'light',
      surfaceBg: '#FAF9F6',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'qa3aa',
        'flow',
        1600,
        900,
        {
          en: 'Qa3aa core user journeys across Customer App, Venue Owner Portal, and Service Provider & Admin tracks',
          ar: 'الرحلات الأساسية في قاعة عبر مسارات تطبيق العملاء وبوابة مالك القاعة ومقدّم الخدمة والمشرف',
        },
        {
          en: 'User flow · Core Qa3aa journeys',
          ar: 'تدفق المستخدم · الرحلات الأساسية في Qa3aa',
        },
        'mobile-split'
      ),
      customSrc: '/assets/aistudio/Create_user_flow_diagram_17a65b7e_00f55b30.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#FAF9F6',
      rounded: true,
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        'qa3aa',
        'system',
        1600,
        900,
        {
          en: 'Qa3aa design system spec sheet covering brand colors, bilingual typography scale, marketplace cards, and dashboard operations',
          ar: 'ورقة نظام تصميم قاعة التي تضم الألوان ومقياس الخطوط ثنائي اللغة وبطاقات المنصة وعناصر لوحة التحكم',
        },
        {
          en: 'Design system · Reusable tokens and UI primitives',
          ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/Create_Design_System_Sheet_39ba08e0_d5323805.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#FAF9F6',
      rounded: true,
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        'qa3aa',
        'final-1',
        1600,
        1000,
        {
          en: 'Qa3aa final screen 01 showing customer home discovery and search & filters mobile screens',
          ar: 'الشاشة النهائية ٠١ لتطبيق قاعة التي تعرض الصفحة الرئيسية للعملاء وشاشة البحث والتصفية',
        },
        {
          en: 'Final screen 01 · Qa3aa primary view',
          ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ Qa3aa',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/Final_screen_01___Qa3aa_primary_view_9b8abbaf.jpg',
      imageFit: 'contain',
      surfaceVariant: 'light',
      surfaceBg: '#F8F7F3',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'qa3aa',
        'final-2',
        1600,
        1000,
        {
          en: 'Qa3aa final screen 02 showing venue & package exploration and selected package detail screens',
          ar: 'الشاشة النهائية ٠٢ لتطبيق قاعة التي تعرض استكشاف الباقات وتفاصيل الباقة المختارة',
        },
        {
          en: 'Final screen 02 · Qa3aa detail workflow',
          ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في Qa3aa',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/Designing_mobile_UI_showcase_card_9ad25546_4265baef.jpg',
      imageFit: 'contain',
      surfaceVariant: 'light',
      surfaceBg: '#F8F7F3',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'qa3aa',
        'final-3',
        1600,
        1000,
        {
          en: 'Qa3aa final screen 03 showing responsive ecosystem across desktop admin/owner dashboards and mobile companion apps',
          ar: 'الشاشة النهائية ٠٣ لمنصة قاعة التي تعرض التجاوب عبر لوحات تحكم الويب وتطبيقات الجوال المرافقة',
        },
        {
          en: 'Final screen 03 · Qa3aa responsive state',
          ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ Qa3aa',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/Final_screen_03___Qa3aa_responsive_state_ae1f87d4.jpg',
      imageFit: 'contain',
      surfaceVariant: 'light',
      surfaceBg: '#F8F7F3',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
  ],

  'skills-bank': [
    {
      ...imgItem(
        'skills-bank',
        'hero',
        1600,
        900,
        {
          en: 'Skills Bank corporate training website hero showcase presenting bilingual homepage and client trust section',
          ar: 'لقطة رئيسية لموقع Skills Bank للتدريب المؤسسي تعرض الصفحة الرئيسية ثنائية اللغة وقسم ثقة العملاء',
        },
        {
          en: 'Hero frame · Skills Bank (Training)',
          ar: 'لقطة رئيسية · Skills Bank (التدريب المؤسسي)',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/Hero_section_f84a0250.jpg',
      surfaceVariant: 'light',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'skills-bank',
        'before',
        1600,
        900,
        {
          en: 'Skills Bank context and problem framing transforming a static catalogue into a structured B2B portal across catalog, workshops calendar, bilingual parity, and enterprise inquiry flow',
          ar: 'تأطير السياق والمشكلة في Skills Bank بتحويل الكتالوج الثابت إلى بوابة B2B منظّمة تضم البرامج وتقويم ورش العمل والتوازي ثنائي اللغة وتدفق طلبات الشركات',
        },
        {
          en: 'Problem framing · Skills Bank scope and user structure',
          ar: 'تأطير المشكلة · نطاق Skills Bank وبنية المستخدمين',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/02_context_problem_framing_aa819b6e.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        'skills-bank',
        'decision-1',
        1600,
        900,
        {
          en: 'Skills Bank primary workflow architecture connecting corporate training programs discovery and public workshops calendar with date and location filters',
          ar: 'معمارية التدفق الأساسي في Skills Bank التي تربط مسارات البرامج التدريبية للشركات بتقويم ورش العمل العامة وفلاتر التاريخ والموقع',
        },
        {
          en: 'Decision 01 · Primary workflow architecture',
          ar: 'القرار ٠١ · معمارية التدفق الأساسي',
        },
        'website',
        {
          en: 'Core structure maps directly to user roles',
          ar: 'البنية الأساسية تتطابق مباشرة مع أدوار المستخدمين',
        }
      ),
      customSrc: '/assets/aistudio/03_decision_01_workflow_cc09d3bf.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'skills-bank',
        'decision-2',
        1600,
        1200,
        {
          en: 'Skills Bank information hierarchy and navigation featuring scannable workshop metadata and persistent above-the-fold booking CTA',
          ar: 'تسلسل المعلومات والتنقل في Skills Bank مع إبراز بيانات الورشة القابلة للمسح السريع وزر الحجز الثابت أعلى الصفحة',
        },
        {
          en: 'Decision 02 · Information hierarchy and navigation',
          ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل',
        },
        'marketplace',
        {
          en: 'Clear hierarchy keeps primary actions visible',
          ar: 'التسلسل الواضح يُبقي الإجراءات الرئيسية ظاهرة',
        }
      ),
      customSrc: '/assets/aistudio/decesion2_primary_workflow_f95e7ef5.jpg',
      imageFit: 'contain',
      imagePaddingClass: 'p-3',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'skills-bank',
        'decision-3',
        1600,
        1200,
        {
          en: 'Skills Bank component consistency and bilingual localization readiness across public workshops calendar and Arabic RTL parity requirements',
          ar: 'اتساق المكوّنات وجاهزية التعريب في Skills Bank عبر تقويم ورش العمل ومتطلبات التوازي العربي RTL',
        },
        {
          en: 'Decision 03 · Component consistency across states',
          ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات',
        },
        'matrix',
        {
          en: 'States stay consistent across screens',
          ar: 'الحالات تبقى متسقة عبر جميع الشاشات',
        }
      ),
      customSrc: '/assets/aistudio/05_decision_03_consistency_d03f0d3e.jpg',
      imageFit: 'contain',
      imagePaddingClass: 'p-3',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'skills-bank',
        'flow',
        1600,
        900,
        {
          en: 'Skills Bank user flow mapping public workshop registration, corporate service discovery, and training program discovery journeys',
          ar: 'تدفق المستخدم في Skills Bank الذي يوضح رحلات تسجيل ورش العمل العامة واستكشاف خدمات الشركات وتصفح البرامج التدريبية',
        },
        {
          en: 'User flow · Core Skills Bank journeys',
          ar: 'تدفق المستخدم · الرحلات الأساسية في Skills Bank',
        },
        'mobile-split'
      ),
      customSrc: '/assets/aistudio/06_user_flow_journeys_eb701da3.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        'skills-bank',
        'system',
        1600,
        900,
        {
          en: 'Skills Bank design system sheet covering brand and semantic colors, typography reference, training & calendar cards, and navigation & booking controls',
          ar: 'ورقة نظام التصميم لـ Skills Bank التي تضم الألوان الدلالية ومقياس الخطوط وبطاقات التدريب والتقويم وعناصر التنقل والحجز',
        },
        {
          en: 'Design system · Reusable tokens and UI primitives',
          ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/07_design_system_613f50c2.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        'skills-bank',
        'final-1',
        1600,
        1000,
        {
          en: 'Skills Bank final screen 01 showing the corporate training homepage value proposition and trusted clients logo band',
          ar: 'الشاشة النهائية ٠١ لموقع Skills Bank التي تعرض الصفحة الرئيسية وعرض القيمة وشعارات العملاء',
        },
        {
          en: 'Final screen 01 · Skills Bank primary view',
          ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ Skills Bank',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/08_final_01_f66aa9c5.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'skills-bank',
        'final-2',
        1600,
        1000,
        {
          en: 'Skills Bank final screen 02 showing the public workshops calendar and workshop registration form workflow',
          ar: 'الشاشة النهائية ٠٢ لموقع Skills Bank التي تعرض تقويم ورش العمل العامة ونموذج التسجيل في الورشة',
        },
        {
          en: 'Final screen 02 · Skills Bank detail workflow',
          ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في Skills Bank',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/09_final_02_d404e4a3.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'skills-bank',
        'final-3',
        1600,
        1000,
        {
          en: 'Skills Bank final screen 03 showing the services architecture page and core services structure',
          ar: 'الشاشة النهائية ٠٣ لموقع Skills Bank التي تعرض صفحة معمارية الخدمات وبنية الخدمات الأساسية',
        },
        {
          en: 'Final screen 03 · Skills Bank responsive state',
          ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ Skills Bank',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/10_final_03_1b9b17bd.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
  ],

  peip: [
    {
      ...imgItem(
        'peip',
        'hero',
        1600,
        900,
        {
          en: 'PEIP Smart Patient Experience Platform hero showcase presenting admin dashboard monitor and AI call mobile assistant across Clinic Staff, Quality Manager, and System Admin roles',
          ar: 'لقطة رئيسية لمنصة PEIP الذكية لتجربة المرضى تعرض لوحة تحكم المشرف ومساعد المكالمات بالذكاء الاصطناعي عبر أدوار طاقم العيادة ومدير الجودة ومدير النظام',
        },
        {
          en: 'Hero frame · PEIP (Healthcare)',
          ar: 'لقطة رئيسية · PEIP (الرعاية الصحية)',
        },
        'matrix'
      ),
      customSrc: '/src/assets/images/peip_editorial_hero_1797378266244.jpg',
      surfaceVariant: 'light',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'peip',
        'before',
        1600,
        900,
        {
          en: 'PEIP scope and problem framing connecting the shared feedback engine and patient touchpoints with Clinic Staff, Healthcare Quality Manager, and System Admin operations',
          ar: 'تأطير المشكلة ونطاق PEIP الذي يربط محرك الملاحظات الموحّد ونقاط تواصل المرضى بأدوار طاقم العيادة ومدير الجودة ومدير النظام',
        },
        {
          en: 'Problem framing · PEIP scope and user structure',
          ar: 'تأطير المشكلة · نطاق PEIP وبنية المستخدمين',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/02_context_problem_framing__1__447af9fd.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        'peip',
        'decision-1',
        1600,
        900,
        {
          en: 'PEIP primary workflow architecture illustrating role-scoped Super Admin and Facility Admin workspaces with unified AI call and SMS feed',
          ar: 'معمارية التدفق الأساسي في PEIP التي توضّح مساحات العمل المخصّصة لمدير المنصة ومدير المنشأة مع خلاصة المكالمات والرسائل الموحّدة',
        },
        {
          en: 'Decision 01 · Primary workflow architecture',
          ar: 'القرار ٠١ · معمارية التدفق الأساسي',
        },
        'matrix',
        {
          en: 'Core structure maps directly to user roles',
          ar: 'البنية الأساسية تتطابق مباشرة مع أدوار المستخدمين',
        }
      ),
      customSrc: '/assets/aistudio/Creating_PEIP_UX_showcase_graphic_37537a42_f457593f.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'peip',
        'decision-2',
        1600,
        1200,
        {
          en: 'PEIP information hierarchy and navigation prioritizing urgent patient feedback sentiment flags and visible campaign follow-up triggers',
          ar: 'تسلسل المعلومات والتنقل في PEIP مع إبراز تنبيهات مشاعر المرضى العاجلة وأزرار الحملات والمتابعة الفورية',
        },
        {
          en: 'Decision 02 · Information hierarchy and navigation',
          ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل',
        },
        'marketplace',
        {
          en: 'Clear hierarchy keeps primary actions visible',
          ar: 'التسلسل الواضح يُبقي الإجراءات الرئيسية ظاهرة',
        }
      ),
      customSrc: '/assets/aistudio/Creating_UX_showcase_graphic_b884fd64_cdb7bab5.jpg',
      imageFit: 'contain',
      imagePaddingClass: 'p-3',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'peip',
        'decision-3',
        1600,
        1200,
        {
          en: 'PEIP component consistency comparing AI Call Feedback and SMS Feedback dashboards with unified channel tokens and predictable status indicators',
          ar: 'اتساق المكوّنات في PEIP عبر مقارنتي لوحتي مكالمات الذكاء الاصطناعي والرسائل النصية مع رموز قنوات موحّدة وحالات متابعة متسقة',
        },
        {
          en: 'Decision 03 · Component consistency across states',
          ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات',
        },
        'matrix',
        {
          en: 'States stay consistent across screens',
          ar: 'الحالات تبقى متسقة عبر جميع الشاشات',
        }
      ),
      customSrc: '/assets/aistudio/Create_UX_showcase_graphic_939178a2_ae17b0d3.jpg',
      imageFit: 'contain',
      imagePaddingClass: 'p-3',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'peip',
        'flow',
        1600,
        900,
        {
          en: 'PEIP core user journeys across Collection, Review, and Governance tracks from post-visit AI call and SMS outreach to issue resolution',
          ar: 'تدفق المستخدم في PEIP عبر مسارات الجمع والمراجعة والحوكمة من التواصل بعد الزيارة بالمكالمات والرسائل حتى إغلاق الملاحظة',
        },
        {
          en: 'User flow · Core PEIP journeys',
          ar: 'تدفق المستخدم · الرحلات الأساسية في PEIP',
        },
        'mobile-split'
      ),
      customSrc: '/assets/aistudio/06_user_flow_journeys__1__6de50ef6.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        'peip',
        'system',
        1600,
        900,
        {
          en: 'PEIP Clinical Core v1.4 design system covering healthcare brand and sentiment color tokens, clinical typography scale, AI transcript/SMS thread components, and role navigation',
          ar: 'نظام التصميم السريري Clinical Core v1.4 لمنصة PEIP الذي يضم متغيّرات الألوان ومقياس الخطوط ومكوّنات النصوص والرسائل وشريط تنقل الأدوار',
        },
        {
          en: 'Design system · Reusable tokens and UI primitives',
          ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/Design_system_layout_sheet_f16bafc1_6c6da289.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        'peip',
        'final-1',
        1600,
        1000,
        {
          en: 'PEIP final screen 01 showing the Platform Super Admin Dashboard overview with hospital metrics, monthly survey volume trend, and ranking charts',
          ar: 'الشاشة النهائية ٠١ لمنصة PEIP التي تعرض لوحة تحكم المشرف العام بمؤشرات المستشفيات والاتجاهات الشهرية وتصنيف المنشآت',
        },
        {
          en: 'Final screen 01 · PEIP primary view',
          ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ PEIP',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/Create_web_UI_showcase_card_17548f7a_21678f2c.jpg',
      imageFit: 'contain',
      imagePaddingClass: 'p-0',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'peip',
        'final-2',
        1600,
        1000,
        {
          en: 'PEIP final screen 02 showing the AI voice call transcript, automated sentiment analysis, and support assignment workflow',
          ar: 'الشاشة النهائية ٠٢ لمنصة PEIP التي تعرض تفريغ مكالمة الذكاء الاصطناعي وتحليل المشاعر وتوجيه المهام للفريق المختص',
        },
        {
          en: 'Final screen 02 · PEIP detail workflow',
          ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في PEIP',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/Create_web_UI_showcase_card_a7823445_d05738a7.jpg',
      imageFit: 'contain',
      imagePaddingClass: 'p-0',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'peip',
        'final-3',
        1600,
        1000,
        {
          en: 'PEIP final screen 03 showing the responsive mobile overview dashboard alongside the SMS patient feedback survey conversation',
          ar: 'الشاشة النهائية ٠٣ لمنصة PEIP التي تعرض لوحة المتابعة المتجاوبة على الجوال إلى جانب محادثة استبيان المريض عبر الرسائل النصية',
        },
        {
          en: 'Final screen 03 · PEIP responsive state',
          ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ PEIP',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/UI_showcase_card_displaying_iPhones_e2014fff_c11ad74f.jpg',
      imageFit: 'contain',
      imagePaddingClass: 'p-0',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
  ],

  vocacy: [
    {
      ...imgItem(
        'vocacy',
        'hero',
        1600,
        900,
        {
          en: 'Vocacy corporate talent and learning & development platform desktop, tablet, and mobile responsive hero showcase',
          ar: 'لقطة رئيسية لمنصة Vocacy لتطوير المواهب والتعلّم المؤسسي تعرض التصميم المتجاوب على سطح المكتب والجهاز اللوحي والجوال',
        },
        {
          en: 'Hero frame · Vocacy (Corporate L&D)',
          ar: 'لقطة رئيسية · Vocacy (تطوير المواهب والتعلّم المؤسسي)',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/Creating_website_UI_presentation__c202f38d_2K_2d83c7ce.jpg',
      surfaceVariant: 'light',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'vocacy',
        'before',
        1600,
        900,
        {
          en: 'Vocacy problem framing and audience architecture unifying Enterprise HR & L&D Directors and Corporate Teams & Learners',
          ar: 'تأطير المشكلة وهيكلة الجمهور في Vocacy التي توحّد احتياجات مديري الموارد البشرية والتعلّم المؤسسي والفرق المتعلّمة',
        },
        {
          en: 'Problem framing · Vocacy scope and user structure',
          ar: 'تأطير المشكلة · نطاق Vocacy وبنية المستخدمين',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/Edit_presentation_slide_logos_4d911a60_2K_e939197e.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        'vocacy',
        'decision-1',
        1600,
        900,
        {
          en: 'Vocacy Decision 01 showing role-mapped navigation and program discovery leading to enterprise demo request',
          ar: 'القرار ٠١ في Vocacy الذي يوضّح التنقل المرتبط بالأدوار واستكشاف البرامج وصولاً إلى طلب العرض التجريبي',
        },
        {
          en: 'Decision 01 · Primary workflow architecture',
          ar: 'القرار ٠١ · معمارية التدفق الأساسي',
        },
        'website',
        {
          en: 'Core structure maps directly to user roles',
          ar: 'البنية الأساسية تتطابق مباشرة مع أدوار المستخدمين',
        }
      ),
      customSrc: '/assets/aistudio/Edit_presentation_slide_logos_an__1cc85b7c_2K_2e8abe18.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'vocacy',
        'decision-2',
        1600,
        900,
        {
          en: 'Vocacy Decision 02 highlighting visual hierarchy, global navigation, scannable value proposition, high-contrast primary CTA, and structured program cards',
          ar: 'القرار ٠٢ في Vocacy الذي يبرز التسلسل البصري والتنقل العام وعرض القيمة الواضح وزر الدعوة الأساسي وبطاقات البرامج',
        },
        {
          en: 'Decision 02 · Information hierarchy and navigation',
          ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل',
        },
        'marketplace',
        {
          en: 'Clear hierarchy keeps primary actions visible',
          ar: 'التسلسل الواضح يُبقي الإجراءات الرئيسية ظاهرة',
        }
      ),
      customSrc: '/assets/aistudio/Create_UI_comparison_showcase_18a773fe_2K_8fe896ca.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'vocacy',
        'decision-3',
        1600,
        900,
        {
          en: 'Vocacy Decision 03 documenting interactive component states across default, hover, active, and focus/error states for buttons, inputs, checkboxes, nav links, and feature cards',
          ar: 'القرار ٠٣ في Vocacy الذي يوثّق حالات المكوّنات التفاعلية عبر الافتراضي والتمرير والنشط والتركيز والخطأ للأزرار والحقول والبطاقات',
        },
        {
          en: 'Decision 03 · Component consistency across states',
          ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات',
        },
        'matrix',
        {
          en: 'States stay consistent across screens',
          ar: 'الحالات تبقى متسقة عبر جميع الشاشات',
        }
      ),
      customSrc: '/assets/aistudio/Creating_UI_component_states_sho__5848c385_2K_8edf4397.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'vocacy',
        'flow',
        1600,
        900,
        {
          en: 'Core Vocacy B2B conversion and discovery user flow from landing exploration and competency filtering to case impact validation and consultation request',
          ar: 'تدفق التحويل والاستكشاف الأساسي في Vocacy من استكشاف الصفحة الرئيسية وتصفية البرامج إلى مراجعة الأثر وطلب الاستشارة',
        },
        {
          en: 'User flow · Core Vocacy journeys',
          ar: 'تدفق المستخدم · الرحلات الأساسية في Vocacy',
        },
        'mobile-split'
      ),
      customSrc: '/assets/aistudio/Create_B2B_user_flow_diagram_6fc386ca_2K_6a7261a1.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        'vocacy',
        'system',
        1600,
        900,
        {
          en: 'Vocacy Design System v1.0 showcase covering brand and neutral color tokens, partner co-brands, corporate typography scale, spacing & grid system, and reusable primitives',
          ar: 'عرض نظام تصميم Vocacy v1.0 الذي يشمل متغيّرات الألوان ومقياس الخطوط المؤسسية ونظام الشبكة والمسافات والعناصر القابلة لإعادة الاستخدام',
        },
        {
          en: 'Design system · Reusable tokens and UI primitives',
          ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/Create_Vocacy_design_system_slide_3431caba_2K_cbbb2944.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
    },
    {
      ...imgItem(
        'vocacy',
        'final-1',
        1600,
        900,
        {
          en: 'Vocacy final screen 01 showing primary enterprise landing page and value proposition across core talent development pillars',
          ar: 'الشاشة النهائية ٠١ لموقع Vocacy التي تعرض الصفحة الرئيسية وعرض القيمة لركائز تطوير المواهب',
        },
        {
          en: 'Final screen 01 · Vocacy primary view',
          ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ Vocacy',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/UI_presentation_mockup_of_Vocacy_864b145d_2K_ee9fc392.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'vocacy',
        'final-2',
        1600,
        900,
        {
          en: 'Vocacy final screen 02 comparing hero primary navigation and scannable program catalog with multi-facet filtering and course cards',
          ar: 'الشاشة النهائية ٠٢ لموقع Vocacy التي تعرض التنقل الرئيسي وكتالوج البرامج القابل للتصفية والبحث',
        },
        {
          en: 'Final screen 02 · Vocacy detail workflow',
          ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في Vocacy',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/Create_UI_comparison_showcase_78b00943_2K_b0b6b2c3.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'vocacy',
        'final-3',
        1600,
        900,
        {
          en: 'Vocacy final screen 03 showing responsive breakpoints and adaptive grid across 768px tablet and 375px mobile layouts',
          ar: 'الشاشة النهائية ٠٣ لموقع Vocacy التي تعرض نقاط التوقف المتجاوبة والشبكة المرنة على الجهاز اللوحي 768px والجوال 375px',
        },
        {
          en: 'Final screen 03 · Vocacy responsive state',
          ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ Vocacy',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/Vocacy_UI_presentation_mockup_6a55f805_2K__1__d2a78461.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
  ],

  intelligencia: [
    {
      ...imgItem(
        'intelligencia',
        'hero',
        1600,
        900,
        {
          en: 'Intelligencia creative technology and enterprise AI solutions multi-device hero showcase on a dark neural network backdrop',
          ar: 'لقطة رئيسية لمنصة Intelligencia لحلول التقنية الإبداعية والذكاء الاصطناعي المؤسسي عبر الأجهزة على خلفية شبكية داكنة',
        },
        {
          en: 'Hero frame · Intelligencia (IT solutions)',
          ar: 'لقطة رئيسية · Intelligencia (حلول تقنية المعلومات)',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/Intelligencia_UI_presentation_he__19c33479_2K_9f0edf55.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#111010',
      borderClass: 'border-[#2E2C2A] hover:border-zinc-500',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'intelligencia',
        'before',
        1600,
        900,
        {
          en: 'Intelligencia problem framing and client ecosystem aligning Enterprise CTOs and IT Decision Makers with Digital Transformation Leads across a unified 12-service architecture',
          ar: 'تأطير المشكلة ومنظومة العملاء في Intelligencia لمواءمة مسؤولي التقنية وقادة التحول الرقمي مع معمارية موحدة تضم ١٢ خدمة تقنية',
        },
        {
          en: 'Problem framing · Intelligencia scope and user structure',
          ar: 'تأطير المشكلة · نطاق Intelligencia وبنية المستخدمين',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/UX_strategy_diagram_slide_design_ae5dd972_2K_3d4353ac.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#111010',
      borderClass: 'border-[#2E2C2A] hover:border-zinc-500',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'intelligencia',
        'decision-1',
        1600,
        900,
        {
          en: 'Intelligencia Decision 01 structuring 12+ specialized IT and AI services into four scannable clusters leading to project scoping and inquiry',
          ar: 'القرار ٠١ في Intelligencia الذي ينظّم أكثر من ١٢ خدمة تقنية وذكاء اصطناعي في أربع مجموعات واضحة تقود إلى نموذج طلب المشروع',
        },
        {
          en: 'Decision 01 · Primary workflow architecture',
          ar: 'القرار ٠١ · معمارية التدفق الأساسي',
        },
        'website',
        {
          en: 'Core structure maps directly to user roles',
          ar: 'البنية الأساسية تتطابق مباشرة مع أدوار المستخدمين',
        }
      ),
      customSrc: '/assets/aistudio/Designing_IT_services_architectu__5910c765_2K_fdb63b0e.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#111010',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'intelligencia',
        'decision-2',
        1600,
        900,
        {
          en: 'Intelligencia Decision 02 interface anatomy highlighting dark-to-light contrast between the neural brand header and clean white technical service reading canvas plus conversion CTA banner',
          ar: 'القرار ٠٢ في Intelligencia الذي يبرز التباين البصري بين الهوية الداكنة وقراءة المحتوى التقني على خلفية بيضاء وصولاً إلى شريط طلب الخدمة',
        },
        {
          en: 'Decision 02 · Information hierarchy and navigation',
          ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل',
        },
        'marketplace',
        {
          en: 'Clear hierarchy keeps primary actions visible',
          ar: 'التسلسل الواضح يُبقي الإجراءات الرئيسية ظاهرة',
        }
      ),
      customSrc: '/assets/aistudio/Interface_anatomy_showcase_of_In__7b168a17_2K_4c288048.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#111010',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'intelligencia',
        'decision-3',
        1600,
        900,
        {
          en: 'Intelligencia Decision 03 interactive states specification matrix across circular buttons, category tabs, technical cards, and form inputs on both dark and light themes',
          ar: 'القرار ٠٣ في Intelligencia الذي يوثّق حالات التفاعل عبر الأزرار الدائرية وعلامات التبويب والبطاقات التقنية وحقول النماذج على المظهرين الداكن والفاتح',
        },
        {
          en: 'Decision 03 · Component consistency across states',
          ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات',
        },
        'website',
        {
          en: 'States stay consistent across screens',
          ar: 'الحالات تبقى متسقة عبر جميع الشاشات',
        }
      ),
      customSrc: '/assets/aistudio/UI_component_states_matrix_design_29870485_2K_c5a0bfcd.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#111010',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'intelligencia',
        'flow',
        1600,
        900,
        {
          en: 'Core Intelligencia enterprise discovery and scoping flow across brand landing, 12 IT capabilities matrix, technical deep-dive, team & case validation, and technical consultation RFP initiation',
          ar: 'تدفق الاستكشاف والتحديد الأساسي في Intelligencia من الصفحة الرئيسية ومصفوفة الخدمات التقنية إلى التفاصيل التقنية والفريق وطلب الاستشارة',
        },
        {
          en: 'User flow · Core Intelligencia journeys',
          ar: 'تدفق المستخدم · الرحلات الأساسية في Intelligencia',
        },
        'mobile-split'
      ),
      customSrc: '/assets/aistudio/Create_B2B_user_flow_diagram_5bcf8382_2K_6b64034c.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#111010',
      borderClass: 'border-[#2E2C2A] hover:border-zinc-500',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'intelligencia',
        'system',
        1600,
        900,
        {
          en: 'Intelligencia Design System v1.0 specification board featuring monochrome obsidian and neural gray tokens, geometric typography scale, 8px constellation spacing grid, and core UI primitives',
          ar: 'لوحة مواصفات نظام تصميم Intelligencia v1.0 التي تضم الألوان الأحادية ومقياس الخطوط الهندسية ونظام المسافات 8px والعناصر الأساسية للواجهة',
        },
        {
          en: 'Design system · Reusable tokens and UI primitives',
          ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/Design_system_showcase_slide_cre__eb755911_2K_ad353f0e.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#111010',
      borderClass: 'border-[#2E2C2A] hover:border-zinc-500',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'intelligencia',
        'final-1',
        1600,
        900,
        {
          en: 'Intelligencia final screen 01 showing the dark neural brand hero and company overview gallery in a desktop browser window',
          ar: 'الشاشة النهائية ٠١ لموقع Intelligencia التي تعرض الهوية الرئيسية الداكنة ونبذة الشركة في متصفح سطح المكتب',
        },
        {
          en: 'Final screen 01 · Intelligencia primary view',
          ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ Intelligencia',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/Create_Intelligencia_UI_presenta__073aad4d_2K_1a30d8e1.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#111010',
      borderClass: 'border-[#2E2C2A] hover:border-zinc-500',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'intelligencia',
        'final-2',
        1600,
        900,
        {
          en: 'Intelligencia final screen 02 showing the Machine Learning service detail architecture and side service switcher navigation',
          ar: 'الشاشة النهائية ٠٢ لموقع Intelligencia التي تعرض تفاصيل خدمة تعلّم الآلة وشريط التنقل الجانبي بين الخدمات',
        },
        {
          en: 'Final screen 02 · Intelligencia detail workflow',
          ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في Intelligencia',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/Create_UI_presentation_mockup_e0829daf_2K_18ebf5bc.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#111010',
      borderClass: 'border-[#2E2C2A] hover:border-zinc-500',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'intelligencia',
        'final-3',
        1600,
        900,
        {
          en: 'Intelligencia final screen 03 showing the adaptive cross-device layout across 768px tablet and 375px mobile viewports',
          ar: 'الشاشة النهائية ٠٣ لموقع Intelligencia التي تعرض التخطيط المتجاوب عبر شاشات الجهاز اللوحي 768px والجوال 375px',
        },
        {
          en: 'Final screen 03 · Intelligencia responsive state',
          ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ Intelligencia',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/Creating_cross-device_UI_present__5b166402_2K_3c07bca7.jpg',
      surfaceVariant: 'dark',
      surfaceBg: '#111010',
      borderClass: 'border-[#2E2C2A] hover:border-zinc-500',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
  ],

  jeddahderm: [
    {
      ...imgItem(
        'jeddahderm',
        'hero',
        1600,
        900,
        {
          en: 'Jeddah Dermatology & Cosmetics Conference desktop, tablet, and mobile responsive hero showcase',
          ar: 'لقطة رئيسية لموقع مؤتمر Jeddah Dermatology & Cosmetics Conference تعرض التصميم المتجاوب على سطح المكتب والجهاز اللوحي والجوال',
        },
        {
          en: 'Hero frame · Jeddah Dermatology & Cosmetics Conference (Medical events)',
          ar: 'لقطة رئيسية · Jeddah Dermatology & Cosmetics Conference (فعاليات ومؤتمرات طبية)',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/JeddaDerm_conference_website_UI___2be0fc68_2K_f4ad0fe1.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'jeddahderm',
        'before',
        1600,
        900,
        {
          en: 'JeddahDerm problem framing and attendee ecosystem unifying Dermatologists & Aesthetic Physicians, Medical Exhibitors & Sponsors, and Conference Organizers',
          ar: 'تأطير المشكلة ومنظومة الحضور في JeddahDerm التي توحّد الأطباء والعارضين ومنظّمي المؤتمر ضمن بنية تسجيل وجدول علمي موحّدة',
        },
        {
          en: 'Problem framing · Jeddah Dermatology & Cosmetics Conference scope and user structure',
          ar: 'تأطير المشكلة · نطاق Jeddah Dermatology & Cosmetics Conference وبنية المستخدمين',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/Create_UX_strategy_diagram_slide_c754ccf9_2K_f20f52c8.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'jeddahderm',
        'decision-1',
        1600,
        900,
        {
          en: 'JeddahDerm Decision 01 role-mapped navigation linking Scientific Program & CME, Keynote Speakers & Faculty, Exhibitors & Sponsors, and Attendee Registration to the conversion gateway',
          ar: 'القرار ٠١ في JeddahDerm الذي يربط البرنامج العلمي والمتحدثين والعارضين وتسجيل الحضور مباشرة ببوابة التسجيل',
        },
        {
          en: 'Decision 01 · Primary workflow architecture',
          ar: 'القرار ٠١ · معمارية التدفق الأساسي',
        },
        'website',
        {
          en: 'Core structure maps directly to user roles',
          ar: 'البنية الأساسية تتطابق مباشرة مع أدوار المستخدمين',
        }
      ),
      customSrc: '/assets/aistudio/Information_architecture_slide_d__7ba8d68f_2K_97f08bf0.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'jeddahderm',
        'decision-2',
        1600,
        900,
        {
          en: 'JeddahDerm Decision 02 editorial UI annotation highlighting global event navigation, clear conference dates and venue, high-contrast Register Now CTA, and scannable scientific tracks',
          ar: 'القرار ٠٢ في JeddahDerm الذي يبرز التسلسل البصري من التنقل العام وتاريخ المؤتمر إلى زر التسجيل الرئيسي والمسارات العلمية',
        },
        {
          en: 'Decision 02 · Information hierarchy and navigation',
          ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل',
        },
        'marketplace',
        {
          en: 'Clear hierarchy keeps primary actions visible',
          ar: 'التسلسل الواضح يُبقي الإجراءات الرئيسية ظاهرة',
        }
      ),
      customSrc: '/assets/aistudio/UI_annotation_showcase_design_ea77fc9a_2K_41d39a0a.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'jeddahderm',
        'decision-3',
        1600,
        900,
        {
          en: 'JeddahDerm Decision 03 cross-page component consistency and interactive state matrix for Primary and Secondary buttons, Speaker cards, Session tabs, and Form inputs',
          ar: 'القرار ٠٣ في JeddahDerm الذي يوثّق اتساق المكوّنات وحالاتها التفاعلية للأزرار وبطاقات المتحدثين وعلامات الجلسات وحقول النماذج',
        },
        {
          en: 'Decision 03 · Component consistency across states',
          ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات',
        },
        'website',
        {
          en: 'States stay consistent across screens',
          ar: 'الحالات تبقى متسقة عبر جميع الشاشات',
        }
      ),
      customSrc: '/assets/aistudio/Create_UI_component_states_matrix_8203da42_2K_5a1b5d31.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'jeddahderm',
        'flow',
        1600,
        900,
        {
          en: 'Core JeddahDerm attendee and exhibitor conversion flow from conference landing and scientific agenda discovery to specialty filtering, tier selection, and QR badge confirmation',
          ar: 'تدفق التحويل الأساسي للحضور والعارضين في JeddahDerm من الصفحة الرئيسية واستكشاف الأجندة وتصفية الجلسات حتى اختيار الفئة وتأكيد التسجيل',
        },
        {
          en: 'User flow · Core Jeddah Dermatology & Cosmetics Conference journeys',
          ar: 'تدفق المستخدم · الرحلات الأساسية في Jeddah Dermatology & Cosmetics Conference',
        },
        'mobile-split'
      ),
      customSrc: '/assets/aistudio/User_flow_diagram_slide_f671e3b4_2K_19d0cf53.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'jeddahderm',
        'system',
        1600,
        900,
        {
          en: 'JeddahDerm Design System v1.2 specification board detailing clinical teal and accent gold tokens, editorial typography scale, 8px spacing and radius rules, and featured speaker primitives',
          ar: 'لوحة مواصفات نظام تصميم JeddahDerm v1.2 التي تشمل ألوان الهوية السريرية ومقياس الخطوط ونظام المسافات 8px ومكوّنات بطاقة المتحدث',
        },
        {
          en: 'Design system · Reusable tokens and UI primitives',
          ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/Create_design_system_showcase_slide_c5089692_2K_0adc5d1e.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'jeddahderm',
        'final-1',
        1600,
        900,
        {
          en: 'JeddahDerm final screen 01 displaying the primary conference landing page, skyline hero banner, and quick registration actions',
          ar: 'الشاشة النهائية ٠١ لموقع JeddahDerm التي تعرض الصفحة الرئيسية للمؤتمر وإجراءات التسجيل السريع',
        },
        {
          en: 'Final screen 01 · Jeddah Dermatology & Cosmetics Conference primary view',
          ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ Jeddah Dermatology & Cosmetics Conference',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/JeddahDerm_desktop_homepage_UI_m__134a10ee_2K_909f70fe.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'jeddahderm',
        'final-2',
        1600,
        900,
        {
          en: 'JeddahDerm final screen 02 showcasing the CME scientific agenda and tiered conference and laser course registration workflow',
          ar: 'الشاشة النهائية ٠٢ لموقع JeddahDerm التي تعرض التسجيل في المؤتمر الرئيسي ودورات الليزر وفق الفئات',
        },
        {
          en: 'Final screen 02 · Jeddah Dermatology & Cosmetics Conference detail workflow',
          ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في Jeddah Dermatology & Cosmetics Conference',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/JeddahDerm_UI_presentation_mockup_21b4bcfe_2K_8a61361a.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'jeddahderm',
        'final-3',
        1600,
        900,
        {
          en: 'JeddahDerm final screen 03 demonstrating responsive breakpoints and adaptive grid behavior across 375px mobile and 768px tablet screens',
          ar: 'الشاشة النهائية ٠٣ لموقع JeddahDerm التي تعرض التخطيط المتجاوب على الجوال 375px والجهاز اللوحي 768px',
        },
        {
          en: 'Final screen 03 · Jeddah Dermatology & Cosmetics Conference responsive state',
          ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ Jeddah Dermatology & Cosmetics Conference',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/Responsive_conference_website_UI__f3e9afbd_2K_ccc2187b.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
  ],
  'smart-shopping': [
    {
      ...imgItem(
        'smart-shopping',
        'hero',
        1600,
        900,
        {
          en: 'Smart Shopping hero showcase displaying three mobile screens across Latest Offers, live indoor In-Mall Search map, and Food Section deals',
          ar: 'العرض الرئيسي لتطبيق Smart Shopping الذي يجمع شاشات العروض الفورية وخريطة البحث داخل المول وقسم المطاعم',
        },
        {
          en: 'Hero frame · Smart Shopping (Retail)',
          ar: 'لقطة رئيسية · Smart Shopping (التجزئة)',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/create-a-bold-modern-169-mobile-ui-presentation-he_f0856ce5.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'smart-shopping',
        'before',
        1600,
        900,
        {
          en: 'Smart Shopping problem framing and mall shopper ecosystem connecting Deal-Seeking Shoppers, Parents & Families, and Engaged Visitors into one in-mall experience',
          ar: 'تأطير المشكلة ومنظومة متسوقي المول في Smart Shopping التي توحّد الباحثين عن العروض والعائلات والزوار ضمن تجربة واحدة',
        },
        {
          en: 'Problem framing · Smart Shopping scope and user structure',
          ar: 'تأطير المشكلة · نطاق Smart Shopping وبنية المستخدمين',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/02___Context___Problem_Framing___Mall_Shopper_Ecosystem_b7a44b42.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'smart-shopping',
        'decision-1',
        1600,
        900,
        {
          en: 'Smart Shopping Decision 01 role-mapped mall navigation architecture connecting In-Mall Store Search & Map, Live Offers & Coupons, Family Safety Tracker, and Interactive Mall Quizzes to instant in-store QR redemption',
          ar: 'القرار ٠١ في Smart Shopping الذي يربط البحث والخريطة الداخلية والعروض المباشرة ومتابع أمان الأسرة ومسابقات المول بالاستبدال الفوري عبر QR',
        },
        {
          en: 'Decision 01 · Primary workflow architecture',
          ar: 'القرار ٠١ · معمارية التدفق الأساسي',
        },
        'mobile',
        {
          en: 'Core structure maps directly to user roles',
          ar: 'البنية الأساسية تتطابق مباشرة مع أدوار المستخدمين',
        }
      ),
      customSrc: '/assets/aistudio/create-a-crisp-169-ux-information-architecture-sho_d7aa5005.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'smart-shopping',
        'decision-2',
        1600,
        900,
        {
          en: 'Smart Shopping Decision 02 annotated primary Home screen clarifying the Instant In-Mall Search Bar, High-Visibility Flash Offers Carousel, One-Tap Family Safety Quick-Access, and Thumb-Friendly Bottom Navigation',
          ar: 'القرار ٠٢ في Smart Shopping الذي يوضح شريط البحث الفوري وعروض الفلاش والوصول السريع لأمان الأسرة والتنقل السفلي المريح',
        },
        {
          en: 'Decision 02 · Information hierarchy and navigation',
          ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل',
        },
        'marketplace',
        {
          en: 'Clear hierarchy keeps primary actions visible',
          ar: 'التسلسل الواضح يُبقي الإجراءات الرئيسية ظاهرة',
        }
      ),
      customSrc: '/assets/aistudio/create-an-editorial-169-ui-annotation-showcase-tit_b1aac075.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'smart-shopping',
        'decision-3',
        1600,
        900,
        {
          en: 'Smart Shopping Decision 03 component consistency matrix across Default, Pressed, Active, and Completed states for Offer Actions, Quiz Actions, Store Offer Cards, Family Safety badges, and Search Filter chips',
          ar: 'القرار ٠٣ في Smart Shopping الذي يوثق اتساق المكوّنات وحالاتها التفاعلية عبر الأزرار وبطاقات العروض وشارات أمان الأسرة وشرائح التصفية',
        },
        {
          en: 'Decision 03 · Component consistency across states',
          ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات',
        },
        'mobile',
        {
          en: 'States stay consistent across screens',
          ar: 'الحالات تبقى متسقة عبر جميع الشاشات',
        }
      ),
      customSrc: '/assets/aistudio/05___Decision_03___Component_Consistency_Across_States_db1be216.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'smart-shopping',
        'flow',
        1600,
        900,
        {
          en: 'Core Smart Shopping 5-step in-mall discovery and engagement user flow from location auto-detection and store offer search to Family Safety group status, interactive quiz bonus points, and QR checkout redemption',
          ar: 'تدفق المستخدم الأساسي في Smart Shopping من تحديد الموقع التلقائي والبحث عن العروض إلى متابعة أمان الأسرة والمسابقات واستبدال رمز QR',
        },
        {
          en: 'User flow · Core Smart Shopping journeys',
          ar: 'تدفق المستخدم · الرحلات الأساسية في Smart Shopping',
        },
        'mobile-split'
      ),
      customSrc: '/assets/aistudio/create-a-wide-executive-169-ux-user-flow-diagram-s_6f7ee0be.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'smart-shopping',
        'system',
        1600,
        900,
        {
          en: 'Smart Shopping Design System specification board detailing Retail & Semantic Color Tokens, Mobile Typography Scale in Poppins, 8px Spatial Grid & Radius tokens, Elevation shadows, and Core Retail UI Primitives',
          ar: 'لوحة نظام التصميم لتطبيق Smart Shopping التي تشمل متغيرات الألوان الدلالية ومقياس الخطوط ونظام المسافات 8px والظلال والمكونات الأساسية',
        },
        {
          en: 'Design system · Reusable tokens and UI primitives',
          ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/create-a-comprehensive-editorial-169-design-system_2ae80651.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'smart-shopping',
        'final-1',
        1600,
        1200,
        {
          en: 'Smart Shopping final screen 01 presenting the Mall Home & Live Offers mobile feed with quick category chips and brand deal cards',
          ar: 'الشاشة النهائية ٠١ لتطبيق Smart Shopping التي تعرض الصفحة الرئيسية والعروض المباشرة داخل المول',
        },
        {
          en: 'Final screen 01 · Smart Shopping primary view',
          ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ Smart Shopping',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/create-a-clean-ultra-sharp-43-mobile-ui-presentati_981831f7.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'smart-shopping',
        'final-2',
        1600,
        1200,
        {
          en: 'Smart Shopping final screen 02 showcasing the Navigation indoor wayfinding map with turn-by-turn route, color-coded store pins, quick store list, and sticky Get Directions CTA',
          ar: 'الشاشة النهائية ٠٢ لتطبيق Smart Shopping التي تعرض خريطة التنقل الداخلية والتوجيه خطوة بخطوة وقائمة المتاجر القريبة',
        },
        {
          en: 'Final screen 02 · Smart Shopping detail workflow',
          ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في Smart Shopping',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/create-final-screen-02-for-navigation-in-the-same_c8ae5d1f.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'smart-shopping',
        'final-3',
        1600,
        1200,
        {
          en: 'Smart Shopping final screen 03 illustrating adaptive responsive states across Compact 375px, Standard 430px, and Tablet viewports for Navigation, Shops List, Events Quiz, and Add Family screens',
          ar: 'الشاشة النهائية ٠٣ لتطبيق Smart Shopping التي تعرض التجاوب عبر مقاسات 375px و430px والجهاز اللوحي',
        },
        {
          en: 'Final screen 03 · Smart Shopping responsive state',
          ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ Smart Shopping',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/create-a-clean-ultra-sharp-43-mobile-ui-presentati__2__15e241c6.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
  ],
  petarea: [
    {
      ...imgItem(
        'petarea',
        'hero',
        1600,
        900,
        {
          en: 'Petarea Pet-Care and E-Commerce Operations Admin Panel hero showcase displaying Dashboard Overview metrics and Order and Appointment Management views',
          ar: 'العرض الرئيسي للوحة إدارة Petarea لرعاية الحيوانات الأليفة والتجارة الإلكترونية بمؤشرات الأداء وإدارة الطلبات والمواعيد',
        },
        {
          en: 'Hero frame · Petarea (Pet care and e-commerce)',
          ar: 'لقطة رئيسية · Petarea (رعاية الحيوانات الأليفة والتجارة الإلكترونية)',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/hero_image_ee17d06e.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'petarea',
        'before',
        1600,
        900,
        {
          en: 'Petarea problem framing and admin operations ecosystem unifying E-Commerce Catalog & Orders, Pet-Care Services & Clinics, and Platform Admins & Support',
          ar: 'تأطير المشكلة ومنظومة عمليات الإدارة في Petarea التي توحّد المتجر الإلكتروني وخدمات العيادات وإدارة المنصة',
        },
        {
          en: 'Problem framing · Petarea scope and user structure',
          ar: 'تأطير المشكلة · نطاق Petarea وبنية المستخدمين',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/edit-the-presentation-slide-inside-this-image-prob_7ad5d21c.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'petarea',
        'decision-1',
        1600,
        900,
        {
          en: 'Petarea Decision 01 role-mapped admin sidebar and workflow architecture connecting Dashboard & Analytics, E-Commerce & Inventory Tables, Pet-Care Bookings, and Users & Roles to streamlined bulk actions',
          ar: 'القرار ٠١ في Petarea الذي يربط القائمة الجانبية ولوحة المؤشرات وجداول المتجر وحجوزات الرعاية والمستخدمين بالإجراءات الجماعية',
        },
        {
          en: 'Decision 01 · Primary workflow architecture',
          ar: 'القرار ٠١ · معمارية التدفق الأساسي',
        },
        'matrix',
        {
          en: 'Core structure maps directly to user roles',
          ar: 'البنية الأساسية تتطابق مباشرة مع أدوار المستخدمين',
        }
      ),
      customSrc: '/assets/aistudio/SLIDE_03___Role-Mapped_Admin_Architecture_de585066.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'petarea',
        'decision-2',
        1600,
        900,
        {
          en: 'Petarea Decision 02 annotated dark admin Confirmed Orders table highlighting Persistent Left Sidebar Navigation, Multi-Criteria Search & Status Filter Bar, Scannable Data Rows with Status Pills, and Export CTA',
          ar: 'القرار ٠٢ في Petarea الذي يبرز القائمة الجانبية الدائمة وشريط البحث والتصفية وصفوف البيانات عالية الكثافة وزر التصدير',
        },
        {
          en: 'Decision 02 · Information hierarchy and navigation',
          ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل',
        },
        'marketplace',
        {
          en: 'Clear hierarchy keeps primary actions visible',
          ar: 'التسلسل الواضح يُبقي الإجراءات الرئيسية ظاهرة',
        }
      ),
      customSrc: '/assets/aistudio/edit-the-presentation-slide-inside-this-image-deci_f433175e.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'petarea',
        'decision-3',
        1600,
        900,
        {
          en: 'Petarea Decision 03 admin component consistency matrix across Default, Hover, Selected, and Disabled states for Data table rows, Status badges, Filter dropdowns, and Primary admin buttons',
          ar: 'القرار ٠٣ في Petarea الذي يوثّق اتساق مكوّنات لوحة الإدارة عبر حالات الافتراضي والتمرير والتحديد والتعطيل',
        },
        {
          en: 'Decision 03 · Component consistency across states',
          ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات',
        },
        'matrix',
        {
          en: 'States stay consistent across screens',
          ar: 'الحالات تبقى متسقة عبر جميع الشاشات',
        }
      ),
      customSrc: '/assets/aistudio/SLIDE_05___Admin_Component_Consistency___Table_Row_States_6ebf87cc.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'petarea',
        'flow',
        1600,
        900,
        {
          en: 'Core Petarea 5-step admin operational and fulfillment user flow from Admin Login & KPI Overview and Pending Orders filtering to Record Details Drawer, Provider Assignment, and Audit Notification',
          ar: 'تدفق العمل الإداري الأساسي في Petarea في ٥ خطوات من تسجيل الدخول ومؤشرات الأداء حتى تعيين مزوّد الخدمة وإشعار العميل',
        },
        {
          en: 'User flow · Core Petarea journeys',
          ar: 'تدفق المستخدم · الرحلات الأساسية في Petarea',
        },
        'mobile-split'
      ),
      customSrc: '/assets/aistudio/create-a-wide-executive-169-ux-user-flow-diagram-s_e059f5e7.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'petarea',
        'system',
        1600,
        900,
        {
          en: 'Petarea Admin Design System specification board detailing Brand & Semantic Status Tokens, Admin Typography Scale, 8px Spatial Grid & Radius, and Core Admin UI Primitives',
          ar: 'نظام تصميم لوحة إدارة Petarea الذي يشمل متغيّرات الألوان الدلالية ومقياس الخطوط ونظام المسافات 8px ومكوّنات الجداول والحالات',
        },
        {
          en: 'Design system · Reusable tokens and UI primitives',
          ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/edit-the-presentation-slide-inside-this-image-admi_5e266242.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'petarea',
        'final-1',
        1600,
        1200,
        {
          en: 'Petarea final screen 01 presenting the Admin Dashboard & Analytics Overview with Service Analytics KPIs, Service Report chart, and booking status breakdown',
          ar: 'الشاشة النهائية ٠١ للوحة إدارة Petarea التي تعرض لوحة المؤشرات والتحليلات وتقرير الخدمات',
        },
        {
          en: 'Final screen 01 · Petarea primary view',
          ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لـ Petarea',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/Admin_Dashboard_UI_Mockup_38d76933_2K_2960d720.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#FAF4EE',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'petarea',
        'final-2',
        1600,
        1200,
        {
          en: 'Petarea final screen 02 showcasing Data Tables & Operational Workflow for Confirmed Service Orders with date filtering, search, and customer order rows',
          ar: 'الشاشة النهائية ٠٢ للوحة إدارة Petarea التي تعرض جدول طلبات الخدمات المؤكدة مع التصفية والبحث',
        },
        {
          en: 'Final screen 02 · Petarea detail workflow',
          ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في Petarea',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/fix-the-card-title-to-confirmed-orders-and-remove_4756b3f8.webp',
      surfaceVariant: 'light',
      surfaceBg: '#FAF4EE',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'petarea',
        'final-3',
        1600,
        1200,
        {
          en: 'Petarea final screen 03 demonstrating the Adaptive Admin Layout across Tablet Admin 768px and Compact Desktop Table View',
          ar: 'الشاشة النهائية ٠٣ للوحة إدارة Petarea التي تعرض التخطيط المتجاوب بين الجهاز اللوحي 768px وسطح المكتب',
        },
        {
          en: 'Final screen 03 · Petarea responsive state',
          ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لـ Petarea',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/Creating_responsive_admin_presen__56358c70_2K_f3c3a72e.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#FAF4EE',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
  ],
  logistics: [
    {
      ...imgItem(
        'logistics',
        'hero',
        1600,
        900,
        {
          en: 'Global Logistics Platform hero showcase uniting the Global Company Web Portal, Hub Station Driver Mobile App, and Super Admin Fleet Dashboard',
          ar: 'الواجهة الرئيسية لمنصة Global Logistics التي توحّد بوابة الويب وتطبيق السائق Hub Station ولوحة إدارة الأسطول',
        },
        {
          en: 'Hero frame · Global Logistics Platform (Logistics)',
          ar: 'الواجهة الرئيسية · منصة Global Logistics (اللوجستيات)',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/ui_presentation_3c797693.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'logistics',
        'before',
        1600,
        900,
        {
          en: 'Global Logistics Platform problem framing and multi-role ecosystem aligning Enterprise Shippers, Transporters & Drivers, and Fleet Super Admins into one unified operations platform',
          ar: 'تأطير المشكلة ومنظومة الأدوار المتعددة التي تجمع الشاحنين والناقلين والسائقين ومشرفي الأسطول في منصة عمليات واحدة',
        },
        {
          en: 'Problem framing · Global Logistics Platform scope and user structure',
          ar: 'تأطير المشكلة · نطاق منصة Global Logistics وبنية المستخدمين',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/Unified_Logistics_Ecosystem_Overview_cb5facd9.png',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'logistics',
        'decision-1',
        1600,
        900,
        {
          en: 'Global Logistics Platform Decision 01 role-mapped multi-platform workflow architecture spanning Global Company web portal, Hub Station driver mobile app, and Logistics Super Admin Console',
          ar: 'القرار ٠١ لمعمارية التدفق متعددة المنصات حسب الدور بين بوابة Global Company وتطبيق Hub Station ولوحة المشرف العام',
        },
        {
          en: 'Decision 01 · Primary workflow architecture',
          ar: 'القرار ٠١ · معمارية التدفق الأساسي',
        },
        'matrix',
        {
          en: 'Core structure maps directly to user roles',
          ar: 'البنية الأساسية تتطابق مباشرة مع أدوار المستخدمين',
        }
      ),
      customSrc: '/assets/aistudio/Role-Mapped_Logistics_Platform_Architecture_a54dd649.png',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'logistics',
        'decision-2',
        1600,
        900,
        {
          en: 'Global Logistics Platform Decision 02 annotated Overview Dashboard highlighting Sidebar Navigation, KPI Summary Cards, Date-Filtered Analytics, and Search Actions',
          ar: 'القرار ٠٢ لتسلسل العمليات ووضوح الإجراءات في لوحة التحكم مع إبراز القائمة الجانبية ومؤشرات الأداء والبحث والتصفية بالتاريخ',
        },
        {
          en: 'Decision 02 · Information hierarchy and navigation',
          ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل',
        },
        'marketplace',
        {
          en: 'Clear hierarchy keeps primary actions visible',
          ar: 'التسلسل الواضح يُبقي الإجراءات الرئيسية ظاهرة',
        }
      ),
      customSrc: '/assets/aistudio/Operational_Logistics_Dashboard_Infographic_081c0617.png',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'logistics',
        'decision-3',
        1600,
        900,
        {
          en: 'Global Logistics Platform Decision 03 cross-platform component consistency and states matrix across Default, Hover/Active, and Completed states for Service Cards, Admin KPI Cards, and Status & Filter controls',
          ar: 'القرار ٠٣ لمصفوفة اتساق المكوّنات عبر المنصات وحالات الافتراضي والتمرير والإكمال لبطاقات الخدمات ومؤشرات الأداء وحالات التصفية',
        },
        {
          en: 'Decision 03 · Component consistency across states',
          ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات',
        },
        'matrix',
        {
          en: 'States stay consistent across screens',
          ar: 'الحالات تبقى متسقة عبر جميع الشاشات',
        }
      ),
      customSrc: '/assets/aistudio/redesign-this-presentation-slide-decision-03-cross_267eda55.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'logistics',
        'flow',
        1600,
        900,
        {
          en: 'Core end-to-end 5-stage cargo and fleet management user flow connecting Client Web Portal request, Super Admin dispatch, Hub Station driver acceptance, real-time transit tracking, and delivery confirmation with payment reporting',
          ar: 'تدفق إدارة الشحن والأسطول الكامل في ٥ مراحل من طلب العميل وتعيين المشرف حتى قبول السائق والتتبع المباشر وتأكيد التسليم وتقرير الدفع',
        },
        {
          en: 'User flow · Core Global Logistics Platform journeys',
          ar: 'تدفق المستخدم · الرحلات الأساسية في منصة Global Logistics',
        },
        'mobile-split'
      ),
      customSrc: '/assets/aistudio/create-a-wide-executive-169-ux-user-flow-diagram-s_72716ab7.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'logistics',
        'system',
        1600,
        900,
        {
          en: 'Global Logistics Platform Design System specifying Brand & Dark-UI Color Tokens, Editorial & Data Typography Scale, 8px Spatial Grid & Radius, and Core Multi-Platform Primitives',
          ar: 'نظام تصميم منصة Global Logistics الذي يوثّق ألوان العلامة والوضع الداكن ومقياس الخطوط وشبكة 8px والمكوّنات الأساسية متعددة المنصات',
        },
        {
          en: 'Design system · Reusable tokens and UI primitives',
          ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/create-a-comprehensive-editorial-169-design-system_05a6d2d6.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'logistics',
        'final-1',
        1600,
        1200,
        {
          en: 'Global Logistics Platform final screen 01 showcasing the full Public Web Portal & Services landing page in a desktop browser mockup',
          ar: 'الشاشة النهائية ٠١ لمنصة Global Logistics التي تعرض بوابة الويب العامة والخدمات الكاملة',
        },
        {
          en: 'Final screen 01 · Global Logistics Platform primary view',
          ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لمنصة Global Logistics',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/create-a-full-bleed-43-almost-square-ui-presentati_9badc5fe.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'logistics',
        'final-2',
        1600,
        1200,
        {
          en: 'Global Logistics Platform final screen 02 showcasing the dark Fleet & Order Admin Dashboard with KPI metrics, payment order donut chart, and fulfillment rate analytics',
          ar: 'الشاشة النهائية ٠٢ لمنصة Global Logistics التي تعرض لوحة إدارة الأسطول والطلبات بالوضع الداكن ومؤشرات الدفع والإنجاز',
        },
        {
          en: 'Final screen 02 · Global Logistics Platform detail workflow',
          ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في منصة Global Logistics',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/create-a-full-bleed-43-almost-square-ui-presentati__1__7d378c84.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'logistics',
        'final-3',
        1600,
        1200,
        {
          en: 'Global Logistics Platform final screen 03 presenting the Hub Station Mobile Experience across live route tracking, order successfully delivered confirmation, and order details screens',
          ar: 'الشاشة النهائية ٠٣ لمنصة Global Logistics التي تعرض تجربة تطبيق Hub Station للجوال عبر التتبع وتأكيد التسليم وتفاصيل الطلب',
        },
        {
          en: 'Final screen 03 · Global Logistics Platform responsive state',
          ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لمنصة Global Logistics',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/add-a-third-phone-with-order-successfully-delivere_bb7ebf45.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
  ],
  'banque-misr': [
    {
      ...imgItem(
        'banque-misr',
        'hero',
        1600,
        900,
        {
          en: 'Banque Misr mobile banking hero showcase highlighting instant money transfer, account overview, and confirmation receipt screens in Arabic',
          ar: 'الواجهة الرئيسية لتطبيق بنك مصر التي تستعرض شاشات التحويل الفوري وملخص الحساب وتأكيد العملية باللغة العربية',
        },
        {
          en: 'Hero frame · Banque Misr (Banking)',
          ar: 'الواجهة الرئيسية · بنك مصر (الخدمات المصرفية)',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/ui_presentation_e03f4e8d.webp',
      surfaceVariant: 'light',
      surfaceBg: '#FAF9F7',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'banque-misr',
        'before',
        1600,
        900,
        {
          en: 'Banque Misr problem framing and mobile banking user needs synthesizing Everyday Retail Customers, Recurring Senders, and Security-Conscious Users into a 3-step guided transfer architecture',
          ar: 'تأطير المشكلة واحتياجات مستخدمي التطبيق البنكي عبر ثلاث شرائح نحو تجربة تحويل موجّهة من ٣ خطوات بإشارات ثقة واضحة',
        },
        {
          en: 'Problem framing · Banque Misr scope and user structure',
          ar: 'تأطير المشكلة · نطاق بنك مصر وبنية المستخدمين',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/remove-bottom-footer-text-for-cleaner-slide_3c4a5810.webp',
      surfaceVariant: 'light',
      surfaceBg: '#FAF9F7',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'banque-misr',
        'decision-1',
        1600,
        900,
        {
          en: 'Banque Misr Decision 01 role-mapped navigation and 3-step transfer architecture moving users from Home Entry Point to Transfer Type, Beneficiary or IBAN Selection, and Fee Review & OTP Confirmation',
          ar: 'القرار ٠١ لتدفق التنقل حسب الدور ومعمارية التحويل من ٣ خطوات من الشاشة الرئيسية حتى اختيار المستفيد ومراجعة الرسوم وتأكيد OTP',
        },
        {
          en: 'Decision 01 · Primary workflow architecture',
          ar: 'القرار ٠١ · معمارية التدفق الأساسي',
        },
        'matrix',
        {
          en: 'Core structure maps directly to user roles',
          ar: 'البنية الأساسية تتطابق مباشرة مع أدوار المستخدمين',
        }
      ),
      customSrc: '/assets/aistudio/create-a-crisp-169-ux-information-architecture-sho__1__4c620fae.webp',
      surfaceVariant: 'light',
      surfaceBg: '#FAF9F7',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'banque-misr',
        'decision-2',
        1600,
        900,
        {
          en: 'Banque Misr Decision 02 visual hierarchy and financial clarity annotation covering Available Balance & Account Selector, High-Contrast Amount Input, Transparent Fee Summary, and Thumb-Friendly Primary CTA',
          ar: 'القرار ٠٢ للتسلسل البصري ووضوح البيانات المالية بما يشمل الرصيد المتاح وحقل المبلغ وملخص الرسوم الشفاف وزر التأكيد الأساسي',
        },
        {
          en: 'Decision 02 · Information hierarchy and navigation',
          ar: 'القرار ٠٢ · تسلسل المعلومات والتنقل',
        },
        'marketplace',
        {
          en: 'Clear hierarchy keeps primary actions visible',
          ar: 'التسلسل الواضح يُبقي الإجراءات الرئيسية ظاهرة',
        }
      ),
      customSrc: '/assets/aistudio/create-an-editorial-169-ui-annotation-showcase-tit_5f590cde.webp',
      surfaceVariant: 'light',
      surfaceBg: '#FAF9F7',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'banque-misr',
        'decision-3',
        1600,
        900,
        {
          en: 'Banque Misr Decision 03 banking component consistency and states matrix across Default, Focus/Active, and Verified/Completed states for Primary Transfer Button, IBAN/Amount Input Field, and Beneficiary Contact Card',
          ar: 'القرار ٠٣ لمصفوفة اتساق المكوّنات المصرفية عبر حالات الافتراضي والتفاعل والتحقق لزر التحويل وحقل IBAN وبطاقة المستفيد',
        },
        {
          en: 'Decision 03 · Component consistency across states',
          ar: 'القرار ٠٣ · اتساق المكوّنات عبر الحالات',
        },
        'matrix',
        {
          en: 'States stay consistent across screens',
          ar: 'الحالات تبقى متسقة عبر جميع الشاشات',
        }
      ),
      customSrc: '/assets/aistudio/create-a-clean-spacious-169-ui-component-states-ma_e708a57f.webp',
      surfaceVariant: 'light',
      surfaceBg: '#FAF9F7',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'banque-misr',
        'flow',
        1600,
        900,
        {
          en: 'Banque Misr core 5-step money transfer end-to-end user flow from Biometric Login & Account Home through Beneficiary Selection, Amount & Fee Summary, OTP/PIN Authentication, and Shareable Instant Receipt',
          ar: 'تدفق تحويل الأموال الأساسي في ٥ خطوات من تسجيل الدخول البيومتري واختيار المستفيد ومراجعة المبلغ والرسوم حتى التحقق عبر OTP ومشاركة الإيصال الفوري',
        },
        {
          en: 'User flow · Core Banque Misr journeys',
          ar: 'تدفق المستخدم · الرحلات الأساسية في بنك مصر',
        },
        'mobile-split'
      ),
      customSrc: '/assets/aistudio/create-a-wide-executive-169-ux-user-flow-diagram-s_ccf573ce.webp',
      surfaceVariant: 'light',
      surfaceBg: '#FAF9F7',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'banque-misr',
        'system',
        1600,
        900,
        {
          en: 'Banque Misr Design System detailing Fintech & Semantic Color Tokens, Financial Typography Scale with tabular numerals, 8px Spatial Grid & Radius, and Core Banking UI Primitives',
          ar: 'نظام تصميم بنك مصر الذي يشمل متغيّرات الألوان الدلالية ومقياس الخطوط الرقمية وشبكة 8px والمكوّنات المصرفية الأساسية',
        },
        {
          en: 'Design system · Reusable tokens and UI primitives',
          ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/create-a-comprehensive-editorial-169-design-system_434288e0.webp',
      surfaceVariant: 'light',
      surfaceBg: '#FAF9F7',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'banque-misr',
        'final-1',
        1600,
        1200,
        {
          en: 'Banque Misr final screen 01 presenting the Arabic Account Overview & Quick Actions home screen with balance card, quick links, and recent card preview',
          ar: 'الشاشة النهائية ٠١ لبنك مصر التي تعرض ملخص الحساب والروابط السريعة وبطاقة الحساب باللغة العربية',
        },
        {
          en: 'Final screen 01 · Banque Misr primary view',
          ar: 'الشاشة النهائية ٠١ · الواجهة الرئيسية لبنك مصر',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/create-a-full-bleed-43-almost-square-mobile-ui-pre_5d47f5db.webp',
      surfaceVariant: 'light',
      surfaceBg: '#FAF9F7',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'banque-misr',
        'final-2',
        1600,
        1200,
        {
          en: 'Banque Misr final screen 02 showcasing the Money Transfer & Confirmation flow pairing Transfer Amount & Details with the Instant Receipt confirmation screen',
          ar: 'الشاشة النهائية ٠٢ لبنك مصر التي تعرض مسار تحويل الأموال وتفاصيل المبلغ وشاشة الإيصال الفوري',
        },
        {
          en: 'Final screen 02 · Banque Misr detail workflow',
          ar: 'الشاشة النهائية ٠٢ · مسار التفاصيل في بنك مصر',
        },
        'mobile-split'
      ),
      customSrc: '/assets/aistudio/create-a-full-bleed-43-almost-square-mobile-ui-pre__1__49c8da3f.webp',
      surfaceVariant: 'light',
      surfaceBg: '#FAF9F7',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'banque-misr',
        'final-3',
        1600,
        1200,
        {
          en: 'Banque Misr final screen 03 demonstrating adaptive banking states across Compact 375px Beneficiary Management and Standard 430px Transaction History screens',
          ar: 'الشاشة النهائية ٠٣ لبنك مصر التي تعرض الحالات المتجاوبة بين إدارة المستفيدين 375px وسجل المعاملات 430px',
        },
        {
          en: 'Final screen 03 · Banque Misr responsive state',
          ar: 'الشاشة النهائية ٠٣ · الحالة المتجاوبة لبنك مصر',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/create-a-full-bleed-43-almost-square-mobile-ui-pre__2__7afb3a0c.webp',
      surfaceVariant: 'light',
      surfaceBg: '#FAF9F7',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
  ],
  buyzo: [
    {
      ...imgItem(
        'buyzo',
        'hero',
        1600,
        900,
        {
          en: 'Buyzo connected B2B tender management hero showcase featuring web platform and mobile application',
          ar: 'لقطة رئيسية لمنصة Buyzo لإدارة المناقصات المترابطة تعرض منصة الويب وتطبيق الجوال',
        },
        {
          en: 'Hero frame · Buyzo (Web Platform & Mobile App)',
          ar: 'لقطة رئيسية · Buyzo (منصة الويب وتطبيق الجوال)',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/UI_Presentation_bd201717.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'buyzo',
        'before',
        1600,
        900,
        {
          en: 'Buyzo problem framing and multi-role e-tendering ecosystem spanning issuing entities, supplier companies, and individual professionals',
          ar: 'تأطير المشكلة ومنظومة المناقصات متعددة الأدوار في Buyzo بين الجهات الطارحة والشركات الموردة والأفراد والزوار',
        },
        {
          en: 'Problem framing · Buyzo multi-role scope and tender ecosystem',
          ar: 'تأطير المشكلة · نطاق Buyzo متعدد الأدوار ومنظومة المناقصات',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/make-header-single-line-smaller-and-fade-watermark_6216fa64.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'buyzo',
        'decision-1',
        1600,
        900,
        {
          en: 'Buyzo Decision 01 role-based product architecture uniting a shared tender core with tailored supplier and issuing-entity workspaces',
          ar: 'القرار ٠١ في Buyzo لمعمارية المنتج القائمة على الأدوار التي تربط نواة مناقصة موحّدة بمساحات عمل الموردين والجهات الطارحة',
        },
        {
          en: 'Decision 01 · Role-based product architecture',
          ar: 'القرار ٠١ · معمارية منتج قائمة على الأدوار',
        },
        'matrix',
        {
          en: 'Role-based architecture separates issuing-entity and supplier workflows',
          ar: 'المعمارية القائمة على الأدوار تفصل مسارات الجهات الطارحة والموردين',
        }
      ),
      customSrc: '/assets/aistudio/create-a-crisp-169-ux-information-architecture-sho_4eccffb4.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'buyzo',
        'decision-2',
        1600,
        900,
        {
          en: 'Buyzo Decision 02 structured tender information and deadline visibility with status pills, countdown summary, progressive tabs, and persistent CTA',
          ar: 'القرار ٠٢ في Buyzo لهيكلة بيانات المناقصة ووضوح المواعيد مع شارات الحالة والملخص الزمني والتبويبات التدريجية وزر التقديم الثابت',
        },
        {
          en: 'Decision 02 · Structured tender information & status visibility',
          ar: 'القرار ٠٢ · هيكلة بيانات المناقصة ووضوح الحالات',
        },
        'marketplace',
        {
          en: 'Progressive tabs organize complex tender requirements',
          ar: 'التبويبات التدريجية تنظّم متطلبات المناقصة المعقّدة',
        }
      ),
      customSrc: '/assets/aistudio/create-an-editorial-169-ui-annotation-showcase-tit_1413736f.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'buyzo',
        'decision-3',
        1600,
        900,
        {
          en: 'Buyzo Decision 03 AI-assisted tender creation flow and guided technical, financial, and compliance proposal submission',
          ar: 'القرار ٠٣ في Buyzo لتدفق إنشاء المناقصات بالذكاء الاصطناعي وتقديم العروض الفنية والمالية ومستندات الامتثال',
        },
        {
          en: 'Decision 03 · AI-assisted tender creation & proposal submission',
          ar: 'القرار ٠٣ · إنشاء المناقصات بالذكاء الاصطناعي وتقديم العروض',
        },
        'matrix',
        {
          en: 'AI-assisted extraction & guided multi-step participation',
          ar: 'الاستخراج بالذكاء الاصطناعي والمشاركة الموجّهة متعددة الخطوات',
        }
      ),
      customSrc: '/assets/aistudio/create-a-clean-spacious-169-ui-workflow-showcase-t_92fe6e26.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'buyzo',
        'flow',
        1600,
        900,
        {
          en: 'Buyzo 7-stage end-to-end tender lifecycle diagram across web and mobile from identity verification through evaluation and award',
          ar: 'مخطط دورة حياة المناقصة المكونة من ٧ مراحل عبر الويب والجوال من التحقق من الهوية حتى التقييم والترسية',
        },
        {
          en: 'User flow · End-to-end tender lifecycle across web and mobile',
          ar: 'تدفق المستخدم · دورة حياة المناقصة الكاملة عبر الويب والجوال',
        },
        'mobile-split'
      ),
      customSrc: '/assets/aistudio/Create_tender_lifecycle_diagram___f19e37d4_eb6ed2f1.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'buyzo',
        'system',
        1600,
        900,
        {
          en: 'Buyzo design system covering enterprise and semantic tokens, typography scale, 8px grid and radius system, and multi-platform UI primitives',
          ar: 'نظام تصميم Buyzo الذي يضم متغيّرات الألوان المؤسسية والدلالية ومقياس الخطوط ونظام الشبكة والزوايا والعناصر متعددة المنصات',
        },
        {
          en: 'Design system · Reusable tokens and multi-platform UI primitives',
          ar: 'نظام التصميم · المتغيّرات والعناصر القابلة لإعادة الاستخدام متعددة المنصات',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/create-a-comprehensive-editorial-169-design-system_fedabbf9.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      rounded: true,
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'buyzo',
        'final-1',
        1600,
        1200,
        {
          en: 'Buyzo final screen 01 showing web tender discovery and detailed timeline view in Arabic RTL',
          ar: 'الشاشة النهائية ٠١ لمنصة Buyzo تعرض استكشاف المناقصات والجدول الزمني للتفاصيل على الويب بالعربية RTL',
        },
        {
          en: 'Final screen 01 · Buyzo web tender discovery & details',
          ar: 'الشاشة النهائية ٠١ · استكشاف المناقصات وتفاصيلها على الويب',
        },
        'website'
      ),
      customSrc: '/assets/aistudio/create-a-full-bleed-43-almost-square-ui-presentati__1__e9ad46ed.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'buyzo',
        'final-2',
        1600,
        1200,
        {
          en: 'Buyzo final screen 02 showing the AI-assisted tender creation and proposal evaluation workspace',
          ar: 'الشاشة النهائية ٠٢ لمنصة Buyzo تعرض مساحة إنشاء المناقصات بالذكاء الاصطناعي وتقييم العروض',
        },
        {
          en: 'Final screen 02 · AI-assisted tender creation & evaluation workspace',
          ar: 'الشاشة النهائية ٠٢ · مساحة إنشاء المناقصات بالذكاء الاصطناعي والتقييم',
        },
        'matrix'
      ),
      customSrc: '/assets/aistudio/create-a-full-bleed-43-almost-square-ui-presentati_b7f8a9de.webp',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
    {
      ...imgItem(
        'buyzo',
        'final-3',
        1600,
        1200,
        {
          en: 'Buyzo final screen 03 showing the supplier mobile application with tender feed and detail views',
          ar: 'الشاشة النهائية ٠٣ لمنصة Buyzo تعرض تطبيق الموردين للجوال مع قائمة المناقصات وشاشة التفاصيل',
        },
        {
          en: 'Final screen 03 · Buyzo supplier mobile application',
          ar: 'الشاشة النهائية ٠٣ · تطبيق الموردين للجوال',
        },
        'mobile'
      ),
      customSrc: '/assets/aistudio/Mockup_showcasing_mobile_applica__2c54f04b_28557558.jpg',
      surfaceVariant: 'light',
      surfaceBg: '#F8FAFC',
      hoverScale: '1.02',
      expandBackdrop: 'frosted',
    },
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
    project.slug === 'wessam'
      ? {
          ...imgItem(
            project.slug,
            'hero',
            1600,
            900,
            {
              en: 'Wessam multi-role government legal services and law firm bidding workspace',
              ar: 'منصة وسام للخدمات القانونية الحكومية متعددة الأدوار ومنافسات مكاتب المحاماة',
            },
            content.imageCaptions.hero,
            'matrix'
          ),
          customSrc: '/assets/aistudio/image_c1a45e6c.png',
          surfaceVariant: 'light' as const,
          rounded: true,
        }
      : imgItem(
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
    project.slug === 'wessam'
      ? {
          ...imgItem(
            project.slug,
            'before',
            1600,
            900,
            {
              en: 'Wessam permissions and routing boundary mapping actor isolation between external law firms and internal ministry roles',
              ar: 'بوابة الصلاحيات والعزل في وسام بين مكاتب المحاماة الخارجية وأدوار الوزارة الداخلية',
            },
            content.imageCaptions.problemOrBefore,
            'website'
          ),
          diagramId: 'wessam-permissions' as const,
          surfaceVariant: 'light' as const,
          surfaceBg: '#FFFFFF',
          rounded: true,
        }
      : imgItem(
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
    project.slug === 'wessam'
      ? {
          ...imgItem(
            project.slug,
            'decision-1',
            1600,
            900,
            {
              en: 'Wessam annotated UI comparing Ministry Role oversight dashboard and External Law Firm isolated workspace',
              ar: 'واجهة وسام المعلّقة التي تقارن لوحة إشراف الوزارة ومساحة العمل المعزولة لمكتب المحاماة الخارجي',
            },
            content.imageCaptions.decision1,
            'matrix',
            {
              en: 'Core structure maps directly to user roles',
              ar: 'البنية الأساسية تتطابق مباشرة مع أدوار المستخدمين',
            }
          ),
          customSrc: '/assets/aistudio/decesion_1__9c6ac899.jpg',
          surfaceVariant: 'light' as const,
          surfaceBg: '#F8FAFC',
          hoverScale: '1.02' as const,
        }
      : imgItem(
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
    project.slug === 'wessam'
      ? {
          ...imgItem(
            project.slug,
            'decision-2',
            1600,
            1000,
            {
              en: 'Wessam annotated UI showing 3-step law firm competitive bidding flow from brief and countdown to appointment and award',
              ar: 'واجهة وسام المعلّقة التي تعرض مسار تنافس مكاتب المحاماة في ٣ خطوات من تفاصيل المنافسة والعد التنازلي حتى الترسية',
            },
            content.imageCaptions.decision2,
            'marketplace',
            {
              en: 'Clear hierarchy keeps primary actions visible',
              ar: 'التسلسل الواضح يُبقي الإجراءات الرئيسية ظاهرة',
            }
          ),
          customSrc: '/assets/aistudio/decesion2___2__32e4fb82.jpg',
          imageFit: 'contain' as const,
          surfaceVariant: 'light' as const,
          surfaceBg: '#F8FAFC',
          hoverScale: '1.02' as const,
          expandBackdrop: 'frosted' as const,
        }
      : imgItem(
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
    project.slug === 'wessam'
      ? {
          ...imgItem(
            project.slug,
            'decision-3',
            1600,
            1000,
            {
              en: 'Wessam annotated UI comparing case queue status badges and case detail audit timeline',
              ar: 'واجهة وسام المعلّقة التي تقارن شارات حالة القضايا في القائمة وسجل التدقيق في صفحة التفاصيل',
            },
            content.imageCaptions.decision3,
            primarySchematic,
            {
              en: 'States stay consistent across screens',
              ar: 'الحالات تبقى متسقة عبر جميع الشاشات',
            }
          ),
          customSrc: '/assets/aistudio/decesion3_201bc64a.jpg',
          imageFit: 'contain' as const,
          surfaceVariant: 'light' as const,
          surfaceBg: '#F8FAFC',
          hoverScale: '1.02' as const,
          expandBackdrop: 'frosted' as const,
        }
      : imgItem(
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
    project.slug === 'wessam'
      ? {
          ...imgItem(
            project.slug,
            'flow',
            1600,
            900,
            {
              en: 'Wessam end-to-end legal assignment lifecycle across internal ministry roles and competing law firms',
              ar: 'دورة حياة التكليف القانوني الكاملة في وسام بين أدوار الوزارة ومكاتب المحاماة المتنافسة',
            },
            content.imageCaptions.flow,
            'mobile-split'
          ),
          customSrc: '/assets/aistudio/image_9604bd79.png',
          surfaceVariant: 'light' as const,
          surfaceBg: '#F8FAFC',
          rounded: true,
        }
      : imgItem(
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
    project.slug === 'wessam'
      ? {
          ...imgItem(
            project.slug,
            'system',
            1600,
            900,
            {
              en: 'Wessam UI architecture showcasing Arabic RTL grid, unified status badges, and high-density table scannability',
              ar: 'معمارية واجهة وسام التي توضح الشبكة العربية RTL وشارات الحالة الموحّدة وسهولة مسح الجداول عالية الكثافة',
            },
            content.imageCaptions.designSystem,
            'matrix'
          ),
          customSrc: '/assets/aistudio/image_d112fd44.png',
          surfaceVariant: 'light' as const,
          surfaceBg: '#F8FAFC',
          rounded: true,
        }
      : imgItem(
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

  const wessamFinalOverrides: Record<number, { customSrc: string; alt: BilingualString }> = {
    0: {
      customSrc: '/assets/aistudio/final_screen_1_49182e6b.jpg',
      alt: {
        en: 'Wessam final screen 01 showing Ministry oversight queue with Arabic RTL dashboard cards and request table',
        ar: 'الشاشة النهائية ٠١ لنظام وسام التي تعرض قائمة متابعة الوزارة ولوحة التحكم وجدول الطلبات',
      },
    },
    1: {
      customSrc: '/assets/aistudio/final_screen_2_9395422d.jpg',
      alt: {
        en: 'Wessam final screen 02 showing Law firm bid submission view for tender proposals and attachments',
        ar: 'الشاشة النهائية ٠٢ لنظام وسام التي تعرض واجهة تقديم عرض مكتب المحاماة والمرفقات',
      },
    },
    2: {
      customSrc: '/assets/aistudio/final_screen_3_role_permission_ac0e61fc.jpg',
      alt: {
        en: 'Wessam final screen 03 showing Role permissions matrix across system and ministry admins',
        ar: 'الشاشة النهائية ٠٣ لنظام وسام التي تعرض مصفوفة صلاحيات الأدوار للنظام والوزارة',
      },
    },
  };

  const finalSlots: MediaSlot[] = ['final-1', 'final-2', 'final-3'];
  content.imageCaptions.finalScreens.slice(0, 3).forEach((caption, idx) => {
    const wessamOverride = project.slug === 'wessam' ? wessamFinalOverrides[idx] : undefined;
    items.push(
      wessamOverride
        ? {
            ...imgItem(
              project.slug,
              finalSlots[idx],
              1600,
              1000,
              wessamOverride.alt,
              caption,
              'matrix'
            ),
            customSrc: wessamOverride.customSrc,
            surfaceVariant: 'light' as const,
            surfaceBg: '#F8FAFC',
            hoverScale: '1.02' as const,
          }
        : imgItem(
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
