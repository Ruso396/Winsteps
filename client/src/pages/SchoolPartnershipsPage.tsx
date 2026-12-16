import React, { useEffect, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Compass,
  Cpu,
  GraduationCap,
  Phone,
  Send,
  Users,
} from 'lucide-react';
import { BRAND } from '../constants/brand';
import { api } from '../services/api';
import type { Programme } from '../types';

const PARTNERSHIP_MODULES = [
  'Career Guidance & Student Counselling Initiatives',
  'Student Skill Development Programmes',
  'AI, Coding & Digital Literacy Workshops',
  'Abacus, Communication & Enrichment Programmes',
  'Faculty Development & Teacher Training',
  'Classroom Management & Teaching Effectiveness',
];

export const SchoolPartnershipsPage: React.FC = () => {
  const [schoolProgrammes, setSchoolProgrammes] = useState<Programme[]>([]);
  const [schoolName, setSchoolName] = useState('');
  const [coordinatorName, setCoordinatorName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [selectedModules, setSelectedModules] = useState<string[]>([
    'Career Guidance & Student Counselling Initiatives',
  ]);
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    api
      .getProgrammes('School & Institutional Partnerships')
      .then((res) => setSchoolProgrammes(res.programmes))
      .catch(() => {
        // fallback gracefully if offline
      });
  }, []);

  const toggleModule = (mod: string) => {
    setSelectedModules((prev) =>
      prev.includes(mod) ? prev.filter((item) => item !== mod) : [...prev, mod]
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSubmitted(null);
    setSubmitting(true);

    try {
      const response = await api.submitEnquiry({
        enquiry_type: 'School',
        name: coordinatorName.trim() || schoolName.trim(),
        phone: phone.trim(),
        email: email.trim() || undefined,
        city: city.trim() || undefined,
        school_name: schoolName.trim(),
        coordinator_name: coordinatorName.trim(),
        interested_programme:
          selectedModules.join(', ') || 'School & Institutional Partnerships',
        preferred_mode: 'Institutional Partnerships',
        message: message.trim() || undefined,
      });

      setSubmitted(response.message);
      setSchoolName('');
      setCoordinatorName('');
      setPhone('');
      setEmail('');
      setCity('');
      setMessage('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to submit proposal.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 pb-16">
      {/* B2B Hero */}
      <section className="bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 py-16 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-4">
            <span className="inline-flex items-center gap-2 rounded-full bg-gold-500 px-3.5 py-1 text-xs font-bold text-navy-950">
              <Building2 className="h-3.5 w-3.5" />
              For Principals, Correspondents & School Administrators
            </span>
            <h1 className="font-display text-3xl font-extrabold sm:text-4xl lg:text-5xl">
              School & Institutional Partnerships
            </h1>
            <p className="text-base leading-relaxed text-sky-100">
              Collaborating to create better learning. Winsteps Academy delivers turnkey campus career drives, student skill enrichment workshops, and faculty development programmes tailored to your school&apos;s academic calendar.
            </p>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        {/* Three Core Institutional Pillars */}
        <div className="grid gap-6 md:grid-cols-3">
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
              <Compass className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-extrabold text-navy-900">
              Campus Career Drives (Classes 8–12)
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Aptitude & personality profiling, stream selection workshops, emerging career seminars, and parent–student counselling orientation on campus.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-gold-100 text-gold-600">
              <Cpu className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-extrabold text-navy-900">
              Student Skill Enrichment Workshops
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Structured AI, Coding & Digital Literacy bootcamps alongside Phonics, Abacus, Vedic Maths, Public Speaking, and Leadership clubs.
            </p>
          </div>

          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-card">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-navy-100 text-navy-900">
              <GraduationCap className="h-6 w-6" />
            </div>
            <h2 className="text-lg font-extrabold text-navy-900">
              Faculty Development & Teacher Training
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">
              Practical educator workshops covering modern pedagogy, classroom management, teaching effectiveness, and technology-enabled instruction.
            </p>
          </div>
        </div>

        {/* Dynamic School Programmes + Institutional Proposal Form */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-navy-900">
                Available Institutional Modules
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Select one or more modules in the proposal form to receive a customised schedule and institutional plan.
              </p>
            </div>

            {schoolProgrammes.length > 0 ? (
              <div className="space-y-4">
                {schoolProgrammes.map((prog) => (
                  <div
                    key={prog.id}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <h3 className="font-bold text-navy-900">{prog.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {prog.summary}
                    </p>
                    <ul className="mt-3 space-y-1">
                      {prog.highlights.map((h) => (
                        <li
                          key={h}
                          className="flex items-start gap-2 text-xs text-slate-700"
                        >
                          <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-gold-500" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-slate-200 bg-white p-5 space-y-2">
                {PARTNERSHIP_MODULES.map((mod) => (
                  <div key={mod} className="flex items-center gap-2 text-sm text-slate-700">
                    <CheckCircle2 className="h-4 w-4 text-gold-500" />
                    <span>{mod}</span>
                  </div>
                ))}
              </div>
            )}

            <div className="rounded-2xl bg-navy-900 p-6 text-white">
              <div className="flex items-center gap-3">
                <Users className="h-6 w-6 text-gold-400" />
                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-sky-200">
                    Institutional Coordinator Desk
                  </p>
                  <p className="text-lg font-extrabold">{BRAND.helpline}</p>
                </div>
              </div>
              <a
                href={BRAND.telHref}
                className="mt-4 inline-flex items-center gap-2 rounded-xl bg-gold-500 px-4 py-2.5 text-xs font-bold text-navy-950 transition hover:bg-gold-400"
              >
                <Phone className="h-4 w-4" />
                Call Institutional Desk
              </a>
            </div>
          </div>

          {/* Institutional Proposal Form */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-card sm:p-8">
              <h2 className="font-display text-2xl font-extrabold text-navy-900">
                Request an Institutional Proposal
              </h2>
              <p className="mt-1 text-sm text-slate-600">
                Share your institution details and required modules. Our partnerships team will connect within 24 hours.
              </p>

              {submitted && (
                <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-sm font-medium text-emerald-800">
                  {submitted}
                </div>
              )}

              {error && (
                <div className="mt-5 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700">
                  {error}
                </div>
              )}

              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="school-name"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      School / Institution Name *
                    </label>
                    <input
                      id="school-name"
                      type="text"
                      required
                      value={schoolName}
                      onChange={(e) => setSchoolName(e.target.value)}
                      placeholder="e.g., Green Valley Matriculation School"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="coordinator-name"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Principal / Coordinator Name *
                    </label>
                    <input
                      id="coordinator-name"
                      type="text"
                      required
                      value={coordinatorName}
                      onChange={(e) => setCoordinatorName(e.target.value)}
                      placeholder="e.g., Dr. Meenakshi Sundaram"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="school-phone"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="school-phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="10-digit mobile number"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="school-city"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      City / District *
                    </label>
                    <input
                      id="school-city"
                      type="text"
                      required
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="e.g., Chennai"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="school-email"
                      className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                    >
                      Official Email
                    </label>
                    <input
                      id="school-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="principal@school.edu"
                      className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
                    />
                  </div>
                </div>

                <div>
                  <span className="mb-2 block text-xs font-bold uppercase tracking-wider text-slate-700">
                    Required Partnership Modules
                  </span>
                  <div className="grid gap-2.5 sm:grid-cols-2">
                    {PARTNERSHIP_MODULES.map((mod) => {
                      const checked = selectedModules.includes(mod);
                      return (
                        <label
                          key={mod}
                          className={`flex cursor-pointer items-start gap-2.5 rounded-xl border p-3 text-xs font-medium transition ${
                            checked
                              ? 'border-sky-500 bg-sky-50 text-navy-900'
                              : 'border-slate-200 bg-slate-50 text-slate-700 hover:bg-slate-100'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={checked}
                            onChange={() => toggleModule(mod)}
                            className="mt-0.5 rounded border-slate-300 text-navy-900 focus:ring-sky-500"
                          />
                          <span>{mod}</span>
                        </label>
                      );
                    })}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="school-notes"
                    className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-slate-700"
                  >
                    Student Strength / Preferred Dates & Notes
                  </label>
                  <textarea
                    id="school-notes"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share target classes (e.g., Classes 8–12), approximate student count, or preferred workshop dates..."
                    className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-2.5 text-sm focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-gold-500 px-6 py-3.5 text-sm font-extrabold text-navy-950 shadow-sm transition hover:bg-gold-400 disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  {submitting ? 'Submitting Proposal...' : 'Submit Institutional Proposal'}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
