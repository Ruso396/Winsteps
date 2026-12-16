function escapeCsvField(value) {
  if (value === null || value === undefined) {
    return '';
  }
  const str = String(value);
  // Prevent CSV formula injection in Excel when exporting user-supplied text
  const safeStr = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  if (/[",\n\r]/.test(safeStr)) {
    return `"${safeStr.replace(/"/g, '""')}"`;
  }
  return safeStr;
}

function buildEnquiriesCsv(rows) {
  const headers = [
    'ID',
    'Enquiry Type',
    'Name',
    'Phone / WhatsApp',
    'Email',
    'City',
    'School Name',
    'Coordinator Name',
    'Interested Programme',
    'Preferred Mode',
    'Message',
    'Status',
    'Submitted At',
  ];

  const lines = [headers.map(escapeCsvField).join(',')];

  for (const row of rows) {
    const line = [
      row.id,
      row.enquiry_type,
      row.name,
      row.phone,
      row.email || '',
      row.city || '',
      row.school_name || '',
      row.coordinator_name || '',
      row.interested_programme || '',
      row.preferred_mode,
      row.message || '',
      row.status,
      row.created_at ? new Date(row.created_at).toISOString() : '',
    ];
    lines.push(line.map(escapeCsvField).join(','));
  }

  // UTF-8 BOM ensures seamless Excel compatibility for special characters
  return `\uFEFF${lines.join('\r\n')}`;
}

module.exports = {
  escapeCsvField,
  buildEnquiriesCsv,
};
