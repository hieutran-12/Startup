'use client';
import { Goat, Plate, Reveal, Scene, Tag, delay, winOf } from './parts';
import { buzz, tagSound } from './sound';
import type { ScreenProps } from '../journey/hooks';
import { useNight } from './Night';
import { wishes } from './wishes';
export function Choose({ w, next }: ScreenProps) {
  const { wish, choose } = useNight();
  return (
    <Scene name="choose" view="wish" w={w} data-picked={(wish && !w.edit) || undefined}>
      <h2 className="tl-title">
        <Reveal w={w} name="T3" from={0.3} />
      </h2>
      <div className="tl-rack" role="radiogroup" aria-label="Chọn Điều Ước">
        {wishes.map((item, i) => (
          <button
            key={item.key}
            type="button"
            role="radio"
            aria-checked={wish?.key === item.key}
            className="tl-pick"
            style={delay(0.35 + i * 0.09)}
            onClick={(e) => {
              if (w.edit) return;
              choose(item.key);
              tagSound(winOf(e.currentTarget));
              buzz(winOf(e.currentTarget), 14);
            }}
          >
            <Tag wish={item} />
          </button>
        ))}
      </div>
      <div className="tl-ask">
        <Goat pose="pray" className="tl-prayer" />
        <div>
          <p key={wish?.key ?? 'none'} className="tl-bubble pt-pop" role="status">
            {wish && !w.edit ? wish.reply : w.say('T4')}
          </p>
          <Plate disabled={!wish && !w.edit} onClick={() => !w.edit && next()}>
            {w.say('T5')}
          </Plate>
        </div>
      </div>
    </Scene>
  );
}