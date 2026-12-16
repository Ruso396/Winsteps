const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const bcrypt = require('bcryptjs');
const { createApp } = require('../src/app');
const {
  programmesSeed,
  announcementsSeed,
  gallerySeed,
  enquiriesSeed,
} = require('../src/db/seedData');
const { buildEnquiriesCsv } = require('../src/utils/csv');
const { validateEnquiryInput, validateProgrammeInput } = require('../src/utils/validators');

function createMockDbPool() {
  const adminPasswordHash = bcrypt.hashSync('Winsteps@2026', 6);
  const state = {
    users: [
      {
        id: 1,
        name: 'Winsteps Administrator',
        email: 'admin@winstepsacademy.in',
        password_hash: adminPasswordHash,
        role: 'admin',
      },
    ],
    programmes: programmesSeed.map((p, idx) => ({
      id: idx + 1,
      ...p,
      highlights: JSON.stringify(p.highlights),
      created_at: new Date().toISOString(),
    })),
    announcements: announcementsSeed.map((a, idx) => ({
      id: idx + 1,
      ...a,
      updated_at: new Date().toISOString(),
    })),
    gallery_items: gallerySeed.map((g, idx) => ({
      id: idx + 1,
      ...g,
      created_at: new Date().toISOString(),
    })),
    enquiries: enquiriesSeed.map((e, idx) => ({
      id: idx + 1,
      ...e,
      created_at: new Date().toISOString(),
    })),
  };

  return {
    state,
    async query(sql, params = []) {
      const normalized = sql.replace(/\s+/g, ' ').trim();

      if (normalized === 'SELECT 1 AS ok') {
        return [[{ ok: 1 }]];
      }

      if (normalized.startsWith('SELECT id, name, email, password_hash, role FROM users')) {
        const email = params[0];
        return [state.users.filter((u) => u.email.toLowerCase() === email)];
      }

      if (normalized.includes('FROM programmes WHERE')) {
        let rows = state.programmes.filter((p) => p.is_published === 1);
        if (normalized.includes('category = ?')) {
          rows = rows.filter((p) => p.category === params[0]);
        }
        return [rows];
      }

      if (normalized.includes('FROM programmes ORDER BY')) {
        return [state.programmes];
      }

      if (normalized.startsWith('INSERT INTO programmes')) {
        const nextId = state.programmes.length + 1;
        const row = {
          id: nextId,
          title: params[0],
          slug: params[1],
          category: params[2],
          summary: params[3],
          target_group: params[4],
          delivery_mode: params[5],
          highlights: params[6],
          is_published: params[7],
          sort_order: params[8],
          created_at: new Date().toISOString(),
        };
        state.programmes.push(row);
        return [{ insertId: nextId }];
      }

      if (normalized === 'SELECT * FROM programmes WHERE id = ?') {
        return [state.programmes.filter((p) => p.id === params[0])];
      }

      if (normalized.includes('FROM announcements WHERE is_active = 1')) {
        return [state.announcements.filter((a) => a.is_active === 1)];
      }

      if (normalized === 'SELECT id, image_url FROM gallery_items WHERE id = ?' || normalized === 'SELECT * FROM gallery_items WHERE id = ?') {
        return [state.gallery_items.filter((g) => g.id === params[0])];
      }

      if (normalized.startsWith('UPDATE gallery_items SET')) {
        const [title, category, image_url, caption, id] = params;
        const target = state.gallery_items.find((g) => g.id === id);
        if (!target) return [{ affectedRows: 0 }];
        target.title = title;
        target.category = category;
        target.image_url = image_url;
        target.caption = caption;
        return [{ affectedRows: 1 }];
      }

      if (normalized.includes('FROM gallery_items')) {
        let rows = state.gallery_items;
        if (normalized.includes('category = ?')) {
          rows = rows.filter((g) => g.category === params[0]);
        }
        return [rows];
      }

      if (normalized.startsWith('INSERT INTO enquiries')) {
        const nextId = state.enquiries.length + 1;
        const row = {
          id: nextId,
          enquiry_type: params[0],
          name: params[1],
          phone: params[2],
          email: params[3],
          city: params[4],
          school_name: params[5],
          coordinator_name: params[6],
          interested_programme: params[7],
          preferred_mode: params[8],
          message: params[9],
          status: 'New',
          created_at: new Date().toISOString(),
        };
        state.enquiries.unshift(row);
        return [{ insertId: nextId }];
      }

      if (normalized === 'SELECT * FROM enquiries WHERE id = ?') {
        return [state.enquiries.filter((e) => e.id === params[0])];
      }

      if (normalized.includes('FROM enquiries')) {
        return [state.enquiries];
      }

      if (normalized.startsWith('UPDATE enquiries SET status = ?')) {
        const [status, id] = params;
        const target = state.enquiries.find((e) => e.id === id);
        if (!target) return [{ affectedRows: 0 }];
        target.status = status;
        return [{ affectedRows: 1 }];
      }

      return [[]];
    },
  };
}

async function withServer(dbPool, fn) {
  const app = createApp(dbPool);
  const server = await new Promise((resolve) => {
    const s = app.listen(0, () => resolve(s));
  });
  const { port } = server.address();
  const baseUrl = `http://127.0.0.1:${port}`;
  try {
    await fn(baseUrl);
  } finally {
    await new Promise((resolve) => server.close(resolve));
  }
}

describe('Winsteps Academy API & Validators', () => {
  it('validates enquiry rules for School vs Parent/Student', () => {
    const missingSchool = validateEnquiryInput({
      enquiry_type: 'School',
      name: 'Principal',
      phone: '9952107335',
    });
    assert.ok(missingSchool.errors.some((e) => e.includes('School / Institution name')));

    const validParent = validateEnquiryInput({
      enquiry_type: 'Parent',
      name: 'Ramesh',
      phone: '9952107335',
      preferred_mode: 'Live Online',
    });
    assert.equal(validParent.errors.length, 0);
  });

  it('validates programme vertical categories and generates slug', () => {
    const result = validateProgrammeInput({
      title: 'AI & Practical Tools Bootcamp',
      category: 'Emerging & In-Demand Skill Programmes',
      summary: 'Hands-on AI training.',
      target_group: 'Students (Classes 8–12)',
      delivery_mode: 'Offline / Live Online',
      highlights: ['Artificial Intelligence & Practical AI Tools'],
    });
    assert.equal(result.errors.length, 0);
    assert.equal(result.data.slug, 'ai-practical-tools-bootcamp');
  });

  it('builds formula-safe CSV with BOM for Excel export', () => {
    const csv = buildEnquiriesCsv([
      {
        id: 1,
        enquiry_type: 'Parent',
        name: '=HYPERLINK("bad")',
        phone: '9952107335',
        email: 'parent@example.com',
        city: 'Chennai',
        school_name: null,
        coordinator_name: null,
        interested_programme: 'Career Guidance',
        preferred_mode: 'Offline',
        message: 'Line 1\nLine 2',
        status: 'New',
        created_at: '2026-12-16T05:00:00.000Z',
      },
    ]);
    assert.ok(csv.startsWith('\uFEFFID,Enquiry Type'));
    assert.ok(csv.includes("'=HYPERLINK"));
    assert.ok(csv.includes('"Line 1\nLine 2"'));
  });

  it('serves seeded programmes across all 5 verticals and filters by category', async () => {
    const dbPool = createMockDbPool();
    await withServer(dbPool, async (baseUrl) => {
      const resAll = await fetch(`${baseUrl}/api/programmes`);
      assert.equal(resAll.status, 200);
      const bodyAll = await resAll.json();
      assert.equal(bodyAll.programmes.length, 15);
      assert.equal(bodyAll.categories.length, 5);

      const resFiltered = await fetch(
        `${baseUrl}/api/programmes?category=${encodeURIComponent('Career Guidance & Counselling')}`
      );
      const bodyFiltered = await resFiltered.json();
      assert.equal(bodyFiltered.programmes.length, 3);
    });
  });

  it('protects admin routes and allows login + enquiry status update + CSV export', async () => {
    const dbPool = createMockDbPool();
    await withServer(dbPool, async (baseUrl) => {
      const unauth = await fetch(`${baseUrl}/api/enquiries`);
      assert.equal(unauth.status, 401);

      // Submit public enquiry
      const submitRes = await fetch(`${baseUrl}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          enquiry_type: 'School',
          name: 'Dr. Kavitha',
          phone: '9952107335',
          city: 'Trichy',
          school_name: 'National Public Academy',
          coordinator_name: 'Dr. Kavitha',
          interested_programme: 'Career Guidance & Student Counselling Initiatives',
          preferred_mode: 'Institutional Partnerships',
          message: 'Interested in Class 8-12 career drive.',
        }),
      });
      assert.equal(submitRes.status, 201);
      const created = await submitRes.json();
      assert.equal(created.enquiry.status, 'New');

      // Login as admin
      const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'admin@winstepsacademy.in',
          password: 'Winsteps@2026',
        }),
      });
      assert.equal(loginRes.status, 200);
      const { token } = await loginRes.json();
      assert.ok(token);

      // Update status
      const patchRes = await fetch(
        `${baseUrl}/api/enquiries/${created.enquiry.id}/status`,
        {
          method: 'PATCH',
          headers: {
            'Content-Type': 'application/json',
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status: 'Contacted' }),
        }
      );
      assert.equal(patchRes.status, 200);
      const patched = await patchRes.json();
      assert.equal(patched.enquiry.status, 'Contacted');

      // Export CSV
      const csvRes = await fetch(`${baseUrl}/api/enquiries/export`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      assert.equal(csvRes.status, 200);
      assert.ok(csvRes.headers.get('content-type').includes('text/csv'));
      const csvText = await csvRes.text();
      assert.ok(csvText.includes('National Public Academy'));
    });
  });

  it('requires auth and updates gallery item via PUT /api/gallery/:id', async () => {
    const dbPool = createMockDbPool();
    await withServer(dbPool, async (baseUrl) => {
      const unauthPut = await fetch(`${baseUrl}/api/gallery/1`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: 'Unauthorized Edit',
          category: 'Workshop',
        }),
      });
      assert.equal(unauthPut.status, 401);

      const loginRes = await fetch(`${baseUrl}/api/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email: 'admin@winstepsacademy.in',
          password: 'Winsteps@2026',
        }),
      });
      const { token } = await loginRes.json();

      // Update title, category, caption while preserving existing image_url
      const editRes = await fetch(`${baseUrl}/api/gallery/1`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: 'Updated Career Drive Title',
          category: 'Seminar',
          caption: 'Updated caption for seminar highlight.',
        }),
      });
      assert.equal(editRes.status, 200);
      const edited = await editRes.json();
      assert.equal(edited.item.title, 'Updated Career Drive Title');
      assert.equal(edited.item.category, 'Seminar');
      assert.equal(edited.item.image_url, '/uploads/seed/school-drive.svg');

      // Update image_url explicitly and confirm public GET /api/gallery reflects it
      const editUrlRes = await fetch(`${baseUrl}/api/gallery/1`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: 'Updated Career Drive Title',
          category: 'Seminar',
          caption: 'Updated caption for seminar highlight.',
          image_url: '/uploads/seed/faculty-seminar.svg',
        }),
      });
      assert.equal(editUrlRes.status, 200);

      const publicRes = await fetch(`${baseUrl}/api/gallery?category=Seminar`);
      const publicBody = await publicRes.json();
      assert.ok(
        publicBody.items.some(
          (i) =>
            i.id === 1 &&
            i.title === 'Updated Career Drive Title' &&
            i.image_url === '/uploads/seed/faculty-seminar.svg'
        )
      );

      // Multipart FormData update with a newly uploaded PNG image
      const formData = new FormData();
      formData.append('title', 'Multipart Updated Photo');
      formData.append('category', 'Workshop');
      formData.append('caption', 'Uploaded via FormData');
      formData.append(
        'image',
        new Blob([new Uint8Array([137, 80, 78, 71, 13, 10, 26, 10])], {
          type: 'image/png',
        }),
        'test-gallery-edit.png'
      );

      const multipartRes = await fetch(`${baseUrl}/api/gallery/1`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
        body: formData,
      });
      assert.equal(multipartRes.status, 200);
      const multipartBody = await multipartRes.json();
      assert.equal(multipartBody.item.title, 'Multipart Updated Photo');
      assert.ok(multipartBody.item.image_url.startsWith('/uploads/'));

      // Clean up the temporary uploaded file created by the test
      const fs = require('node:fs');
      const path = require('node:path');
      const smallUploadedFile = path.resolve(
        __dirname,
        '../uploads',
        path.basename(multipartBody.item.image_url)
      );
      if (fs.existsSync(smallUploadedFile)) {
        fs.unlinkSync(smallUploadedFile);
      }

      // Large image (~8 MB) upload via PUT /api/gallery/:id returns HTTP 200
      const largeBytes = new Uint8Array(8 * 1024 * 1024);
      largeBytes.set([137, 80, 78, 71, 13, 10, 26, 10]);
      const largeForm = new FormData();
      largeForm.append('title', 'Large High-Res Gallery Photo');
      largeForm.append('category', 'School Drive');
      largeForm.append('caption', 'High resolution event photo');
      largeForm.append(
        'image',
        new Blob([largeBytes], { type: 'image/png' }),
        'large-event-photo.png'
      );

      const largeRes = await fetch(`${baseUrl}/api/gallery/1`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
        body: largeForm,
      });
      assert.equal(largeRes.status, 200);
      const largeBody = await largeRes.json();
      assert.equal(largeBody.item.title, 'Large High-Res Gallery Photo');
      assert.ok(largeBody.item.image_url.startsWith('/uploads/'));

      const largeUploadedFile = path.resolve(
        __dirname,
        '../uploads',
        path.basename(largeBody.item.image_url)
      );
      if (fs.existsSync(largeUploadedFile)) {
        fs.unlinkSync(largeUploadedFile);
      }

      // Invalid upload type returns clean 400 JSON without crashing or aborting
      const badForm = new FormData();
      badForm.append('title', 'Bad File');
      badForm.append('category', 'Workshop');
      badForm.append(
        'image',
        new Blob(['not an image'], { type: 'text/plain' }),
        'notes.txt'
      );
      const badRes = await fetch(`${baseUrl}/api/gallery/1`, {
        method: 'PUT',
        headers: { Authorization: `Bearer ${token}` },
        body: badForm,
      });
      assert.equal(badRes.status, 400);

      // Missing gallery item returns 404
      const missingRes = await fetch(`${baseUrl}/api/gallery/9999`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: 'Missing Item',
          category: 'Workshop',
          image_url: '/uploads/seed/ai-workshop.svg',
        }),
      });
      assert.equal(missingRes.status, 404);
    });
  });
});
