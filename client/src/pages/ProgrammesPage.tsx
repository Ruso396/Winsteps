import React, { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import {
  ArrowRight,
  CheckCircle2,
  Laptop,
  Search,
  Users,
} from 'lucide-react';
import {
  PROGRAMME_CATEGORIES,
  VERTICAL_META,
} from '../constants/brand';
import { api } from '../services/api';
import type { Programme } from '../types';

export const ProgrammesPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category');
  const validInitial =
    initialCategory && PROGRAMME_CATEGORIES.includes(initialCategory as Programme['category'])
      ? initialCategory
      : 'All';

  const [selectedCategory, setSelectedCategory] = useState<string>(validInitial);
  const [search, setSearch] = useState('');
  const [programmes, setProgrammes] = useState<Programme[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const paramCat = searchParams.get('category');
    if (
      paramCat &&
      PROGRAMME_CATEGORIES.includes(paramCat as Programme['category']) &&
      paramCat !== selectedCategory
    ) {
      setSelectedCategory(paramCat);
    }
  }, [searchParams, selectedCategory]);

  useEffect(() => {
    let active = true;
    setLoading(true);
    api
      .getProgrammes(selectedCategory, search)
      .then((res) => {
        if (!active) return;
        setProgrammes(res.programmes);
        setError(null);
      })
      .catch((err) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : 'Failed to load programmes.');
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [selectedCategory, search]);

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);
    if (category === 'All') {
      setSearchParams({});
    } else {
      setSearchParams({ category });
    }
  };

  return (
    <div className="bg-slate-50 pb-16">
      {/* Page Header */}
      <section className="bg-navy-900 py-14 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-sky-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-sky-200">
            5 Core Programme Verticals
          </span>
          <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">
            Winsteps Academy Programmes
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-sky-100 sm:text-base">
            Filter across our five verticals without page reloads — from Classes 8–12 Career Guidance and foundational skills to Practical AI, Robotics, Customised Learning, and School Partnerships.
          </p>
        </div>
      </section>

      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Interactive Filter Bar */}
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Programme categories">
              <button
                type="button"
                role="tab"
                aria-selected={selectedCategory === 'All'}
                onClick={() => handleCategoryChange('All')}
                className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  selectedCategory === 'All'
                    ? 'bg-navy-900 text-white shadow-sm'
                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                }`}
              >
                All Programmes
              </button>
              {PROGRAMME_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === category}
                  onClick={() => handleCategoryChange(category)}
                  className={`rounded-xl px-4 py-2 text-xs font-bold transition sm:text-sm ${
                    selectedCategory === category
                      ? 'bg-navy-900 text-white shadow-sm'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                  }`}
                >
                  {VERTICAL_META[category].shortTitle}
                </button>
              ))}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search skill, class, topic..."
                aria-label="Search programmes"
                className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm text-slate-900 placeholder-slate-400 focus:border-sky-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-200"
              />
            </div>
          </div>

          {selectedCategory !== 'All' && (
            <div className="mt-4 border-t border-slate-100 pt-3 text-sm">
              <span className="font-bold text-navy-900">{selectedCategory}: </span>
              <span className="text-slate-600">
                {
                  VERTICAL_META[selectedCategory as Programme['category']]
                    ?.subtitle
                }
              </span>
            </div>
          )}
        </div>

        {/* Error / Loading / Grid */}
        {error && (
          <div className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {error}
          </div>
        )}

        {loading ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="h-80 animate-pulse rounded-2xl border border-slate-200 bg-white"
              />
            ))}
          </div>
        ) : programmes.length === 0 ? (
          <div className="mt-10 rounded-2xl border border-slate-200 bg-white p-12 text-center">
            <p className="text-lg font-bold text-navy-900">No matching programmes found</p>
            <p className="mt-1 text-sm text-slate-600">
              Try clearing your search filter or switching to &ldquo;All Programmes&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                handleCategoryChange('All');
              }}
              className="mt-4 rounded-xl bg-navy-900 px-5 py-2.5 text-sm font-bold text-white"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {programmes.map((prog) => {
              const meta = VERTICAL_META[prog.category];
              const defaultMode = prog.delivery_mode.includes('Institutional')
                ? 'Institutional Partnerships'
                : 'Offline';

              return (
                <article
                  key={prog.id}
                  className={`flex flex-col justify-between rounded-2xl border border-slate-200 border-t-4 ${meta.borderTop} bg-white p-6 shadow-card transition hover:shadow-elevated`}
                >
                  <div>
                    <span
                      className={`inline-block rounded-full border px-2.5 py-0.5 text-[11px] font-bold ${meta.accentBadge}`}
                    >
                      {prog.category}
                    </span>

                    <h2 className="mt-3 text-xl font-extrabold text-navy-900">
                      {prog.title}
                    </h2>

                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {prog.summary}
                    </p>

                    <div className="mt-4 grid grid-cols-1 gap-2 rounded-xl bg-slate-50 p-3 text-xs">
                      <div className="flex items-center gap-2 text-slate-700">
                        <Users className="h-4 w-4 shrink-0 text-sky-600" />
                        <span>
                          <strong>Target Group:</strong> {prog.target_group}
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-slate-700">
                        <Laptop className="h-4 w-4 shrink-0 text-navy-700" />
                        <span>
                          <strong>Delivery Mode:</strong> {prog.delivery_mode}
                        </span>
                      </div>
                    </div>

                    <div className="mt-4">
                      <p className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500">
                        Key Learning Outcomes
                      </p>
                      <ul className="space-y-1.5">
                        {prog.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2 text-sm text-slate-700"
                          >
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-gold-500" />
                            <span>{h}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <Link
                      to={`/contact?programme=${encodeURIComponent(prog.title)}&mode=${encodeURIComponent(defaultMode)}`}
                      className="flex w-full items-center justify-center gap-2 rounded-xl bg-gold-500 px-4 py-3 text-sm font-bold text-navy-950 transition hover:bg-gold-400"
                    >
                      Enquire Now
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
