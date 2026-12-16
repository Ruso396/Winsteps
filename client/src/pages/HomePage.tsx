import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  CheckCircle2,
  Compass,
  Cpu,
  GraduationCap,
  Laptop,
  MessageCircle,
  Phone,
  Sparkles,
  Users,
} from 'lucide-react';
import {
  BRAND,
  CORE_PILLARS,
  DELIVERY_MODES,
  LEARNER_SEGMENTS,
  PROGRAMME_CATEGORIES,
  VERTICAL_META,
} from '../constants/brand';
import { api } from '../services/api';
import type { Announcement, Programme, ProgrammeCategory } from '../types';
import { AnnouncementBanner } from '../components/common/AnnouncementBanner';

const PILLAR_ICONS = [Compass, BookOpen, Sparkles, Cpu];

const VERTICAL_ICONS: Record<ProgrammeCategory, React.ComponentType<{ className?: string }>> = {
  'Career Guidance & Counselling': Compass,
  'Skill Development & Enrichment Programmes': BookOpen,
  'Emerging & In-Demand Skill Programmes': Cpu,
  'Customised Learning Programmes': Award,
  'School & Institutional Partnerships': Building2,
};

const MODE_ICONS = {
  Offline: Users,
  'Live Online': Laptop,
  'Institutional Partnerships': Building2,
};

export const HomePage: React.FC = () => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [programmes, setProgrammes] = useState<Programme[]>([]);
  const [loading, setLoading] = useState(true);
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    Promise.all([api.getActiveAnnouncements(), api.getProgrammes()])
      .then(([annRes, progRes]) => {
        if (!active) return;
        setAnnouncements(annRes.announcements);
        setProgrammes(progRes.programmes);
        setApiError(null);
      })
      .catch((err) => {
        if (!active) return;
        setApiError(err instanceof Error ? err.message : 'Unable to load live academy data.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, []);

  const verticalCards = useMemo(() => {
    return PROGRAMME_CATEGORIES.map((category) => {
      const items = programmes.filter((p) => p.category === category);
      const uniqueHighlights = Array.from(
        new Set(items.flatMap((p) => p.highlights))
      ).slice(0, 5);
      return {
        category,
        meta: VERTICAL_META[category],
        count: items.length,
        highlights: uniqueHighlights,
        targetGroup: items[0]?.target_group || 'All Learners',
      };
    });
  }, [programmes]);

  return (
    <div>
      <AnnouncementBanner announcements={announcements} />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-navy-950 via-navy-900 to-navy-800 text-white">
        <div className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-sky-500/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-12 h-80 w-80 rounded-full bg-gold-500/15 blur-3xl" />

        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-22">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-sky-400/30 bg-sky-500/10 px-4 py-1.5 text-xs font-semibold text-sky-200">
              <span>{BRAND.initiative}</span>
              <span className="text-gold-400">•</span>
              <span className="text-gold-300">{BRAND.tagline}</span>
            </div>

            <h1 className="font-display text-3xl font-extrabold leading-tight tracking-tight text-white sm:text-5xl lg:text-[3.15rem]">
              {BRAND.heroHeadline}
            </h1>

            <p className="max-w-2xl text-base leading-relaxed text-sky-100 sm:text-lg">
              {BRAND.heroSubtext} Guiding children, school students (Classes 8–12), individual learners, parents, and institutions with structured career clarity and future-ready skills.
            </p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                to="/programmes"
                className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-6 py-3.5 text-sm font-bold text-navy-950 shadow-elevated transition hover:bg-gold-400"
              >
                Explore Programmes
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-sky-300/40 bg-white/10 px-6 py-3.5 text-sm font-bold text-white backdrop-blur transition hover:bg-white/20"
              >
                Enquire Now
              </Link>
              <a
                href={BRAND.telHref}
                className="inline-flex items-center gap-2 text-sm font-semibold text-gold-300 transition hover:text-gold-200"
              >
                <Phone className="h-4 w-4" />
                {BRAND.helpline}
              </a>
            </div>
          </div>

          {/* Right Highlight Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-white/15 bg-white/10 p-6 backdrop-blur-md shadow-elevated">
              <div className="mb-4 flex items-center justify-between border-b border-white/15 pb-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-gold-300">
                    5 Core Training Verticals
                  </p>
                  <p className="text-lg font-bold text-white">
                    Structured Learning Pathways
                  </p>
                </div>
                <GraduationCap className="h-9 w-9 text-sky-300" />
              </div>

              <ul className="space-y-3 text-sm">
                {PROGRAMME_CATEGORIES.map((category, idx) => (
                  <li key={category}>
                    <Link
                      to={`/programmes?category=${encodeURIComponent(category)}`}
                      className="flex items-center justify-between rounded-xl bg-navy-950/50 px-4 py-2.5 text-slate-100 transition hover:bg-sky-500/20"
                    >
                      <span className="flex items-center gap-2.5 font-medium">
                        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-gold-500 text-xs font-bold text-navy-950">
                          {idx + 1}
                        </span>
                        {category}
                      </span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-sky-300" />
                    </Link>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex items-center justify-between rounded-2xl bg-gold-500 px-4 py-3 text-navy-950">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider">
                    Direct Helpline & WhatsApp
                  </p>
                  <p className="text-lg font-extrabold">{BRAND.helpline}</p>
                </div>
                <a
                  href={BRAND.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-xl bg-navy-900 px-3.5 py-2 text-xs font-bold text-white transition hover:bg-navy-800"
                >
                  <MessageCircle className="h-4 w-4 text-emerald-400" />
                  Connect
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Four Core Pillars Strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CORE_PILLARS.map((pillar, index) => {
              const Icon = PILLAR_ICONS[index];
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-4 rounded-2xl border border-slate-100 bg-slate-50/70 p-5 transition hover:border-sky-200 hover:bg-sky-50/40"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-navy-900 text-gold-400">
                    <Icon className="h-5 w-5" />
                  </div>
                  <div>
                    <h2 className="text-base font-bold text-navy-900">{pillar.title}</h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Five Main Programme Cards (Dynamic from MySQL API) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-10 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-block rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-800">
              Our Five Verticals
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-navy-900">
              Comprehensive Programmes for Every Learner
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Explore live programmes across career counselling, foundational enrichment, emerging tech skills, personalised modules, and institutional partnerships.
            </p>
          </div>
          <Link
            to="/programmes"
            className="inline-flex items-center gap-2 self-start rounded-xl border border-navy-200 bg-white px-4 py-2.5 text-sm font-bold text-navy-900 shadow-sm transition hover:border-navy-400"
          >
            View All Programmes
            <ArrowRight className="h-4 w-4 text-sky-600" />
          </Link>
        </div>

        {apiError && (
          <div className="mb-6 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
            Could not fetch live database programmes ({apiError}). Ensure the backend server and MySQL are running.
          </div>
        )}

        {loading ? (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5].map((n) => (
              <div
                key={n}
                className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white p-6"
              />
            ))}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {verticalCards.map((card) => {
              const Icon = VERTICAL_ICONS[card.category];
              return (
                <article
                  key={card.category}
                  className={`flex flex-col justify-between rounded-2xl border border-slate-200 border-t-4 ${card.meta.borderTop} bg-white p-6 shadow-card transition hover:-translate-y-0.5 hover:shadow-elevated`}
                >
                  <div>
                    <div className="mb-4 flex items-start justify-between gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy-50 text-navy-900">
                        <Icon className="h-5 w-5" />
                      </div>
                      <span
                        className={`rounded-full border px-2.5 py-0.5 text-xs font-semibold ${card.meta.accentBadge}`}
                      >
                        {card.count} {card.count === 1 ? 'Module' : 'Modules'}
                      </span>
                    </div>

                    <h3 className="text-lg font-extrabold text-navy-900">
                      {card.category}
                    </h3>
                    <p className="mt-1 text-xs font-semibold text-sky-700">
                      {card.meta.subtitle}
                    </p>

                    <ul className="mt-4 space-y-2">
                      {card.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-sm text-slate-600"
                        >
                          <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="text-xs font-medium text-slate-500">
                      {card.targetGroup}
                    </span>
                    <Link
                      to={`/programmes?category=${encodeURIComponent(card.category)}`}
                      className="inline-flex items-center gap-1 text-sm font-bold text-navy-900 transition hover:text-sky-600"
                    >
                      Explore <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}

            {/* 6th Card: Direct B2B / Custom Consultation CTA to balance the 3-column grid */}
            <article className="flex flex-col justify-between rounded-2xl bg-gradient-to-br from-navy-900 to-navy-800 p-6 text-white shadow-card">
              <div>
                <span className="inline-block rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-navy-950">
                  Personalised Guidance
                </span>
                <h3 className="mt-4 text-xl font-extrabold text-white">
                  Not Sure Which Programme Fits Best?
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-sky-100">
                  Speak directly with our academic & career mentors for a tailored recommendation for your child, yourself, or your school institution.
                </p>
              </div>
              <div className="mt-6 flex flex-col gap-2.5">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-gold-500 px-4 py-3 text-sm font-bold text-navy-950 transition hover:bg-gold-400"
                >
                  Request Free Counselling Call
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/school-partnerships"
                  className="inline-flex items-center justify-center rounded-xl border border-white/20 px-4 py-2.5 text-xs font-semibold text-sky-100 transition hover:bg-white/10"
                >
                  Explore School Partnerships
                </Link>
              </div>
            </article>
          </div>
        )}
      </section>

      {/* Delivery Modes & Learner Segments */}
      <section className="border-y border-slate-200 bg-white py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-navy-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-navy-800">
                Our Programme Delivery
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-navy-900">
                Flexible Modes Built Around Every Learner
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Choose the learning format that fits your schedule, location, or institutional academic calendar.
              </p>

              <div className="mt-6 space-y-4">
                {DELIVERY_MODES.map((item) => {
                  const Icon = MODE_ICONS[item.mode];
                  return (
                    <div
                      key={item.mode}
                      className="flex items-start gap-4 rounded-2xl border border-slate-200 bg-slate-50/70 p-4"
                    >
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-sky-100 text-sky-700">
                        <Icon className="h-6 w-6" />
                      </div>
                      <div>
                        <h3 className="font-bold text-navy-900">{item.title}</h3>
                        <p className="mt-1 text-sm text-slate-600">{item.description}</p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="inline-block rounded-full bg-gold-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-gold-600">
                Who We Serve
              </span>
              <h2 className="mt-2 font-display text-3xl font-extrabold text-navy-900">
                Designed for Every Stage of Growth
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                From early reading and mental maths to Class 8–12 career clarity and institutional faculty training.
              </p>

              <div className="mt-6 grid gap-3 sm:grid-cols-2">
                {LEARNER_SEGMENTS.map((seg) => (
                  <div
                    key={seg.label}
                    className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                  >
                    <p className="font-bold text-navy-900">{seg.label}</p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {seg.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Direct Call & WhatsApp Action Strip */}
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-6 rounded-3xl bg-gradient-to-r from-navy-900 via-navy-800 to-sky-900 p-8 text-white shadow-elevated lg:flex-row lg:items-center lg:p-10">
          <div className="space-y-2">
            <p className="text-xs font-bold uppercase tracking-widest text-gold-400">
              {BRAND.initiative} • {BRAND.tagline}
            </p>
            <h2 className="font-display text-2xl font-extrabold sm:text-3xl">
              {BRAND.footerSlogan}
            </h2>
            <p className="text-sm text-sky-100">
              Call or WhatsApp our Direct Helpline for admissions, career counselling bookings, or school partnership proposals.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={BRAND.telHref}
              className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-5 py-3.5 text-sm font-extrabold text-navy-950 transition hover:bg-gold-400"
            >
              <Phone className="h-4 w-4" />
              Call {BRAND.helpline}
            </a>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-emerald-500"
            >
              <MessageCircle className="h-4 w-4" />
              WhatsApp Now
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
