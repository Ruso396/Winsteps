import React, { useEffect, useState } from 'react';
import { Edit3, Megaphone, Plus, Trash2 } from 'lucide-react';
import { api } from '../../services/api';
import type { Announcement } from '../../types';
import { Modal } from '../common/Modal';

export const AnnouncementsManager: React.FC = () => {
  const [announcements, setAnnouncements] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Announcement | null>(null);
  const [title, setTitle] = useState('');
  const [badgeText, setBadgeText] = useState('New Batches Open');
  const [message, setMessage] = useState('');
  const [isActive, setIsActive] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadData = async () => {
    setLoading(true);
    try {
      const res = await api.getAdminAnnouncements();
      setAnnouncements(res.announcements);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load announcements.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setTitle('');
    setBadgeText('Admissions Open');
    setMessage('');
    setIsActive(true);
    setModalOpen(true);
  };

  const openEdit = (ann: Announcement) => {
    setEditing(ann);
    setTitle(ann.title);
    setBadgeText(ann.badge_text);
    setMessage(ann.message);
    setIsActive(ann.is_active);
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    try {
      const payload = {
        title: title.trim(),
        badge_text: badgeText.trim() || 'Admissions Open',
        message: message.trim(),
        is_active: isActive,
      };
      if (editing) {
        const res = await api.updateAnnouncement(editing.id, payload);
        setAnnouncements((prev) =>
          prev.map((a) => (a.id === editing.id ? res.announcement : a))
        );
      } else {
        const res = await api.createAnnouncement(payload);
        setAnnouncements((prev) => [res.announcement, ...prev]);
      }
      setModalOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save announcement.');
    } finally {
      setSaving(false);
    }
  };

  const handleToggle = async (ann: Announcement) => {
    try {
      const res = await api.toggleAnnouncement(ann.id, !ann.is_active);
      setAnnouncements((prev) =>
        prev.map((a) => (a.id === ann.id ? res.announcement : a))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to toggle announcement.');
    }
  };

  const handleDelete = async (ann: Announcement) => {
    if (!window.confirm(`Delete announcement "${ann.title}"?`)) return;
    try {
      await api.deleteAnnouncement(ann.id);
      setAnnouncements((prev) => prev.filter((a) => a.id !== ann.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete announcement.');
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-extrabold text-navy-900">
            Announcements & Upcoming Batches
          </h2>
          <p className="text-sm text-slate-600">
            Publish or pause admission notices and workshop schedules shown on the Home Page banner.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950 shadow-sm transition hover:bg-gold-400"
        >
          <Plus className="h-4 w-4" />
          New Announcement
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="h-36 animate-pulse rounded-2xl bg-white" />
      ) : (
        <div className="grid gap-4">
          {announcements.map((ann) => (
            <div
              key={ann.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:flex-row sm:items-center"
            >
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-gold-100 px-2.5 py-0.5 text-xs font-bold text-gold-600">
                    <Megaphone className="h-3 w-3" />
                    {ann.badge_text}
                  </span>
                  <span
                    className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                      ann.is_active
                        ? 'bg-emerald-50 text-emerald-700'
                        : 'bg-slate-100 text-slate-600'
                    }`}
                  >
                    {ann.is_active ? 'Active on Home Page' : 'Inactive'}
                  </span>
                </div>
                <h3 className="font-bold text-navy-900">{ann.title}</h3>
                <p className="text-sm text-slate-600">{ann.message}</p>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleToggle(ann)}
                  className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                    ann.is_active
                      ? 'border border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200'
                      : 'bg-emerald-600 text-white hover:bg-emerald-500'
                  }`}
                >
                  {ann.is_active ? 'Deactivate' : 'Activate'}
                </button>
                <button
                  type="button"
                  onClick={() => openEdit(ann)}
                  className="rounded-xl border border-slate-200 p-2 text-navy-700 hover:bg-sky-50"
                  title="Edit"
                >
                  <Edit3 className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => handleDelete(ann)}
                  className="rounded-xl border border-slate-200 p-2 text-red-600 hover:bg-red-50"
                  title="Delete"
                >
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Announcement' : 'Create Announcement'}
        maxWidthClass="max-w-xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                Headline *
              </label>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., Summer AI & Spoken English Batch"
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-sky-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                Badge Label
              </label>
              <input
                type="text"
                value={badgeText}
                onChange={(e) => setBadgeText(e.target.value)}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-sky-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
              Banner Message *
            </label>
            <textarea
              rows={3}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-sky-500 focus:outline-none"
            />
          </div>

          <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              checked={isActive}
              onChange={(e) => setIsActive(e.target.checked)}
              className="rounded border-slate-300"
            />
            Display on Home Page immediately
          </label>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={() => setModalOpen(false)}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-navy-900 px-5 py-2 text-sm font-bold text-white hover:bg-navy-800 disabled:opacity-60"
            >
              {saving ? 'Saving...' : 'Save Announcement'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
