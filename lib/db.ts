import { MongoClient, type Db } from 'mongodb';

const globalForMongo = globalThis as unknown as {
  _mongoClient?: MongoClient;
  _mongoClientPromise?: Promise<MongoClient>;
};

export function hasMongoUri(): boolean {
  return Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0);
}

export async function getMongoClient(): Promise<MongoClient | null> {
  const uri = process.env.MONGODB_URI?.trim();
  if (!uri) return null;

  if (!globalForMongo._mongoClientPromise) {
    const client = new MongoClient(uri);
    globalForMongo._mongoClient = client;
    globalForMongo._mongoClientPromise = client.connect();
  }

  return globalForMongo._mongoClientPromise;
}

export async function getDb(): Promise<Db | null> {
  const client = await getMongoClient();
  if (!client) return null;
  const dbName = process.env.MONGODB_DB?.trim() || 'amar_chougachha';
  return client.db(dbName);
}

export async function getMongoBundle(): Promise<{ client: MongoClient; db: Db } | null> {
  const client = await getMongoClient();
  if (!client) return null;
  const dbName = process.env.MONGODB_DB?.trim() || 'amar_chougachha';
  return { client, db: client.db(dbName) };
}
