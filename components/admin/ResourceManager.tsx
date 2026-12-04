'use client';

import { Edit3, Plus, Search, Trash2, UploadCloud, X } from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import type { AdminModuleConfig, FieldConfig } from '@/lib/admin-modules';

type RecordItem = Record<string, unknown> & { id: string };

export function ResourceManager({ moduleConfig }: { moduleConfig: AdminModuleConfig }) {
  const [items, setItems] = useState<RecordItem[]>([]);
  const [source, setSource] = useState<'mongodb' | 'static-fallback'>('static-fallback');
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState('');
  const [modalOpen, setModalOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [formState, setFormState] = useState<Record<string, unknown>>({});
  const [message, setMessage] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);

  const fetchItems = useCallback(async () => {
    try {
      const res = await fetch(`/api/admin/${moduleConfig.resource}`);
      const data = await res.json();
      if (Array.isArray(data.items)) {
        setItems(data.items);
        setSource(data.source ?? 'static-fallback');
      }
    } finally {
      setLoading(false);
    }
  }, [moduleConfig.resource]);

  useEffect(() => {
    let active = true;
    fetch(`/api/admin/${moduleConfig.resource}`)
      .then((res) => res.json())
      .then((data) => {
        if (!active) return;
        if (Array.isArray(data.items)) {
          setItems(data.items);
          setSource(data.source ?? 'static-fallback');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [moduleConfig.resource]);

  const openCreate = () => {
    setEditingId(null);
    const initial: Record<string, unknown> = {};
    for (const field of moduleConfig.fields) {
      initial[field.key] = field.type === 'checkbox' ? true : field.options?.[0] ?? '';
    }
    setFormState(initial);
    setModalOpen(true);
  };

  const openEdit = (item: RecordItem) => {
    setEditingId(item.id);
    setFormState({ ...item });
    setModalOpen(true);
  };

  const handleUpload = async (field: FieldConfig, file: File) => {
    setUploadingKey(field.key);
    setMessage(null);
    try {
      const body = new FormData();
      body.append('file', file);
      body.append('folder', `amar-chougachha/${moduleConfig.slug}`);
      body.append('resourceType', field.type === 'video' ? 'video' : 'auto');
      const res = await fetch('/api/admin/upload', { method: 'POST', body });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Upload failed');
      setFormState((prev) => ({ ...prev, [field.key]: data.url }));
      setMessage({ type: 'ok', text: 'মিডিয়া সফলভাবে Cloudinary-তে আপলোড হয়েছে।' });
    } catch (error) {
      setMessage({
        type: 'err',
        text: error instanceof Error ? error.message : 'আপলোড ব্যর্থ হয়েছে।',
      });
    } finally {
      setUploadingKey(null);
    }
  };

  const handleSave = async (event: FormEvent) => {
    event.preventDefault();
    setMessage(null);

    try {
      const endpoint = editingId
        ? `/api/admin/${moduleConfig.resource}/${encodeURIComponent(editingId)}`
        : `/api/admin/${moduleConfig.resource}`;
      const method = editingId ? 'PATCH' : 'POST';

      const res = await fetch(endpoint, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formState),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Save failed');

      setModalOpen(false);
      setMessage({ type: 'ok', text: editingId ? 'তথ্য হালনাগাদ হয়েছে।' : 'নতুন তথ্য যুক্ত হয়েছে।' });
      await fetchItems();
    } catch (error) {
      setMessage({
        type: 'err',
        text: error instanceof Error ? error.message : 'সংরক্ষণ করা যায়নি।',
      });
    }
  };

  const handleDelete = async (id: string) => {
    setMessage(null);
    try {
      const res = await fetch(`/api/admin/${moduleConfig.resource}/${encodeURIComponent(id)}`, {
        method: 'DELETE',
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Delete failed');
      setMessage({ type: 'ok', text: 'তথ্য মুছে ফেলা হয়েছে।' });
      await fetchItems();
    } catch (error) {
      setMessage({
        type: 'err',
        text: error instanceof Error ? error.message : 'মুছে ফেলা যায়নি।',
      });
    }
  };

  const filtered = items.filter((item) => {
    if (!query.trim()) return true;
    const text = JSON.stringify(item).toLowerCase();
    return text.includes(query.toLowerCase());
  });

  return (
    <div className="space-y-5">
      <div className="civic-card flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="civic-kicker">{moduleConfig.titleEn}</span>
          <h1 className="mt-2 text-2xl font-extrabold text-[var(--civic-text)]">
            {moduleConfig.titleBn}
          </h1>
          <p className="mt-1 text-sm text-[var(--civic-muted)]">{moduleConfig.description}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-bold text-[var(--civic-muted)]">
            Source: <strong>{source === 'mongodb' ? 'MongoDB Live' : 'Static Fallback'}</strong>
          </span>
          <button type="button" onClick={openCreate} className="civic-btn-primary">
            <Plus size={16} />
            নতুন যুক্ত করুন
          </button>
        </div>
      </div>

      {message && (
        <div
          className={`rounded-xl border px-4 py-3 text-sm font-semibold ${
            message.type === 'ok'
              ? 'border-emerald-400/50 bg-emerald-50 text-emerald-900'
              : 'border-rose-400/50 bg-rose-50 text-rose-900'
          }`}
        >
          {message.text}
        </div>
      )}

      <div className="civic-card space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-2 rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2 w-full sm:w-80">
            <Search size={16} className="text-[var(--civic-green)]" />
            <input
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="তথ্য খুঁজুন..."
              className="w-full bg-transparent text-sm outline-none"
            />
          </label>
          <span className="text-xs font-bold text-[var(--civic-muted)]">
            মোট রেকর্ড: {filtered.length}
          </span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-[var(--civic-border)] text-xs uppercase text-[var(--civic-muted)]">
                {moduleConfig.columns.map((col) => (
                  <th key={col.key} className="py-3 px-3 font-extrabold">
                    {col.label}
                  </th>
                ))}
                <th className="py-3 px-3 text-right font-extrabold">অ্যাকশন</th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan={moduleConfig.columns.length + 1} className="py-8 text-center text-[var(--civic-muted)]">
                    লোড হচ্ছে...
                  </td>
                </tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={moduleConfig.columns.length + 1} className="py-8 text-center text-[var(--civic-muted)]">
                    কোনো তথ্য পাওয়া যায়নি।
                  </td>
                </tr>
              ) : (
                filtered.map((item) => (
                  <tr
                    key={item.id}
                    className="border-b border-[var(--civic-border)] hover:bg-[var(--civic-bg)]/70"
                  >
                    {moduleConfig.columns.map((col) => {
                      const val = item[col.key];
                      const display =
                        typeof val === 'boolean'
                          ? val
                            ? 'সক্রিয়'
                            : 'নিষ্ক্রিয়'
                          : val !== null && val !== undefined && String(val).trim() !== ''
                            ? String(val)
                            : '—';
                      return (
                        <td key={col.key} className="py-3 px-3 max-w-xs truncate">
                          {display}
                        </td>
                      );
                    })}
                    <td className="py-3 px-3 text-right whitespace-nowrap">
                      <button
                        type="button"
                        onClick={() => openEdit(item)}
                        className="inline-flex items-center gap-1 rounded-md border border-[var(--civic-border)] px-2.5 py-1 text-xs font-bold hover:border-[var(--civic-green)] mr-2"
                      >
                        <Edit3 size={13} />
                        সম্পাদনা
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDelete(item.id)}
                        className="inline-flex items-center gap-1 rounded-md border border-rose-300 px-2.5 py-1 text-xs font-bold text-rose-700 hover:bg-rose-50"
                      >
                        <Trash2 size={13} />
                        মুছুন
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {modalOpen && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-black/60 p-4 overflow-y-auto">
          <div className="w-full max-w-xl rounded-2xl border border-[var(--civic-border)] bg-[var(--civic-surface)] p-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-[var(--civic-border)] pb-3">
              <h2 className="text-lg font-extrabold text-[var(--civic-text)]">
                {editingId ? `${moduleConfig.titleBn} — সম্পাদনা` : `${moduleConfig.titleBn} — নতুন যোগ`}
              </h2>
              <button type="button" onClick={() => setModalOpen(false)} aria-label="Close">
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSave} className="mt-4 space-y-3 max-h-[70vh] overflow-y-auto pr-1">
              {moduleConfig.fields.map((field) => {
                const value = formState[field.key];
                if (field.type === 'checkbox') {
                  return (
                    <label key={field.key} className="flex items-center gap-2 text-sm font-bold pt-1">
                      <input
                        type="checkbox"
                        checked={Boolean(value)}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, [field.key]: e.target.checked }))
                        }
                      />
                      <span>{field.label}</span>
                    </label>
                  );
                }

                return (
                  <div key={field.key} className="flex flex-col gap-1">
                    <label className="text-xs font-bold text-[var(--civic-text)]">
                      {field.label} {field.required ? '*' : ''}
                    </label>
                    {field.type === 'textarea' ? (
                      <textarea
                        rows={3}
                        required={field.required}
                        value={String(value ?? '')}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2 text-sm outline-none focus:border-[var(--civic-green)]"
                      />
                    ) : field.type === 'select' ? (
                      <select
                        required={field.required}
                        value={String(value ?? '')}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, [field.key]: e.target.value }))
                        }
                        className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2 text-sm outline-none focus:border-[var(--civic-green)]"
                      >
                        {field.options?.map((opt) => (
                          <option key={opt} value={opt}>
                            {opt}
                          </option>
                        ))}
                      </select>
                    ) : (
                      <div className="flex gap-2">
                        <input
                          required={field.required}
                          value={String(value ?? '')}
                          placeholder={field.placeholder}
                          onChange={(e) =>
                            setFormState((prev) => ({ ...prev, [field.key]: e.target.value }))
                          }
                          className="flex-1 rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2 text-sm outline-none focus:border-[var(--civic-green)]"
                        />
                        {(field.type === 'image' || field.type === 'video') && (
                          <label className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2 text-xs font-bold hover:border-[var(--civic-green)]">
                            <UploadCloud size={14} />
                            <span>{uploadingKey === field.key ? '...' : 'Cloudinary'}</span>
                            <input
                              type="file"
                              accept={field.type === 'video' ? 'video/*' : 'image/*'}
                              className="hidden"
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleUpload(field, file);
                              }}
                            />
                          </label>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}

              <div className="flex justify-end gap-2 pt-4 border-t border-[var(--civic-border)]">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="civic-btn-secondary"
                >
                  বাতিল
                </button>
                <button type="submit" className="civic-btn-primary">
                  সংরক্ষণ করুন
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
