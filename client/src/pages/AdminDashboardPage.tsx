import React, { useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import {
  BookOpen,
  ExternalLink,
  Image as ImageIcon,
  Inbox,
  LogOut,
  Megaphone,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { BrandLogo } from '../components/common/BrandLogo';
import { EnquiriesDashboard } from '../components/admin/EnquiriesDashboard';
import { ProgrammesManager } from '../components/admin/ProgrammesManager';
import { AnnouncementsManager } from '../components/admin/AnnouncementsManager';
import { GalleryManager } from '../components/admin/GalleryManager';

type AdminTab = 'enquiries' | 'programmes' | 'announcements' | 'gallery';

const TABS: {
  id: AdminTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'enquiries', label: 'Leads & Enquiries', icon: Inbox },
  { id: 'programmes', label: 'Programmes Manager', icon: BookOpen },
  { id: 'announcements', label: 'Announcements', icon: Megaphone },
  { id: 'gallery', label: 'Gallery Manager', icon: ImageIcon },
];

export const AdminDashboardPage: React.FC = () => {
  const { user, loading, logout } = useAuth();
  const [activeTab, setActiveTab] = useState<AdminTab>('enquiries');

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50 text-sm font-semibold text-navy-900">
        Verifying administrator session...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top Admin Header */}
      <header className="border-b border-slate-200 bg-navy-900 text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex items-center gap-4">
            <BrandLogo variant="light" />
            <span className="hidden rounded-full border border-sky-400/30 bg-sky-500/20 px-3 py-0.5 text-xs font-bold text-sky-200 sm:inline-block">
              Admin CMS
            </span>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-sky-100 md:inline">
              Signed in as <strong>{user.name}</strong> ({user.email})
            </span>
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 px-3 py-2 text-xs font-semibold text-white transition hover:bg-white/10"
            >
              <ExternalLink className="h-3.5 w-3.5" />
              View Site
            </Link>
            <button
              type="button"
              onClick={logout}
              className="inline-flex items-center gap-1.5 rounded-xl bg-gold-500 px-3.5 py-2 text-xs font-bold text-navy-950 transition hover:bg-gold-400"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <nav className="flex gap-1 overflow-x-auto pb-0" aria-label="Admin CMS sections">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`inline-flex shrink-0 items-center gap-2 rounded-t-xl px-4 py-3 text-xs font-bold transition sm:text-sm ${
                    isActive
                      ? 'bg-slate-100 text-navy-900'
                      : 'text-sky-100 hover:bg-white/10 hover:text-white'
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {tab.label}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      {/* Active Workspace */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {activeTab === 'enquiries' && <EnquiriesDashboard />}
        {activeTab === 'programmes' && <ProgrammesManager />}
        {activeTab === 'announcements' && <AnnouncementsManager />}
        {activeTab === 'gallery' && <GalleryManager />}
      </main>
    </div>
  );
};
