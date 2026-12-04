'use client';

import { ArrowLeft, Lock, ShieldCheck } from 'lucide-react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type FormEvent } from 'react';
import { authClient } from '@/lib/auth-client';

export default function AdminLoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await authClient.signIn.email({ email, password });
      if (res.error) {
        setError(res.error.message || 'লগইন সফল হয়নি। ইমেইল ও পাসওয়ার্ড যাচাই করুন।');
        return;
      }
      router.push('/admin');
      router.refresh();
    } catch {
      setError('সার্ভারের সাথে সংযোগ করা যায়নি। .env.local সেট করা আছে কিনা দেখুন।');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="civic-shell min-h-screen grid place-items-center p-4">
      <div className="w-full max-w-md civic-card p-7 shadow-xl">
        <Link href="/" className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--civic-green)]">
          <ArrowLeft size={14} />
          হোমপেজে ফিরে যান
        </Link>

        <div className="mt-5 flex items-center gap-3">
          <span className="civic-service-icon" style={{ marginBottom: 0 }}>
            <ShieldCheck size={22} />
          </span>
          <div>
            <h1 className="text-xl font-extrabold text-[var(--civic-text)]">আমার চৌগাছা অ্যাডমিন</h1>
            <p className="text-xs text-[var(--civic-muted)]">Better Auth · RBAC সাইন-ইন</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="mt-6 space-y-4">
          <label className="flex flex-col gap-1.5 text-xs font-bold">
            <span>অ্যাডমিন ইমেইল</span>
            <input
              required
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@amarchougachha.local"
              className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2.5 text-sm font-normal outline-none focus:border-[var(--civic-green)]"
            />
          </label>
          <label className="flex flex-col gap-1.5 text-xs font-bold">
            <span>পাসওয়ার্ড</span>
            <input
              required
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="rounded-lg border border-[var(--civic-border)] bg-[var(--civic-bg)] px-3 py-2.5 text-sm font-normal outline-none focus:border-[var(--civic-green)]"
            />
          </label>

          {error && (
            <div className="rounded-lg border border-rose-300 bg-rose-50 px-3 py-2 text-xs font-bold text-rose-800">
              {error}
            </div>
          )}

          <button type="submit" disabled={loading} className="civic-btn-primary w-full justify-center">
            <Lock size={15} />
            {loading ? 'যাচাই করা হচ্ছে...' : 'ড্যাশবোর্ডে প্রবেশ করুন'}
          </button>
        </form>
      </div>
    </div>
  );
}
