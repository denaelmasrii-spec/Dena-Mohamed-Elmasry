import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildContactPayload,
  CONTACT_FALLBACK_EMAIL,
  CONTACT_SUCCESS_MESSAGE,
  FORMSPREE_ENDPOINT,
  submitContactForm,
  validateContactForm,
} from './contactForm';
import { buildPath, parseRoute } from './portfolio';

test('contact form constants match the live Formspree endpoint, email, and confirmation copy', () => {
  assert.equal(FORMSPREE_ENDPOINT, 'https://formspree.io/f/xrpkypll');
  assert.equal(CONTACT_FALLBACK_EMAIL, 'denaelmasry@icloud.com');
  assert.equal(
    CONTACT_SUCCESS_MESSAGE.en,
    "Thank you — your message has been sent. I'll reply within two working days."
  );
});

test('buildContactPayload trims all five fields cleanly', () => {
  const payload = buildContactPayload({
    name: '  Nadia Hassan  ',
    email: ' nadia@example.com ',
    company: '  Acme Studio ',
    subject: 'Freelance or contract project',
    message: '  Looking for a senior designer for Q2.  ',
  });

  assert.deepEqual(payload, {
    name: 'Nadia Hassan',
    email: 'nadia@example.com',
    company: 'Acme Studio',
    subject: 'Freelance or contract project',
    message: 'Looking for a senior designer for Q2.',
  });
});

test('validateContactForm validates required fields and allows optional company', () => {
  const emptyErrors = validateContactForm(
    { name: ' ', email: '', company: '', subject: '', message: '' },
    'en'
  );
  assert.ok(emptyErrors.name);
  assert.ok(emptyErrors.email);
  assert.ok(emptyErrors.subject);
  assert.ok(emptyErrors.message);
  assert.equal(emptyErrors.company, undefined);

  const invalidEmailErrors = validateContactForm(
    {
      name: 'Omar',
      email: 'not-an-email',
      company: '',
      subject: 'General inquiry',
      message: 'Hello!',
    },
    'en'
  );
  assert.deepEqual(Object.keys(invalidEmailErrors), ['email']);

  const validErrors = validateContactForm(
    {
      name: 'Omar',
      email: 'omar@company.com',
      company: '',
      subject: 'Full-time product design role',
      message: 'We would love to interview you for our remote product team.',
    },
    'en'
  );
  assert.deepEqual(validErrors, {});
});

test('submitContactForm posts JSON payload with required headers and succeeds on 200 OK', async () => {
  let capturedUrl = '';
  let capturedInit: RequestInit | undefined;

  const mockFetch: typeof fetch = async (input, init) => {
    capturedUrl = String(input);
    capturedInit = init;
    return new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  };

  const result = await submitContactForm(
    {
      name: ' Sara Ali ',
      email: 'sara@startup.io',
      company: 'Startup IO',
      subject: 'Freelance or contract project',
      message: 'Can we scope a 6-week dashboard redesign?',
    },
    mockFetch
  );

  assert.deepEqual(result, { ok: true });
  assert.equal(capturedUrl, 'https://formspree.io/f/xrpkypll');
  assert.equal(capturedInit?.method, 'POST');
  assert.deepEqual(capturedInit?.headers, {
    Accept: 'application/json',
    'Content-Type': 'application/json',
  });
  assert.deepEqual(JSON.parse(String(capturedInit?.body)), {
    name: 'Sara Ali',
    email: 'sara@startup.io',
    company: 'Startup IO',
    subject: 'Freelance or contract project',
    message: 'Can we scope a 6-week dashboard redesign?',
  });
});

test('submitContactForm returns network failure on thrown fetch error', async () => {
  const failingFetch: typeof fetch = async () => {
    throw new TypeError('Failed to fetch');
  };

  const result = await submitContactForm(
    {
      name: 'Karim',
      email: 'karim@example.com',
      company: '',
      subject: 'General inquiry',
      message: 'Checking availability.',
    },
    failingFetch
  );

  assert.deepEqual(result, { ok: false, reason: 'network' });
});

test('submitContactForm extracts Formspree server error messages safely', async () => {
  const errorFetch: typeof fetch = async () =>
    new Response(
      JSON.stringify({
        errors: [{ message: 'Email address looks invalid.' }],
      }),
      { status: 422, headers: { 'Content-Type': 'application/json' } }
    );

  const result = await submitContactForm(
    {
      name: 'Karim',
      email: 'bad@example',
      company: '',
      subject: 'General inquiry',
      message: 'Hello',
    },
    errorFetch
  );

  assert.deepEqual(result, {
    ok: false,
    reason: 'server',
    errorMessage: 'Email address looks invalid.',
  });
});

test('parseRoute and buildPath support /contact and /ar/contact cleanly', () => {
  assert.deepEqual(parseRoute('/contact', 'en'), { view: 'contact', locale: 'en' });
  assert.deepEqual(parseRoute('/contact/', 'en'), { view: 'contact', locale: 'en' });
  assert.deepEqual(parseRoute('/ar/contact', 'en'), { view: 'contact', locale: 'ar' });
  assert.equal(buildPath({ view: 'contact', locale: 'en' }), '/contact');
  assert.equal(buildPath({ view: 'contact', locale: 'ar' }), '/ar/contact');
});
