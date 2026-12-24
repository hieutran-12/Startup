'use client';
import { useEffect, useRef, useState } from 'react';
import type { ScreenProps } from '../journey/hooks';
// Câu hỏi · lựa chọn thứ nhất · lựa chọn thứ hai · lời đáp
export const questions = [
  ['T5', 'T6', 'T7', 'T8'],
  ['T9', 'T10', 'T11', 'T12'],
  ['T13', 'T14', 'T15', 'T16'],
] as const;
export function Quiz({ w, next }: ScreenProps) {
  const [at, setAt] = useState(0);
  const [picked, setPicked] = useState(-1);
  const onward = useRef<HTMLButtonElement>(null);
  const over = at >= questions.length;
  const [ask, first, second, reply] = questions[Math.min(at, questions.length - 1)];
  useEffect(() => {
    if (picked >= 0 || over) onward.current?.focus({ preventScroll: true });
  }, [picked, over]);
  if (over)
    return (
      <div className="jn-body mx-quiz">
        <div className="mx-sheet mx-result">
          <span className="mx-stamp" data-long={w.t('T17').length > 14 || undefined}>{w.t('T17')}</span>
          <p className="mx-verdict">{w.t('T18')}</p>
        </div>
        <button ref={onward} type="button" className="jn-button" onClick={next}>
          {w.t('T33')}
        </button>
      </div>
    );
  return (
    <div className="jn-body mx-quiz">
      <h2 className="jn-title jn-small">{w.t('T4')}</h2>
      <div key={at} className="mx-sheet">
        <p className="mx-number">
          Câu {at + 1}/{questions.length}
        </p>
        <p className="mx-ask">{w.t(ask)}</p>
        <div className="mx-options">
          {[first, second].map((key, i) => (
            <button key={key} type="button" className="mx-option" data-on={picked === i || undefined} disabled={picked >= 0} onClick={() => setPicked(i)}>
              <i aria-hidden="true" />
              {w.t(key)}
            </button>
          ))}
        </div>
        <p className="mx-reply" aria-live="polite">
          {picked >= 0 && <span>{w.t(reply)}</span>}
        </p>
      </div>
      <button
        ref={onward}
        type="button"
        className="jn-button"
        disabled={picked < 0}
        onClick={() => {
          setPicked(-1);
          setAt(at + 1);
        }}
      >
        {w.t('T33')}
      </button>
    </div>
  );
}
