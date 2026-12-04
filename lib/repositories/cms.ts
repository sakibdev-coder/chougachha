import { educationItems } from '@/data/education';
import { emergencyItems } from '@/data/emergency';
import { galleryItems } from '@/data/gallery';
import { hospitalItems } from '@/data/hospitals';
import { localNewsItems } from '@/data/news';
import { placeItems } from '@/data/places';
import { defaultBanners, defaultSeoSettings, liberationWarItems } from '@/data/site';
import { unionItems, verifiedVillages } from '@/data/unions';
import { getDb } from '@/lib/db';
import { getBackendConfigStatus } from '@/lib/env';

export const CMS_RESOURCES = [
  'unions',
  'villages',
  'education',
  'hospitals',
  'places',
  'news',
  'gallery',
  'emergency',
  'banners',
  'liberation',
  'seo',
  'contacts',
] as const;

export type CmsResource = (typeof CMS_RESOURCES)[number];

export type CmsRecord = Record<string, unknown> & { id: string };

const COLLECTION_MAP: Record<CmsResource, string> = {
  unions: 'unions',
  villages: 'villages',
  education: 'schools',
  hospitals: 'hospitals',
  places: 'attractions',
  news: 'news_events',
  gallery: 'gallery_media',
  emergency: 'emergency_contacts',
  banners: 'homepage_banners',
  liberation: 'liberation_events',
  seo: 'seo_settings',
  contacts: 'contact_messages',
};

export function isCmsResource(value: string): value is CmsResource {
  return (CMS_RESOURCES as readonly string[]).includes(value);
}

export function getDefaultRecords(resource: CmsResource): CmsRecord[] {
  switch (resource) {
    case 'unions':
      return unionItems.map((u) => ({
        id: u.id,
        number: u.number,
        unionNo: u.unionNo,
        name: u.name,
        nameEn: u.nameEn,
        villageCount: u.villages.length,
        chairman: u.chairman ?? '',
        phone: u.phone ?? '',
        address: u.address ?? '',
        image: u.image ?? '',
        description: u.description ?? '',
        source: u.source ?? '',
      }));
    case 'villages':
      return verifiedVillages.map((v) => ({
        id: v.id,
        name: v.name,
        unionId: v.unionId,
        unionName: v.unionName,
        population: v.population ?? null,
        description: v.description ?? '',
        googleMapsUrl: v.googleMapsUrl ?? '',
        source: v.source ?? '',
      }));
    case 'education':
      return educationItems.map((e) => ({ ...e }));
    case 'hospitals':
      return hospitalItems.map((h) => ({ ...h }));
    case 'places':
      return placeItems.map((p) => ({ ...p }));
    case 'news':
      return localNewsItems.map((n) => ({ ...n }));
    case 'gallery':
      return galleryItems.map((g) => ({ ...g }));
    case 'emergency':
      return emergencyItems.map((em) => ({ ...em }));
    case 'banners':
      return defaultBanners.map((b) => ({ ...b }));
    case 'liberation':
      return liberationWarItems.map((l) => ({ ...l }));
    case 'seo':
      return [{ ...defaultSeoSettings }];
    case 'contacts':
      return [];
  }
}

export async function seedAllCollections(): Promise<{ seeded: Record<string, number> }> {
  const db = await getDb();
  if (!db) {
    throw new Error('MongoDB is not configured.');
  }

  const seeded: Record<string, number> = {};
  for (const resource of CMS_RESOURCES) {
    if (resource === 'contacts') continue;
    const collection = db.collection(COLLECTION_MAP[resource]);
    const count = await collection.countDocuments();
    if (count === 0) {
      const defaults = getDefaultRecords(resource);
      if (defaults.length > 0) {
        await collection.insertMany(
          defaults.map((doc) => ({
            ...doc,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          })),
        );
      }
      seeded[resource] = defaults.length;
    } else {
      seeded[resource] = 0;
    }
  }
  return { seeded };
}

export async function listResource(resource: CmsResource): Promise<{
  items: CmsRecord[];
  source: 'mongodb' | 'static-fallback';
}> {
  const db = await getDb();
  if (!db) {
    return { items: getDefaultRecords(resource), source: 'static-fallback' };
  }

  const collection = db.collection(COLLECTION_MAP[resource]);
  const docs = await collection.find({}, { projection: { _id: 0 } }).toArray();
  if (docs.length === 0 && resource !== 'contacts') {
    const defaults = getDefaultRecords(resource);
    if (defaults.length > 0) {
      await collection.insertMany(
        defaults.map((doc) => ({
          ...doc,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
        })),
      );
      return { items: defaults, source: 'mongodb' };
    }
  }

  return { items: docs as unknown as CmsRecord[], source: 'mongodb' };
}

export async function createResourceItem(resource: CmsResource, payload: Record<string, unknown>): Promise<CmsRecord> {
  const db = await getDb();
  if (!db) {
    throw new Error('MongoDB is not configured. Add MONGODB_URI to .env.local to save changes.');
  }

  const id =
    typeof payload.id === 'string' && payload.id.trim()
      ? payload.id.trim()
      : `${resource}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;

  const now = new Date().toISOString();
  const doc: CmsRecord = {
    ...payload,
    id,
    createdAt: now,
    updatedAt: now,
  };

  await db.collection(COLLECTION_MAP[resource]).insertOne({ ...doc });
  return doc;
}

export async function updateResourceItem(
  resource: CmsResource,
  id: string,
  payload: Record<string, unknown>,
): Promise<CmsRecord | null> {
  const db = await getDb();
  if (!db) {
    throw new Error('MongoDB is not configured. Add MONGODB_URI to .env.local to save changes.');
  }

  const sanitized = { ...payload };
  delete sanitized._id;
  sanitized.id = id;
  sanitized.updatedAt = new Date().toISOString();

  const result = await db.collection(COLLECTION_MAP[resource]).findOneAndUpdate(
    { id },
    { $set: sanitized },
    { returnDocument: 'after', projection: { _id: 0 } },
  );

  return (result as CmsRecord | null) ?? null;
}

export async function deleteResourceItem(resource: CmsResource, id: string): Promise<boolean> {
  const db = await getDb();
  if (!db) {
    throw new Error('MongoDB is not configured. Add MONGODB_URI to .env.local to delete records.');
  }

  const result = await db.collection(COLLECTION_MAP[resource]).deleteOne({ id });
  return result.deletedCount > 0;
}

export async function getDashboardOverview() {
  const config = getBackendConfigStatus();
  const counts: Record<string, number> = {};
  let dataSource: 'mongodb' | 'static-fallback' = 'static-fallback';
  let adminUsersCount = 0;

  const db = await getDb();
  if (db) {
    dataSource = 'mongodb';
    for (const resource of CMS_RESOURCES) {
      const col = db.collection(COLLECTION_MAP[resource]);
      const count = await col.countDocuments();
      counts[resource] = count > 0 || resource === 'contacts' ? count : getDefaultRecords(resource).length;
    }
    adminUsersCount = await db.collection('user').countDocuments().catch(() => 0);
  } else {
    for (const resource of CMS_RESOURCES) {
      counts[resource] = getDefaultRecords(resource).length;
    }
  }

  return {
    config,
    dataSource,
    counts,
    adminUsersCount,
  };
}
