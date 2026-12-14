import { FormEvent, useEffect, useMemo, useState } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Calendar, CheckCircle2, Clock, Info, Trash2, AlertCircle } from 'lucide-react';
import { CLINIC_INFO, TREATMENTS } from '../data/clinicData';

interface DemoAppointment {
  id: string;
  fullName: string;
  phone: string;
  email: string;
  treatment: string;
  date: string;
  time: string;
  message: string;
  createdAt: string;
}

const STORAGE_KEY = 'neo_dental_demo_appointments';

const TIME_SLOTS = [
  '09:00 AM',
  '10:30 AM',
  '12:00 PM',
  '02:00 PM',
  '03:30 PM',
  '05:00 PM',
];

const TREATMENT_OPTIONS = [
  ...TREATMENTS.map((t) => t.title),
  'Comprehensive Dental Consultation',
];

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function BookAppointmentPage() {
  const [searchParams] = useSearchParams();
  const preselectedTreatment = searchParams.get('treatment') || '';
  const preselectedDoctor = searchParams.get('doctor') || '';

  const initialTreatment = useMemo(() => {
    if (TREATMENT_OPTIONS.includes(preselectedTreatment)) {
      return preselectedTreatment;
    }
    return '';
  }, [preselectedTreatment]);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [treatment, setTreatment] = useState(initialTreatment);
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [message, setMessage] = useState(
    preselectedDoctor ? `Consultation request with ${preselectedDoctor}.` : ''
  );

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [duplicateNotice, setDuplicateNotice] = useState<string>('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRecord, setSubmittedRecord] = useState<DemoAppointment | null>(null);
  const [savedList, setSavedList] = useState<DemoAppointment[]>([]);

  useEffect(() => {
    if (initialTreatment) {
      setTreatment(initialTreatment);
    }
  }, [initialTreatment]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setSavedList(parsed);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const validateForm = (): boolean => {
    const nextErrors: Record<string, string> = {};
    const trimmedName = fullName.trim();
    const trimmedPhone = phone.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (trimmedName.length < 2) {
      nextErrors.fullName = 'Please enter the patient’s full name (at least 2 characters).';
    }

    const digitsOnly = trimmedPhone.replace(/\D/g, '');
    if (digitsOnly.length < 7 || !/^[+\d()\s.-]+$/.test(trimmedPhone)) {
      nextErrors.phone = 'Please enter a valid phone number with at least 7 digits.';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      nextErrors.email = 'Please enter a valid email address.';
    }

    if (!treatment) {
      nextErrors.treatment = 'Please select a treatment or consultation type.';
    }

    const todayStr = getTodayDateString();
    if (!date) {
      nextErrors.date = 'Please choose a preferred appointment date.';
    } else if (date < todayStr) {
      nextErrors.date = 'Appointment date cannot be in the past.';
    }

    if (!time) {
      nextErrors.time = 'Please select a preferred time window.';
    }

    if (trimmedMessage.length < 5) {
      nextErrors.message = 'Please add a brief note about your visit or comfort preferences.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (isSubmitting) return;
    setDuplicateNotice('');

    if (!validateForm()) return;

    const normalizedEmail = email.trim().toLowerCase();
    const alreadyExists = savedList.some(
      (item) =>
        item.email.toLowerCase() === normalizedEmail &&
        item.treatment === treatment &&
        item.date === date &&
        item.time === time
    );

    if (alreadyExists) {
      setDuplicateNotice(
        'A demo booking with this exact email, treatment, date, and time is already saved locally.'
      );
      return;
    }

    setIsSubmitting(true);

    const record: DemoAppointment = {
      id: `DEMO-${Date.now().toString().slice(-6)}`,
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      treatment,
      date,
      time,
      message: message.trim(),
      createdAt: new Date().toLocaleString(),
    };

    const updated = [record, ...savedList].slice(0, 6);
    setSavedList(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore quota errors
    }

    setSubmittedRecord(record);
    setFullName('');
    setPhone('');
    setEmail('');
    setTreatment('');
    setDate('');
    setTime('');
    setMessage('');
    setErrors({});
    setIsSubmitting(false);
  };

  const removeSavedRecord = (id: string) => {
    const updated = savedList.filter((item) => item.id !== id);
    setSavedList(updated);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // Ignore
    }
  };

  return (
    <div className="py-12 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
        <header className="max-w-3xl space-y-4">
          <p className="text-sm font-semibold text-[#1749D1]">Demo Appointment Scheduler</p>
          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-[#20232B]">
            Book your visit at Neo Dental.
          </h1>
          <p className="text-base sm:text-lg text-[#20232B]/75 leading-relaxed">
            Select your treatment and preferred time below. Every field is validated before saving a local demonstration booking.
          </p>
          <div className="rounded-2xl bg-[#EEF3FC] border border-[#1749D1]/20 p-4 flex items-start gap-3 text-xs sm:text-sm text-[#20232B]/80">
            <Info className="w-4 h-4 text-[#1749D1] shrink-0 mt-0.5" />
            <p>
              <strong>Demo Flow Notice:</strong> Submissions are saved locally in your browser (<span className="font-mono">localStorage</span>) for preview purposes. No real appointment is transmitted to an external dental clinic.
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Form or Confirmation */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-10 border border-[#20232B]/10">
            {submittedRecord ? (
              <div className="space-y-6" role="status" aria-live="polite">
                <div className="w-12 h-12 rounded-2xl bg-[#EEF3FC] text-[#1749D1] flex items-center justify-center">
                  <CheckCircle2 className="w-6 h-6" />
                </div>
                <div className="space-y-2">
                  <p className="text-xs font-mono text-[#1749D1]">
                    LOCAL DEMO CONFIRMATION · {submittedRecord.id}
                  </p>
                  <h2 className="text-2xl sm:text-3xl font-bold text-[#20232B]">
                    Demo request saved locally.
                  </h2>
                  <p className="text-sm sm:text-base text-[#20232B]/75 leading-relaxed">
                    Thank you, {submittedRecord.fullName}. Your sample appointment details have been stored in this browser’s local storage to demonstrate the booking workflow. No real clinic appointment has been scheduled.
                  </p>
                </div>

                <dl className="bg-[#F7F9FC] rounded-2xl p-6 border border-[#20232B]/10 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <dt className="text-xs text-[#20232B]/55">Treatment</dt>
                    <dd className="font-semibold text-[#20232B] mt-0.5">{submittedRecord.treatment}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#20232B]/55">Preferred Date & Time</dt>
                    <dd className="font-semibold text-[#20232B] mt-0.5 tabular-nums">
                      {submittedRecord.date} · {submittedRecord.time}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#20232B]/55">Email</dt>
                    <dd className="font-medium text-[#20232B] mt-0.5">{submittedRecord.email}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#20232B]/55">Phone</dt>
                    <dd className="font-medium text-[#20232B] mt-0.5 tabular-nums">{submittedRecord.phone}</dd>
                  </div>
                </dl>

                <div className="flex flex-wrap gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setSubmittedRecord(null)}
                    className="px-6 py-3 rounded-full bg-[#1749D1] text-white text-sm font-semibold hover:bg-[#1138A6] transition-colors"
                  >
                    Create Another Demo Request
                  </button>
                  <Link
                    to="/treatments"
                    className="px-6 py-3 rounded-full bg-[#F7F9FC] border border-[#20232B]/15 text-sm font-semibold text-[#20232B] hover:border-[#1749D1] transition-colors"
                  >
                    Browse Treatments
                  </Link>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div className="sm:col-span-2">
                    <label htmlFor="fullName" className="block text-sm font-semibold text-[#20232B] mb-2">
                      Patient Full Name
                    </label>
                    <input
                      id="fullName"
                      name="fullName"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="e.g. Jordan Mercer"
                      aria-invalid={Boolean(errors.fullName)}
                      aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                      className={`w-full px-4 py-3 rounded-xl bg-[#F7F9FC] border text-sm text-[#20232B] focus:bg-white focus:outline-none transition-colors ${
                        errors.fullName ? 'border-red-600' : 'border-[#20232B]/15 focus:border-[#1749D1]'
                      }`}
                    />
                    {errors.fullName && (
                      <p id="fullName-error" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.fullName}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-semibold text-[#20232B] mb-2">
                      Phone Number
                    </label>
                    <input
                      id="phone"
                      name="phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+1 (555) 234-5678"
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? 'phone-error' : undefined}
                      className={`w-full px-4 py-3 rounded-xl bg-[#F7F9FC] border text-sm text-[#20232B] focus:bg-white focus:outline-none transition-colors ${
                        errors.phone ? 'border-red-600' : 'border-[#20232B]/15 focus:border-[#1749D1]'
                      }`}
                    />
                    {errors.phone && (
                      <p id="phone-error" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-sm font-semibold text-[#20232B] mb-2">
                      Email Address
                    </label>
                    <input
                      id="email"
                      name="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="jordan@example.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? 'email-error' : undefined}
                      className={`w-full px-4 py-3 rounded-xl bg-[#F7F9FC] border text-sm text-[#20232B] focus:bg-white focus:outline-none transition-colors ${
                        errors.email ? 'border-red-600' : 'border-[#20232B]/15 focus:border-[#1749D1]'
                      }`}
                    />
                    {errors.email && (
                      <p id="email-error" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.email}</span>
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="treatment" className="block text-sm font-semibold text-[#20232B] mb-2">
                      Select Treatment
                    </label>
                    <select
                      id="treatment"
                      name="treatment"
                      value={treatment}
                      onChange={(e) => setTreatment(e.target.value)}
                      aria-invalid={Boolean(errors.treatment)}
                      aria-describedby={errors.treatment ? 'treatment-error' : undefined}
                      className={`w-full px-4 py-3 rounded-xl bg-[#F7F9FC] border text-sm text-[#20232B] focus:bg-white focus:outline-none transition-colors ${
                        errors.treatment ? 'border-red-600' : 'border-[#20232B]/15 focus:border-[#1749D1]'
                      }`}
                    >
                      <option value="">Choose a treatment or checkup...</option>
                      {TREATMENT_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                    {errors.treatment && (
                      <p id="treatment-error" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.treatment}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="date" className="block text-sm font-semibold text-[#20232B] mb-2">
                      Preferred Appointment Date
                    </label>
                    <input
                      id="date"
                      name="date"
                      type="date"
                      min={getTodayDateString()}
                      value={date}
                      onChange={(e) => setDate(e.target.value)}
                      aria-invalid={Boolean(errors.date)}
                      aria-describedby={errors.date ? 'date-error' : undefined}
                      className={`w-full px-4 py-3 rounded-xl bg-[#F7F9FC] border text-sm text-[#20232B] focus:bg-white focus:outline-none transition-colors tabular-nums ${
                        errors.date ? 'border-red-600' : 'border-[#20232B]/15 focus:border-[#1749D1]'
                      }`}
                    />
                    {errors.date && (
                      <p id="date-error" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.date}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="time" className="block text-sm font-semibold text-[#20232B] mb-2">
                      Preferred Time
                    </label>
                    <select
                      id="time"
                      name="time"
                      value={time}
                      onChange={(e) => setTime(e.target.value)}
                      aria-invalid={Boolean(errors.time)}
                      aria-describedby={errors.time ? 'time-error' : undefined}
                      className={`w-full px-4 py-3 rounded-xl bg-[#F7F9FC] border text-sm text-[#20232B] focus:bg-white focus:outline-none transition-colors ${
                        errors.time ? 'border-red-600' : 'border-[#20232B]/15 focus:border-[#1749D1]'
                      }`}
                    >
                      <option value="">Select time slot...</option>
                      {TIME_SLOTS.map((slot) => (
                        <option key={slot} value={slot}>
                          {slot}
                        </option>
                      ))}
                    </select>
                    {errors.time && (
                      <p id="time-error" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.time}</span>
                      </p>
                    )}
                  </div>

                  <div className="sm:col-span-2">
                    <label htmlFor="message" className="block text-sm font-semibold text-[#20232B] mb-2">
                      Additional Message
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      rows={4}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share symptoms, preferred specialist, or comfort preferences..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'message-error' : undefined}
                      className={`w-full px-4 py-3 rounded-xl bg-[#F7F9FC] border text-sm text-[#20232B] focus:bg-white focus:outline-none transition-colors ${
                        errors.message ? 'border-red-600' : 'border-[#20232B]/15 focus:border-[#1749D1]'
                      }`}
                    />
                    {errors.message && (
                      <p id="message-error" className="mt-1.5 text-xs text-red-600 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>
                </div>

                {duplicateNotice && (
                  <div
                    role="alert"
                    className="rounded-xl bg-[#FFF2EC] border border-[#FF8959]/40 p-3.5 text-xs sm:text-sm text-[#20232B] flex items-start gap-2"
                  >
                    <AlertCircle className="w-4 h-4 text-[#FF8959] shrink-0 mt-0.5" />
                    <span>{duplicateNotice}</span>
                  </div>
                )}

                <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-[#1749D1] text-white text-sm font-semibold hover:bg-[#1138A6] disabled:opacity-60 transition-colors whitespace-nowrap"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{isSubmitting ? 'Saving Demo Request...' : 'Submit Demo Appointment'}</span>
                  </button>
                  <p className="text-xs text-[#20232B]/55">
                    Saved locally in browser storage only.
                  </p>
                </div>
              </form>
            )}
          </div>

          {/* Right: Clinic Hours + Local Demo Log */}
          <aside className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-7 border border-[#20232B]/10 space-y-4">
              <div className="flex items-center gap-2 text-sm font-bold text-[#20232B]">
                <Clock className="w-4 h-4 text-[#1749D1]" />
                <span>Clinic Hours (Demo Schedule)</span>
              </div>
              <dl className="divide-y divide-[#20232B]/10 text-sm">
                {CLINIC_INFO.hours.map((row) => (
                  <div key={row.day} className="py-3 flex items-center justify-between gap-4">
                    <dt className="text-[#20232B]/70">{row.day}</dt>
                    <dd className="font-semibold text-[#20232B] tabular-nums">{row.time}</dd>
                  </div>
                ))}
              </dl>
              <p className="text-xs text-[#20232B]/60 pt-1">
                {CLINIC_INFO.addressLine1}, {CLINIC_INFO.addressLine2}
              </p>
            </div>

            <div className="bg-white rounded-3xl p-7 border border-[#20232B]/10 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-base font-bold text-[#20232B]">
                  Saved Demo Requests ({savedList.length})
                </h2>
                <span className="text-xs font-mono text-[#20232B]/55">LOCAL ONLY</span>
              </div>
              {savedList.length === 0 ? (
                <p className="text-sm text-[#20232B]/60">
                  No demo appointments submitted yet in this browser session.
                </p>
              ) : (
                <ul className="space-y-3">
                  {savedList.map((item) => (
                    <li
                      key={item.id}
                      className="rounded-2xl bg-[#F7F9FC] p-4 border border-[#20232B]/10 flex items-start justify-between gap-3"
                    >
                      <div className="space-y-1 text-xs">
                        <p className="font-bold text-sm text-[#20232B]">{item.treatment}</p>
                        <p className="text-[#20232B]/75">
                          {item.fullName} · {item.date} at {item.time}
                        </p>
                        <p className="text-[#20232B]/55 font-mono">{item.id}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeSavedRecord(item.id)}
                        aria-label={`Remove demo appointment ${item.id}`}
                        className="p-2 rounded-lg text-[#20232B]/50 hover:text-red-600 hover:bg-white transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
