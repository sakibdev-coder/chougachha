import { NextResponse } from 'next/server';
import { requireAdminApi } from '@/lib/admin-guard';
import { isCloudinaryConfigured, uploadMediaBuffer } from '@/lib/cloudinary';

export async function POST(request: Request) {
  const guard = await requireAdminApi({ allowedRoles: ['super_admin', 'admin', 'editor'] });
  if (!guard.ok) return guard.response;

  if (!isCloudinaryConfigured()) {
    return NextResponse.json(
      { error: 'Cloudinary is not configured. Set CLOUDINARY_CLOUD_NAME, CLOUDINARY_API_KEY, and CLOUDINARY_API_SECRET.' },
      { status: 503 },
    );
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const folder = typeof formData.get('folder') === 'string' ? String(formData.get('folder')) : 'amar-chougachha';
    const mediaType = formData.get('resourceType') === 'video' ? 'video' : 'auto';

    if (!(file instanceof File)) {
      return NextResponse.json({ error: 'No media file provided.' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const uploaded = await uploadMediaBuffer(buffer, { folder, resourceType: mediaType });

    return NextResponse.json({ ok: true, ...uploaded }, { status: 201 });
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Cloudinary upload failed.';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
