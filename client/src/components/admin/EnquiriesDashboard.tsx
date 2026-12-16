import React, { useEffect, useMemo, useState } from 'react';
import { Download, RefreshCw, Search } from 'lucide-react';
import { ENQUIRY_STATUSES, ENQUIRY_TYPES } from '../../constants/brand';
import { api } from '../../services/api';
import type { Enquiry, EnquiryStatus } from '../../types';
import { StatusBadge } from '../common/StatusBadge';
import { Modal } from '../common/Modal';

export const EnquiriesDashboard: React.FC = () => {
  const [enquiries, setEnquiries] = useState<Enquiry[]>([]);
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [typeFilter, setTypeFilter] = useState<string>('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [exporting, setExporting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [selectedEnquiry, setSelectedEnquiry] = useState<Enquiry | null>(null);

  const loadEnquiries = async () => {
    setLoading(true);
    try {
      const res = await api.getAdminEnquiries({
        status: statusFilter,
        enquiry_type: typeFilter,
        search,
      });
      setEnquiries(res.enquiries);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load enquiries.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadEnquiries();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [statusFilter, typeFilter, search]);

  const counts = useMemo(() => {
    return {
      total: enquiries.length,
      newCount: enquiries.filter((e) => e.status === 'New').length,
      contactedCount: enquiries.filter((e) => e.status === 'Contacted').length,
      enrolledCount: enquiries.filter((e) => e.status === 'Enrolled').length,
    };
  }, [enquiries]);

  const handleStatusChange = async (id: number, nextStatus: EnquiryStatus) => {
    try {
      const res = await api.updateEnquiryStatus(id, nextStatus);
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? res.enquiry : item))
      );
      if (selectedEnquiry?.id === id) {
        setSelectedEnquiry(res.enquiry);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to update status.');
    }
  };

  const handleExportCsv = async () => {
    setExporting(true);
    setError(null);
    try {
      await api.downloadEnquiriesCsv({
        status: statusFilter,
        enquiry_type: typeFilter,
        search,
      });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to export CSV.');
    } finally {
      setExporting(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h2 className="text-xl font-extrabold text-navy-900">
            Leads & Enquiries Dashboard
          </h2>
          <p className="text-sm text-slate-600">
            Track parent, student, and institutional enquiries in real time and export filtered leads to CSV/Excel.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={loadEnquiries}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3.5 py-2.5 text-xs font-bold text-navy-900 hover:bg-slate-100"
          >
            <RefreshCw className="h-4 w-4" />
            Refresh
          </button>
          <button
            type="button"
            onClick={handleExportCsv}
            disabled={exporting}
            className="inline-flex items-center gap-2 rounded-xl bg-gold-500 px-4 py-2.5 text-sm font-bold text-navy-950 shadow-sm transition hover:bg-gold-400 disabled:opacity-60"
          >
            <Download className="h-4 w-4" />
            {exporting ? 'Exporting...' : 'Export CSV / Excel'}
          </button>
        </div>
      </div>

      {/* Live Summary Strip */}
      <div className="grid gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4">
          <p className="text-xs font-bold uppercase text-slate-500">Showing Leads</p>
          <p className="mt-1 text-2xl font-extrabold text-navy-900">{counts.total}</p>
        </div>
        <div className="rounded-2xl border border-sky-200 bg-sky-50/70 p-4">
          <p className="text-xs font-bold uppercase text-sky-700">New</p>
          <p className="mt-1 text-2xl font-extrabold text-sky-900">{counts.newCount}</p>
        </div>
        <div className="rounded-2xl border border-gold-200 bg-gold-50/70 p-4">
          <p className="text-xs font-bold uppercase text-gold-600">Contacted</p>
          <p className="mt-1 text-2xl font-extrabold text-navy-900">
            {counts.contactedCount}
          </p>
        </div>
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50/70 p-4">
          <p className="text-xs font-bold uppercase text-emerald-700">Enrolled</p>
          <p className="mt-1 text-2xl font-extrabold text-emerald-900">
            {counts.enrolledCount}
          </p>
        </div>
      </div>

      {/* Filter Toolbar */}
      <div className="grid gap-3 rounded-2xl border border-slate-200 bg-white p-4 sm:grid-cols-3">
        <div className="relative">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search name, phone, school, city..."
            className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-sm focus:border-sky-500 focus:bg-white focus:outline-none"
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          aria-label="Filter by enquiry type"
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-500 focus:bg-white focus:outline-none"
        >
          <option value="All">All Enquiry Types</option>
          {ENQUIRY_TYPES.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value)}
          aria-label="Filter by status"
          className="rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 text-sm focus:border-sky-500 focus:bg-white focus:outline-none"
        >
          <option value="All">All Statuses</option>
          {ENQUIRY_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 text-sm text-red-700">
          {error}
        </div>
      )}

      {loading ? (
        <div className="h-48 animate-pulse rounded-2xl bg-white" />
      ) : enquiries.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-600">
          No enquiries match your current filters.
        </div>
      ) : (
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
                <tr>
                  <th className="px-4 py-3">Date</th>
                  <th className="px-4 py-3">Type</th>
                  <th className="px-4 py-3">Contact</th>
                  <th className="px-4 py-3">Programme / Modules</th>
                  <th className="px-4 py-3">Mode</th>
                  <th className="px-4 py-3">Status</th>
                  <th className="px-4 py-3 text-right">Follow-up</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {enquiries.map((enq) => (
                  <tr key={enq.id} className="hover:bg-slate-50/80">
                    <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-500">
                      {new Date(enq.created_at).toLocaleDateString()}
                    </td>
                    <td className="px-4 py-3 text-xs font-semibold text-navy-800">
                      {enq.enquiry_type}
                    </td>
                    <td className="px-4 py-3">
                      <button
                        type="button"
                        onClick={() => setSelectedEnquiry(enq)}
                        className="text-left font-bold text-navy-900 hover:text-sky-600"
                      >
                        {enq.school_name || enq.name}
                      </button>
                      <p className="text-xs text-slate-600">
                        {enq.phone}
                        {enq.city ? ` • ${enq.city}` : ''}
                      </p>
                    </td>
                    <td className="max-w-xs px-4 py-3 text-xs text-slate-700">
                      <p className="line-clamp-2">
                        {enq.interested_programme || 'General Enquiry'}
                      </p>
                    </td>
                    <td className="whitespace-nowrap px-4 py-3 text-xs text-slate-600">
                      {enq.preferred_mode}
                    </td>
                    <td className="px-4 py-3">
                      <StatusBadge status={enq.status} />
                    </td>
                    <td className="px-4 py-3 text-right">
                      <select
                        value={enq.status}
                        onChange={(e) =>
                          handleStatusChange(enq.id, e.target.value as EnquiryStatus)
                        }
                        aria-label={`Update status for ${enq.name}`}
                        className="rounded-lg border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-navy-900 focus:border-sky-500 focus:outline-none"
                      >
                        {ENQUIRY_STATUSES.map((s) => (
                          <option key={s} value={s}>
                            {s}
                          </option>
                        ))}
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      <Modal
        open={Boolean(selectedEnquiry)}
        onClose={() => setSelectedEnquiry(null)}
        title="Enquiry Details"
        maxWidthClass="max-w-xl"
      >
        {selectedEnquiry && (
          <div className="space-y-4 text-sm">
            <div className="grid gap-3 rounded-2xl bg-slate-50 p-4 sm:grid-cols-2">
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">Type</p>
                <p className="font-semibold text-navy-900">
                  {selectedEnquiry.enquiry_type}
                </p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">Status</p>
                <StatusBadge status={selectedEnquiry.status} />
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">Name</p>
                <p className="font-semibold text-navy-900">{selectedEnquiry.name}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">
                  Phone / WhatsApp
                </p>
                <p className="font-semibold text-navy-900">{selectedEnquiry.phone}</p>
              </div>
              {selectedEnquiry.school_name && (
                <div className="sm:col-span-2">
                  <p className="text-xs font-bold uppercase text-slate-400">
                    School / Institution
                  </p>
                  <p className="font-semibold text-navy-900">
                    {selectedEnquiry.school_name}
                    {selectedEnquiry.coordinator_name
                      ? ` (${selectedEnquiry.coordinator_name})`
                      : ''}
                  </p>
                </div>
              )}
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">Email</p>
                <p className="text-slate-700">{selectedEnquiry.email || '—'}</p>
              </div>
              <div>
                <p className="text-xs font-bold uppercase text-slate-400">City</p>
                <p className="text-slate-700">{selectedEnquiry.city || '—'}</p>
              </div>
            </div>

            <div>
              <p className="text-xs font-bold uppercase text-slate-400">
                Interested Programme / Modules
              </p>
              <p className="mt-1 font-medium text-navy-900">
                {selectedEnquiry.interested_programme || '—'}
              </p>
            </div>

            <div>
              <p className="text-xs font-bold uppercase text-slate-400">Message</p>
              <p className="mt-1 whitespace-pre-line rounded-xl border border-slate-200 bg-slate-50 p-3 text-slate-700">
                {selectedEnquiry.message || 'No additional message provided.'}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
};
