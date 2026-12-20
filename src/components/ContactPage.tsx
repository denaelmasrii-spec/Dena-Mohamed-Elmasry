import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Check,
  ChevronDown,
  Loader2,
  Plus,
} from 'lucide-react';
import type { Locale } from '../data/types';
import { portfolioData } from '../utils/portfolio';
import { bstring } from '../data/translations';
import {
  CONTACT_FALLBACK_EMAIL,
  CONTACT_SUBJECT_OPTIONS,
  CONTACT_SUCCESS_MESSAGE,
  INITIAL_CONTACT_FORM,
  submitContactForm,
  validateContactForm,
  type ContactFieldErrorMap,
  type ContactFormValues,
} from '../utils/contactForm';

interface ContactPageProps {
  locale: Locale;
  onBackHome: () => void;
}

interface FaqItem {
  id: string;
  question: Record<Locale, string>;
  answer: Record<Locale, string>;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'roles',
    question: {
      en: 'Are you open to full-time roles?',
      ar: 'هل أنتِ متاحة لوظائف بدوام كامل؟',
    },
    answer: {
      en: 'Yes. I am open to senior UX/UI and product designer roles, remote first, across MENA, Europe, and global product teams.',
      ar: 'نعم، أنا متاحة لفرص مصممة UX/UI ومنتجات رقمية أولى بنظام العمل عن بُعد أولاً مع فرق المنتجات في الشرق الأوسط وأوروبا والعالم.',
    },
  },
  {
    id: 'freelance',
    question: {
      en: 'What freelance projects do you take on?',
      ar: 'ما نوع المشاريع الحرة التي تقبلينها؟',
    },
    answer: {
      en: 'I focus on multi-role web platforms, SaaS dashboards, mobile MVPs, bilingual Arabic (RTL) and English interfaces, and scalable design systems.',
      ar: 'أركّز على المنصات متعددة الأدوار، ولوحات تحكم SaaS، وتطبيقات الجوال الأولية MVP، والواجهات ثنائية اللغة بالعربية (RTL) والإنجليزية، وأنظمة التصميم القابلة للتوسّع.',
    },
  },
  {
    id: 'response',
    question: {
      en: 'How soon will you reply?',
      ar: 'كم يستغرق الرد على الرسالة؟',
    },
    answer: {
      en: 'I review every message personally and reply within two working days from Alexandria, Egypt (EET).',
      ar: 'أراجع كل رسالة شخصياً وأردّ خلال يومَي عمل بتوقيت الإسكندرية، مصر (EET).',
    },
  },
  {
    id: 'brief',
    question: {
      en: 'What helps me give you a useful reply?',
      ar: 'ما التفاصيل التي تساعد على ردٍّ أسرع وأدق؟',
    },
    answer: {
      en: 'Share your product context, timeline, whether the role is full-time or project-based, and any existing links or Figma context you can share.',
      ar: 'اذكر نبذة عن المنتج والجدول الزمني، وما إذا كانت الفرصة بدوام كامل أم لمشروع محدد، وأي روابط أو سياق متاح.',
    },
  },
];

const copy = {
  backHome: { en: 'Back to portfolio', ar: 'العودة إلى الرئيسية' },
  eyebrow: { en: 'Contact · Direct inquiry', ar: 'تواصل · استفسار مباشر' },
  title: { en: 'Start a conversation.', ar: 'ابدأ المحادثة.' },
  lead: {
    en: 'For full-time product design roles, freelance engagements, or design system work, send a note below and it goes straight to my inbox.',
    ar: 'لفرص العمل بدوام كامل أو المشاريع الحرة أو أنظمة التصميم، أرسل رسالتك عبر النموذج التالي لتصل مباشرةً إلى بريدي.',
  },
  labels: {
    name: { en: 'Name', ar: 'الاسم' },
    email: { en: 'Email', ar: 'البريد الإلكتروني' },
    company: { en: 'Company', ar: 'الشركة أو الجهة' },
    optional: { en: 'Optional', ar: 'اختياري' },
    subject: { en: 'What is this about?', ar: 'ما موضوع الرسالة؟' },
    subjectPlaceholder: { en: 'Select a topic', ar: 'اختر موضوعاً' },
    message: { en: 'Message', ar: 'الرسالة' },
  },
  placeholders: {
    name: { en: 'Your full name', ar: 'الاسم الكامل' },
    email: { en: 'you@company.com', ar: 'you@company.com' },
    company: { en: 'Team or organization', ar: 'اسم الفريق أو الشركة' },
    message: {
      en: 'Tell me about the role, product scope, or timeline.',
      ar: 'أخبرني عن الدور أو نطاق المنتج أو الجدول الزمني.',
    },
  },
  submit: { en: 'Send message', ar: 'إرسال الرسالة' },
  sending: { en: 'Sending...', ar: 'جارٍ الإرسال...' },
  directPrefix: {
    en: 'Prefer email? Write directly to',
    ar: 'تفضّل البريد الإلكتروني؟ راسلني مباشرة على',
  },
  networkFallbackPrefix: {
    en: "We couldn't send your message right now. Please try again or email me directly at",
    ar: 'تعذّر إرسال رسالتك في الوقت الحالي. يرجى المحاولة مجدداً أو مراسلتي مباشرةً على',
  },
  serverFallbackPrefix: {
    en: 'Something went wrong while sending your message. Please try again or email me directly at',
    ar: 'حدث خطأ أثناء إرسال رسالتك. يرجى المحاولة مجدداً أو مراسلتي مباشرةً على',
  },
  detailsTitle: { en: 'Details', ar: 'بيانات سريعة' },
  responseLabel: { en: 'Response time', ar: 'زمن الرد' },
  responseValue: { en: 'Within two working days', ar: 'خلال يومَي عمل' },
  availabilityLabel: { en: 'Availability', ar: 'التوفّر' },
  availabilityValue: {
    en: 'Open to full-time · Remote first',
    ar: 'متاحة للدوام الكامل · عن بُعد أولاً',
  },
  locationLabel: { en: 'Location', ar: 'الموقع' },
  emailLabel: { en: 'Direct email', ar: 'البريد المباشر' },
  faqEyebrow: { en: 'FAQ', ar: 'أسئلة شائعة' },
  faqTitle: { en: 'Before you write', ar: 'قبل أن تكتب' },
};

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error';

export function ContactPage({ locale, onBackHome }: ContactPageProps) {
  const [values, setValues] = useState<ContactFormValues>(INITIAL_CONTACT_FORM);
  const [errors, setErrors] = useState<ContactFieldErrorMap>({});
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorReason, setErrorReason] = useState<'network' | 'server' | null>(null);
  const [serverErrorDetail, setServerErrorDetail] = useState<string | undefined>(undefined);
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0].id);

  const isSubmitting = status === 'submitting';

  const handleChange = (
    field: keyof ContactFormValues,
    value: string
  ) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (status === 'success' || status === 'error') {
      setStatus('idle');
      setErrorReason(null);
      setServerErrorDetail(undefined);
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateContactForm(values, locale);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('idle');
      return;
    }

    setErrors({});
    setErrorReason(null);
    setServerErrorDetail(undefined);
    setStatus('submitting');

    const result = await submitContactForm(values);

    if (result.ok) {
      setValues(INITIAL_CONTACT_FORM);
      setStatus('success');
    } else {
      setErrorReason(result.reason);
      setServerErrorDetail(result.errorMessage);
      setStatus('error');
    }
  };

  const toggleFaq = (id: string) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const inputBaseClass =
    'w-full bg-white dark:bg-[#121215] border border-[#E4E4E7] dark:border-[#27272A] px-4 py-3 text-sm sm:text-base text-[#0D0D0F] dark:text-[#F4F4F5] placeholder:text-[#71717A] dark:placeholder:text-[#71717A] focus:outline-none focus:border-[#0D0D0F] dark:focus:border-[#F4F4F5] transition-colors duration-150 disabled:opacity-60 disabled:cursor-not-allowed';

  const errorInputClass = 'border-[#0D0D0F] dark:border-[#F4F4F5]';

  return (
    <section
      id="contact-page"
      className="bg-white dark:bg-[#0B0B0D] text-[#0D0D0F] dark:text-[#F4F4F5] pt-10 sm:pt-14 pb-20 lg:pb-28 transition-colors duration-300"
    >
      <div className="max-w-[1200px] mx-auto px-6 sm:px-8">
        {/* Back link */}
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-xs font-mono-label text-[#52525B] dark:text-[#A1A1AA] hover:text-[#0D0D0F] dark:hover:text-[#F4F4F5] transition-colors mb-10 sm:mb-12 cursor-pointer min-h-[44px]"
        >
          <ArrowLeft className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
          <span>{copy.backHome[locale]}</span>
        </button>

        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="border-b border-[#E4E4E7] dark:border-[#27272A] pb-10 sm:pb-12 mb-12 lg:mb-16"
        >
          <p className="font-mono-label text-xs tracking-tight text-[#52525B] dark:text-[#A1A1AA] mb-4">
            {copy.eyebrow[locale]}
          </p>
          <h1 className="font-newsreader type-display font-medium tracking-[-0.02em] text-[#0D0D0F] dark:text-[#F4F4F5] mb-5">
            {copy.title[locale]}
          </h1>
          <p className="text-base sm:text-lg text-[#52525B] dark:text-[#A1A1AA] leading-relaxed max-w-[65ch]">
            {copy.lead[locale]}
          </p>
        </motion.div>

        {/* Main 12-col layout: Form + Details/FAQ */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Contact Form Card */}
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            data-testid="contact-form-card"
            className="lg:col-span-7 border border-[#E4E4E7] dark:border-[#27272A] bg-[#FAFAFA] dark:bg-[#121215] p-6 sm:p-8"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              data-testid="contact-form"
              className="space-y-6"
            >
              {/* Name & Email */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block font-mono-label text-xs text-[#0D0D0F] dark:text-[#F4F4F5] mb-2"
                  >
                    {copy.labels.name[locale]}{' '}
                    <span aria-hidden="true" className="text-[#71717A]">
                      *
                    </span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    disabled={isSubmitting}
                    value={values.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    placeholder={copy.placeholders.name[locale]}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    className={`${inputBaseClass} min-h-[48px] ${
                      errors.name ? errorInputClass : ''
                    }`}
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-2 text-xs text-[#0D0D0F] dark:text-[#F4F4F5]"
                    >
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block font-mono-label text-xs text-[#0D0D0F] dark:text-[#F4F4F5] mb-2"
                  >
                    {copy.labels.email[locale]}{' '}
                    <span aria-hidden="true" className="text-[#71717A]">
                      *
                    </span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    dir="ltr"
                    disabled={isSubmitting}
                    value={values.email}
                    onChange={(e) => handleChange('email', e.target.value)}
                    placeholder={copy.placeholders.email[locale]}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    className={`${inputBaseClass} min-h-[48px] ${
                      errors.email ? errorInputClass : ''
                    }`}
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-2 text-xs text-[#0D0D0F] dark:text-[#F4F4F5]"
                    >
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              {/* Company & Subject */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label
                    htmlFor="contact-company"
                    className="flex items-center justify-between font-mono-label text-xs text-[#0D0D0F] dark:text-[#F4F4F5] mb-2"
                  >
                    <span>{copy.labels.company[locale]}</span>
                    <span className="text-[#71717A]">{copy.labels.optional[locale]}</span>
                  </label>
                  <input
                    id="contact-company"
                    name="company"
                    type="text"
                    autoComplete="organization"
                    disabled={isSubmitting}
                    value={values.company}
                    onChange={(e) => handleChange('company', e.target.value)}
                    placeholder={copy.placeholders.company[locale]}
                    className={`${inputBaseClass} min-h-[48px]`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="block font-mono-label text-xs text-[#0D0D0F] dark:text-[#F4F4F5] mb-2"
                  >
                    {copy.labels.subject[locale]}{' '}
                    <span aria-hidden="true" className="text-[#71717A]">
                      *
                    </span>
                  </label>
                  <div className="relative">
                    <select
                      id="contact-subject"
                      name="subject"
                      required
                      disabled={isSubmitting}
                      value={values.subject}
                      onChange={(e) => handleChange('subject', e.target.value)}
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                      className={`${inputBaseClass} appearance-none pe-10 min-h-[48px] cursor-pointer ${
                        !values.subject ? 'text-[#71717A]' : ''
                      } ${errors.subject ? errorInputClass : ''}`}
                    >
                      <option value="">{copy.labels.subjectPlaceholder[locale]}</option>
                      {CONTACT_SUBJECT_OPTIONS.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label[locale]}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="w-4 h-4 text-[#52525B] dark:text-[#A1A1AA] pointer-events-none absolute top-1/2 -translate-y-1/2 end-3.5"
                      aria-hidden="true"
                    />
                  </div>
                  {errors.subject && (
                    <p
                      id="contact-subject-error"
                      className="mt-2 text-xs text-[#0D0D0F] dark:text-[#F4F4F5]"
                    >
                      {errors.subject}
                    </p>
                  )}
                </div>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="block font-mono-label text-xs text-[#0D0D0F] dark:text-[#F4F4F5] mb-2"
                >
                  {copy.labels.message[locale]}{' '}
                  <span aria-hidden="true" className="text-[#71717A]">
                    *
                  </span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  required
                  disabled={isSubmitting}
                  value={values.message}
                  onChange={(e) => handleChange('message', e.target.value)}
                  placeholder={copy.placeholders.message[locale]}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  className={`${inputBaseClass} resize-y min-h-[160px] leading-relaxed ${
                    errors.message ? errorInputClass : ''
                  }`}
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-2 text-xs text-[#0D0D0F] dark:text-[#F4F4F5]"
                  >
                    {errors.message}
                  </p>
                )}
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  aria-live="polite"
                  data-testid="contact-success"
                  className="flex items-start gap-3 border border-[#0D0D0F] dark:border-[#F4F4F5] bg-[#F7F7F7] dark:bg-[#121215] p-4 sm:p-5 text-sm sm:text-base text-[#0D0D0F] dark:text-[#F4F4F5]"
                >
                  <Check className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="leading-relaxed">{CONTACT_SUCCESS_MESSAGE[locale]}</p>
                </div>
              )}

              {status === 'error' && (
                <div
                  role="alert"
                  aria-live="assertive"
                  data-testid="contact-error"
                  className="flex items-start gap-3 border border-[#0D0D0F] dark:border-[#F4F4F5] bg-[#F7F7F7] dark:bg-[#121215] p-4 sm:p-5 text-sm sm:text-base text-[#0D0D0F] dark:text-[#F4F4F5]"
                >
                  <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1.5 leading-relaxed">
                    <p>
                      {errorReason === 'network'
                        ? copy.networkFallbackPrefix[locale]
                        : copy.serverFallbackPrefix[locale]}{' '}
                      <a
                        href={`mailto:${CONTACT_FALLBACK_EMAIL}`}
                        className="font-mono-label underline underline-offset-4 hover:opacity-75 transition-opacity"
                      >
                        {CONTACT_FALLBACK_EMAIL}
                      </a>
                      .
                    </p>
                    {serverErrorDetail && (
                      <p className="text-xs text-[#52525B] dark:text-[#A1A1AA]">
                        {serverErrorDetail}
                      </p>
                    )}
                  </div>
                </div>
              )}

              {/* Submit Action */}
              <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  data-testid="contact-submit-btn"
                  className="inline-flex items-center justify-center gap-2.5 bg-[#0D0D0F] dark:bg-[#F4F4F5] text-white dark:text-[#0B0B0D] border-[1.5px] border-[#0D0D0F] dark:border-[#F4F4F5] hover:bg-white hover:text-[#0D0D0F] dark:hover:bg-[#0B0B0D] dark:hover:text-[#F4F4F5] hover:scale-[1.01] active:scale-[0.99] disabled:hover:scale-100 disabled:active:scale-100 px-7 py-3.5 text-sm font-medium transition-[transform,color,background-color,border-color] duration-150 cursor-pointer min-h-[48px] disabled:opacity-70 disabled:cursor-wait"
                >
                  {isSubmitting && (
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                  )}
                  <span>{isSubmitting ? copy.sending[locale] : copy.submit[locale]}</span>
                </button>

                <p className="text-xs sm:text-sm text-[#52525B] dark:text-[#A1A1AA]">
                  {copy.directPrefix[locale]}{' '}
                  <a
                    href={`mailto:${CONTACT_FALLBACK_EMAIL}`}
                    className="font-mono-label text-[#0D0D0F] dark:text-[#F4F4F5] underline underline-offset-4 hover:opacity-75 transition-opacity"
                  >
                    {CONTACT_FALLBACK_EMAIL}
                  </a>
                </p>
              </div>
            </form>
          </motion.div>

          {/* Right column: Details & "Before you write" FAQ Accordion */}
          <motion.aside
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 space-y-12"
          >
            {/* Quick details hairline list */}
            <div>
              <h2 className="font-mono-label text-xs text-[#52525B] dark:text-[#A1A1AA] mb-4">
                {copy.detailsTitle[locale]}
              </h2>
              <dl className="divide-y divide-[#E4E4E7] dark:divide-[#27272A] border-t border-b border-[#E4E4E7] dark:border-[#27272A] text-sm">
                <div className="py-4 flex items-center justify-between gap-4">
                  <dt className="text-[#52525B] dark:text-[#A1A1AA]">
                    {copy.availabilityLabel[locale]}
                  </dt>
                  <dd className="text-end text-[#0D0D0F] dark:text-[#F4F4F5]">
                    {copy.availabilityValue[locale]}
                  </dd>
                </div>
                <div className="py-4 flex items-center justify-between gap-4">
                  <dt className="text-[#52525B] dark:text-[#A1A1AA]">
                    {copy.responseLabel[locale]}
                  </dt>
                  <dd className="text-end text-[#0D0D0F] dark:text-[#F4F4F5]">
                    {copy.responseValue[locale]}
                  </dd>
                </div>
                <div className="py-4 flex items-center justify-between gap-4">
                  <dt className="text-[#52525B] dark:text-[#A1A1AA]">
                    {copy.locationLabel[locale]}
                  </dt>
                  <dd className="text-end text-[#0D0D0F] dark:text-[#F4F4F5]">
                    {bstring(portfolioData.person.location, locale)}
                  </dd>
                </div>
                <div className="py-4 flex items-center justify-between gap-4">
                  <dt className="text-[#52525B] dark:text-[#A1A1AA]">
                    {copy.emailLabel[locale]}
                  </dt>
                  <dd className="text-end">
                    <a
                      href={`mailto:${CONTACT_FALLBACK_EMAIL}`}
                      className="inline-flex items-center gap-1 font-mono-label text-xs sm:text-sm text-[#0D0D0F] dark:text-[#F4F4F5] hover:underline underline-offset-4"
                    >
                      <span>{CONTACT_FALLBACK_EMAIL}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 shrink-0 rtl:rotate-270" aria-hidden="true" />
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            {/* "Before you write" FAQ Accordion */}
            <div aria-labelledby="contact-faq-heading">
              <p className="font-mono-label text-xs text-[#52525B] dark:text-[#A1A1AA] mb-2">
                {copy.faqEyebrow[locale]}
              </p>
              <h2
                id="contact-faq-heading"
                className="font-newsreader type-h3 font-medium tracking-[-0.015em] text-[#0D0D0F] dark:text-[#F4F4F5] mb-5"
              >
                {copy.faqTitle[locale]}
              </h2>

              <div className="divide-y divide-[#E4E4E7] dark:divide-[#27272A] border-t border-b border-[#E4E4E7] dark:border-[#27272A]">
                {FAQ_ITEMS.map((item) => {
                  const isOpen = openFaqId === item.id;
                  const panelId = `faq-panel-${item.id}`;
                  const buttonId = `faq-btn-${item.id}`;
                  return (
                    <div key={item.id}>
                      <h3>
                        <button
                          id={buttonId}
                          type="button"
                          onClick={() => toggleFaq(item.id)}
                          aria-expanded={isOpen}
                          aria-controls={panelId}
                          className="w-full py-4 flex items-center justify-between gap-4 text-start text-sm sm:text-base font-medium text-[#0D0D0F] dark:text-[#F4F4F5] hover:opacity-75 transition-opacity cursor-pointer min-h-[48px]"
                        >
                          <span>{item.question[locale]}</span>
                          <Plus
                            className={`w-4 h-4 shrink-0 text-[#52525B] dark:text-[#A1A1AA] transition-transform duration-200 ${
                              isOpen ? 'rotate-45' : 'rotate-0'
                            }`}
                            aria-hidden="true"
                          />
                        </button>
                      </h3>
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        aria-hidden={!isOpen}
                        className={`grid transition-all duration-300 ease-out ${
                          isOpen
                            ? 'grid-rows-[1fr] opacity-100'
                            : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="overflow-hidden">
                          <div className="pb-5 text-sm text-[#52525B] dark:text-[#A1A1AA] leading-relaxed">
                            {item.answer[locale]}
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </motion.aside>
        </div>
      </div>
    </section>
  );
}
