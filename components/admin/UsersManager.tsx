'use client';

import { ShieldCheck, UserPlus, Users } from 'lucide-react';
import { useCallback, useEffect, useState, type FormEvent } from 'react';
import { authClient } from '@/lib/auth-client';

type AdminUser = {
  id: string;
  name: string;
  email: string;
  role?: string;
  banned?: boolean;
};

export function UsersManager() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [source, setSource] = useState<'mongodb' | 'static-fallback'>('static-fallback');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState<'super_admin' | 'admin' | 'editor' | 'moderator'>('editor');
  const [message, setMessage] = useState<string | null>(null);

  const loadUsers = useCallback(async () => {
    const res = await fetch('/api/admin/users');
    if (res.ok) {
      const data = await res.json();
      setUsers(data.items ?? []);
      setSource(data.source ?? 'static-fallback');
    }
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/admin/users')
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (!active || !data) return;
        setUsers(data.items ?? []);
        setSource(data.source ?? 'static-fallback');
      })
      .catch(() => undefined);
    return () => {
      active = false;
    };
  }, []);

  const handleCreateUser = async (event: FormEvent) => {
    event.preventDefault();
    setMessage(null);
    try {
      const created = await authClient.signUp.email({
        email,
        password,
        name,
      });
      if (created.error) {
        throw new Error(created.error.message || 'Could not create user');
      }
      await fetch('/api/admin/users', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, role }),
      });
      setName('');
      setEmail('');
      setPassword('');
      setMessage('নতুন অ্যাডমিন/এডিটর অ্যাকাউন্ট তৈরি হয়েছে।');
      await loadUsers();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : 'অ্যাকাউন্ট তৈরি করা যায়নি।');
    }
  };

  const handleRoleChange = async (userEmail: string, nextRole: string, banned?: boolean) => {
    setMessage(null);
    const res = await fetch('/api/admin/users', {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: userEmail, role: nextRole, banned }),
    });
    const data = await res.json();
    if (!res.ok) {
      setMessage(data.error || 'রোল পরিবর্তন করা যায়নি।');
      return;
    }
    setMessage('ব্যবহারকারীর রোল আপডেট হয়েছে।');
    await loadUsers();
  };

  return (
    <div className="space-y-6">
      <div className="civic-card flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="civic-kicker">
            <ShieldCheck size={12} />
            Better Auth · RBAC
          </span>
          <h1 className="mt-2 text-2xl font-extrabold">অ্যাডমিন ও রোল ব্যবস্থাপনা</h1>
          <p className="mt-1 text-sm text-[var(--civic-muted)]">
            Super Admin, Admin, Editor এবং Moderator রোল নিয়ন্ত্রণ করুন।
          </p>
        </div>
        <span className="text-xs font-bold text-[var(--civic-muted)]">
          Source: <strong>{source === 'mongodb' ? 'MongoDB Live' : 'Preview'}</strong>
        </span>
      </div>

      {message && (
        <div className="rounded-xl border border-emerald-300 bg-emerald-50 px-4 py-3 text-sm font-bold text-emerald-900">
          {message}
        </div>
      )}

      <form onSubmit={handleCreateUser} className="civic-card grid grid-cols-1 gap-3 sm:grid-cols-5 items-end">
        <label className="flex flex-col gap-1 text-xs font-bold">
          <span>নাম</span>
          <input
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Editor Name"
            className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2 text-sm font-normal"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-bold">
          <span>ইমেইল</span>
          <input
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="editor@amarchougachha.local"
            className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2 text-sm font-normal"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-bold">
          <span>পাসওয়ার্ড</span>
          <input
            required
            type="password"
            minLength={8}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••••"
            className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2 text-sm font-normal"
          />
        </label>
        <label className="flex flex-col gap-1 text-xs font-bold">
          <span>RBAC রোল</span>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as typeof role)}
            className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2 text-sm font-normal"
          >
            <option value="super_admin">super_admin</option>
            <option value="admin">admin</option>
            <option value="editor">editor</option>
            <option value="moderator">moderator</option>
          </select>
        </label>
        <button type="submit" className="civic-btn-primary justify-center">
          <UserPlus size={15} />
          অ্যাডমিন যোগ
        </button>
      </form>

      <div className="civic-card overflow-x-auto">
        <div className="flex items-center gap-2 mb-4 text-sm font-extrabold">
          <Users size={16} className="text-[var(--civic-green)]" />
          <span>নিবন্ধিত অ্যাডমিন তালিকা ({users.length})</span>
        </div>
        <table className="w-full text-left text-sm border-collapse">
          <thead>
            <tr className="border-b border-[var(--civic-border)] text-xs uppercase text-[var(--civic-muted)]">
              <th className="py-2.5 px-3">নাম</th>
              <th className="py-2.5 px-3">ইমেইল</th>
              <th className="py-2.5 px-3">রোল</th>
              <th className="py-2.5 px-3">অবস্থা</th>
            </tr>
          </thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className="border-b border-[var(--civic-border)]">
                <td className="py-3 px-3 font-bold">{u.name}</td>
                <td className="py-3 px-3">{u.email}</td>
                <td className="py-3 px-3">
                  <select
                    value={u.role ?? 'editor'}
                    onChange={(e) => handleRoleChange(u.email, e.target.value, u.banned)}
                    className="rounded-md border border-[var(--civic-border)] bg-[var(--civic-bg)] px-2 py-1 text-xs font-bold"
                  >
                    <option value="super_admin">super_admin</option>
                    <option value="admin">admin</option>
                    <option value="editor">editor</option>
                    <option value="moderator">moderator</option>
                  </select>
                </td>
                <td className="py-3 px-3">
                  <button
                    type="button"
                    onClick={() => handleRoleChange(u.email, u.role ?? 'editor', !u.banned)}
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      u.banned ? 'bg-rose-100 text-rose-800' : 'bg-emerald-100 text-emerald-800'
                    }`}
                  >
                    {u.banned ? 'Suspended' : 'Active'}
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
