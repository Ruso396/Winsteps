import React from 'react';
import type { EnquiryStatus } from '../../types';

const STATUS_STYLES: Record<EnquiryStatus, string> = {
  New: 'bg-sky-50 text-sky-700 border-sky-200',
  Contacted: 'bg-gold-50 text-gold-600 border-gold-200',
  Enrolled: 'bg-emerald-50 text-emerald-700 border-emerald-200',
};

export const StatusBadge: React.FC<{ status: EnquiryStatus }> = ({ status }) => (
  <span
    className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
      STATUS_STYLES[status] || 'bg-slate-100 text-slate-700 border-slate-200'
    }`}
  >
    {status}
  </span>
);
