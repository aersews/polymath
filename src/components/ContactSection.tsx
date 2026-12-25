import { useRef, useState, type FormEvent, type RefObject } from 'react';
import { AlertCircle, Check, Mail, MessageCircle, Send } from 'lucide-react';
import { PROFILE } from '../content/profile';
import { trackEvent } from '../lib/analytics';

const CONTACT_FORM_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT?.trim() ?? '';

type FormStatus = 'idle' | 'submitting' | 'success' | 'error';

interface ContactSectionProps {
  selectedTopic: string;
  onTopicChange: (topic: string) => void;
  nameInputRef: RefObject<HTMLInputElement | null>;
}

function isValidEmailOrWhatsApp(value: string): boolean {
  const trimmed = value.trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
    return true;
  }
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 15 && /^[+\d\s\-()]+$/.test(trimmed);
}

export function ContactSection({
  selectedTopic,
  onTopicChange,
  nameInputRef,
}: ContactSectionProps) {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [budget, setBudget] = useState('');
  const [timeline, setTimeline] = useState('');
  const [details, setDetails] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [invalidField, setInvalidField] = useState<'name' | 'contact' | null>(null);
  const [status, setStatus] = useState<FormStatus>('idle');
  const contactInputRef = useRef<HTMLInputElement | null>(null);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage('');
    setInvalidField(null);

    // Silent honeypot drop for bots without sending real network requests
    if (honeypot.trim().length > 0) {
      return;
    }

    const trimmedName = name.trim();
    const trimmedContact = contact.trim();

    if (!trimmedName) {
      setStatus('error');
      setInvalidField('name');
      setErrorMessage('Please enter your name.');
      trackEvent('form_submit', { outcome: 'validation_error', topic: selectedTopic });
      nameInputRef.current?.focus();
      return;
    }

    if (!trimmedContact || !isValidEmailOrWhatsApp(trimmedContact)) {
      setStatus('error');
      setInvalidField('contact');
      setErrorMessage('Please enter a valid email address or WhatsApp number.');
      trackEvent('form_submit', { outcome: 'validation_error', topic: selectedTopic });
      contactInputRef.current?.focus();
      return;
    }

    if (!CONTACT_FORM_ENDPOINT) {
      setStatus('error');
      setErrorMessage(
        `This form is not connected to an enquiry inbox yet. Please message me on WhatsApp or email ${PROFILE.email} directly.`,
      );
      trackEvent('form_submit', { outcome: 'not_configured', topic: selectedTopic });
      return;
    }

    setStatus('submitting');

    try {
      const response = await fetch(CONTACT_FORM_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          contact: trimmedContact,
          need: selectedTopic,
          budget: budget.trim() || undefined,
          timeline: timeline.trim() || undefined,
          message: details.trim() || undefined,
          _subject: `[aersews.in] Enquiry: ${selectedTopic} — ${trimmedName}`,
        }),
      });

      if (!response.ok) {
        let serverDetail = '';
        try {
          const data = (await response.json()) as { error?: string; errors?: Array<{ message?: string }> };
          if (typeof data.error === 'string' && data.error.trim()) {
            serverDetail = ` (${data.error.trim()})`;
          } else if (Array.isArray(data.errors) && data.errors[0]?.message) {
            serverDetail = ` (${data.errors[0].message})`;
          }
        } catch {
          // Non-JSON error body; keep fallback message
        }
        setStatus('error');
        setErrorMessage(
          `Your enquiry could not be sent${serverDetail}. Please try again or reach out directly on WhatsApp or ${PROFILE.email}.`,
        );
        trackEvent('form_submit', { outcome: 'http_error', topic: selectedTopic });
        return;
      }

      setName('');
      setContact('');
      setBudget('');
      setTimeline('');
      setDetails('');
      setInvalidField(null);
      setStatus('success');
      trackEvent('form_submit', { outcome: 'success', topic: selectedTopic });
    } catch {
      setStatus('error');
      setErrorMessage(
        `Network error — your enquiry was not sent. Please message me on WhatsApp or email ${PROFILE.email} directly.`,
      );
      trackEvent('form_submit', { outcome: 'network_error', topic: selectedTopic });
    }
  };

  const resetForm = () => {
    setErrorMessage('');
    setInvalidField(null);
    setStatus('idle');
  };

  return (
    <section
      id="contact"
      className="bg-[var(--bg)] py-16 md:py-24"
    >
      <div className="mx-auto grid max-w-[1180px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14">
        {/* Left column: copy + direct channels */}
        <div className="lg:col-span-5">
          <h2 className="type-h2 max-w-[14ch]">{PROFILE.closing.heading}</h2>
          <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[var(--ink-secondary)]">
            {PROFILE.closing.subhead}
          </p>

          <div className="mt-8 flex flex-col gap-3">
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackEvent('whatsapp_click', { source: 'contact_section' })}
              className="btn-secondary w-full justify-between !px-4"
            >
              <span className="inline-flex items-center gap-2.5">
                <MessageCircle
                  className="h-4 w-4 text-[var(--blue)]"
                  aria-hidden="true"
                />
                <span>{PROFILE.closing.whatsappLabel}</span>
              </span>
              <span className="text-xs font-normal text-[var(--ink-muted)]">
                Prefilled message
              </span>
            </a>

            <a
              href={`mailto:${PROFILE.email}?subject=${encodeURIComponent('Project enquiry')}`}
              className="btn-secondary w-full justify-between !px-4"
            >
              <span className="inline-flex min-w-0 items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-[var(--blue)]"
                  aria-hidden="true"
                />
                <span className="truncate">{PROFILE.email}</span>
              </span>
              <span className="text-xs font-normal text-[var(--ink-muted)] shrink-0">
                Email
              </span>
            </a>
          </div>
        </div>

        {/* Right column: enquiry form */}
        <div className="lg:col-span-7">
          <div className="rounded-[var(--radius-md)] border border-[var(--line)] bg-[var(--surface)] p-5 sm:p-8">
            {status === 'success' ? (
              <div className="space-y-4 py-6" role="status">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--blue-soft)] text-[var(--blue)]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="type-h3">Enquiry sent</h3>
                <p className="max-w-[48ch] text-base leading-relaxed text-[var(--ink-secondary)]">
                  Thanks for writing. I will reply within 24 hours with next steps or a fixed-scope quote.
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="btn-secondary"
                >
                  Send another enquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="enquiry-website">Leave this blank</label>
                  <input
                    id="enquiry-website"
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="mb-1.5 block text-sm font-semibold text-[var(--ink)]"
                    >
                      Name
                    </label>
                    <input
                      ref={nameInputRef}
                      id="enquiry-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      aria-invalid={invalidField === 'name'}
                      aria-describedby={invalidField === 'name' ? 'contact-form-error' : undefined}
                      value={name}
                      onChange={(e) => {
                        setName(e.target.value);
                        if (invalidField === 'name') setInvalidField(null);
                      }}
                      placeholder="Your name"
                      className="min-h-[46px] w-full rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--bg)] px-3.5 text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--blue)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-contact"
                      className="mb-1.5 block text-sm font-semibold text-[var(--ink)]"
                    >
                      Email or WhatsApp
                    </label>
                    <input
                      ref={contactInputRef}
                      id="enquiry-contact"
                      name="contact"
                      type="text"
                      required
                      autoComplete="email"
                      aria-invalid={invalidField === 'contact'}
                      aria-describedby={invalidField === 'contact' ? 'contact-form-error' : undefined}
                      value={contact}
                      onChange={(e) => {
                        setContact(e.target.value);
                        if (invalidField === 'contact') setInvalidField(null);
                      }}
                      placeholder="you@company.com or +91..."
                      className="min-h-[46px] w-full rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--bg)] px-3.5 text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--blue)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-need"
                    className="mb-1.5 block text-sm font-semibold text-[var(--ink)]"
                  >
                    What you need
                  </label>
                  <select
                    id="enquiry-need"
                    name="need"
                    value={selectedTopic}
                    onChange={(e) => onTopicChange(e.target.value)}
                    className="min-h-[46px] w-full rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--bg)] px-3.5 text-base text-[var(--ink)] focus:border-[var(--blue)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
                  >
                    {PROFILE.enquiryTopics.map((topic) => (
                      <option key={topic} value={topic}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-budget"
                      className="mb-1.5 block text-sm font-semibold text-[var(--ink)]"
                    >
                      Budget <span className="font-normal text-[var(--ink-muted)]">(optional)</span>
                    </label>
                    <input
                      id="enquiry-budget"
                      name="budget"
                      type="text"
                      value={budget}
                      onChange={(e) => setBudget(e.target.value)}
                      placeholder="e.g. ₹30k–₹60k or $500–$1,000"
                      className="min-h-[46px] w-full rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--bg)] px-3.5 text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--blue)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-timeline"
                      className="mb-1.5 block text-sm font-semibold text-[var(--ink)]"
                    >
                      Timeline <span className="font-normal text-[var(--ink-muted)]">(optional)</span>
                    </label>
                    <input
                      id="enquiry-timeline"
                      name="timeline"
                      type="text"
                      value={timeline}
                      onChange={(e) => setTimeline(e.target.value)}
                      placeholder="e.g. Launch in 4 weeks"
                      className="min-h-[46px] w-full rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--bg)] px-3.5 text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--blue)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-details"
                    className="mb-1.5 block text-sm font-semibold text-[var(--ink)]"
                  >
                    Brief note <span className="font-normal text-[var(--ink-muted)]">(optional)</span>
                  </label>
                  <textarea
                    id="enquiry-details"
                    name="message"
                    rows={3}
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="What problem are you solving or what links should I look at?"
                    className="w-full rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--bg)] p-3.5 text-base text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--blue)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--blue)]"
                  />
                </div>

                {status === 'error' && errorMessage && (
                  <div
                    id="contact-form-error"
                    role="alert"
                    className="flex items-start gap-2.5 rounded-[var(--radius-sm)] border border-red-300 bg-red-50 px-4 py-3 text-sm text-red-900 dark:border-red-900/70 dark:bg-red-950/50 dark:text-red-200"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="btn-primary"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>
                      {status === 'submitting' ? 'Sending...' : PROFILE.closing.submitLabel}
                    </span>
                  </button>
                  <p className="text-sm text-[var(--ink-muted)]">
                    Reply within 24 hours
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
