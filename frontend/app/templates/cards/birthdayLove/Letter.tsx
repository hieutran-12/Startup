'use client';
import type { ScreenProps, Words } from '../journey/hooks';
import { LetterPaper } from '../journey/LetterPaper';
import { Drift, Flowers, rose } from './Art';
import { Burst } from '../journey/Burst';
export const LoveLetter = ({ w }: { w: Words }) => (
  <LetterPaper w={w} blessing="T17" regards="T18" fallback={rose}>
    <Flowers name="lace" className="bl-lace" />
    <Flowers name="spray" className="bl-letterSpray" />
  </LetterPaper>
);
export function Letter({ w, still, next }: ScreenProps) {
  return (
    <div className="jn-body jn-final">
      {!still && <Burst kind="fireworks" waves={3} />}
      <Drift kind="petal" count={12} />
      <LoveLetter w={w} />
      <button type="button" className="jn-button jn-ghost jn-replay" onClick={next}>
        {w.t('T19')}
      </button>
    </div>
  );
}
