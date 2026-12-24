'use client';
import type { ScreenProps, Words } from '../journey/hooks';
import { LetterPaper } from '../journey/LetterPaper';
import { Flower, LetterFlowers, bouquet } from './Art';
export const MotherLetter = ({ w }: { w: Words }) => (
  <LetterPaper w={w} blessing="T23" regards="T24" fallback={bouquet}>
    <LetterFlowers />
    <Flower name="roses" className="gd-letterRoses" />
  </LetterPaper>
);
export function Letter({ w, next }: ScreenProps) {
  return (
    <div className="jn-body jn-final">
      <MotherLetter w={w} />
      <button type="button" className="jn-button jn-ghost jn-replay" onClick={next}>
        {w.t('T25')}
      </button>
    </div>
  );
}
