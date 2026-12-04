import { v2 as cloudinary } from 'cloudinary';

export function isCloudinaryConfigured(): boolean {
  return Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET,
  );
}

export function getCloudinary() {
  if (!isCloudinaryConfigured()) return null;

  cloudinary.config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET,
    secure: true,
  });

  return cloudinary;
}

export async function uploadMediaBuffer(
  buffer: Buffer,
  options: { folder?: string; resourceType?: 'image' | 'video' | 'auto' } = {},
) {
  const client = getCloudinary();
  if (!client) {
    throw new Error('Cloudinary is not configured in environment variables.');
  }

  return new Promise<{ url: string; publicId: string; resourceType: string }>((resolve, reject) => {
    const stream = client.uploader.upload_stream(
      {
        folder: options.folder ?? 'amar-chougachha',
        resource_type: options.resourceType ?? 'auto',
      },
      (error, result) => {
        if (error || !result) {
          reject(error ?? new Error('Upload failed'));
          return;
        }
        resolve({
          url: result.secure_url,
          publicId: result.public_id,
          resourceType: result.resource_type,
        });
      },
    );
    stream.end(buffer);
  });
}
