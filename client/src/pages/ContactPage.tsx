import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import {
  CheckCircle2,
  Clock,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
} from 'lucide-react';
import {
  BRAND,
  DELIVERY_MODES,
  ENQUIRY_TYPES,
  PROGRAMME_CATEGORIES,
} from '../constants/brand';
import { api } from '../services/api';
import type { DeliveryMode, EnquiryType, Programme } from '../types';

export const ContactPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const prefillProgramme = searchParams.get('programme') || '';
  const prefillMode = searchParams.get('mode') || '';

  const [programmes, setProgrammes] = useState<Programme[]>([]);
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(
    prefillMode === 'Institutional Partnerships' ? 'School' : 'Parent'
  );
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [schoolName, setSchoolName] = useState('');
  const [coordinatorName, setCoordinatorName] = useState('');
  const [interestedProgramme, setInterestedProgramme] = useState(prefillProgramme);
  const [preferredMode, setPreferredMode] = useState<DeliveryMode>(
    DELIVERY_MODES.some((d) => d.mode === prefillMode)
      ? (prefillMode as DeliveryMode)
      : 'Offline'
  );
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submittedMsg, setSubmittedMsg] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .getProgrammes()
      .then((res) => setProgrammes(res.programmes))
      .catch(() => {
        // Fallback options remain usable even if offline
      });
  }, []);

  const handleTypeChange = (type: EnquiryType) => {
    setEnquiryType(type);
    if (type === 'School') {
      setPreferredMode('Institutional Partnerships');
    } else if (preferredMode === 'Institutional Partnerships') {
      setPreferredMode('Offline');
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmittedMsg(null);
    setSubmitting(true);

    try {
      const response = await api.submitEnquiry({
        enquiry_type: enquiryType,
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        city: city.trim() || undefined,
        school_name: enquiryType === 'School' ? schoolName.trim() : undefined,
        coordinator_name:
          enquiryType === 'School'
            ? coordinatorName.trim() || name.trim()
            : undefined,
        interested_programme: interestedProgramme || undefined,
        preferred_mode: preferredMode,
        message: message.trim() || undefined,
      });

      setSubmittedMsg(response.message);
      setName('');
      setPhone('');
      setEmail('');
      setCity('');
      setSchoolName('');
      setCoordinatorName('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit enquiry.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 pb-16">
      {/* Header */}
      <section className="bg-navy-900 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-gold-500 px-3.5 py-1 text-xs font-bold text-navy-950">
            {BRAND.initiative}
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
            Contact & Smart Enquiry
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-sky-100 sm:text-base">
            Have questions about Classes 8–12 Career Counselling, Skill Development batches, or School Partnerships? Reach out directly or submit your enquiry below.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Direct Helpline & Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-3xl bg-gradient-to-br from-navy-900 to-navy-800 p-7 text-white shadow-card">
              <p className="text-xs font-bold uppercase tracking-widest text-gold-400">
                Direct Helpline & WhatsApp
              </p>
              <a
                href={BRAND.telHref}
                className="mt-2 block font-display text-3xl font-extrabold text-white transition hover:text-gold-300"
              >
                {BRAND.helpline}
              </a>
              <p className="mt-2 text-sm text-sky-100">
                Speak directly with our Academic & Career Guidance Team for batch timings, fee details, and 1-on-1 counselling appointments.
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row lg:flex-col">
                <a
                  href={BRAND.telHref}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-5 py-3 text-sm font-extrabold text-navy-950 transition hover:bg-gold-400"
                >
                  <Phone className="h-4 w-4" />
                  Call {BRAND.helpline}
                </a>
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 text-sm font-bold text-white transition hover:bg-emerald-500"
                >
                  <MessageCircle className="h-4 w-4" />
                  WhatsApp {BRAND.helpline}
                </a>
              </div>
            </div>

            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm space-y-4">
              <h2 className="font-bold text-navy-900">Why Enquire With Winsteps?</h2>
              <ul className="space-y-3 text-sm text-slate-600">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                  <span>
                    Personalised programme matching for Children, Students (Classes 8–12), Individual Learners, and Schools.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-sky-600" />
                  <span>
                    Flexible Offline classroom batches, Live Online mentoring, and on-campus School Workshops.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-navy-700" />
                  <span>
                    Credible training backed by <strong>RK Infowork Solutions</strong>.
                  </span>
                </li>
              </ul>
            </div>
          </div>

          {/* Smart Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
              <h2 className="font-display text-2xl font-extrabold text-navy-900">
                Submit Your Enquiry
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Choose your profile below so we can connect you with the right mentor.
              </p>

              {submittedMsg && (
                <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
                  {submittedMsg}
                </div>
              )}

              {error && (
                <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                {/* Category Selector */}
                <div>
                  <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-700">
                    I am enquiring as *
                  </span>
                  <div className="grid gap-2.5 sm:grid-cols-3">
                    {ENQUIRY_TYPES.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => handleTypeChange(type)}
                        className={`rounded-xl border px-3 py-2.5 text-xs font-bold transition sm:text-sm ${
                          enquiryType === type
                            ? 'border-navy-900 bg-navy-900 text-white shadow-sm'
                            : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enq-name"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Full Name *
                    </label>
                    <input
                      id="enq-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Enter your name"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-phone"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Phone / WhatsApp Number *
                    </label>
                    <input
                      id="enq-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
                    />
                  </div>
                </div>

                {enquiryType === 'School' && (
                  <div className="grid gap-4 rounded-2xl border border-sky-200 bg-sky-50/50 p-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enq-school"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy-900"
                      >
                        School / Institution Name *
                      </label>
                      <input
                        id="enq-school"
                        type="text"
                        required
                        value={schoolName}
                        onChange={(e) => setSchoolName(e.target.value)}
                        placeholder="Institution name"
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="enq-coord"
                        className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-navy-900"
                      >
                        Coordinator / Role
                      </label>
                      <input
                        id="enq-coord"
                        type="text"
                        value={coordinatorName}
                        onChange={(e) => setCoordinatorName(e.target.value)}
                        placeholder="Principal / Academic Coordinator"
                        className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm focus:border-sky-500 focus:outline-none focus:ring-2 focus:ring-sky-200"
                      />
                    </div>
                  </div>
                )}

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enq-email"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Email Address
                    </label>
                    <input
                      id="enq-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="optional@email.com"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enq-city"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      City / Location
                    </label>
                    <input
                      id="enq-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g., Chennai"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enq-programme"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Interested Programme
                    </label>
                    <select
                      id="enq-programme"
                      value={interestedProgramme}
                      onChange={(e) => setInterestedProgramme(e.target.value)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
                    >
                      <option value="">Select a programme or vertical</option>
                      {programmes.length > 0
                        ? programmes.map((prog) => (
                            <option key={prog.id} value={prog.title}>
                              {prog.title} ({prog.category})
                            </option>
                          ))
                        : PROGRAMME_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="enq-mode"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Preferred Delivery Mode
                    </label>
                    <select
                      id="enq-mode"
                      value={preferredMode}
                      onChange={(e) => setPreferredMode(e.target.value as DeliveryMode)}
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
                    >
                      {DELIVERY_MODES.map((m) => (
                        <option key={m.mode} value={m.mode}>
                          {m.mode}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enq-message"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                  >
                    Message / Learning Goals
                  </label>
                  <textarea
                    id="enq-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share student grade/age, specific skill interests, or preferred batch timings..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-500 px-6 py-3.5 text-sm font-extrabold text-navy-950 shadow-sm transition hover:bg-gold-400 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Submitting Enquiry...' : 'Submit Enquiry'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
