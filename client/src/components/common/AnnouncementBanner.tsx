import React from 'react';
import { Link } from 'react-router-dom';
import { Megaphone, ArrowRight } from 'lucide-react';
import type { Announcement } from '../../types';

interface AnnouncementBannerProps {
  announcements: Announcement[];
}

export const AnnouncementBanner: React.FC<AnnouncementBannerProps> = ({
  announcements,
}) => {
  if (announcements.length === 0) return null;
  const active = announcements[0];

  return (
    <div className="border-b border-gold-200 bg-gradient-to-r from-navy-900 via-navy-800 to-navy-900 text-white">
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-3 px-4 py-3 sm:flex-row sm:items-center sm:px-6 lg:px-8">
        <div className="flex items-start gap-3 sm:items-center">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-gold-500 px-3 py-1 text-xs font-bold text-navy-950">
            <Megaphone className="h-3.5 w-3.5" />
            {active.badge_text}
          </span>
          <div className="text-sm">
            <span className="font-semibold text-white">{active.title}: </span>
            <span className="text-sky-100">{active.message}</span>
          </div>
        </div>
        <Link
          to="/contact"
          className="inline-flex shrink-0 items-center gap-1 text-xs font-bold text-gold-400 transition hover:text-gold-200"
        >
          Enquire Now <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>
    </div>
  );
};
