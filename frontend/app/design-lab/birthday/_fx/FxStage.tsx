'use client';
import { type ComponentType, useCallback, useState } from 'react';
import { type EffectID, configOf, effectOf } from '../data';
import { Popup, Seal, Ticket } from './Opening';
import { HeartBurst, Letter, LoveMe } from './Love';
import { Candles, Gift, Scratch } from './Surprise';
import { Polaroid, Timeline } from './Memory';
import { Catch, Fireworks, Wheel } from './Games';
import type { FxProps, FxState } from './types';
import styles from './fx.module.css';
const components: Record<EffectID, ComponentType<FxProps>> = { seal: Seal, popup: Popup, ticket: Ticket, letter: Letter, loveme: LoveMe, heartburst: HeartBurst, gift: Gift, candles: Candles, scratch: Scratch, polaroid: Polaroid, timeline: Timeline, wheel: Wheel, catch: Catch, fireworks: Fireworks };
export function FxStage({ id, config, onState }: { id: EffectID; config?: Record<string, string>; onState?: (state: FxState) => void }) {
  const Component = components[id];
  const merged = configOf(id, config);
  return (
    <div className={styles.stage} data-fx={id} aria-label={effectOf(id)?.name} role="group">
      <Component key={JSON.stringify(merged)} config={merged} onState={onState} />
    </div>
  );
}
// Theo dõi trạng thái để hiển thị thanh Bắt đầu / Đang chơi / Hoàn thành
export function useFxState(id: EffectID) {
  const [state, setState] = useState<{ id: EffectID; value: FxState }>({ id, value: 'start' });
  const onState = useCallback((value: FxState) => setState({ id, value }), [id]);
  return [state.id === id ? state.value : 'start', onState] as const;
}
