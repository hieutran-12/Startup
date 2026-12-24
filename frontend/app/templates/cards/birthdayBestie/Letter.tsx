'use client';
import type { ScreenProps, Words } from '../journey/hooks';
import { LetterPaper } from '../journey/LetterPaper';
import { noPhoto } from './Art';
export const LinerNotes = ({ w }: { w: Words }) => (
  <LetterPaper w={w} blessing="T30" regards="T31" fallback={noPhoto}>
    <span className="mx-spine" aria-hidden="true">
      <b>B</b>
      <i />
      <i />
      <i />
    </span>
  </LetterPaper>
);
export function Letter({ w, next }: ScreenProps) {
  return (
    <div className="jn-body jn-final">
      <LinerNotes w={w} />
      <button type="button" className="jn-button jn-ghost jn-replay" onClick={next}>
        {w.t('T32')}
      </button>
    </div>
  );
}
