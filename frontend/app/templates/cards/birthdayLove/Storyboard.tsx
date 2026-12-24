import { CakeArt } from '../journey/Cake';
import type { Words } from '../journey/hooks';
import { AlbumBoard, Panel } from '../journey/Panel';
import { EnvelopeArt, Flowers, GiftArt, Heart, bloom, rose } from './Art';
import { Meter, goal } from './HeartGame';
import { LoveLetter } from './Letter';
// Khi chạm để sửa: cả bảy màn trải ra đứng yên để thấy và chạm được mọi nội dung
export function Storyboard({ w }: { w: Words }) {
  return (
    <>
      <Panel index={1} name="Phong Bì" className="bl-first">
        <Flowers name="spray" className="bl-spray bl-sprayStart" />
        <h1 className="jn-title">{w.say('Greeting')}</h1>
        <span className="bl-envButton">
          <EnvelopeArt open>
            <em>{w.fill('card:recipient', w.d.recipient, 'Người Nhận', 'missing')}</em>
          </EnvelopeArt>
        </span>
        <div className="jn-foot">
          <p className="jn-lead">{w.say('T1')}</p>
          <span className="jn-button">{w.say('T2')}</span>
        </div>
      </Panel>
      <Panel index={2} name="Câu Hỏi" className="bl-ask">
        <Flowers name="bloom" className="bl-bloom" />
        <h2 className="jn-title">{w.say('T3')}</h2>
        <p className="jn-lead jn-lines">{w.say('T6')}</p>
        <div className="jn-pair">
          <span className="jn-button">{w.say('T4')}</span>
          <span className="jn-button jn-ghost">{w.say('T5')}</span>
        </div>
      </Panel>
      <Panel index={3} name="Gom Trái Tim" className="bl-game">
        <h2 className="jn-title jn-small">{w.say('T7')}</h2>
        <div className="bl-hearts" aria-hidden="true">
          <Heart />
          <Heart tone="lilac" />
          <Heart />
        </div>
        <div className="bl-score">
          <Meter count={goal} />
          <b>
            {goal}
            <small> / {goal}</small>
          </b>
        </div>
        <p className="jn-title jn-small">{w.say('T8')}</p>
      </Panel>
      <Panel index={4} name="Album" className="jn-album">
        <h2 className="jn-title jn-small">{w.say('T9')}</h2>
        <AlbumBoard w={w} empty="T10" fallback={rose} />
        <span className="jn-button">{w.say('T20')}</span>
      </Panel>
      <Panel index={5} name="Bánh Sinh Nhật" className="jn-party">
        <h2 className="jn-title jn-small">{w.say('T11')}</h2>
        <CakeArt state="lit" flower={bloom} />
        <span className="jn-button">{w.say('T12')}</span>
        <p className="jn-title jn-big">{w.say('T13')}</p>
      </Panel>
      <Panel index={6} name="Hộp Quà" className="bl-present">
        <GiftArt open={false} />
        <p className="jn-lead">{w.say('T14')}</p>
        <p className="bl-note">{w.say('T15')}</p>
        <span className="jn-button">{w.say('T16')}</span>
      </Panel>
      <Panel index={7} name="Lá Thư" className="jn-final">
        <LoveLetter w={w} />
        <span className="jn-button jn-ghost jn-replay">{w.say('T19')}</span>
      </Panel>
    </>
  );
}
