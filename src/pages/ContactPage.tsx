import { FormEvent, useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  ArrowUpRight,
  CheckCircle2,
  AlertCircle,
  Send,
  Info,
} from 'lucide-react';
import { CLINIC_INFO, getWhatsAppUrl } from '../data/clinicData';

const INQUIRY_STORAGE_KEY = 'neo_dental_demo_inquiries';

const WHATSAPP_TOPICS = [
  {
    label: 'General Inquiry',
    message: 'Hello Neo Dental Demo Clinic, I have a general question about your dental services.',
  },
  {
    label: 'Book Checkup',
    message: 'Hello Neo Dental Demo Clinic, I would like to ask about available checkup times.',
  },
  {
    label: 'Urgent Toothache',
    message: 'Hello Neo Dental Demo Clinic, I would like to inquire about same-day urgent care.',
  },
];

export function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);
  const [selectedWaTopic, setSelectedWaTopic] = useState(WHATSAPP_TOPICS[0]);

  const validate = (): boolean => {
    const next: Record<string, string> = {};
    if (name.trim().length < 2) next.name = 'Please enter your name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (phone.trim() && phone.replace(/\D/g, '').length < 7) {
      next.phone = 'If provided, please enter at least 7 digits.';
    }
    if (subject.trim().length < 3) next.subject = 'Please provide a brief subject.';
    if (message.trim().length < 8) next.message = 'Please enter a message (at least 8 characters).';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    try {
      const existing = JSON.parse(localStorage.getItem(INQUIRY_STORAGE_KEY) || '[]');
      const next = [
        {
          id: `MSG-${Date.now().toString().slice(-5)}`,
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          subject: subject.trim(),
          message: message.trim(),
          createdAt: new Date().toISOString(),
        },
        ...(Array.isArray(existing) ? existing : []),
      ].slice(0, 10);
      localStorage.setItem(INQUIRY_STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage failures
    }

    setSubmitted(true);
    setName('');
    setEmail('');
    setPhone('');
    setSubject('');
    setMessage('');
    setErrors({});
  };

  return (
    <div className="py-12 lg:py-16 overflow-x-clip">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <header className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold text-[#1749D1]">Contact & Location · Fictional Demo Info</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#20232B]">
            Reach our patient care team.
          </h1>
          <p className="text-base sm:text-lg text-[#20232B]/75 leading-relaxed">
            Have questions about treatments, second opinions, or accessibility? Connect via our validated demo inquiry form or launch a configurable WhatsApp chat link.
          </p>
          <div className="rounded-2xl bg-[#EEF3FC] border border-[#1749D1]/20 p-4 flex items-start gap-3 text-xs sm:text-sm text-[#20232B]/80">
            <Info className="w-4 h-4 text-[#1749D1] shrink-0 mt-0.5" />
            <p>
              <strong>Demo Placeholders:</strong> Phone numbers, email addresses, street address, and WhatsApp destination below are configurable demo placeholders.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Hairline Clinic Directory, Configurable WhatsApp & Map Placeholder */}
          <div className="lg:col-span-5 min-w-0 space-y-6">
            <div className="bg-white rounded-3xl p-7 border border-[#20232B]/10 space-y-5">
              <div className="flex items-center justify-between">
                <h2 className="text-xl font-bold text-[#20232B]">Clinic Directory</h2>
                <span className="text-xs font-mono text-[#20232B]/55">DEMO DETAILS</span>
              </div>

              <dl className="divide-y divide-[#20232B]/10 text-sm">
                <div className="py-4 flex items-start justify-between gap-4">
                  <dt className="text-[#20232B]/60 flex items-center gap-2 shrink-0">
                    <Phone className="w-4 h-4 text-[#1749D1]" />
                    <span>Phone</span>
                  </dt>
                  <dd className="text-right">
                    <a
                      href={`tel:${CLINIC_INFO.phone.replace(/[^+\d]/g, '')}`}
                      className="font-semibold text-[#20232B] hover:text-[#1749D1] tabular-nums"
                    >
                      {CLINIC_INFO.phone}
                    </a>
                  </dd>
                </div>

                <div className="py-4 flex items-start justify-between gap-4">
                  <dt className="text-[#20232B]/60 flex items-center gap-2 shrink-0">
                    <Mail className="w-4 h-4 text-[#1749D1]" />
                    <span>Email</span>
                  </dt>
                  <dd className="text-right min-w-0">
                    <a
                      href={`mailto:${CLINIC_INFO.email}`}
                      className="font-semibold text-[#20232B] hover:text-[#1749D1] break-all"
                    >
                      {CLINIC_INFO.email}
                    </a>
                  </dd>
                </div>

                <div className="py-4 flex items-start justify-between gap-4">
                  <dt className="text-[#20232B]/60 flex items-center gap-2 shrink-0">
                    <MapPin className="w-4 h-4 text-[#1749D1]" />
                    <span>Address</span>
                  </dt>
                  <dd className="text-right">
                    <p className="font-semibold text-[#20232B]">{CLINIC_INFO.addressLine1}</p>
                    <p className="text-xs text-[#20232B]/65 mt-0.5">{CLINIC_INFO.addressLine2}</p>
                  </dd>
                </div>

                <div className="py-4 space-y-2">
                  <dt className="text-[#20232B]/60 flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#FF8959]" />
                    <span>Opening Hours</span>
                  </dt>
                  <dd className="space-y-1.5 pl-6 text-xs sm:text-sm">
                    {CLINIC_INFO.hours.map((h) => (
                      <div key={h.day} className="flex justify-between gap-2">
                        <span className="text-[#20232B]/70">{h.day}</span>
                        <span className="font-medium text-[#20232B] tabular-nums">{h.time}</span>
                      </div>
                    ))}
                  </dd>
                </div>
              </dl>

              {/* Configurable WhatsApp Launcher */}
              <div className="pt-4 border-t border-[#20232B]/10 space-y-3">
                <p className="text-xs font-semibold text-[#20232B]/70">
                  Quick WhatsApp Topic (Configurable Link)
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {WHATSAPP_TOPICS.map((topic) => {
                    const active = selectedWaTopic.label === topic.label;
                    return (
                      <button
                        key={topic.label}
                        type="button"
                        onClick={() => setSelectedWaTopic(topic)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                          active
                            ? 'bg-[#EEF3FC] text-[#1749D1] border border-[#1749D1]/30'
                            : 'bg-[#F7F9FC] text-[#20232B]/70 border border-[#20232B]/10 hover:text-[#20232B]'
                        }`}
                      >
                        {topic.label}
                      </button>
                    );
                  })}
                </div>
                <a
                  href={getWhatsAppUrl(selectedWaTopic.message)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-full bg-[#20232B] text-white text-sm font-semibold hover:bg-[#1749D1] transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-[#FF8959]" />
                  <span>Message via WhatsApp</span>
                  <ArrowUpRight className="w-4 h-4 opacity-75" />
                </a>
                <p className="text-[11px] text-[#20232B]/55 text-center">
                  Opens <span className="font-mono">wa.me/{CLINIC_INFO.whatsappNumber}</span> with pre-filled topic
                </p>
              </div>
            </div>

            {/* Clean Architectural Google Maps Embed Placeholder */}
            <div className="bg-white rounded-3xl overflow-hidden border border-[#20232B]/10">
              <div className="relative h-56 bg-[#EEF3FC] p-5 sm:p-6 flex flex-col justify-between overflow-hidden">
                <svg
                  viewBox="0 0 400 220"
                  className="absolute inset-0 w-full h-full opacity-55"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M0 60H400M0 140H400M95 0V220M225 0V220M330 0V220" stroke="#1749D1" strokeOpacity="0.18" strokeWidth="1.5" />
                  <path d="M40 190L170 90L360 110" stroke="#1749D1" strokeOpacity="0.28" strokeWidth="4" strokeLinecap="round" />
                  <circle cx="225" cy="96" r="24" fill="#1749D1" fillOpacity="0.15" />
                  <circle cx="225" cy="96" r="8" fill="#1749D1" />
                </svg>

                <div className="relative z-10 inline-flex items-center gap-2 bg-white px-3.5 py-2 rounded-xl border border-[#20232B]/10 w-fit max-w-full text-xs font-semibold text-[#20232B]">
                  <MapPin className="w-3.5 h-3.5 text-[#1749D1] shrink-0" />
                  <span className="truncate">Google Maps Embed Placeholder · 30.2672° N, 97.7431° W</span>
                </div>

                <div className="relative z-10 flex items-center justify-between gap-3 bg-white/95 backdrop-blur-sm p-3.5 rounded-2xl border border-[#20232B]/10">
                  <div className="text-xs min-w-0">
                    <p className="font-bold text-[#20232B] truncate">Neo Dental Demo Studio</p>
                    <p className="text-[#20232B]/65 truncate">{CLINIC_INFO.addressLine1}</p>
                  </div>
                  <a
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                      `${CLINIC_INFO.addressLine1} Austin TX`
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 px-3.5 py-2 rounded-full bg-[#1749D1] text-white text-xs font-semibold hover:bg-[#1138A6] transition-colors whitespace-nowrap shrink-0"
                  >
                    <span>Open Map</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 min-w-0 bg-white rounded-3xl p-7 sm:p-10 border border-[#20232B]/10">
            {submitted ? (
              <div className="space-y-6" role="status" aria-live="polite">
                <div className="w-12 h-12 rounded-2xl bg-[#EEF3FC] text-[#1749D1] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-mono text-[#1749D1]">DEMO INQUIRY LOGGED LOCALLY</p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#20232B]">
                    Thank you for your message.
                  </h2>
                  <p className="text-sm sm:text-base text-[#20232B]/75 leading-relaxed">
                    Your contact inquiry has been validated and saved locally in your browser as part of this website demonstration. No real message has been sent to a clinic.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-3 rounded-full bg-[#1749D1] text-white text-sm font-semibold hover:bg-[#1138A6] transition-colors"
                >
                  Send Another Demo Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div className="space-y-1">
                  <h2 className="text-2xl font-bold text-[#20232B]">Send a Message</h2>
                  <p className="text-sm text-[#20232B]/65">
                    Demo inquiry form with full validation and local confirmation.
                  </p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label htmlFor="contact-name" className="block text-sm font-semibold text-[#20232B] mb-2">
                      Full Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Your name"
                      className={`w-full px-4 py-3 rounded-xl bg-[#F7F9FC] border text-sm text-[#20232B] focus:bg-white focus:outline-none ${
                        errors.name ? 'border-red-600' : 'border-[#20232B]/15 focus:border-[#1749D1]'
                      }`}
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-email" className="block text-sm font-semibold text-[#20232B] mb-2">
                      Email Address
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className={`w-full px-4 py-3 rounded-xl bg-[#F7F9FC] border text-sm text-[#20232B] focus:bg-white focus:outline-none ${
                        errors.email ? 'border-red-600' : 'border-[#20232B]/15 focus:border-[#1749D1]'
                      }`}
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-phone" className="block text-sm font-semibold text-[#20232B] mb-2">
                      Phone Number (Optional)
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 000-0000"
                      className={`w-full px-4 py-3 rounded-xl bg-[#F7F9FC] border text-sm text-[#20232B] focus:bg-white focus:outline-none ${
                        errors.phone ? 'border-red-600' : 'border-[#20232B]/15 focus:border-[#1749D1]'
                      }`}
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="contact-subject" className="block text-sm font-semibold text-[#20232B] mb-2">
                      Subject
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder="e.g. Treatment consultation question"
                      className={`w-full px-4 py-3 rounded-xl bg-[#F7F9FC] border text-sm text-[#20232B] focus:bg-white focus:outline-none ${
                        errors.subject ? 'border-red-600' : 'border-[#20232B]/15 focus:border-[#1749D1]'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.subject}</span>
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="contact-message" className="block text-sm font-semibold text-[#20232B] mb-2">
                      Message
                    </label>
                    <textarea
                      id="contact-message"
                      rows={5}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="How can our clinic team help you?"
                      className={`w-full px-4 py-3 rounded-xl bg-[#F7F9FC] border text-sm text-[#20232B] focus:bg-white focus:outline-none ${
                        errors.message ? 'border-red-600' : 'border-[#20232B]/15 focus:border-[#1749D1]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>
                </div>

                <button
                  type="submit"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-full bg-[#1749D1] text-white text-sm font-semibold hover:bg-[#1138A6] transition-colors"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Demo Inquiry</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
