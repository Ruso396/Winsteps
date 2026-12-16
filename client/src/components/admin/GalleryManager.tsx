import React, { useEffect, useState } from 'react';
import { Edit3, ImagePlus, Trash2, Upload } from 'lucide-react';
import { GALLERY_CATEGORIES } from '../../constants/brand';
import { api, resolveMediaUrl } from '../../services/api';
import type { GalleryCategory, GalleryItem } from '../../types';
import { Modal } from '../common/Modal';

export const GalleryManager: React.FC = () => {
  const [items, setItems] = useState<GalleryItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [editing, setEditing] = useState<GalleryItem | null>(null);

  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<GalleryCategory>('Workshop');
  const [caption, setCaption] = useState('');
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [filePreviewUrl, setFilePreviewUrl] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState('');
  const [saving, setSaving] = useState(false);

  const loadGallery = async () => {
    setLoading(true);
    try {
      const res = await api.getGallery('All');
      setItems(res.items);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load gallery.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadGallery();
  }, []);

  useEffect(() => {
    if (!imageFile) {
      setFilePreviewUrl(null);
      return;
    }
    const objectUrl = URL.createObjectURL(imageFile);
    setFilePreviewUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);

  const openCreateModal = () => {
    setEditing(null);
    setTitle('');
    setCategory('Workshop');
    setCaption('');
    setImageFile(null);
    setImageUrl('');
    setError(null);
    setModalOpen(true);
  };

  const openEditModal = (item: GalleryItem) => {
    setEditing(item);
    setTitle(item.title);
    setCategory(item.category);
    setCaption(item.caption || '');
    setImageFile(null);
    setImageUrl(item.image_url);
    setError(null);
    setModalOpen(true);
  };

  const closeModal = () => {
    setModalOpen(false);
    setEditing(null);
    setImageFile(null);
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!imageFile && !imageUrl.trim()) {
      setError('Please select an image file to upload or provide an image URL.');
      return;
    }

    setSaving(true);
    try {
      if (editing) {
        let res: { item: GalleryItem };
        if (imageFile) {
          const formData = new FormData();
          formData.append('title', title.trim());
          formData.append('category', category);
          formData.append('caption', caption.trim());
          formData.append('image', imageFile);
          res = await api.updateGalleryItem(editing.id, formData);
        } else {
          res = await api.updateGalleryItem(editing.id, {
            title: title.trim(),
            category,
            caption: caption.trim(),
            image_url: imageUrl.trim() || editing.image_url,
          });
        }
        setItems((prev) =>
          prev.map((item) => (item.id === editing.id ? res.item : item))
        );
      } else {
        const formData = new FormData();
        formData.append('title', title.trim());
        formData.append('category', category);
        formData.append('caption', caption.trim());
        if (imageFile) {
          formData.append('image', imageFile);
        } else {
          formData.append('image_url', imageUrl.trim());
        }
        const res = await api.createGalleryItem(formData);
        setItems((prev) => [res.item, ...prev]);
      }

      closeModal();
      setTitle('');
      setCaption('');
      setImageUrl('');
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : editing
            ? 'Failed to update gallery item.'
            : 'Failed to upload gallery item.'
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item: GalleryItem) => {
    if (!window.confirm(`Remove "${item.title}" from gallery?`)) return;
    try {
      await api.deleteGalleryItem(item.id);
      setItems((prev) => prev.filter((g) => g.id !== item.id));
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to delete gallery item.');
    }
  };

  const previewSrc = filePreviewUrl || (imageUrl.trim() ? resolveMediaUrl(imageUrl.trim()) : '');

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-extrabold text-navy-900">Gallery Manager</h2>
          <p className="text-sm text-slate-600">
            Upload, edit, caption, and categorize photos from school drives, workshops, counselling, and events.
          </p>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950 shadow-sm transition hover:bg-gold-400"
        >
          <ImagePlus className="h-4 w-4" />
          Upload Photo
        </button>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {[1, 2, 3].map((n) => (
            <div key={n} className="h-60 animate-pulse rounded-2xl bg-white" />
          ))}
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <div
              key={item.id}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="aspect-[16/10] w-full bg-slate-100">
                <img
                  src={resolveMediaUrl(item.image_url)}
                  alt={item.title}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-4">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="inline-block rounded-full bg-sky-50 px-2.5 py-0.5 text-[11px] font-bold text-sky-700">
                      {item.category}
                    </span>
                    <h3 className="mt-1.5 font-bold text-navy-900">{item.title}</h3>
                  </div>
                  <div className="flex shrink-0 items-center gap-1.5">
                    <button
                      type="button"
                      onClick={() => openEditModal(item)}
                      className="rounded-lg border border-slate-200 p-1.5 text-navy-700 hover:bg-sky-50"
                      title="Edit photo"
                      aria-label={`Edit ${item.title}`}
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDelete(item)}
                      className="rounded-lg border border-slate-200 p-1.5 text-red-600 hover:bg-red-50"
                      title="Delete photo"
                      aria-label={`Delete ${item.title}`}
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                {item.caption && (
                  <p className="mt-1.5 text-xs text-slate-600">{item.caption}</p>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={modalOpen}
        onClose={closeModal}
        title={editing ? 'Edit Activity Photo' : 'Add Activity Photo'}
        maxWidthClass="max-w-xl"
      >
        <form onSubmit={handleSave} className="space-y-4">
          {previewSrc && (
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <img
                src={previewSrc}
                alt={title || 'Gallery preview'}
                className="aspect-[16/9] w-full object-cover"
              />
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
              Photo Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g., Robotics & STEM School Workshop"
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
              Event Category *
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as GalleryCategory)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-sky-500 focus:outline-none"
            >
              {GALLERY_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
              {editing
                ? 'Replace Image File (optional — JPG, PNG, WebP, SVG, max 25 MB)'
                : 'Upload Image File (JPG, PNG, WebP, SVG — max 25 MB)'}
            </label>
            <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-slate-50 px-4 py-5 text-sm font-medium text-slate-600 transition hover:border-sky-400 hover:bg-sky-50/40">
              <Upload className="h-4 w-4 text-sky-600" />
              <span>
                {imageFile
                  ? imageFile.name
                  : editing
                    ? 'Choose a new image file to replace current photo'
                    : 'Choose an image file from device'}
              </span>
              <input
                type="file"
                accept="image/*"
                onChange={(e) => setImageFile(e.target.files?.[0] || null)}
                className="hidden"
              />
            </label>
            {imageFile && (
              <button
                type="button"
                onClick={() => setImageFile(null)}
                className="mt-1.5 text-xs font-semibold text-sky-700 hover:underline"
              >
                Clear selected file
              </button>
            )}
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
              {editing ? 'Image URL (keep existing or update)' : 'Or Direct Image URL'}
            </label>
            <input
              type="text"
              value={imageUrl}
              onChange={(e) => setImageUrl(e.target.value)}
              placeholder="https://... or /uploads/..."
              disabled={Boolean(imageFile)}
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-sky-500 focus:outline-none disabled:bg-slate-100"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold uppercase text-slate-700">
              Caption
            </label>
            <textarea
              rows={2}
              value={caption}
              onChange={(e) => setCaption(e.target.value)}
              placeholder="Brief event description..."
              className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:border-sky-500 focus:outline-none"
            />
          </div>

          <div className="flex justify-end gap-3 pt-2">
            <button
              type="button"
              onClick={closeModal}
              className="rounded-xl border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-700"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="rounded-xl bg-navy-900 px-5 py-2 text-sm font-bold text-white hover:bg-navy-800 disabled:opacity-60"
            >
              {saving
                ? 'Saving...'
                : editing
                  ? 'Update Photo'
                  : 'Save Photo'}
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};
