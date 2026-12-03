import { ArrowUpRight, Check, Copy, Download, Mail, MapPin, Phone, Send } from 'lucide-react';
import { useState, type FormEvent } from 'react';
import { PROFILE } from '../data/portfolioData';

const PROJECT_SCOPES = [
  'Web UI/UX Design',
  'React & Tailwind Build',
  'Brand & Graphic',
  'Website Redesign',
] as const;

export function ContactSection() {
  const [copiedField, setCopiedField] = useState<'email' | 'phone' | null>(null);
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [scope, setScope] = useState<(typeof PROJECT_SCOPES)[number]>('Web UI/UX Design');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const copyValue = async (value: string, field: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      setTimeout(() => setCopiedField(null), 2000);
    } catch {
      // Fallback ignored gracefully if clipboard API unavailable
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) {
      setErrorMsg('Please enter your name, email address, and a brief project note.');
      return;
    }
    setErrorMsg('');
    setSubmitted(true);
  };

  const mailtoHref = `mailto:${PROFILE.email}?subject=${encodeURIComponent(
    `${scope} Inquiry from ${name || 'Portfolio Visitor'}`
  )}&body=${encodeURIComponent(
    `Name: ${name}\nEmail: ${senderEmail}\nProject Scope: ${scope}\n\n${message}`
  )}`;

  return (
    <section id="contact" className="bg-white py-16 lg:py-24 border-b border-zinc-200">
      <div className="mx-auto max-w-[1280px] px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left Column: Direct Contact Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-sm font-medium text-[#2563EB]">
                Contact &amp; Availability
              </p>
              <h2
                className="mt-2 font-display text-3xl font-semibold tracking-tight text-zinc-950 lg:text-4xl"
                style={{ textWrap: 'balance' }}
              >
                Let’s collaborate on your next web interface or digital product.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-zinc-600">
                Available for software design collaborations, web UI/UX architecture, and front-end interface engineering from Surat, India.
              </p>

              <div className="mt-8 divide-y divide-zinc-200 border-y border-zinc-200">
                {/* Email Row */}
                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="flex items-center gap-3 min-w-0">
                    <Mail className="h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" />
                    <div className="min-w-0">
                      <span className="block text-xs text-zinc-500">Email</span>
                      <a
                        href={`mailto:${PROFILE.email}`}
                        className="block truncate text-sm font-medium text-zinc-950 hover:text-[#2563EB]"
                      >
                        {PROFILE.email}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue(PROFILE.email, 'email')}
                    className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    {copiedField === 'email' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Phone Row */}
                <div className="flex items-center justify-between gap-4 py-4">
                  <div className="flex items-center gap-3">
                    <Phone className="h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" />
                    <div>
                      <span className="block text-xs text-zinc-500">Phone</span>
                      <a
                        href={`tel:${PROFILE.rawPhone}`}
                        className="font-mono text-sm font-medium text-zinc-950 hover:text-[#2563EB] tabular-nums"
                      >
                        {PROFILE.phone}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => copyValue(PROFILE.rawPhone, 'phone')}
                    className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-zinc-50 px-2.5 py-1.5 text-xs font-medium text-zinc-700 hover:bg-zinc-100 whitespace-nowrap shrink-0 min-h-[36px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB]"
                  >
                    {copiedField === 'phone' ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                {/* Location Row */}
                <div className="flex items-center gap-3 py-4">
                  <MapPin className="h-4 w-4 shrink-0 text-zinc-500" aria-hidden="true" />
                  <div>
                    <span className="block text-xs text-zinc-500">Location</span>
                    <span className="text-sm font-medium text-zinc-950">
                      {PROFILE.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 whitespace-nowrap"
              >
                <span>LinkedIn Profile</span>
                <ArrowUpRight className="h-4 w-4 text-zinc-500" aria-hidden="true" />
              </a>

              <a
                href={PROFILE.resumePdfPath}
                download="Dhruvil_Desai_Resume.pdf"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 whitespace-nowrap"
              >
                <Download className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                <span>Resume PDF</span>
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Project Brief Builder */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 lg:p-8">
              <h3 className="font-display text-xl font-semibold text-zinc-950">
                Start a Project Brief
              </h3>
              <p className="mt-1 text-sm text-zinc-600">
                Select your focus area and outline your goals to generate a direct inquiry.
              </p>

              {submitted ? (
                <div className="mt-6 rounded-xl border border-zinc-200 bg-white p-6">
                  <div className="flex items-center gap-2 text-sm font-semibold text-zinc-950">
                    <Check className="h-4 w-4 text-[#2563EB]" aria-hidden="true" />
                    <span>Project brief prepared for Dhruvil Desai</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                    Your inquiry for <strong className="font-medium text-zinc-900">{scope}</strong> is ready. Send it directly via your email client or reset the form to edit.
                  </p>
                  <div className="mt-5 flex flex-wrap items-center gap-3">
                    <a
                      href={mailtoHref}
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#1D4ED8] whitespace-nowrap"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Open in Email App</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setName('');
                        setSenderEmail('');
                        setMessage('');
                      }}
                      className="inline-flex min-h-[44px] items-center rounded-lg border border-zinc-300 bg-white px-4 py-2.5 text-sm font-medium text-zinc-800 hover:bg-zinc-50 whitespace-nowrap"
                    >
                      New Brief
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5" noValidate>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-800">
                      Project Focus
                    </label>
                    <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {PROJECT_SCOPES.map((item) => {
                        const active = scope === item;
                        return (
                          <button
                            key={item}
                            type="button"
                            onClick={() => setScope(item)}
                            aria-pressed={active}
                            className={`flex min-h-[42px] items-center justify-between rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] ${
                              active
                                ? 'border-[#2563EB] bg-blue-50/70 text-[#2563EB]'
                                : 'border-zinc-200 bg-white text-zinc-700 hover:border-zinc-300'
                            }`}
                          >
                            <span>{item}</span>
                            {active && <Check className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="brief-name" className="block text-xs font-semibold text-zinc-800">
                        Your Name
                      </label>
                      <input
                        id="brief-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Aarav Patel"
                        className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                    </div>
                    <div>
                      <label htmlFor="brief-email" className="block text-xs font-semibold text-zinc-800">
                        Email Address
                      </label>
                      <input
                        id="brief-email"
                        type="email"
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="you@company.com"
                        className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="brief-message" className="block text-xs font-semibold text-zinc-800">
                      Project Summary &amp; Timeline
                    </label>
                    <textarea
                      id="brief-message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Describe the website or product interface you are looking to design..."
                      className="mt-1.5 w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-[#2563EB] focus:outline-none focus:ring-2 focus:ring-[#2563EB]/20"
                    />
                  </div>

                  {errorMsg && (
                    <p role="alert" className="text-xs font-medium text-red-600">
                      {errorMsg}
                    </p>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                    <span className="text-xs text-zinc-500">
                      Direct reply to {PROFILE.email}
                    </span>
                    <button
                      type="submit"
                      className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#1D4ED8] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2563EB] focus-visible:ring-offset-2"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Prepare Brief</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
