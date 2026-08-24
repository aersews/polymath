import React, { useState } from 'react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { playClickTone, playHoverTone } from '../utils/sound';
import confetti from 'canvas-confetti';
import { 
  Mail, 
  Copy, 
  Check, 
  Send, 
  Sparkles, 
  ArrowUpRight, 
  Github, 
  Youtube, 
  Twitter, 
  Linkedin, 
  Instagram,
  Heart
} from 'lucide-react';

// Optional Formspree endpoint (free tier). Set VITE_CONTACT_FORM_ENDPOINT in .env
// to receive submissions. If unset, the form falls back to opening the user's mail client.
const CONTACT_FORM_ENDPOINT = import.meta.env.VITE_CONTACT_FORM_ENDPOINT as string | undefined;

export const ContactSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [selectedTopic, setSelectedTopic] = useState('AI Systems & Tooling');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const topics = [
    'AI Systems & Tooling',
    'Full-Stack Architecture',
    'UI/UX & Product Craft',
    'Empirical Research',
    'YouTube Collaboration',
    'Hard Unsolved Problem',
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    playClickTone();
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setSubmitting(true);
    playClickTone();

    // Trigger subtle confetti celebration
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.8 },
        colors: ['#d97706', '#f59e0b', '#3b82f6', '#10b981'],
      });
    } catch {
      // Ignore
    }

    const payload = {
      name: formData.name,
      email: formData.email,
      topic: selectedTopic,
      message: formData.message,
    };

    let sent = false;

    if (CONTACT_FORM_ENDPOINT) {
      try {
        const res = await fetch(CONTACT_FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        });
        sent = res.ok;
      } catch {
        sent = false;
      }
    }

    if (!sent) {
      // Fallback: open the visitor's mail client pre-filled with their message.
      const subject = encodeURIComponent(`Portfolio contact: ${selectedTopic}`);
      const body = encodeURIComponent(
        `Name: ${formData.name}\nEmail: ${formData.email}\n\n${formData.message}`
      );
      window.location.href = `mailto:${PERSONAL_INFO.email}?subject=${subject}&body=${body}`;
    }

    setTimeout(() => {
      setSubmitting(false);
      setSubmitted(true);
    }, 600);
  };

  return (
    <section
      id="connect"
      className="relative py-28 px-6 md:px-12 max-w-7xl mx-auto z-10"
    >
      {/* Chapter Marker */}
      <div className="flex items-center gap-3 mb-6">
        <span className="font-mono text-xs text-amber-500 tracking-widest uppercase">
          12 / The Concluding Dialogue
        </span>
        <div className="h-px bg-white/10 dark:bg-white/10 light:bg-black/10 flex-1" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Left Column: Direct Invitation & Social Channels */}
        <div className="lg:col-span-6 space-y-8">
          <div>
            <span className="font-mono text-xs text-amber-400 uppercase tracking-widest block mb-2">
              Let&apos;s Connect
            </span>
            <h2
              id="contact-heading"
              className="font-display text-4xl sm:text-5xl font-extrabold text-neutral-100 dark:text-neutral-100 light:text-neutral-900 tracking-tight leading-tight mb-4"
            >
              GOT AN INTERESTING PROBLEM? LET&apos;S EXPLORE IT.
            </h2>
            <p className="font-sans text-neutral-400 dark:text-neutral-400 light:text-neutral-600 text-lg leading-relaxed">
              Whether you are architecting a novel AI workflow, rethinking a complex interface, exploring low-resource models, or simply want to exchange ideas — I am always eager to dive into genuine curiosity.
            </p>
          </div>

          {/* Email Direct Access Card */}
          <div className="editorial-card p-6 rounded-3xl bg-neutral-900/60 dark:bg-neutral-900/60 light:bg-white border border-white/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-3 rounded-2xl bg-amber-500/15 text-amber-400">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="font-mono text-[10px] text-neutral-400 uppercase block">
                  Direct Inquiries
                </span>
                <span className="font-mono text-sm font-semibold text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                  {PERSONAL_INFO.email}
                </span>
              </div>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto">
              <button
                onClick={handleCopyEmail}
                id="copy-email-btn"
                onMouseEnter={() => playHoverTone(500)}
                className="flex-1 sm:flex-initial px-4 py-2 rounded-xl bg-neutral-800 hover:bg-neutral-700 text-neutral-200 text-xs font-mono font-medium flex items-center justify-center gap-1.5 transition-all"
              >
                {copiedEmail ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copiedEmail ? 'Copied' : 'Copy'}</span>
              </button>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                id="direct-mailto-link"
                onClick={() => playClickTone()}
                onMouseEnter={() => playHoverTone(520)}
                className="px-4 py-2 rounded-xl bg-amber-500 text-neutral-950 text-xs font-semibold hover:bg-amber-400 transition-all flex items-center justify-center gap-1"
              >
                <span>Write Mail</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Social Identity Channels */}
          <div>
            <span className="font-mono text-xs text-neutral-500 uppercase tracking-widest block mb-3">
              Digital Footprint ({PERSONAL_INFO.handle})
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
              <a
                href={PERSONAL_INFO.socialLinks.youtube}
                target="_blank"
                rel="noopener noreferrer"
                id="social-link-youtube"
                onClick={() => playClickTone()}
                onMouseEnter={() => playHoverTone(490)}
                className="p-3.5 rounded-2xl bg-neutral-900/40 dark:bg-neutral-900/40 light:bg-neutral-100 border border-white/5 hover:border-red-500/40 hover:text-red-400 transition-all flex items-center gap-2.5 text-xs font-medium text-neutral-300"
              >
                <Youtube className="w-4 h-4 text-red-500" />
                <span>YouTube</span>
              </a>

              <a
                href={PERSONAL_INFO.socialLinks.github}
                target="_blank"
                rel="noopener noreferrer"
                id="social-link-github"
                onClick={() => playClickTone()}
                onMouseEnter={() => playHoverTone(510)}
                className="p-3.5 rounded-2xl bg-neutral-900/40 dark:bg-neutral-900/40 light:bg-neutral-100 border border-white/5 hover:border-white/30 hover:text-white transition-all flex items-center gap-2.5 text-xs font-medium text-neutral-300"
              >
                <Github className="w-4 h-4 text-neutral-200" />
                <span>GitHub</span>
              </a>

              <a
                href={PERSONAL_INFO.socialLinks.twitter}
                target="_blank"
                rel="noopener noreferrer"
                id="social-link-twitter"
                onClick={() => playClickTone()}
                onMouseEnter={() => playHoverTone(530)}
                className="p-3.5 rounded-2xl bg-neutral-900/40 dark:bg-neutral-900/40 light:bg-neutral-100 border border-white/5 hover:border-blue-400/40 hover:text-blue-400 transition-all flex items-center gap-2.5 text-xs font-medium text-neutral-300"
              >
                <Twitter className="w-4 h-4 text-blue-400" />
                <span>X / Twitter</span>
              </a>

              <a
                href={PERSONAL_INFO.socialLinks.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                id="social-link-linkedin"
                onClick={() => playClickTone()}
                onMouseEnter={() => playHoverTone(550)}
                className="p-3.5 rounded-2xl bg-neutral-900/40 dark:bg-neutral-900/40 light:bg-neutral-100 border border-white/5 hover:border-blue-600/40 hover:text-blue-400 transition-all flex items-center gap-2.5 text-xs font-medium text-neutral-300"
              >
                <Linkedin className="w-4 h-4 text-blue-500" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PERSONAL_INFO.socialLinks.instagram}
                target="_blank"
                rel="noopener noreferrer"
                id="social-link-instagram"
                onClick={() => playClickTone()}
                onMouseEnter={() => playHoverTone(570)}
                className="p-3.5 rounded-2xl bg-neutral-900/40 dark:bg-neutral-900/40 light:bg-neutral-100 border border-white/5 hover:border-pink-500/40 hover:text-pink-400 transition-all flex items-center gap-2.5 text-xs font-medium text-neutral-300"
              >
                <Instagram className="w-4 h-4 text-pink-500" />
                <span>Instagram</span>
              </a>
            </div>
          </div>
        </div>

        {/* Right Column: Thoughtful Contact Form */}
        <div className="lg:col-span-6">
          <div className="editorial-card p-8 md:p-10 rounded-3xl bg-neutral-900/80 dark:bg-neutral-900/80 light:bg-white border border-white/10 shadow-2xl">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                  <Check className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-2xl text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                  Message Dispatched
                </h3>
                <p className="text-neutral-400 text-sm max-w-md mx-auto">
                  Thank you for reaching out. I read every inquiry with thoughtful attention and will reply shortly.
                </p>
                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({ name: '', email: '', message: '' });
                  }}
                  className="mt-4 px-6 py-2.5 rounded-xl bg-neutral-800 text-neutral-300 text-xs font-mono"
                >
                  Send another note
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="flex items-center justify-between pb-2 border-b border-white/10">
                  <span className="font-display font-bold text-lg text-neutral-100 dark:text-neutral-100 light:text-neutral-900">
                    Send a Direct Thought
                  </span>
                  <span className="font-mono text-[10px] text-amber-400">Response within 24h</span>
                </div>

                {/* Subject / Thought Category Selector */}
                <div>
                  <label className="font-mono text-xs text-neutral-400 block mb-2 uppercase">
                    What are you thinking about?
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {topics.map((t) => (
                      <button
                        key={t}
                        type="button"
                        onClick={() => {
                          setSelectedTopic(t);
                          playClickTone();
                        }}
                        className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all ${
                          selectedTopic === t
                            ? 'bg-amber-500 text-neutral-950 font-bold'
                            : 'bg-neutral-800/80 text-neutral-400 hover:text-neutral-200'
                        }`}
                      >
                        {t}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Name */}
                <div>
                  <label htmlFor="contact-name" className="font-mono text-xs text-neutral-400 block mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="E.g., Alan Turing"
                    className="w-full px-4 py-3 rounded-xl bg-neutral-950/60 dark:bg-neutral-950/60 light:bg-neutral-100 border border-white/10 text-neutral-100 dark:text-neutral-100 light:text-neutral-900 placeholder:text-neutral-600 focus:outline-none focus:border-amber-500 text-sm"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="contact-email" className="font-mono text-xs text-neutral-400 block mb-1.5">
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="you@domain.com"
                    className="w-full px-4 py-3 rounded-xl bg-neutral-950/60 dark:bg-neutral-950/60 light:bg-neutral-100 border border-white/10 text-neutral-100 dark:text-neutral-100 light:text-neutral-900 placeholder:text-neutral-600 focus:outline-none focus:border-amber-500 text-sm"
                  />
                </div>

                {/* Message */}
                <div>
                  <label htmlFor="contact-message" className="font-mono text-xs text-neutral-400 block mb-1.5">
                    Your Message / Idea / Problem
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe the core question, project concept, or collaboration..."
                    className="w-full px-4 py-3 rounded-xl bg-neutral-950/60 dark:bg-neutral-950/60 light:bg-neutral-100 border border-white/10 text-neutral-100 dark:text-neutral-100 light:text-neutral-900 placeholder:text-neutral-600 focus:outline-none focus:border-amber-500 text-sm resize-none"
                  />
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  id="contact-submit-btn"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-neutral-950 font-bold text-sm transition-all duration-200 shadow-lg shadow-amber-500/20 flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{submitting ? 'Transmitting...' : 'Dispatch Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Memorable Story Conclusion & Quiet Ending Quote */}
      <div className="mt-28 pt-16 border-t border-white/10 dark:border-white/10 light:border-black/10 text-center space-y-6">
        <span className="font-mono text-xs text-amber-500 tracking-widest uppercase block">
          Still Exploring
        </span>

        <blockquote className="font-display text-2xl sm:text-3xl md:text-4xl text-neutral-100 dark:text-neutral-100 light:text-neutral-900 font-medium max-w-3xl mx-auto leading-snug">
          {PERSONAL_INFO.quote}
        </blockquote>

        <div className="pt-4 flex flex-col items-center justify-center">
          <span className="font-display font-extrabold text-lg text-neutral-200 dark:text-neutral-200 light:text-neutral-800">
            {PERSONAL_INFO.name}
          </span>
          <span className="font-mono text-xs text-neutral-500">
            {PERSONAL_INFO.domain} · {PERSONAL_INFO.handle}
          </span>
        </div>
      </div>
    </section>
  );
};
