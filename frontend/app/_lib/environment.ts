function requireEnvironment(name: string): string {
  const value = process.env[name]?.trim().replace(/\/+$/, '');
  if (!value) throw new Error(`Missing Environment Variable ${name}`);
  return value;
}
export const siteURL = requireEnvironment('siteURL');
export const APIOrigin = requireEnvironment('APIOrigin');