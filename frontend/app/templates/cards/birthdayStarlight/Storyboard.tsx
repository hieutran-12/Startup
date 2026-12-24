import { StarMap, allLit, starSpot } from './Constellation';
import { Dial, Moon, Sparkle, nightPhoto } from './Sky';
import { AlbumBoard, Panel } from '../journey/Panel';
import type { Words } from '../journey/hooks';
import { Orrery, reasons } from './Planets';
import { NightLetter } from './Letter';
import { WishOrb } from './Wish';
export function Storyboard({ w }: { w: Words }) {
  const { recipient } = w.d;
  return (
    <>
      <Panel index={1} name="Mặt Trăng" className="st-gate">
        <h1 className="jn-title">{w.say('Greeting')}</h1>
        <span className="st-orb">
          <Dial />
          <Moon />
        </span>
        <div className="jn-foot">
          <p className="st-name">{w.fill('card:recipient', recipient, 'Người Nhận', 'missing')}</p>
          <p className="jn-lead">{w.say('T1')}</p>
          <span className="jn-button">{w.say('T2')}</span>
        </div>
      </Panel>
      <Panel index={2} name="Nối Chòm Sao" className="st-chart">
        <h2 className="jn-title jn-small">{w.say('T3')}</h2>
        <p className="jn-lead">{w.say('T4')}</p>
        <StarMap lit={allLit}>
          {allLit.map((_, i) => (
            <span key={i} className="st-star" style={starSpot(i)} data-on="">
              <Sparkle />
            </span>
          ))}
          <p className="st-mapName">{w.fill('card:recipient', recipient, 'Người Nhận', 'missing')}</p>
        </StarMap>
        <p className="jn-title jn-small">{w.say('T5')}</p>
      </Panel>
      <Panel index={3} name="Năm Hành Tinh" className="st-reasons">
        <h2 className="jn-title jn-small">{w.say('T6')}</h2>
        <Orrery read={reasons.map(() => true)} current={-1} />
        <p className="jn-lead">{w.say('T7')}</p>
        <ol className="st-list">
          {reasons.map((key) => (
            <li key={key}>{w.say(key)}</li>
          ))}
        </ol>
      </Panel>
      <Panel index={4} name="Album" className="jn-album">
        <h2 className="jn-title jn-small">{w.say('T13')}</h2>
        <AlbumBoard w={w} empty="T14" fallback={nightPhoto} />
        <span className="jn-button">{w.say('T22')}</span>
      </Panel>
      <Panel index={5} name="Điều Ước" className="st-wish">
        <h2 className="jn-title jn-small">{w.say('T15')}</h2>
        <span className="st-orb st-hold">
          <WishOrb />
        </span>
        <p className="jn-lead">{w.say('T16')}</p>
        <p className="jn-lead">{w.say('T17')}</p>
        <p className="jn-title jn-big">{w.say('T18')}</p>
      </Panel>
      <Panel index={6} name="Lá Thư" className="jn-final">
        <NightLetter w={w} />
        <span className="jn-button jn-ghost jn-replay">{w.say('T21')}</span>
      </Panel>
    </>
  );
}
