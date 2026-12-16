import type {
  Announcement,
  Enquiry,
  EnquiryStatus,
  GalleryCategory,
  GalleryItem,
  Programme,
  ProgrammeCategory,
  User,
} from '../types';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const TOKEN_KEY = 'winsteps_admin_token';

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string | null): void {
  if (token) {
    localStorage.setItem(TOKEN_KEY, token);
  } else {
    localStorage.removeItem(TOKEN_KEY);
  }
}

export function resolveMediaUrl(url: string): string {
  if (!url) return '';
  if (url.startsWith('http://') || url.startsWith('https://') || url.startsWith('data:')) {
    return url;
  }
  return `${API_BASE}${url.startsWith('/') ? url : `/${url}`}`;
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const token = getStoredToken();
  const headers = new Headers(options.headers || {});

  if (!(options.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }
  if (token && !headers.has('Authorization')) {
    headers.set('Authorization', `Bearer ${token}`);
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    let message = `Request failed (${response.status})`;
    try {
      const payload = await response.json();
      if (payload?.error) message = payload.error;
    } catch {
      // keep default error message
    }
    throw new Error(message);
  }

  return response.json() as Promise<T>;
}

export const api = {
  // Auth
  login: (email: string, password: string) =>
    request<{ token: string; user: User }>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
  getCurrentUser: () => request<{ user: User }>('/api/auth/me'),

  // Programmes
  getProgrammes: (category?: string, search?: string) => {
    const params = new URLSearchParams();
    if (category && category !== 'All') params.set('category', category);
    if (search?.trim()) params.set('search', search.trim());
    const qs = params.toString();
    return request<{ programmes: Programme[]; categories: ProgrammeCategory[] }>(
      `/api/programmes${qs ? `?${qs}` : ''}`
    );
  },
  getAdminProgrammes: () =>
    request<{ programmes: Programme[]; categories: ProgrammeCategory[] }>(
      '/api/programmes/admin'
    ),
  createProgramme: (payload: Partial<Programme>) =>
    request<{ programme: Programme }>('/api/programmes', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateProgramme: (id: number, payload: Partial<Programme>) =>
    request<{ programme: Programme }>(`/api/programmes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  toggleProgrammePublish: (id: number, is_published: boolean) =>
    request<{ programme: Programme }>(`/api/programmes/${id}/publish`, {
      method: 'PATCH',
      body: JSON.stringify({ is_published }),
    }),
  deleteProgramme: (id: number) =>
    request<{ message: string }>(`/api/programmes/${id}`, {
      method: 'DELETE',
    }),

  // Announcements
  getActiveAnnouncements: () =>
    request<{ announcements: Announcement[] }>('/api/announcements'),
  getAdminAnnouncements: () =>
    request<{ announcements: Announcement[] }>('/api/announcements/admin'),
  createAnnouncement: (payload: {
    title: string;
    message: string;
    badge_text: string;
    is_active: boolean;
  }) =>
    request<{ announcement: Announcement }>('/api/announcements', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  updateAnnouncement: (
    id: number,
    payload: {
      title: string;
      message: string;
      badge_text: string;
      is_active: boolean;
    }
  ) =>
    request<{ announcement: Announcement }>(`/api/announcements/${id}`, {
      method: 'PUT',
      body: JSON.stringify(payload),
    }),
  toggleAnnouncement: (id: number, is_active: boolean) =>
    request<{ announcement: Announcement }>(`/api/announcements/${id}/toggle`, {
      method: 'PATCH',
      body: JSON.stringify({ is_active }),
    }),
  deleteAnnouncement: (id: number) =>
    request<{ message: string }>(`/api/announcements/${id}`, {
      method: 'DELETE',
    }),

  // Gallery
  getGallery: (category?: GalleryCategory | 'All') => {
    const qs =
      category && category !== 'All'
        ? `?category=${encodeURIComponent(category)}`
        : '';
    return request<{ items: GalleryItem[]; categories: GalleryCategory[] }>(
      `/api/gallery${qs}`
    );
  },
  createGalleryItem: (formData: FormData) =>
    request<{ item: GalleryItem }>('/api/gallery', {
      method: 'POST',
      body: formData,
    }),
  updateGalleryItem: (
    id: number,
    payload:
      | FormData
      | {
          title: string;
          category: GalleryCategory;
          caption?: string;
          image_url?: string;
        }
  ) =>
    request<{ item: GalleryItem }>(`/api/gallery/${id}`, {
      method: 'PUT',
      body: payload instanceof FormData ? payload : JSON.stringify(payload),
    }),
  deleteGalleryItem: (id: number) =>
    request<{ message: string }>(`/api/gallery/${id}`, {
      method: 'DELETE',
    }),

  // Enquiries
  submitEnquiry: (payload: {
    enquiry_type: Enquiry['enquiry_type'];
    name: string;
    phone: string;
    email?: string;
    city?: string;
    school_name?: string;
    coordinator_name?: string;
    interested_programme?: string;
    preferred_mode: Enquiry['preferred_mode'];
    message?: string;
  }) =>
    request<{ message: string; enquiry: Enquiry }>('/api/enquiries', {
      method: 'POST',
      body: JSON.stringify(payload),
    }),
  getAdminEnquiries: (filters?: {
    status?: string;
    enquiry_type?: string;
    search?: string;
  }) => {
    const params = new URLSearchParams();
    if (filters?.status && filters.status !== 'All') params.set('status', filters.status);
    if (filters?.enquiry_type && filters.enquiry_type !== 'All') {
      params.set('enquiry_type', filters.enquiry_type);
    }
    if (filters?.search?.trim()) params.set('search', filters.search.trim());
    const qs = params.toString();
    return request<{ enquiries: Enquiry[] }>(`/api/enquiries${qs ? `?${qs}` : ''}`);
  },
  updateEnquiryStatus: (id: number, status: EnquiryStatus) =>
    request<{ enquiry: Enquiry }>(`/api/enquiries/${id}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status }),
    }),
  downloadEnquiriesCsv: async (filters?: {
    status?: string;
    enquiry_type?: string;
    search?: string;
  }) => {
    const params = new URLSearchParams();
    if (filters?.status && filters.status !== 'All') params.set('status', filters.status);
    if (filters?.enquiry_type && filters.enquiry_type !== 'All') {
      params.set('enquiry_type', filters.enquiry_type);
    }
    if (filters?.search?.trim()) params.set('search', filters.search.trim());
    const qs = params.toString();
    const token = getStoredToken();

    const response = await fetch(
      `${API_BASE}/api/enquiries/export${qs ? `?${qs}` : ''}`,
      {
        headers: token ? { Authorization: `Bearer ${token}` } : {},
      }
    );

    if (!response.ok) {
      throw new Error('Failed to export enquiries CSV.');
    }

    const blob = await response.blob();
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `winsteps-enquiries-${new Date().toISOString().slice(0, 10)}.csv`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.URL.revokeObjectURL(url);
  },
};
