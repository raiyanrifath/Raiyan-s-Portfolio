import { FormEvent, useState } from 'react';
import {
  Check,
  Code2,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react';
import { profileData } from '../data/portfolioData';

type SubmitStatus = 'idle' | 'submitting' | 'sent' | 'mailto_opened' | 'error';

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [errorMessage, setErrorMessage] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (!name.trim() || !email.trim() || !message.trim()) {
      setStatus('error');
      setErrorMessage('Please fill out your name, email address, and message.');
      return;
    }

    if (profileData.formspreeEndpoint) {
      setStatus('submitting');
      try {
        const res = await fetch(profileData.formspreeEndpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            subject: subject.trim() || 'Portfolio Inquiry',
            message: message.trim(),
          }),
        });

        if (!res.ok) {
          throw new Error('Submission failed');
        }
        setStatus('sent');
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        return;
      } catch {
        setStatus('error');
        setErrorMessage(
          'Could not submit through the form endpoint. Please use direct email below.'
        );
        return;
      }
    }

    // Immediate working fallback via user's default mail client when Formspree ID is not yet set
    const mailSubject = encodeURIComponent(
      subject.trim() || `Portfolio Inquiry from ${name.trim()}`
    );
    const mailBody = encodeURIComponent(
      `Hi Raiyan,\n\nName: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${profileData.email}?subject=${mailSubject}&body=${mailBody}`;
    setStatus('mailto_opened');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-16 md:py-24 bg-white dark:bg-[#090E1A]"
    >
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[#2563EB] dark:text-[#60A5FA]">
                Get in Touch
              </p>
              <h2
                id="contact-heading"
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-950 dark:text-white text-balance"
              >
                Open to full-stack engineering roles, SEO consulting, and collaborative builds.
              </h2>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-slate-600 dark:text-slate-300">
              Whether you need a React/Node.js web application, a technical SEO &amp; Search Console audit, or a dedicated teammate, send a message and I will respond promptly.
            </p>

            {/* Direct Contact Links */}
            <div className="space-y-3 pt-2">
              <div className="p-4 rounded-xl bg-[#FAFAFC] dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail
                    className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      Direct Email
                    </p>
                    <a
                      href={profileData.socials.email}
                      className="text-sm font-semibold text-slate-950 dark:text-white hover:underline truncate block"
                    >
                      {profileData.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer shrink-0"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" aria-hidden="true" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              <div className="p-4 rounded-xl bg-[#FAFAFC] dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 flex items-center gap-3">
                <MapPin
                  className="w-4 h-4 text-[#2563EB] dark:text-[#60A5FA] shrink-0"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Location
                  </p>
                  <p className="text-sm font-semibold text-slate-950 dark:text-white">
                    {profileData.location}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-1">
                <a
                  href={profileData.socials.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-[#FAFAFC] dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors flex items-center justify-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200"
                >
                  <Github className="w-4 h-4" aria-hidden="true" />
                  <span>GitHub</span>
                </a>
                <a
                  href={profileData.socials.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-[#FAFAFC] dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors flex items-center justify-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200"
                >
                  <Linkedin className="w-4 h-4" aria-hidden="true" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={profileData.socials.codechef}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-3.5 rounded-xl bg-[#FAFAFC] dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800 hover:border-[#2563EB] dark:hover:border-[#3B82F6] transition-colors flex items-center justify-center gap-2 text-xs font-semibold text-slate-800 dark:text-slate-200"
                >
                  <Code2 className="w-4 h-4" aria-hidden="true" />
                  <span>CodeChef</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-[#FAFAFC] dark:bg-[#0D1322] border border-slate-200 dark:border-slate-800">
            <form onSubmit={handleSubmit} noValidate className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Sarah Ahmed"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#070B14] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#070B14] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Full-Stack Role, SEO Consultation, or Project Collaboration"
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#070B14] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1.5"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share details about your project, role, or timeline..."
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg bg-white dark:bg-[#070B14] border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-white placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#2563EB] resize-y"
                />
              </div>

              {status === 'error' && errorMessage && (
                <p
                  role="alert"
                  className="text-xs font-medium text-red-600 dark:text-red-400"
                >
                  {errorMessage}
                </p>
              )}

              {status === 'sent' && (
                <p
                  role="status"
                  className="text-xs font-medium text-emerald-700 dark:text-emerald-400"
                >
                  Message sent successfully. Thank you for reaching out!
                </p>
              )}

              {status === 'mailto_opened' && (
                <p
                  role="status"
                  className="text-xs font-medium text-[#2563EB] dark:text-[#60A5FA]"
                >
                  Opened your default email client addressed to {profileData.email}. You can also copy the email address on the left.
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Direct delivery to {profileData.email}
                </p>

                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-60 rounded-lg transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                  <span>
                    {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  </span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
