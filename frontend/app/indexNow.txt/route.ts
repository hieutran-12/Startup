import { indexNowKey } from '@/app/_lib/indexNow';
export const dynamic = 'force-static';
export function GET() {
  return new Response(indexNowKey, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}