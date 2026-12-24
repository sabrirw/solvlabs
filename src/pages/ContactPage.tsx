import React, { useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Loader2,
  Send,
} from 'lucide-react';
import {
  AsteriskBurst,
  OvalHighlight,
  SparkleStar,
} from '../components/HandDrawnAccents';

interface ContactPageProps {
  onNavigate: (to: string) => void;
}

interface ContactApiResponse {
  success?: boolean;
  message?: string;
  error?: string;
}

interface ContactFormValues {
  name: string;
  email: string;
  company: string;
  role: string;
  service: string;
  description: string;
  privacyAccepted: boolean;
}

function isContactApiResponse(value: unknown): value is ContactApiResponse {
  if (typeof value !== 'object' || value === null) return false;
  const response = value as Record<string, unknown>;
  return (
    (response.success === undefined || typeof response.success === 'boolean') &&
    (response.message === undefined || typeof response.message === 'string') &&
    (response.error === undefined || typeof response.error === 'string')
  );
}

const CONTACT_API_URL = (
  import.meta.env.VITE_CONTACT_API_URL || 'http://localhost:5000'
).replace(/\/+$/, '');

const SERVICE_OPTIONS = [
  'Custom software',
  'Digital transformation',
  'AI and data solutions',
  'Technology consultancy and support',
  'Not sure yet',
];

const INPUT_CLASS =
  'w-full rounded-xl border border-[#D5DCE8] bg-white px-4 py-3 text-[15px] text-[#101A2C] placeholder:text-[#98A2B3] transition-colors focus:border-[#20B486] focus:outline-none focus:ring-2 focus:ring-[#20B486]/20';

export function ContactPage({ onNavigate }: ContactPageProps) {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: 'error' | 'success';
    message: string;
  } | null>(null);

  const go = (event: React.MouseEvent<HTMLAnchorElement>, to: string) => {
    if (
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey ||
      event.button !== 0
    ) {
      return;
    }
    event.preventDefault();
    onNavigate(to);
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSubmitting) return;
    setFeedback(null);

    const form = event.currentTarget;
    const formData = new FormData(form);
    const values: ContactFormValues = {
      name: String(formData.get('name') ?? '').trim(),
      email: String(formData.get('email') ?? '').trim(),
      company: String(formData.get('company') ?? '').trim(),
      role: String(formData.get('role') ?? '').trim(),
      service: String(formData.get('service') ?? ''),
      description: String(formData.get('description') ?? '').trim(),
      privacyAccepted: formData.get('privacyAccepted') === 'on',
    };

    if (!values.name || !values.email || !values.description) {
      setFeedback({
        type: 'error',
        message: 'Please complete your name, email, and project description.',
      });
      return;
    }
    if (!values.privacyAccepted) {
      setFeedback({
        type: 'error',
        message: 'Please acknowledge the privacy notice before submitting.',
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch(`${CONTACT_API_URL}/api/contact`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(values),
      });
      const payload: unknown = await response.json();

      if (!isContactApiResponse(payload)) {
        throw new Error('The contact server returned an invalid response.');
      }
      if (!response.ok || !payload.success) {
        throw new Error(
          payload.error ||
            payload.message ||
            `The contact server returned HTTP ${response.status}.`
        );
      }

      setFeedback({
        type: 'success',
        message:
          payload.message ??
          'Your enquiry was sent successfully. We will be in touch.',
      });
      form.reset();
    } catch (error) {
      setFeedback({
        type: 'error',
        message:
          error instanceof TypeError
            ? 'Could not reach the contact server. Check that the backend is running and try again.'
            : error instanceof Error
              ? error.message
              : 'We could not send your enquiry. Please try again.',
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="page-enter">
      <section
        aria-labelledby="contact-heading"
        className="relative overflow-hidden border-b border-[#E4E8F0] bg-[#F8F9FC] py-14 sm:py-20"
      >
        <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="relative mx-auto max-w-3xl text-center">
            <SparkleStar
              color="#3568F5"
              className="pointer-events-none absolute -right-6 -top-4 hidden h-12 w-12 sm:block"
            />
            <AsteriskBurst
              color="#20B486"
              className="pointer-events-none absolute -bottom-3 -left-8 hidden h-8 w-8 sm:block"
            />
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.1em] text-[#0F7659]">
              Contact
            </p>
            <h1
              id="contact-heading"
              className="mb-6 font-display text-[clamp(2.2rem,4.4vw,3.75rem)] font-bold leading-[1.08] tracking-[-0.035em] text-[#101A2C]"
            >
              Let’s discuss the problem you want to{' '}
              <OvalHighlight className="border-[#3568F5] bg-[#EDF2FF]">
                solve.
              </OvalHighlight>
            </h1>
            <p className="mx-auto max-w-[58ch] text-lg leading-[1.65] text-[#475467] sm:text-[19px]">
              Tell us what your organization wants to improve. Your enquiry
              will be emailed to the SOLVLABS team.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8 lg:px-10">
          {feedback && (
            <div
              role={feedback.type === 'error' ? 'alert' : 'status'}
              aria-live={feedback.type === 'error' ? 'assertive' : 'polite'}
              className={`mb-6 flex items-start gap-3.5 rounded-2xl border px-5 py-4 ${
                feedback.type === 'error'
                  ? 'border-[#FECACA] bg-[#FEF2F2] text-[#991B1B]'
                  : 'border-[#C8EADF] bg-[#E6F7F1] text-[#0F7659]'
              }`}
            >
              {feedback.type === 'error' ? (
                <AlertCircle
                  className="mt-0.5 h-5 w-5 shrink-0"
                  aria-hidden="true"
                />
              ) : (
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0"
                  aria-hidden="true"
                />
              )}
              <p className="text-sm font-medium leading-[1.5]">
                {feedback.message}
              </p>
            </div>
          )}

          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-3xl border border-[#E4E8F0] bg-[#F8F9FC] p-6 sm:p-10"
          >
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-semibold text-[#101A2C]"
                >
                  Name *
                </label>
                <input
                  id="contact-name"
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={120}
                  className={INPUT_CLASS}
                  placeholder="Your full name"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-email"
                  className="mb-2 block text-sm font-semibold text-[#101A2C]"
                >
                  Email *
                </label>
                <input
                  id="contact-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={160}
                  className={INPUT_CLASS}
                  placeholder="you@organization.com"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="contact-company"
                  className="mb-2 block text-sm font-semibold text-[#101A2C]"
                >
                  Organization (optional)
                </label>
                <input
                  id="contact-company"
                  name="company"
                  autoComplete="organization"
                  maxLength={140}
                  className={INPUT_CLASS}
                  placeholder="Organization name"
                />
              </div>
              <div>
                <label
                  htmlFor="contact-role"
                  className="mb-2 block text-sm font-semibold text-[#101A2C]"
                >
                  Your role (optional)
                </label>
                <input
                  id="contact-role"
                  name="role"
                  autoComplete="organization-title"
                  maxLength={120}
                  className={INPUT_CLASS}
                  placeholder="e.g. Operations Manager"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="contact-service"
                className="mb-2 block text-sm font-semibold text-[#101A2C]"
              >
                What do you need help with?
              </label>
              <select
                id="contact-service"
                name="service"
                className={INPUT_CLASS}
                defaultValue="Not sure yet"
              >
                {SERVICE_OPTIONS.map((service) => (
                  <option key={service} value={service}>
                    {service}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="contact-description"
                className="mb-2 block text-sm font-semibold text-[#101A2C]"
              >
                Project description *
              </label>
              <textarea
                id="contact-description"
                name="description"
                required
                minLength={15}
                maxLength={3000}
                rows={5}
                className={`${INPUT_CLASS} min-h-[132px] resize-y`}
                placeholder="Describe the process or problem you want to improve."
              />
            </div>

            <div className="flex items-start gap-3">
              <input
                id="contact-privacy"
                name="privacyAccepted"
                type="checkbox"
                required
                className="mt-1 h-5 w-5 shrink-0 cursor-pointer rounded border-[#D5DCE8] text-[#20B486] focus:ring-[#20B486]"
              />
              <label
                htmlFor="contact-privacy"
                className="text-sm leading-[1.55] text-[#475467]"
              >
                I acknowledge the{' '}
                <a
                  href="/privacy"
                  onClick={(event) => go(event, '/privacy')}
                  className="font-semibold text-[#0F7659] underline underline-offset-2"
                >
                  privacy notice
                </a>{' '}
                and consent to my enquiry being emailed to SOLVLABS so the team
                can respond.
              </label>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#20B486] px-8 py-3.5 text-[15px] font-semibold text-[#101A2C] transition-colors hover:bg-[#29C494] disabled:cursor-not-allowed disabled:opacity-65 sm:w-auto"
            >
              {isSubmitting ? (
                <>
                  <Loader2
                    className="h-4 w-4 animate-spin"
                    aria-hidden="true"
                  />
                  Sending enquiry...
                </>
              ) : (
                <>
                  <Send className="h-4 w-4" aria-hidden="true" />
                  Send enquiry
                </>
              )}
            </button>
          </form>

          <a
            href="/"
            onClick={(event) => go(event, '/')}
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-[#0F7659] underline underline-offset-4 hover:text-[#101A2C]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </a>
        </div>
      </section>
    </div>
  );
}
