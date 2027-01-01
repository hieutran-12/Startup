import { templateByKey } from '@/app/templates/catalog';
import { notFound } from 'next/navigation';
import { Demo } from './Demo';
export default async function TemplateDemoPage({ params }: { params: Promise<{ key: string }> }) {
  const entry = templateByKey.get((await params).key);
  if (!entry) notFound();
  return <Demo templateKey={entry.key} />;
}