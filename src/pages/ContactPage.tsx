import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import { SITE_CONFIG } from '../data/site';
import { PageHeader } from '../components/PageHeader';

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Prospective Student / Researcher');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const mapsSearchUrl = `https://www.google.com/maps/search/?api=1&query=${SITE_CONFIG.affiliation.coordinates.lat},${SITE_CONFIG.affiliation.coordinates.lng}`;

  return (
    <div>
      <PageHeader
        kicker="Location & Inquiries"
        title="Contact CLMI Lab"
        description="Reach out regarding research collaborations, academic seminars, dataset access, or prospective student applications."
      />

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Address, Affiliation, Profiles & Campus Location */}
          <div className="lg:col-span-6 space-y-6">
            <div className="rounded-3xl bg-white dark:bg-[#0D1424]/90 border border-slate-200/80 dark:border-white/[0.08] p-6 sm:p-8 space-y-6 shadow-xs">
              <div>
                <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
                  Laboratory Address &amp; Affiliation
                </h2>
                <div className="mt-4 space-y-1.5 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  <p className="font-semibold text-slate-950 dark:text-white">
                    {SITE_CONFIG.fullName}
                  </p>
                  <p>{SITE_CONFIG.affiliation.department}</p>
                  <p>{SITE_CONFIG.affiliation.university}</p>
                  <p>{SITE_CONFIG.affiliation.building}</p>
                  <p>{SITE_CONFIG.affiliation.street}</p>
                  <p>{SITE_CONFIG.affiliation.cityRegion}</p>
                </div>
              </div>

              <div className="pt-5 border-t border-slate-200/80 dark:border-white/[0.08] space-y-2.5 text-sm">
                <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
                  <Mail className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0" />
                  <span>
                    General: <strong className="font-medium">{SITE_CONFIG.contact.generalEmail}</strong>
                  </span>
                </div>
                <div className="flex items-center gap-2.5 text-slate-700 dark:text-slate-300">
                  <Mail className="w-4 h-4 text-blue-700 dark:text-blue-400 shrink-0" />
                  <span>
                    Prospective Researchers:{' '}
                    <strong className="font-medium">{SITE_CONFIG.contact.admissionsEmail}</strong>
                  </span>
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 pt-1">
                  Office Hours: {SITE_CONFIG.contact.officeHours}
                </p>
              </div>

              <div className="pt-5 border-t border-slate-200/80 dark:border-white/[0.08]">
                <h3 className="text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Academic &amp; Social Profiles
                </h3>
                <ul className="mt-3 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
                  {SITE_CONFIG.socialLinks.map((social) => (
                    <li key={social.label}>
                      <a
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between px-3.5 py-2.5 rounded-xl bg-[#FBFBF9] dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/[0.08] hover:border-blue-500/40 text-slate-700 dark:text-slate-200 transition-all"
                      >
                        <span>{social.label}</span>
                        <ArrowUpRight className="w-3.5 h-3.5 text-slate-400" />
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Campus Location Schematic & External Maps Link */}
            <div className="rounded-3xl bg-white dark:bg-[#0D1424]/90 border border-slate-200/80 dark:border-white/[0.08] p-6 sm:p-8 shadow-xs">
              <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-slate-200/80 dark:border-white/[0.08]">
                <div>
                  <h2 className="text-lg font-semibold text-slate-950 dark:text-white">
                    Campus Location &amp; Directions
                  </h2>
                  <p className="mt-1 text-xs font-mono text-slate-500 dark:text-slate-400 tabular-nums">
                    {SITE_CONFIG.affiliation.coordinates.label}
                  </p>
                </div>
                <a
                  href={mapsSearchUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold bg-slate-100 dark:bg-white/[0.06] border border-slate-200/80 dark:border-white/[0.1] text-slate-800 dark:text-slate-200 hover:border-blue-500/50 transition-all whitespace-nowrap shrink-0"
                >
                  <MapPin className="w-3.5 h-3.5" />
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </div>

              <div className="mt-5 relative h-60 rounded-2xl bg-[#FBFBF9] dark:bg-[#060913] border border-slate-200/80 dark:border-white/[0.08] overflow-hidden flex items-center justify-center">
                <div aria-hidden="true" className="absolute inset-0 bg-lab-grid" />
                <div className="relative flex flex-col items-center justify-center px-4 text-center">
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-slate-900 to-blue-700 dark:from-blue-500 dark:to-cyan-500 text-white flex items-center justify-center shadow-md">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div className="mt-3 rounded-xl bg-white/95 dark:bg-[#0D1424]/95 border border-slate-200/80 dark:border-white/[0.1] px-4 py-2 text-xs shadow-xs backdrop-blur-md">
                    <span className="font-semibold text-slate-950 dark:text-white block">
                      CLMI Lab · {SITE_CONFIG.affiliation.university}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400">
                      Use Google Maps link above for live directions
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Structured Academic Inquiry Form */}
          <div className="lg:col-span-6 rounded-3xl bg-white dark:bg-[#0D1424]/90 border border-slate-200/80 dark:border-white/[0.08] p-6 sm:p-8 shadow-xs">
            <h2 className="text-xl font-semibold text-slate-950 dark:text-white">
              Send an Academic Inquiry
            </h2>
            <p className="mt-2 text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              Use this form to compose a structured inquiry regarding research collaborations, student
              opportunities, or laboratory publications.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-2xl p-6 bg-[#FBFBF9] dark:bg-white/[0.04] border border-slate-200/80 dark:border-white/[0.08] space-y-3">
                <div className="flex items-center gap-2 text-blue-700 dark:text-blue-400 font-semibold text-sm">
                  <CheckCircle2 className="w-5 h-5" />
                  <span>Inquiry Recorded (Template Preview)</span>
                </div>
                <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  Thank you, <strong>{name}</strong>. Your inquiry under <strong>{topic}</strong> has been
                  formatted locally. Once connected to an institutional mail endpoint, submissions will route
                  directly to {SITE_CONFIG.contact.generalEmail}.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="px-4 py-2 rounded-full text-xs font-semibold border border-slate-300 dark:border-white/[0.15] text-slate-800 dark:text-slate-200 hover:border-slate-900 dark:hover:border-white/40 transition-colors"
                >
                  Compose another message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Dr. / Mx. Full Name"
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-[#FBFBF9] dark:bg-[#060913] border border-slate-200/90 dark:border-white/[0.1] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600 dark:focus:border-blue-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2"
                  >
                    Academic / Institutional Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="researcher@university.edu"
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-[#FBFBF9] dark:bg-[#060913] border border-slate-200/90 dark:border-white/[0.1] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600 dark:focus:border-blue-400"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2"
                  >
                    Inquiry Category
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-[#FBFBF9] dark:bg-[#060913] border border-slate-200/90 dark:border-white/[0.1] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600 dark:focus:border-blue-400"
                  >
                    <option value="Prospective Student / Researcher">
                      Prospective Student / Researcher
                    </option>
                    <option value="Research Collaboration">Research Collaboration</option>
                    <option value="Datasets & Open-Source Code">Datasets &amp; Open-Source Code</option>
                    <option value="Speaking & Seminar Invitation">Speaking &amp; Seminar Invitation</option>
                    <option value="General Laboratory Inquiry">General Laboratory Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Briefly describe your research background, proposal, or inquiry..."
                    className="w-full px-4 py-2.5 rounded-xl text-sm bg-[#FBFBF9] dark:bg-[#060913] border border-slate-200/90 dark:border-white/[0.1] text-slate-900 dark:text-slate-100 focus:outline-none focus:border-blue-600 dark:focus:border-blue-400"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-semibold uppercase tracking-wider bg-slate-950 hover:bg-blue-700 dark:bg-white dark:text-slate-950 dark:hover:bg-blue-400 text-white transition-all"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Send Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
