const {
  PROGRAMME_CATEGORIES,
  GALLERY_CATEGORIES,
  ENQUIRY_TYPES,
  DELIVERY_MODES,
  ENQUIRY_STATUSES,
} = require('../db/seedData');

function slugify(value) {
  return String(value || '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 180);
}

function parseHighlights(raw) {
  if (Array.isArray(raw)) {
    return raw.map((item) => String(item).trim()).filter(Boolean);
  }
  if (typeof raw === 'string') {
    const trimmed = raw.trim();
    if (!trimmed) return [];
    if (trimmed.startsWith('[')) {
      try {
        const parsed = JSON.parse(trimmed);
        if (Array.isArray(parsed)) {
          return parsed.map((item) => String(item).trim()).filter(Boolean);
        }
      } catch {
        // Fallback to newline/comma splitting
      }
    }
    return trimmed
      .split(/\r?\n|;/)
      .map((item) => item.trim())
      .filter(Boolean);
  }
  return [];
}

function normalizeProgrammeRow(row) {
  if (!row) return null;
  let highlights = [];
  if (Array.isArray(row.highlights)) {
    highlights = row.highlights;
  } else if (typeof row.highlights === 'string') {
    try {
      const parsed = JSON.parse(row.highlights);
      highlights = Array.isArray(parsed) ? parsed : [];
    } catch {
      highlights = [];
    }
  }
  return {
    ...row,
    highlights,
    is_published: Boolean(row.is_published),
    sort_order: Number(row.sort_order ?? 0),
  };
}

function validateProgrammeInput(body) {
  const errors = [];
  const title = String(body.title || '').trim();
  const category = String(body.category || '').trim();
  const summary = String(body.summary || '').trim();
  const target_group = String(body.target_group || '').trim();
  const delivery_mode = String(body.delivery_mode || '').trim();
  const highlights = parseHighlights(body.highlights);
  const slug = slugify(body.slug || title);

  if (!title) errors.push('Programme title is required.');
  if (!PROGRAMME_CATEGORIES.includes(category)) {
    errors.push('Category must be one of the 5 Winsteps Academy verticals.');
  }
  if (!summary) errors.push('Programme summary is required.');
  if (!target_group) errors.push('Target group is required.');
  if (!delivery_mode) errors.push('Delivery mode is required.');
  if (highlights.length === 0) errors.push('At least one highlight/outcome is required.');
  if (!slug) errors.push('A valid slug or title is required.');

  return {
    errors,
    data: {
      title,
      slug,
      category,
      summary,
      target_group,
      delivery_mode,
      highlights,
      is_published: body.is_published === undefined ? 1 : body.is_published ? 1 : 0,
      sort_order: Number.isFinite(Number(body.sort_order)) ? Number(body.sort_order) : 0,
    },
  };
}

function validateAnnouncementInput(body) {
  const errors = [];
  const title = String(body.title || '').trim();
  const message = String(body.message || '').trim();
  const badge_text = String(body.badge_text || 'Admissions Open').trim();

  if (!title) errors.push('Announcement title is required.');
  if (!message) errors.push('Announcement message is required.');

  return {
    errors,
    data: {
      title,
      message,
      badge_text: badge_text || 'Admissions Open',
      is_active: body.is_active === undefined ? 1 : body.is_active ? 1 : 0,
    },
  };
}

function validateGalleryInput(body, uploadedFileUrl) {
  const errors = [];
  const title = String(body.title || '').trim();
  const category = String(body.category || '').trim();
  const image_url = String(uploadedFileUrl || body.image_url || '').trim();
  const caption = body.caption ? String(body.caption).trim() : null;

  if (!title) errors.push('Photo title is required.');
  if (!GALLERY_CATEGORIES.includes(category)) {
    errors.push('Category must be School Drive, Workshop, Counselling, Seminar, or Student Activity.');
  }
  if (!image_url) errors.push('An uploaded image file or image URL is required.');

  return {
    errors,
    data: { title, category, image_url, caption },
  };
}

function validateEnquiryInput(body) {
  const errors = [];
  const enquiry_type = String(body.enquiry_type || '').trim();
  const name = String(body.name || '').trim();
  const rawPhone = String(body.phone || '').trim();
  const cleanDigits = rawPhone.replace(/\D/g, '');
  const email = body.email ? String(body.email).trim() : null;
  const city = body.city ? String(body.city).trim() : null;
  const school_name = body.school_name ? String(body.school_name).trim() : null;
  const coordinator_name = body.coordinator_name ? String(body.coordinator_name).trim() : null;
  const interested_programme = body.interested_programme
    ? String(body.interested_programme).trim()
    : null;
  const preferred_mode = String(
    body.preferred_mode ||
      (enquiry_type === 'School' ? 'Institutional Partnerships' : 'Offline')
  ).trim();
  const message = body.message ? String(body.message).trim() : null;

  if (!ENQUIRY_TYPES.includes(enquiry_type)) {
    errors.push('Enquiry type must be Parent, Student / Individual Learner, or School.');
  }
  if (!name) errors.push('Name is required.');
  if (cleanDigits.length < 10 || cleanDigits.length > 15) {
    errors.push('Please enter a valid 10–15 digit phone / WhatsApp number.');
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.push('Please enter a valid email address.');
  }
  if (enquiry_type === 'School' && !school_name) {
    errors.push('School / Institution name is required for School enquiries.');
  }
  if (!DELIVERY_MODES.includes(preferred_mode)) {
    errors.push('Preferred mode must be Offline, Live Online, or Institutional Partnerships.');
  }

  return {
    errors,
    data: {
      enquiry_type,
      name,
      phone: rawPhone,
      email,
      city,
      school_name,
      coordinator_name,
      interested_programme,
      preferred_mode,
      message,
    },
  };
}

module.exports = {
  ENQUIRY_STATUSES,
  slugify,
  parseHighlights,
  normalizeProgrammeRow,
  validateProgrammeInput,
  validateAnnouncementInput,
  validateGalleryInput,
  validateEnquiryInput,
};
