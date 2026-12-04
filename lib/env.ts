export function getBackendConfigStatus() {
  const hasMongo = Boolean(process.env.MONGODB_URI && process.env.MONGODB_URI.trim().length > 0);
  const hasAuthSecret = Boolean(
    process.env.BETTER_AUTH_SECRET && process.env.BETTER_AUTH_SECRET.trim().length >= 16,
  );
  const hasCloudinary = Boolean(
    process.env.CLOUDINARY_CLOUD_NAME &&
      process.env.CLOUDINARY_API_KEY &&
      process.env.CLOUDINARY_API_SECRET,
  );

  return {
    mongoConfigured: hasMongo,
    authConfigured: hasMongo && hasAuthSecret,
    cloudinaryConfigured: hasCloudinary,
    databaseName: process.env.MONGODB_DB || 'amar_chougachha',
  };
}
