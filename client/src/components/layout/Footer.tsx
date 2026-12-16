import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, MessageCircle, ShieldCheck } from 'lucide-react';
import { BRAND, PROGRAMME_CATEGORIES } from '../../constants/brand';
import { BrandLogo } from '../common/BrandLogo';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-navy-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Summary */}
          <div className="space-y-4">
            <BrandLogo variant="light" showInitiative />
            <p className="text-sm leading-relaxed text-slate-300">
              {BRAND.heroSubtext}
            </p>
            <p className="text-sm font-semibold italic text-gold-400">
              {BRAND.footerSlogan}
            </p>
          </div>

          {/* Quick Navigation */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Explore Pages
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="transition hover:text-sky-300">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/programmes" className="transition hover:text-sky-300">
                  Programmes
                </Link>
              </li>
              <li>
                <Link to="/school-partnerships" className="transition hover:text-sky-300">
                  School & Institutional Partnerships
                </Link>
              </li>
              <li>
                <Link to="/about-gallery" className="transition hover:text-sky-300">
                  About Us & Activities Gallery
                </Link>
              </li>
              <li>
                <Link to="/contact" className="transition hover:text-sky-300">
                  Contact & Smart Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* 5 Core Verticals */}
          <div>
            <h3 className="mb-4 text-sm font-bold uppercase tracking-wider text-white">
              Programme Verticals
            </h3>
            <ul className="space-y-2.5 text-sm">
              {PROGRAMME_CATEGORIES.map((category) => (
                <li key={category}>
                  <Link
                    to={`/programmes?category=${encodeURIComponent(category)}`}
                    className="transition hover:text-sky-300"
                  >
                    {category}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Helpline */}
          <div className="space-y-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-white">
              Direct Helpline & WhatsApp
            </h3>
            <div className="rounded-2xl border border-navy-700 bg-navy-900/90 p-4 space-y-3">
              <a
                href={BRAND.telHref}
                className="flex items-center gap-3 text-lg font-bold text-gold-400 transition hover:text-gold-300"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gold-500 text-navy-950">
                  <Phone className="h-5 w-5" />
                </span>
                {BRAND.helpline}
              </a>
              <a
                href={BRAND.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-bold text-white transition hover:bg-emerald-500"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp
              </a>
              <p className="text-xs text-slate-400">
                Delivery Modes: Offline • Live Online • Institutional Partnerships
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-navy-800 pt-6 text-xs text-slate-400 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {BRAND.name} • {BRAND.initiative}. All rights reserved.
          </p>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 text-slate-400 transition hover:text-sky-300"
          >
            <ShieldCheck className="h-3.5 w-3.5" />
            Admin CMS
          </Link>
        </div>
      </div>
    </footer>
  );
};
