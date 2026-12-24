'use client';
import { APIError, BrandSplash, NotFoundPage, RequireAuth, getErrorMessage, useAuth, useCallAPI } from '@/app/_components/shared';
import { InvitationRender, type RecipientSide, publicService } from '@/app/invitation/InvitationView';
import { useSearchParams } from 'next/navigation';
import { Alert, Container } from '@mantine/core';
import { use, useEffect, useState } from 'react';
const fetchPreview = (signal: AbortSignal, ID: string, side: RecipientSide | undefined) => publicService.preview(ID, side, signal).then((r) => r.data);
export default function InvitationPreviewPage({ params }: { params: Promise<{ ID: string }> }) {
  const { checking } = useAuth();
  if (checking) return <BrandSplash />;
  return (
    <RequireAuth>
      <Preview params={params} />
    </RequireAuth>
  );
}
function Preview({ params }: { params: Promise<{ ID: string }> }) {
  const { ID } = use(params);
  const raw = useSearchParams().get('side');
  const side: RecipientSide | undefined = raw === 'groom' || raw === 'bride' ? raw : undefined;
  const call = useCallAPI(fetchPreview);
  const [ready, setReady] = useState(false);
  const { run } = call;
  useEffect(() => {
    void run(ID, side);
  }, [ID, side, run]);
  if (call.error instanceof APIError && call.error.status === 404) return <NotFoundPage />;
  if (call.error) {
    return (
      <Container size="sm" py="xl">
        <Alert color="red" title="Không Mở Được Bản Xem Thử">
          {getErrorMessage(call.error)}
        </Alert>
      </Container>
    );
  }
  if (!call.data) return <BrandSplash />;
  return (
    <>
      <InvitationRender inv={call.data} watermark={call.data.watermark} onReady={() => setReady(true)} />
      {!ready && <BrandSplash />}
    </>
  );
}