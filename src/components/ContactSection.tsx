import { useState, type FormEvent } from 'react';
import { Calendar, Check, Mail, MessageCircle, Send } from 'lucide-react';
import { PROFILE } from '../content/profile';
import { Reveal } from './Reveal';

const CONTACT_FORM_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;

const PROJECT_TOPICS = [
  'Mobile or web app',
  'AI or automation',
  'Website, store or SEO',
  'UI/UX or brand design',
  'Video / YouTube editing',
  'Internship / full-time role',
] as const;

type FormStatus = 'idle' | 'submitting' | 'sent-remote' | 'sent-mailto' | 'error';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState<string>(PROJECT_TOPICS[0]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [formError, setFormError] = useState('');
  const [status, setStatus] = useState<FormStatus>('idle');

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError('');

    // Silent honeypot drop for bots
    if (honeypot.trim().length > 0) {
      setStatus('sent-remote');
      return;
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setFormError('Please fill in your name, email address, and project summary.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setFormError('Please enter a valid email address.');
      return;
    }

    setStatus('submitting');

    if (CONTACT_FORM_ENDPOINT) {
      try {
        const res = await fetch(CONTACT_FORM_ENDPOINT, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            topic,
            message: trimmedMessage,
            website: honeypot,
          }),
        });

        if (res.ok) {
          setStatus('sent-remote');
          return;
        }
        setStatus('error');
        setFormError(
          `Could not send the form automatically. Please email ${PROFILE.email} directly or use WhatsApp.`,
        );
        return;
      } catch {
        setStatus('error');
        setFormError(
          `Network error sending form. Please email ${PROFILE.email} directly or use WhatsApp.`,
        );
        return;
      }
    }

    // Fallback when no endpoint is configured: open pre-filled email client
    const subject = encodeURIComponent(`Project enquiry: ${topic}`);
    const body = encodeURIComponent(
      `Name: ${trimmedName}\nEmail: ${trimmedEmail}\nTopic: ${topic}\n\n${trimmedMessage}`,
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setStatus('sent-mailto');
  };

  const resetForm = () => {
    setName('');
    setEmail('');
    setMessage('');
    setFormError('');
    setStatus('idle');
  };

  return (
    <section
      id="contact"
      className="bg-[var(--surface)] py-16 md:py-24"
    >
      <Reveal className="mx-auto grid max-w-[1160px] grid-cols-1 gap-12 px-5 sm:px-8 lg:grid-cols-12">
        {/* Direct Contact Column */}
        <div className="space-y-6 lg:col-span-5">
          <div>
            <p className="mb-2 text-xs font-medium text-[var(--ink-muted)]">
              Start a project
            </p>
            <h2 className="type-h2">Tell me what you need built</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              {PROFILE.availability}. I reply {PROFILE.replyTime} with follow-up questions or a fixed-scope quote.
            </p>
          </div>

          <div className="flex flex-col gap-3">
            <a
              href={`mailto:${PROFILE.email}?subject=Project%20enquiry`}
              className="hover-lift inline-flex min-h-[44px] items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
            >
              <span className="inline-flex items-center gap-2.5 min-w-0">
                <Mail className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span className="truncate">{PROFILE.email}</span>
              </span>
              <span className="text-xs text-[var(--ink-muted)] shrink-0">Email</span>
            </a>

            {/* WhatsApp button link ONLY — phone number never shown as plain text */}
            <a
              href={PROFILE.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-lift inline-flex min-h-[44px] items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <MessageCircle className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>Chat on WhatsApp</span>
              </span>
              <span className="text-xs text-[var(--ink-muted)]">Direct link</span>
            </a>

            <a
              href={PROFILE.bookingUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="hover-lift inline-flex min-h-[44px] items-center justify-between gap-3 rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--bg)] px-4 py-2.5 text-sm font-medium text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
            >
              <span className="inline-flex items-center gap-2.5">
                <Calendar className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>Book a 30-min call</span>
              </span>
              <span className="text-xs text-[var(--ink-muted)]">Calendly</span>
            </a>
          </div>

          <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
            {PROFILE.regionNote}.
          </p>
        </div>

        {/* Contact Form Column */}
        <div className="lg:col-span-7">
          <div className="rounded-[var(--radius-lg)] border border-[var(--line)] bg-[var(--bg)] p-6 sm:p-8">
            {status === 'sent-remote' || status === 'sent-mailto' ? (
              <div className="py-8 space-y-4">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent-soft)] text-[var(--accent)]">
                  <Check className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="type-h3">
                  {status === 'sent-remote'
                    ? 'Message received'
                    : 'Opening your email app'}
                </h3>
                <p className="max-w-[50ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {status === 'sent-remote'
                    ? `Thanks for writing. I will reply ${PROFILE.replyTime} from ${PROFILE.email}.`
                    : `Your message is pre-filled for ${PROFILE.email}. If your email app did not open, email me directly or use WhatsApp.`}
                </p>
                <button
                  type="button"
                  onClick={resetForm}
                  className="inline-flex min-h-[40px] items-center rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--surface)] px-4 text-xs font-semibold text-[var(--ink)] hover:border-[var(--accent)] transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                {/* Honeypot anti-spam field */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="contact-company-website">Leave this blank</label>
                  <input
                    id="contact-company-website"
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
                      htmlFor="contact-name"
                      className="mb-1.5 block text-xs font-semibold text-[var(--ink)]"
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autoComplete="name"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className="min-h-[44px] w-full rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--surface)] px-3.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-xs font-semibold text-[var(--ink)]"
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      required
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="min-h-[44px] w-full rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--surface)] px-3.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="mb-1.5 block text-xs font-semibold text-[var(--ink)]"
                  >
                    What do you need help with?
                  </label>
                  <select
                    id="contact-topic"
                    name="topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="min-h-[44px] w-full rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--surface)] px-3.5 text-sm text-[var(--ink)] focus:border-[var(--accent)] focus:outline-none"
                  >
                    {PROJECT_TOPICS.map((item) => (
                      <option key={item} value={item}>
                        {item}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-xs font-semibold text-[var(--ink)]"
                  >
                    Project summary and timeline
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="What problem are you solving, who is it for, and when do you want to launch?"
                    className="w-full rounded-[var(--radius-sm)] border border-[var(--line-strong)] bg-[var(--surface)] p-3.5 text-sm text-[var(--ink)] placeholder:text-[var(--ink-muted)] focus:border-[var(--accent)] focus:outline-none"
                  />
                </div>

                {formError && (
                  <p
                    role="alert"
                    className="rounded-[var(--radius-sm)] border border-red-300 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-900 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-200"
                  >
                    {formError}
                  </p>
                )}

                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="hover-lift inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--radius-sm)] bg-[var(--accent)] px-6 py-2.5 text-sm font-semibold text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] disabled:opacity-60 transition-colors whitespace-nowrap"
                  >
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>{status === 'submitting' ? 'Sending...' : 'Send project enquiry'}</span>
                  </button>
                  <span className="text-xs text-[var(--ink-muted)]">
                    Reply {PROFILE.replyTime}
                  </span>
                </div>

                <p className="border-t border-[var(--line)] pt-4 text-xs leading-relaxed text-[var(--ink-muted)]">
                  {PROFILE.privacyNotice}
                </p>
              </form>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
