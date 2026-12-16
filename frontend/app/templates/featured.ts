import { APIOrigin } from '@/app/environment';
export async function loadFeatured(): Promise<string[]> {
  try {
    const response = await fetch(`${APIOrigin}/api/templates/featured`, { next: { revalidate: 60 }, signal: AbortSignal.timeout(3000) });
    return response.ok ? ((await response.json()) as { keys: string[] }).keys : [];
  } catch {
    return [];
  }
}