'use client';
import { use } from 'react';
import { effectOf, root } from '../../data';
import { FxStage, useFxState } from '../../_fx/FxStage';
import base from '../../_ui/base.module.css';
import Link from 'next/link';
// Một hiệu ứng chiếm trọn màn hình: dùng để kiểm thử và chụp ảnh đại diện
export default function StagePage({ params }: { params: Promise<{ fx: string }> }) {
  const { fx } = use(params);
  const effect = effectOf(fx);
  const [state, onState] = useFxState(effect?.id ?? 'gift');
  if (!effect) return <p>Không có hiệu ứng này.</p>;
  return (
    <div className={base.lab} style={{ height: '100svh' }} data-state={state}>
      <FxStage id={effect.id} onState={onState} />
      <Link href={`${root}/effects`} style={{ position: 'fixed', zIndex: 50, top: 10, left: 10, width: 44, height: 44, display: 'grid', placeItems: 'center', borderRadius: 22, background: 'rgba(16,8,14,.6)', color: '#fff' }} aria-label="Về thư viện hiệu ứng">
        ‹
      </Link>
    </div>
  );
}
