import React from 'react';
import type { BilingualString, Locale } from '../data/types';
import { bstring } from '../data/translations';

interface TitledItem {
  title: BilingualString;
  body: BilingualString;
}

interface DecisionCardItem {
  number: string;
  title: BilingualString;
  description: BilingualString;
  rationale: BilingualString;
}

const CORE_EXPERIENCES: BilingualString[] = [
  { en: 'Tender discovery and detailed information', ar: 'استكشاف المناقصات وعرض التفاصيل الكاملة' },
  { en: 'Role-based onboarding for organizations and individuals', ar: 'التسجيل المخصّص حسب الدور للمؤسسات والأفراد' },
  { en: 'AI-assisted tender creation and editing', ar: 'إنشاء المناقصات وتعديلها بمساعدة الذكاء الاصطناعي' },
  { en: 'Supplier inquiries and clarifications', ar: 'استفسارات الموردين والتوضيحات' },
  { en: 'Guided tender application and payment', ar: 'التقديم الموجّه على المناقصات والدفع' },
  { en: 'Proposal submission and evaluation', ar: 'تقديم العروض وتقييمها' },
  { en: 'Notifications and deadline updates', ar: 'الإشعارات وتحديثات المواعيد النهائية' },
];

const USER_GROUPS: TitledItem[] = [
  {
    title: { en: 'Issuing Entities', ar: 'الجهات الطارحة للمناقصات' },
    body: {
      en: 'Need a controlled workspace to create and publish tenders, manage supplier inquiries, review submissions, and select a winning applicant.',
      ar: 'تحتاج إلى مساحة عمل منظّمة لإنشاء المناقصات ونشرها وإدارة استفسارات الموردين ومراجعة العروض واختيار الفائز.',
    },
  },
  {
    title: { en: 'Supplier Companies', ar: 'شركات الموردين' },
    body: {
      en: 'Need to discover relevant opportunities, understand tender requirements, complete payments when required, and submit compliant proposals.',
      ar: 'تحتاج إلى اكتشاف الفرص المناسبة وفهم متطلبات المناقصة وإتمام الدفع عند الحاجة وتقديم عروض مطابقة.',
    },
  },
  {
    title: { en: 'Individual Professionals', ar: 'المتخصصون الأفراد' },
    body: {
      en: 'Need a registration and participation journey that allows them to access opportunities without requiring a company account.',
      ar: 'يحتاجون إلى رحلة تسجيل ومشاركة تتيح لهم الوصول إلى الفرص دون الحاجة لحساب شركة.',
    },
  },
  {
    title: { en: 'Public Visitors', ar: 'الزوار العامون' },
    body: {
      en: 'Need to browse available tenders and understand their details before creating an account.',
      ar: 'يحتاجون إلى تصفح المناقصات المتاحة وفهم تفاصيلها قبل إنشاء حساب.',
    },
  },
];

const TENDER_LIFECYCLE: BilingualString[] = [
  { en: 'Registration and role selection', ar: 'التسجيل واختيار الدور' },
  { en: 'Tender discovery and evaluation of requirements', ar: 'استكشاف المناقصات وتقييم المتطلبات' },
  { en: 'Tender creation and publication', ar: 'إنشاء المناقصة ونشرها' },
  { en: 'Supplier inquiries and clarifications', ar: 'استفسارات الموردين والتوضيحات' },
  { en: 'Application and payment (when applicable)', ar: 'التقديم والدفع (عند الحاجة)' },
  { en: 'Technical and financial proposal submission', ar: 'تقديم العرضين الفني والمالي' },
  { en: 'Evaluation and award', ar: 'التقييم والترسية' },
];

const UX_CONSIDERATIONS: BilingualString[] = [
  { en: 'Keeping dense tender data scannable through progressive disclosure', ar: 'الحفاظ على قابلية مسح البيانات الكثيفة عبر الكشف التدريجي للمحتوى' },
  { en: 'Separating entity authoring workflows from supplier participation journeys', ar: 'فصل تدفقات إنشاء المناقصات للجهات الطارحة عن رحلات مشاركة الموردين' },
  { en: 'Maintaining clear status labels and visible submission deadlines at every step', ar: 'إبراز حالات المناقصة والمواعيد النهائية بوضوح في كل خطوة' },
  { en: 'Making AI-assisted inputs editable and transparent before publishing', ar: 'جعل المدخلات المولّدة بالذكاء الاصطناعي قابلة للتحرير وواضحة قبل النشر' },
  { en: 'Reducing submission errors through structured, validated multi-step flows', ar: 'تقليل أخطاء التقديم عبر خطوات متعددة منظّمة ومُتحقَّق منها' },
];

const DESIGN_DECISIONS: DecisionCardItem[] = [
  {
    number: '01',
    title: {
      en: 'Role-Based Product Architecture',
      ar: 'معمارية منتج قائمة على الأدوار',
    },
    description: {
      en: 'Separated workspace navigation, dashboards, and action availability between issuing entities, supplier companies, individual professionals, and public visitors so every user sees only relevant controls.',
      ar: 'فصل التنقل ولوحات التحكم والإجراءات المتاحة بين الجهات الطارحة وشركات الموردين والأفراد والزوار ليرى كل مستخدم ما يخصّه فقط.',
    },
    rationale: {
      en: 'Eliminates cross-role clutter and prevents unauthorized or confusing actions in multi-sided procurement.',
      ar: 'يُلغي الفوضى بين الأدوار ويمنع الإجراءات غير المصرح بها أو المربكة في منصات المشتريات متعددة الأطراف.',
    },
  },
  {
    number: '02',
    title: {
      en: 'Structured Tender Information',
      ar: 'هيكلة منظّمة لبيانات المناقصة',
    },
    description: {
      en: 'Organized dense tender requirements, scope documents, schedules, eligibility criteria, and Q&A threads into progressive tabbed sections instead of one long scrolling page.',
      ar: 'تنظيم المتطلبات والمستندات والجداول الزمنية وشروط الأهلية والاستفسارات ضمن تبويبات تدريجية بدلاً من صفحة طويلة واحدة.',
    },
    rationale: {
      en: 'Helps suppliers verify eligibility and assess effort rapidly before committing to apply or pay.',
      ar: 'يساعد الموردين على التحقق من الأهلية وتقدير الجهد بسرعة قبل اتخاذ قرار التقديم أو الدفع.',
    },
  },
  {
    number: '03',
    title: {
      en: 'Status & Deadline Visibility',
      ar: 'وضوح الحالات والمواعيد النهائية',
    },
    description: {
      en: 'Anchored consistent status badges, countdown indicators, and stage markers across tender cards, detail headers, lists, and notifications.',
      ar: 'تثبيت شارات الحالة ومؤشرات الوقت المتبقي ومراحل العملية باتساق في بطاقات المناقصات ورؤوس الصفحات والقوائم والإشعارات.',
    },
    rationale: {
      en: 'Reduces missed deadlines and gives both issuing entities and bidders immediate confidence about where each tender stands.',
      ar: 'يقلّل من فوات المواعيد النهائية ويمنح الجهتين رؤية فورية لموضع كل مناقصة.',
    },
  },
  {
    number: '04',
    title: {
      en: 'AI-Assisted Tender Creation',
      ar: 'إنشاء المناقصات بمساعدة الذكاء الاصطناعي',
    },
    description: {
      en: 'Enabled issuing entities to upload existing briefs or documents so structured fields, scopes, and timelines are pre-extracted into reviewable, editable sections before publication.',
      ar: 'تمكين الجهات الطارحة من رفع كراسات الشروط لاستخراج الحقول والنطاقات والجداول تلقائياً ضمن أقسام قابلة للمراجعة والتعديل قبل النشر.',
    },
    rationale: {
      en: 'Speeds up repetitive authoring while keeping human approval and final editorial control firmly in the entity’s hands.',
      ar: 'يسرّع الإعداد المتكرر مع بقاء المراجعة البشرية والتحكم النهائي بيد الجهة الطارحة.',
    },
  },
  {
    number: '05',
    title: {
      en: 'Guided Supplier Participation',
      ar: 'مشاركة موجّهة للموردين',
    },
    description: {
      en: 'Broke discovery-to-application into a clear sequential path covering eligibility checks, fee transparency, document checklist preview, and payment confirmation when applicable.',
      ar: 'تقسيم الرحلة من الاكتشاف إلى التقديم لمسار متسلسل يشمل التحقق من الأهلية وشفافية الرسوم ومعاينة المستندات وتأكيد الدفع عند الحاجة.',
    },
    rationale: {
      en: 'Lowers drop-off caused by unexpected fees or unclear participation prerequisites.',
      ar: 'يقلّل من تراجع الموردين الناتج عن الرسوم المفاجئة أو عدم وضوح شروط المشاركة.',
    },
  },
  {
    number: '06',
    title: {
      en: 'Structured Proposal Submission',
      ar: 'تقديم منظّم للعروض',
    },
    description: {
      en: 'Separated technical and financial proposal packages into validated upload steps with explicit file format rules, completion status, and final pre-submit review.',
      ar: 'فصل العرض الفني عن العرض المالي ضمن خطوات رفع محقّق منها بقواعد واضحة للملفات وحالة الإنجاز ومراجعة نهائية قبل الإرسال.',
    },
    rationale: {
      en: 'Supports procurement compliance standards and prevents incomplete or misfiled submissions.',
      ar: 'يدعم معايير الامتثال في المشتريات ويمنع تقديم ملفات ناقصة أو غير مصنّفة.',
    },
  },
  {
    number: '07',
    title: {
      en: 'Contextual Proposal Evaluation',
      ar: 'تقييم سياقي للعروض',
    },
    description: {
      en: 'Presented submitted proposals inside a dedicated side-by-side review workspace linking requirements, technical notes, financial breakdowns, and final award actions.',
      ar: 'عرض العروض المستلمة ضمن مساحة مراجعة مخصّصة تربط المتطلبات والملاحظات الفنية والتفاصيل المالية وإجراءات الترسية النهائية.',
    },
    rationale: {
      en: 'Enables objective, traceable award decisions without switching between disconnected tabs or downloaded spreadsheets.',
      ar: 'يمكّن من اتخاذ قرارات ترسية موضوعية وموثّقة دون التنقل بين تبويبات متفرقة أو ملفات منفصلة.',
    },
  },
];

const WEB_MODULES: TitledItem[] = [
  {
    title: { en: 'Tender Discovery & Details', ar: 'استكشاف المناقصات وتفاصيلها' },
    body: {
      en: 'Filterable listings, structured requirement tabs, key dates, and eligibility previews for public and signed-in users.',
      ar: 'قوائم قابلة للتصفية وتبويبات منظّمة للمتطلبات والمواعيد الرئيسية وشروط الأهلية.',
    },
  },
  {
    title: { en: 'Tender Creation', ar: 'إنشاء المناقصات' },
    body: {
      en: 'Guided multi-step authoring enhanced by AI-assisted document extraction and editable pre-publish review.',
      ar: 'إنشاء موجّه متعدد الخطوات مدعوم باستخراج البيانات بالذكاء الاصطناعي ومراجعة قابلة للتعديل.',
    },
  },
  {
    title: { en: 'Supplier Inquiries', ar: 'استفسارات الموردين' },
    body: {
      en: 'Centralized Q&A management allowing suppliers to request clarifications and entities to publish shared responses.',
      ar: 'إدارة مركزية للأسئلة والأجوبة تتيح للموردين الاستفسار وللجهات نشر الردود المشتركة.',
    },
  },
  {
    title: { en: 'Application & Payment', ar: 'التقديم والدفع' },
    body: {
      en: 'Step-by-step participation confirmation with transparent tender fees and payment receipts when required.',
      ar: 'تأكيد المشاركة خطوة بخطوة مع شفافية رسوم المناقصة وإيصالات الدفع عند الحاجة.',
    },
  },
  {
    title: { en: 'Proposal Submission', ar: 'تقديم العروض' },
    body: {
      en: 'Structured separation of technical and financial packages with upload validation and submission confirmation.',
      ar: 'فصل منظّم للعرضين الفني والمالي مع التحقق من الملفات وتأكيد الإرسال.',
    },
  },
  {
    title: { en: 'Evaluation & Award', ar: 'التقييم والترسية' },
    body: {
      en: 'Contextual comparison workspace supporting proposal review, shortlisting, and formal award selection.',
      ar: 'مساحة مقارنة سياقية تدعم مراجعة العروض والقائمة المختصرة واختيار الفائز.',
    },
  },
  {
    title: { en: 'Notifications', ar: 'الإشعارات' },
    body: {
      en: 'Role-aware alerts for inquiries, approaching deadlines, status changes, and award updates.',
      ar: 'تنبيهات مخصّصة حسب الدور للاستفسارات واقتراب المواعيد وتحديثات الحالة والترسية.',
    },
  },
];

const MOBILE_BULLETS: BilingualString[] = [
  { en: 'Browse open tenders and filter opportunities on the go', ar: 'تصفح المناقصات المفتوحة وتصفية الفرص أثناء التنقل' },
  { en: 'View summarized tender requirements, status badges, and deadlines', ar: 'عرض ملخص المتطلبات وشارات الحالة والمواعيد النهائية' },
  { en: 'Submit quick inquiries and read published clarification answers', ar: 'إرسال الاستفسارات السريعة وقراءة الردود المنشورة' },
  { en: 'Register and manage supplier company or individual profiles', ar: 'التسجيل وإدارة ملفات شركات الموردين أو الأفراد' },
  { en: 'Track active applications, payment statuses, and saved tenders', ar: 'متابعة الطلبات النشطة وحالات الدفع والمناقصات المحفوظة' },
  { en: 'Receive real-time push alerts for deadline reminders and updates', ar: 'استقبال تنبيهات فورية لتذكير المواعيد والتحديثات' },
  { en: 'Monitor submission and award notifications without desktop login', ar: 'متابعة إشعارات التقديم والترسية دون الحاجة للحاسوب' },
];

const INTENDED_BENEFITS: BilingualString[] = [
  { en: 'Clearer separation between issuing-entity authoring and supplier participation workflows', ar: 'فصل أوضح بين مسارات الجهات الطارحة ومسارات مشاركة الموردين' },
  { en: 'Faster tender setup through reviewable AI-assisted field extraction', ar: 'إعداد أسرع للمناقصات عبر استخراج الحقول بالذكاء الاصطناعي مع قابلية المراجعة' },
  { en: 'Easier requirement scanning before suppliers commit to application or payment', ar: 'مسح أسهل للمتطلبات قبل التزام الموردين بالتقديم أو الدفع' },
  { en: 'Fewer incomplete proposals through guided technical and financial upload steps', ar: 'تقليل العروض الناقصة عبر خطوات رفع موجّهة للعروض الفنية والمالية' },
  { en: 'Greater visibility into submission deadlines, inquiry answers, and status changes', ar: 'رؤية أوضح للمواعيد النهائية وردود الاستفسارات وتغيّرات الحالة' },
  { en: 'More consistent cross-platform experience across web dashboards and mobile alerts', ar: 'تجربة أكثر اتساقاً عبر لوحات الويب وتنبيهات تطبيق الجوال' },
  { en: 'More structured, traceable proposal evaluation and award selection', ar: 'تقييم أكثر تنظيماً وقابلية للتتبع للعروض وقرارات الترسية' },
];

export function BuyzoContextExtras({ locale }: { locale: Locale }) {
  return (
    <div className="space-y-3 pt-2 w-full max-w-none">
      <h3 className="font-mono-label text-xs text-[#52525B] dark:text-[#A1A1AA]">
        {locale === 'ar' ? 'التجارب الأساسية السبع' : '7 core product experiences'}
      </h3>
      <ul className="space-y-2 text-sm sm:text-base text-[#0D0D0F]/90 dark:text-[#D4D4D8] leading-relaxed list-disc ps-5 marker:text-[#0D0D0F] dark:marker:text-[#F4F4F5]">
        {CORE_EXPERIENCES.map((item, idx) => (
          <li key={idx}>{bstring(item, locale)}</li>
        ))}
      </ul>
    </div>
  );
}

export function BuyzoResearchExtras({ locale }: { locale: Locale }) {
  return (
    <div className="space-y-10 pt-2">
      {/* Subheading + 4 user group cards */}
      <div className="space-y-4">
        <h3 className="font-editorial type-h3 text-[#0D0D0F] dark:text-[#F4F4F5]">
          {locale === 'ar' ? 'فهم العمل التجاري ومستخدميه' : 'Understanding the business and its users'}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {USER_GROUPS.map((group, idx) => (
            <div
              key={idx}
              className="border border-[#E4E4E7] dark:border-[#27272A] bg-[#F7F7F7]/60 dark:bg-[#121215] p-5 space-y-2 transition-colors duration-300"
            >
              <p className="font-mono-label text-[11px] text-[#52525B] dark:text-[#71717A] tabular-nums">
                0{idx + 1}
              </p>
              <h4 className="font-medium text-sm sm:text-base text-[#0D0D0F] dark:text-[#F4F4F5]">
                {bstring(group.title, locale)}
              </h4>
              <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                {bstring(group.body, locale)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Mapping the tender lifecycle + Key UX considerations */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 pt-2 border-t border-[#E4E4E7] dark:border-[#27272A]">
        <div className="space-y-4 pt-6 md:pt-4">
          <h3 className="font-editorial type-h4 font-medium text-[#0D0D0F] dark:text-[#F4F4F5]">
            {locale === 'ar' ? 'رسم دورة حياة المناقصة' : 'Mapping the tender lifecycle'}
          </h3>
          <ol className="space-y-2.5 text-sm text-[#0D0D0F]/90 dark:text-[#D4D4D8] leading-relaxed">
            {TENDER_LIFECYCLE.map((stage, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="font-mono-label text-[11px] text-[#52525B] dark:text-[#71717A] tabular-nums mt-0.5 shrink-0">
                  0{idx + 1}
                </span>
                <span>{bstring(stage, locale)}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="space-y-4 pt-2 md:pt-4">
          <h3 className="font-editorial type-h4 font-medium text-[#0D0D0F] dark:text-[#F4F4F5]">
            {locale === 'ar' ? 'اعتبارات تجربة المستخدم الرئيسية' : 'Key UX considerations'}
          </h3>
          <ul className="space-y-2.5 text-sm text-[#0D0D0F]/90 dark:text-[#D4D4D8] leading-relaxed list-disc ps-5 marker:text-[#0D0D0F] dark:marker:text-[#F4F4F5]">
            {UX_CONSIDERATIONS.map((point, idx) => (
              <li key={idx}>{bstring(point, locale)}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export function BuyzoApproachExtras({ locale }: { locale: Locale }) {
  return (
    <div className="grid grid-cols-1 gap-4 pt-2">
      {DESIGN_DECISIONS.map((decision) => (
        <div
          key={decision.number}
          className="border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#121215] p-5 sm:p-6 space-y-3 transition-colors duration-300"
        >
          <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <span className="font-mono-label text-xs text-[#52525B] dark:text-[#71717A] tabular-nums">
              {locale === 'ar' ? `القرار ${decision.number}` : `Decision ${decision.number}`}
            </span>
            <h3 className="font-editorial type-h4 font-medium text-[#0D0D0F] dark:text-[#F4F4F5]">
              {bstring(decision.title, locale)}
            </h3>
          </div>
          <p className="text-sm sm:text-base text-[#0D0D0F]/90 dark:text-[#D4D4D8] leading-relaxed w-full max-w-none">
            {bstring(decision.description, locale)}
          </p>
          <div className="border-s-2 border-[#0D0D0F] dark:border-[#F4F4F5] bg-[#F7F7F7] dark:bg-[#18181B] px-4 py-3 text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
            <span className="font-mono-label text-[11px] text-[#0D0D0F] dark:text-[#F4F4F5] font-medium me-2">
              {locale === 'ar' ? 'المبرّر التصميمي:' : 'Design rationale:'}
            </span>
            {bstring(decision.rationale, locale)}
          </div>
        </div>
      ))}
    </div>
  );
}

export function BuyzoSolutionExtras({ locale }: { locale: Locale }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
      {/* Web Platform */}
      <div className="border border-[#E4E4E7] dark:border-[#27272A] bg-white dark:bg-[#121215] p-6 space-y-5 transition-colors duration-300">
        <div className="pb-3 border-b border-[#E4E4E7] dark:border-[#27272A]">
          <p className="font-mono-label text-[11px] text-[#52525B] dark:text-[#71717A] mb-1">
            {locale === 'ar' ? 'المنصة الرئيسية' : 'Desktop Workspace'}
          </p>
          <h3 className="font-editorial type-h4 font-medium text-[#0D0D0F] dark:text-[#F4F4F5]">
            {locale === 'ar' ? 'منصة الويب' : 'Web Platform'}
          </h3>
        </div>
        <div className="space-y-4">
          {WEB_MODULES.map((mod, idx) => (
            <div key={idx} className="space-y-1">
              <h4 className="text-sm font-medium text-[#0D0D0F] dark:text-[#F4F4F5] flex items-baseline gap-2">
                <span className="font-mono-label text-[11px] text-[#52525B] dark:text-[#71717A] tabular-nums">
                  0{idx + 1}
                </span>
                <span>{bstring(mod.title, locale)}</span>
              </h4>
              <p className="text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed ps-6">
                {bstring(mod.body, locale)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Mobile Application */}
      <div className="border border-[#E4E4E7] dark:border-[#27272A] bg-[#F7F7F7]/60 dark:bg-[#121215] p-6 flex flex-col justify-between gap-6 transition-colors duration-300">
        <div className="space-y-5">
          <div className="pb-3 border-b border-[#E4E4E7] dark:border-[#27272A]">
            <p className="font-mono-label text-[11px] text-[#52525B] dark:text-[#71717A] mb-1">
              {locale === 'ar' ? 'رفيق الموردين أثناء التنقل' : 'Supplier Companion App'}
            </p>
            <h3 className="font-editorial type-h4 font-medium text-[#0D0D0F] dark:text-[#F4F4F5]">
              {locale === 'ar' ? 'تطبيق الجوال' : 'Mobile Application'}
            </h3>
          </div>
          <ul className="space-y-3 text-sm text-[#0D0D0F]/90 dark:text-[#D4D4D8] leading-relaxed list-disc ps-5 marker:text-[#0D0D0F] dark:marker:text-[#F4F4F5]">
            {MOBILE_BULLETS.map((item, idx) => (
              <li key={idx}>{bstring(item, locale)}</li>
            ))}
          </ul>
        </div>

        <p className="text-xs text-[#52525B] dark:text-[#A1A1AA] leading-relaxed border-t border-[#E4E4E7] dark:border-[#27272A] pt-4">
          {locale === 'ar'
            ? 'يركّز تطبيق الجوال على الاستكشاف والتنبيهات والمتابعة اليومية، بينما تبقى عمليات إنشاء المناقصات وتقديم الملفات الكاملة وتقييم العروض على منصة الويب لوضوح البيانات الكثيفة.'
            : 'Clarification note: Heavy authoring, full multi-document proposal uploads, and side-by-side proposal evaluation remain anchored on the web platform where wide screens best support dense procurement data.'}
        </p>
      </div>
    </div>
  );
}

export function BuyzoOutcomeExtras({ locale }: { locale: Locale }) {
  return (
    <div className="space-y-4">
      <h3 className="font-editorial type-h3 text-[#0D0D0F] dark:text-[#F4F4F5]">
        {locale === 'ar'
          ? 'طريقة أكثر تنظيماً لإدارة دورة حياة المناقصة'
          : 'A more structured way to manage the tender lifecycle'}
      </h3>
      <ul className="space-y-2.5 text-sm sm:text-base text-[#0D0D0F]/90 dark:text-[#D4D4D8] leading-relaxed list-disc ps-5 marker:text-[#0D0D0F] dark:marker:text-[#F4F4F5] w-full max-w-none">
        {INTENDED_BENEFITS.map((item, idx) => (
          <li key={idx}>{bstring(item, locale)}</li>
        ))}
      </ul>
    </div>
  );
}
