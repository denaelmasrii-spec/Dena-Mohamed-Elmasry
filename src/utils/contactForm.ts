import type { Locale } from '../data/types';

export const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xrpkypll';
export const CONTACT_FALLBACK_EMAIL = 'denaelmasry@icloud.com';

export const CONTACT_SUCCESS_MESSAGE: Record<Locale, string> = {
  en: "Thank you — your message has been sent. I'll reply within two working days.",
  ar: 'شكراً لك — تم إرسال رسالتك بنجاح. سأرد عليك خلال يومَي عمل.',
};

export interface ContactFormValues {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
}

export interface ContactFormPayload {
  name: string;
  email: string;
  company: string;
  subject: string;
  message: string;
}

export type ContactFieldErrorMap = Partial<Record<keyof ContactFormValues, string>>;

export interface ContactSubjectOption {
  value: string;
  label: Record<Locale, string>;
}

export const CONTACT_SUBJECT_OPTIONS: ContactSubjectOption[] = [
  {
    value: 'Full-time product design role',
    label: {
      en: 'Full-time product design role',
      ar: 'وظيفة تصميم منتجات بدوام كامل',
    },
  },
  {
    value: 'Freelance or contract project',
    label: {
      en: 'Freelance or contract project',
      ar: 'مشروع حر أو تعاقد مؤقت',
    },
  },
  {
    value: 'Design system or UX audit',
    label: {
      en: 'Design system or UX audit',
      ar: 'نظام تصميم أو تدقيق تجربة المستخدم',
    },
  },
  {
    value: 'General inquiry',
    label: {
      en: 'General inquiry',
      ar: 'استفسار عام',
    },
  },
];

export const INITIAL_CONTACT_FORM: ContactFormValues = {
  name: '',
  email: '',
  company: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function buildContactPayload(values: ContactFormValues): ContactFormPayload {
  return {
    name: values.name.trim(),
    email: values.email.trim(),
    company: values.company.trim(),
    subject: values.subject.trim(),
    message: values.message.trim(),
  };
}

export function validateContactForm(
  values: ContactFormValues,
  locale: Locale = 'en'
): ContactFieldErrorMap {
  const errors: ContactFieldErrorMap = {};
  const payload = buildContactPayload(values);

  if (!payload.name) {
    errors.name =
      locale === 'ar' ? 'يرجى إدخال اسمك.' : 'Please enter your name.';
  }

  if (!payload.email) {
    errors.email =
      locale === 'ar' ? 'يرجى إدخال بريدك الإلكتروني.' : 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(payload.email)) {
    errors.email =
      locale === 'ar' ? 'يرجى إدخال بريد إلكتروني صحيح.' : 'Please enter a valid email address.';
  }

  if (!payload.subject) {
    errors.subject =
      locale === 'ar' ? 'يرجى اختيار موضوع الرسالة.' : 'Please choose what this is about.';
  }

  if (!payload.message) {
    errors.message =
      locale === 'ar' ? 'يرجى كتابة رسالتك.' : 'Please include a short message.';
  }

  return errors;
}

export type SubmitContactResult =
  | { ok: true }
  | { ok: false; reason: 'network' | 'server'; errorMessage?: string };

export async function submitContactForm(
  values: ContactFormValues,
  fetchImpl: typeof fetch = fetch
): Promise<SubmitContactResult> {
  const payload = buildContactPayload(values);

  try {
    const response = await fetchImpl(FORMSPREE_ENDPOINT, {
      method: 'POST',
      headers: {
        Accept: 'application/json',
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(payload),
    });

    if (response.ok) {
      return { ok: true };
    }

    let errorMessage: string | undefined;
    try {
      const data = (await response.json()) as {
        error?: string;
        errors?: Array<{ message?: string }>;
      };
      if (Array.isArray(data.errors) && data.errors.length > 0) {
        const joined = data.errors
          .map((item) => item.message?.trim())
          .filter(Boolean)
          .join(' ');
        if (joined) errorMessage = joined;
      } else if (typeof data.error === 'string' && data.error.trim()) {
        errorMessage = data.error.trim();
      }
    } catch {
      // Response body was not JSON; caller falls back to direct email note.
    }

    return { ok: false, reason: 'server', errorMessage };
  } catch {
    return { ok: false, reason: 'network' };
  }
}
