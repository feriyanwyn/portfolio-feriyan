import { useState } from 'react';
import type { FormEvent } from 'react';
import { Copy, ExternalLink, Mail, MessageSquare } from 'lucide-react';
import { SectionHeader } from '../components/SectionHeader';
import { profileData } from '../data/portfolioData';

interface ContactSectionProps {
  onShowToast: (message: string) => void;
}

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

interface FormErrors {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
}

const initialValues: FormValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

export function ContactSection({ onShowToast }: ContactSectionProps) {
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent'>('idle');

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.socialLinks.email);
      onShowToast('Email address copied to clipboard.');
    } catch {
      onShowToast(`Email: ${profileData.socialLinks.email}`);
    }
  };

  const validate = (form: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.name.trim()) nextErrors.name = 'Please enter your name.';
    if (!form.email.trim()) {
      nextErrors.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (!form.subject.trim()) nextErrors.subject = 'Please add a short subject.';
    if (form.message.trim().length < 10) {
      nextErrors.message = 'Please write at least 10 characters.';
    }
    return nextErrors;
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validationErrors = validate(values);
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    setStatus('submitting');

    const mailtoSubject = encodeURIComponent(values.subject.trim());
    const mailtoBody = encodeURIComponent(
      `From: ${values.name.trim()} (${values.email.trim()})\n\n${values.message.trim()}`
    );
    const mailtoHref = `mailto:${profileData.socialLinks.email}?subject=${mailtoSubject}&body=${mailtoBody}`;

    window.setTimeout(() => {
      window.location.href = mailtoHref;
      setStatus('sent');
      onShowToast('Email draft opened in your mail client.');
    }, 250);
  };

  const handleReset = () => {
    setValues(initialValues);
    setErrors({});
    setStatus('idle');
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-16"
    >
      <SectionHeader
        id="contact-heading"
        index="05"
        title="Contact"
        subtitle="Open to software engineering, AI/ML research, and data roles."
      />

      <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="space-y-6 lg:col-span-5">
          <p className="text-base leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            Reach out directly via email, WhatsApp, or LinkedIn for full-time roles, internships, or technical collaborations.
          </p>

          <div
            className="rounded-md border p-5"
            style={{
              backgroundColor: 'var(--surface)',
              borderColor: 'var(--border)',
            }}
          >
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                  Email
                </dt>
                <dd className="mt-1 flex flex-wrap items-center gap-2">
                  <a
                    href={`mailto:${profileData.socialLinks.email}`}
                    className="inline-flex min-h-[44px] items-center gap-2 font-semibold underline-offset-4 hover:underline"
                    style={{ color: 'var(--text)' }}
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>{profileData.socialLinks.email}</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border px-3 text-xs font-medium"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--card)',
                      color: 'var(--text)',
                    }}
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </button>
                </dd>
              </div>

              <div>
                <dt className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                  WhatsApp
                </dt>
                <dd className="mt-1">
                  <a
                    href={profileData.socialLinks.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 font-semibold underline-offset-4 hover:underline"
                    style={{ color: 'var(--text)' }}
                  >
                    <MessageSquare className="h-4 w-4" aria-hidden="true" />
                    <span>{profileData.socialLinks.whatsapp}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div>
                <dt className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                  Profiles
                </dt>
                <dd className="mt-1.5 flex flex-wrap gap-2">
                  <a
                    href={profileData.socialLinks.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border px-3.5 text-xs font-semibold"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--card)',
                      color: 'var(--text)',
                    }}
                  >
                    <span>GitHub</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={profileData.socialLinks.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-1.5 rounded-sm border px-3.5 text-xs font-semibold"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--card)',
                      color: 'var(--text)',
                    }}
                  >
                    <span>LinkedIn</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </dd>
              </div>

              <div>
                <dt className="font-mono-meta text-xs" style={{ color: 'var(--text-muted)' }}>
                  Location
                </dt>
                <dd className="mt-0.5 font-medium" style={{ color: 'var(--text)' }}>
                  {profileData.location}
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <div className="lg:col-span-7">
          <div
            className="rounded-md border p-6 sm:p-8"
            style={{
              backgroundColor: 'var(--card)',
              borderColor: 'var(--border)',
            }}
          >
            {status === 'sent' ? (
              <div className="space-y-4 py-4">
                <h3 className="font-serif-display text-2xl font-medium" style={{ color: 'var(--text)' }}>
                  Email draft ready
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                  Your mail client should now open with a pre-filled message to{' '}
                  <span className="font-semibold" style={{ color: 'var(--text)' }}>
                    {profileData.socialLinks.email}
                  </span>
                  . If no mail app is configured on this device, you can send your message on WhatsApp instead.
                </p>
                <div className="flex flex-wrap gap-3 pt-2">
                  <a
                    href={profileData.socialLinks.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-sm px-4 py-2 text-sm font-semibold"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--on-accent)',
                    }}
                  >
                    <span>Message on WhatsApp</span>
                    <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleReset}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-sm border px-4 py-2 text-sm font-semibold"
                    style={{
                      borderColor: 'var(--border)',
                      backgroundColor: 'var(--surface)',
                      color: 'var(--text)',
                    }}
                  >
                    Write Another Message
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="mb-1.5 block text-sm font-medium"
                      style={{ color: 'var(--text)' }}
                    >
                      Name
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      placeholder="Your Name"
                      value={values.name}
                      onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? 'error-name' : undefined}
                      className="min-h-[44px] w-full rounded-sm border px-3.5 py-2 text-sm"
                      style={{
                        borderColor: errors.name ? 'var(--accent)' : 'var(--border)',
                        backgroundColor: 'var(--bg)',
                        color: 'var(--text)',
                      }}
                    />
                    {errors.name && (
                      <p id="error-name" className="mt-1.5 text-xs font-medium" style={{ color: 'var(--accent)' }}>
                        Error: {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-email"
                      className="mb-1.5 block text-sm font-medium"
                      style={{ color: 'var(--text)' }}
                    >
                      Email
                    </label>
                    <input
                      id="contact-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="email@example.com"
                      value={values.email}
                      onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'error-email' : undefined}
                      className="min-h-[44px] w-full rounded-sm border px-3.5 py-2 text-sm"
                      style={{
                        borderColor: errors.email ? 'var(--accent)' : 'var(--border)',
                        backgroundColor: 'var(--bg)',
                        color: 'var(--text)',
                      }}
                    />
                    {errors.email && (
                      <p id="error-email" className="mt-1.5 text-xs font-medium" style={{ color: 'var(--accent)' }}>
                        Error: {errors.email}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-subject"
                    className="mb-1.5 block text-sm font-medium"
                    style={{ color: 'var(--text)' }}
                  >
                    Subject
                  </label>
                  <input
                    id="contact-subject"
                    name="subject"
                    type="text"
                    placeholder="Role inquiry or project collaboration"
                    value={values.subject}
                    onChange={(e) => setValues((prev) => ({ ...prev, subject: e.target.value }))}
                    aria-invalid={Boolean(errors.subject)}
                    aria-describedby={errors.subject ? 'error-subject' : undefined}
                    className="min-h-[44px] w-full rounded-sm border px-3.5 py-2 text-sm"
                    style={{
                      borderColor: errors.subject ? 'var(--accent)' : 'var(--border)',
                      backgroundColor: 'var(--bg)',
                      color: 'var(--text)',
                    }}
                  />
                  {errors.subject && (
                    <p id="error-subject" className="mt-1.5 text-xs font-medium" style={{ color: 'var(--accent)' }}>
                      Error: {errors.subject}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block text-sm font-medium"
                    style={{ color: 'var(--text)' }}
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={4}
                    placeholder="Write your message here..."
                    value={values.message}
                    onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? 'error-message' : undefined}
                    className="w-full rounded-sm border px-3.5 py-2.5 text-sm"
                    style={{
                      borderColor: errors.message ? 'var(--accent)' : 'var(--border)',
                      backgroundColor: 'var(--bg)',
                      color: 'var(--text)',
                    }}
                  />
                  {errors.message && (
                    <p id="error-message" className="mt-1.5 text-xs font-medium" style={{ color: 'var(--accent)' }}>
                      Error: {errors.message}
                    </p>
                  )}
                </div>

                <div className="pt-1">
                  <button
                    type="submit"
                    disabled={status === 'submitting'}
                    className="inline-flex min-h-[44px] items-center justify-center rounded-sm px-5 py-2.5 text-sm font-semibold transition-colors disabled:opacity-60"
                    style={{
                      backgroundColor: 'var(--accent)',
                      color: 'var(--on-accent)',
                    }}
                  >
                    {status === 'submitting' ? 'Preparing email draft...' : 'Send via Email Client'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
