import React, { useEffect, useState } from 'react';
import {
  Edit3,
  Eye,
  EyeOff,
  Plus,
  Trash2,
} from 'lucide-react';
import { PROGRAMME_CATEGORIES } from '../../constants/brand';
import { api } from '../../services/api';
import type { Programme, ProgrammeCategory } from '../../types';
import { Modal } from '../common/Modal';

interface FormState {
  title: string;
  category: ProgrammeCategory;
  summary: string;
  target_group: string;
  delivery_mode: string;
  highlightsText: string;
  sort_order: number;
  is_published: boolean;
}

const EMPTY_FORM: FormState = {
  title: '',
  category: 'Career Guidance & Counselling',
  summary: '',
  target_group: 'Students (Classes 8–12)',
  delivery_mode: 'Offline / Live Online',
  highlightsText: '',
  sort_order: 1,
  is_published: true,
};

export const ProgrammesManager: React.FC = () => {
  const [programmes, setProgrammes] = useState<Programme[]>([]);
  const [filterCat, setFilterCat] = useState<string>('All');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<Programme | null>(null);
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  const loadProgrammes = async () => {
    setLoading(true);
    try {
      const res = await api.getAdminProgrammes();
      setProgrammes(res.programmes);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load programmes.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProgrammes();
  }, []);

  const openCreate = () => {
    setEditing(null);
    setForm({ ...EMPTY_FORM, sort_order: programmes.length + 1 });
    setModalOpen(true);
  };

  const openEdit = (prog: Programme) => {
    setEditing(prog);
    setForm({
      title: prog.title,
      category: prog.category,
      summary: prog.summary,
      target_group: prog.target_group,
      delivery_mode: prog.delivery_mode,
      highlightsText: prog.highlights.join('\n'),
      sort_order: prog.sort_order,
      is_published: prog.is_published,
    });
    setModalOpen(true);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setError(null);

    const highlights = form.highlightsText
      .split(/\r?\n/)
      .map((line) => line.trim())
      .filter(Boolean);

    const payload = {
      title: form.title.trim(),
      category: form.category,
      summary: form.summary.trim(),
      target_group: form.target_group.trim(),
      delivery_mode: form.delivery_mode.trim(),
      highlights,
      sort_order: Number(form.sort_order) || 0,
      is_published: form.is_published,
    };

    try {
      if (editing) {
        const res = await api.updateProgramme(editing.id, payload);
        setProgrammes((prev) =>
          prev.map((p) => (p.id === editing.id ? res.programme : p))
        );
      } else {
        const res = await api.createProgramme(payload);
        setProgrammes((prev) => [...prev, res.programme]);
      }
      setModalOpen(false);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to save programme.');
    } finally {
      setSaving(false);
    }
  };

  const handleTogglePublish = async (prog: Programme) => {
    try {
      const res = await api.toggleProgrammePublish(prog.id, !prog.is_published);
      setProgrammes((prev) =>
        prev.map((p) => (p.id === prog.id ? res.programme : p))
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status.');
    }
  };

  const handleDelete = async (prog: Programme) => {
    if (!window.confirm(`Delete "${prog.title}"? This cannot be undone.`)) return;
    try {
      await api.deleteProgramme(prog.id);
      setProgrammes((prev) => prev.filter((p) => p.id !== prog.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete programme.');
    }
  };

  const visible =
    filterCat === 'All'
      ? programmes
      : programmes.filter((p) => p.category === filterCat);

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-extrabold text-navy-900">Programmes Manager</h2>
          <p className="text-sm text-slate-600">
            Add courses, update learning highlights, or toggle public visibility across the 5 verticals.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreate}
          className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950 shadow-sm transition hover:bg-gold-400"
        >
          <Plus className="h-4 w-4" />
          Add Programme
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {['All', ...PROGRAMME_CATEGORIES].map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilterCat(cat)}
            className={`rounded-lg px-3 py-1.5 text-xs font-bold transition ${
              filterCat === cat
                ? 'bg-navy-900 text-white'
                : 'border border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="h-48 animate-pulse rounded-2xl bg-white" />
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-4 py-3">Order</th>
                  <th className="px-4 py-3">Programme</th>
                  <th className="px-4 py-3">Vertical</th>
                  <th className="px-4 py-3">Target & Mode</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {visible.map((prog) => (
                  <tr key={prog.id} className="hover:bg-slate-50/80">
                    <td className="px-4 py-3 font-semibold text-slate-500">
                      #{prog.sort_order}
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-bold text-navy-900">{prog.title}</p>
                      <p className="text-xs text-slate-500">
                        {prog.highlights.length} highlights
                      </p>
                    </td>
                    <td className="px-4 py-3 text-xs font-semibold text-sky-700">
                      {prog.category}
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-600">
                      <p>{prog.target_group}</p>
                      <p className="text-slate-400">{prog.delivery_mode}</p>
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-bold ${
                          prog.is_published
                            ? 'bg-emerald-50 text-emerald-700'
                            : 'bg-slate-100 text-slate-600'
                        }`}
                      >
                        {prog.is_published ? 'Published' : 'Hidden'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleTogglePublish(prog)}
                          title={prog.is_published ? 'Hide from public' : 'Publish'}
                          className="rounded-lg border border-slate-200 p-1.5 text-slate-600 transition hover:bg-slate-100"
                        >
                          {prog.is_published ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                        <button
                          type="button"
                          onClick={() => openEdit(prog)}
                          title="Edit programme"
                          className="rounded-lg border border-slate-200 p-1.5 text-navy-700 transition hover:bg-sky-50"
                        >
                          <Edit3 className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => handleDelete(prog)}
                          title="Delete programme"
                          className="rounded-lg border border-slate-200 p-1.5 text-red-600 transition hover:bg-red-50"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={() => setModalOpen(false)}
        title={editing ? 'Edit Programme' : 'Add New Programme'}
      >
        <form onSubmit={handleSave} className="space-y-4">
          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
              Programme Title *
            </label>
            <input
              type="text"
              required
              value={form.title}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                Vertical Category *
              </label>
              <select
                value={form.category}
                onChange={(e) =>
                  setForm({ ...form, category: e.target.value as ProgrammeCategory })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-sky-500 focus:outline-none"
              >
                {PROGRAMME_CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                Sort Order
              </label>
              <input
                type="number"
                value={form.sort_order}
                onChange={(e) =>
                  setForm({ ...form, sort_order: Number(e.target.value) })
                }
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-sky-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                Target Group *
              </label>
              <input
                type="text"
                required
                value={form.target_group}
                onChange={(e) => setForm({ ...form, target_group: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-sky-500 focus:outline-none"
              />
            </div>
            <div>
              <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
                Delivery Mode *
              </label>
              <input
                type="text"
                required
                value={form.delivery_mode}
                onChange={(e) => setForm({ ...form, delivery_mode: e.target.value })}
                className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-sky-500 focus:outline-none"
              />
            </div>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
              Summary *
            </label>
            <textarea
              rows={3}
              required
              value={form.summary}
              onChange={(e) => setForm({ ...form, summary: e.target.value })}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
              Key Highlights (one per line) *
            </label>
            <textarea
              rows={4}
              required
              value={form.highlightsText}
              onChange={(e) => setForm({ ...form, highlightsText: e.target.value })}
              placeholder={'Career Interest & Aptitude Assessment\nPersonalised Career Roadmaps'}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-sky-500 focus:outline-none"
            />
          </div>

          <label className="flex items-center gap-2 text-sm font-medium text-slate-700">
            <input
              type="checkbox"
              checked={form.is_published}
              onChange={(e) => setForm({ ...form, is_published: e.target.checked })}
              className="rounded border-slate-300"
            />
            Publish immediately on public website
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
              {saving ? 'Saving...' : editing ? 'Update Programme' : 'Create Programme'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
