import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, Phone, X, MessageCircle } from 'lucide-react';
import { BRAND } from '../../constants/brand';
import { BrandLogo } from '../common/BrandLogo';

const NAV_ITEMS = [
  { to: '/', label: 'Home' },
  { to: '/programmes', label: 'Programmes' },
  { to: '/school-partnerships', label: 'School Partnerships' },
  { to: '/about-gallery', label: 'About & Gallery' },
  { to: '/contact', label: 'Contact' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-md">
      {/* Top Credibility Strip */}
      <div className="bg-navy-900 text-xs text-slate-200">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
          <span className="font-medium tracking-wide text-sky-200">
            {BRAND.initiative} • {BRAND.tagline}
          </span>
          <div className="flex items-center gap-4">
            <a
              href={BRAND.telHref}
              className="inline-flex items-center gap-1.5 font-semibold text-white transition hover:text-gold-400"
            >
              <Phone className="h-3.5 w-3.5 text-gold-400" />
              Helpline: {BRAND.helpline}
            </a>
            <a
              href={BRAND.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden items-center gap-1 font-semibold text-emerald-300 transition hover:text-emerald-200 sm:inline-flex"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              WhatsApp
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link to="/" aria-label="Winsteps Academy Home" onClick={() => setMobileOpen(false)}>
          <BrandLogo variant="dark" />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `rounded-lg px-3.5 py-2 text-sm font-semibold transition ${
                  isActive
                    ? 'bg-navy-50 text-navy-900'
                    : 'text-slate-600 hover:bg-slate-100 hover:text-navy-900'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/contact"
            className="rounded-xl bg-gold-500 px-5 py-2.5 text-sm font-bold text-navy-950 shadow-sm transition hover:bg-gold-400 focus:outline-none focus:ring-2 focus:ring-gold-400 focus:ring-offset-2"
          >
            Enquire Now
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex items-center justify-center rounded-lg p-2 text-navy-900 hover:bg-slate-100 lg:hidden"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-100 bg-white px-4 pb-5 pt-3 shadow-lg lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `rounded-xl px-4 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? 'bg-navy-900 text-white'
                      : 'text-slate-700 hover:bg-slate-100'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4">
            <Link
              to="/contact"
              onClick={() => setMobileOpen(false)}
              className="rounded-xl bg-gold-500 px-4 py-3 text-center text-sm font-bold text-navy-950"
            >
              Enquire Now
            </Link>
            <a
              href={BRAND.telHref}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-navy-200 px-4 py-2.5 text-sm font-semibold text-navy-900"
            >
              <Phone className="h-4 w-4 text-sky-600" />
              Call {BRAND.helpline}
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
