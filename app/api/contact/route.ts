import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getDb } from '@/lib/db';
import { createResourceItem } from '@/lib/repositories/cms';

const contactSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().max(120).optional().default(''),
  subject: z.string().trim().max(200).optional().default('General inquiry'),
  message: z.string().trim().min(5).max(3000),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Please fill in your name and message properly.' },
        { status: 400 },
      );
    }

    const db = await getDb();
    if (db) {
      const saved = await createResourceItem('contacts', {
        ...parsed.data,
        status: 'new',
      });
      return NextResponse.json({ ok: true, stored: 'mongodb', item: saved }, { status: 201 });
    }

    return NextResponse.json({ ok: true, stored: 'accepted-offline' }, { status: 200 });
  } catch {
    return NextResponse.json({ error: 'Invalid request payload.' }, { status: 400 });
  }
}
