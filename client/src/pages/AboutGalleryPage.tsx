import React, { useEffect, useState } from 'react';
import {
  Award,
  BookOpen,
  Compass,
  Image as ImageIcon,
  Lightbulb,
  Sparkles,
  Target,
} from 'lucide-react';
import { BRAND, GALLERY_CATEGORIES } from '../constants/brand';
import { api, resolveMediaUrl } from '../services/api';
import type { GalleryCategory, GalleryItem } from '../types';
import { Modal } from '../components/common/Modal';

const METHODOLOGY_STEPS = [
  {
    step: '01',
    title: 'Assess & Discover',
    description:
      'Identify each learner’s natural strengths, aptitude, curiosity areas, and communication readiness.',
    icon: Compass,
  },
  {
    step: '02',
    title: 'Structured Curriculum',
    description:
      'Age-appropriate, goal-oriented modules combining conceptual clarity with real-world practice.',
    icon: BookOpen,
  },
  {
    step: '03',
    title: 'Hands-On Mentoring',
    description:
      'Interactive small-group or 1-on-1 mentoring across Offline, Live Online, and Campus workshops.',
    icon: Lightbulb,
  },
  {
    step: '04',
    title: 'Future-Ready Outcomes',
    description:
      'Measurable confidence, sharper academic focus, practical tech fluency, and clear career direction.',
    icon: Award,
  },
];

export const AboutGalleryPage: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<GalleryCategory | 'All'>('All');
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [activeItem, setActiveItem] = useState<GalleryItem | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .getGallery(selectedCategory)
      .then((res) => {
        if (!active) return;
        setItems(res.items);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Unable to load gallery items.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedCategory]);

  return (
    <div className="bg-slate-50 pb-16">
      {/* Header */}
      <section className="bg-navy-900 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-gold-500 px-3.5 py-1 text-xs font-bold text-navy-950">
            {BRAND.initiative}
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
            About Winsteps Academy & Activities Gallery
          </h1>
          <p className="mt-2 max-w-2xl text-base text-sky-100">
            &ldquo;{BRAND.tagline}&rdquo; — Empowering students, parents, individual learners, and partner schools with structured guidance and practical skill mastery.
          </p>
        </div>
      </section>

      {/* Academy Profile & RK Infowork Solutions Background */}
      <section className="mx-auto max-w-7xl px-4 pt-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="rounded-3xl border border-slate-200 bg-white p-7 shadow-card lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-sky-50 px-3 py-1 text-xs font-bold text-sky-800">
              <Target className="h-3.5 w-3.5" />
              Our Purpose & Heritage
            </div>
            <h2 className="mt-3 font-display text-2xl font-extrabold text-navy-900">
              {BRAND.heroHeadline}
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              <strong>Winsteps Academy</strong>, an educational initiative of{' '}
              <strong>RK Infowork Solutions</strong>, was founded with a clear mission: to bridge the gap between traditional classroom academics and the real-world skills, career clarity, and confidence every modern learner needs.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-slate-600">
              Whether guiding Classes 8–12 students and parents through crucial stream and college decisions, nurturing foundational fluency in children through Phonics and Abacus, or equipping schools with AI, Robotics, and teacher effectiveness programmes — we build future-ready generations together.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-navy-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-navy-700">
                  Our Mission
                </p>
                <p className="mt-1 text-sm font-medium text-navy-900">
                  Deliver accessible, structured, and mentor-led guidance & skill development across every stage of learning.
                </p>
              </div>
              <div className="rounded-2xl bg-gold-50 p-4">
                <p className="text-xs font-bold uppercase tracking-wider text-gold-600">
                  Our Guiding Motto
                </p>
                <p className="mt-1 text-sm font-bold text-navy-900">
                  {BRAND.tagline}
                </p>
                <p className="mt-0.5 text-xs text-slate-600">{BRAND.footerSlogan}</p>
              </div>
            </div>
          </div>

          <div className="rounded-3xl bg-gradient-to-br from-navy-900 to-navy-800 p-7 text-white shadow-card lg:col-span-5">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3 py-1 text-xs font-bold text-gold-300">
              <Sparkles className="h-3.5 w-3.5" />
              Teaching Methodology
            </div>
            <h2 className="mt-3 font-display text-2xl font-extrabold">
              How Winsteps Trains Learners
            </h2>
            <div className="mt-5 space-y-4">
              {METHODOLOGY_STEPS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.step}
                    className="flex items-start gap-3.5 rounded-2xl bg-white/10 p-3.5"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gold-500 text-navy-950">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">
                        {item.step}. {item.title}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-sky-100">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Dynamic Activities Gallery */}
      <section className="mx-auto max-w-7xl px-4 pt-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-100 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-800">
              <ImageIcon className="h-3.5 w-3.5" />
              Activities & Impact
            </span>
            <h2 className="mt-2 font-display text-3xl font-extrabold text-navy-900">
              Workshops, School Drives & Counselling Gallery
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {(['All', ...GALLERY_CATEGORIES] as const).map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                  selectedCategory === cat
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'bg-white text-slate-700 border border-slate-200 hover:bg-slate-100'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {error && (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-72 animate-pulse rounded-2xl border border-slate-200 bg-white"
              />
            ))}
          </div>
        ) : items.length === 0 ? (
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <p className="font-bold text-navy-900">No gallery photos in this category yet.</p>
            <p className="mt-1 text-sm text-slate-600">
              Switch categories or upload new event photos from the Admin Gallery Manager.
            </p>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveItem(item)}
                className="group overflow-hidden rounded-2xl border border-slate-200 bg-white text-left shadow-card transition hover:-translate-y-0.5 hover:shadow-elevated"
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-slate-100">
                  <img
                    src={resolveMediaUrl(item.image_url)}
                    alt={item.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <span className="inline-block rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-bold text-sky-700">
                    {item.category}
                  </span>
                  <h3 className="mt-2 font-bold text-navy-900">{item.title}</h3>
                  {item.caption && (
                    <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-600">
                      {item.caption}
                    </p>
                  )}
                </div>
              </button>
            ))}
          </div>
        )}
      </section>

      {/* Lightbox Modal */}
      <Modal
        open={Boolean(activeItem)}
        onClose={() => setActiveItem(null)}
        title={activeItem?.title || 'Activity Photo'}
        maxWidthClass="max-w-3xl"
      >
        {activeItem && (
          <div className="space-y-4">
            <div className="overflow-hidden rounded-2xl bg-slate-100">
              <img
                src={resolveMediaUrl(activeItem.image_url)}
                alt={activeItem.title}
                className="max-h-[65vh] w-full object-contain"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-sky-100 px-3 py-1 text-xs font-bold text-sky-800">
                {activeItem.category}
              </span>
              <span className="text-xs text-slate-500">
                {new Date(activeItem.created_at).toLocaleDateString()}
              </span>
            </div>
            {activeItem.caption && (
              <p className="text-sm leading-relaxed text-slate-700">
                {activeItem.caption}
              </p>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};
