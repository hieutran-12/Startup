import { AlbumBoard, Panel } from '../journey/Panel';
import { VoucherFront, vouchers } from './Vouchers';
import { Bouquet, bloom, bouquet } from './Art';
import type { Words } from '../journey/hooks';
import { CakeArt } from '../journey/Cake';
import { MotherLetter } from './Letter';
import { Bed, plants } from './Garden';
export function Storyboard({ w }: { w: Words }) {
  return (
    <>
      <Panel index={1} name="Bó Hoa" className="gd-first">
        <h1 className="jn-title">{w.say('Greeting')}</h1>
        <span className="gd-bundle">
          <Bouquet open={false} />
        </span>
        <div className="jn-foot">
          <p className="jn-lead">{w.say('T1')}</p>
          <span className="jn-button">{w.say('T2')}</span>
        </div>
      </Panel>
      <Panel index={2} name="Khu Vườn" className="gd-garden">
        <h2 className="jn-title jn-small">{w.say('T3')}</h2>
        <p className="jn-lead">{w.say('T4')}</p>
        <Bed grown={plants.map(() => true)} />
        <ol className="gd-list">
          {plants.map(({ key }) => (
            <li key={key}>{w.say(key)}</li>
          ))}
        </ol>
        <p className="jn-title jn-small">{w.say('T10')}</p>
      </Panel>
      <Panel index={3} name="Album" className="jn-album">
        <h2 className="jn-title jn-small">{w.say('T11')}</h2>
        <AlbumBoard w={w} empty="T12" fallback={bouquet} />
        <span className="jn-button">{w.say('T26')}</span>
      </Panel>
      <Panel index={4} name="Bánh Sinh Nhật" className="jn-party">
        <h2 className="jn-title jn-small">{w.say('T13')}</h2>
        <CakeArt state="lit" flower={bloom} />
        <span className="jn-button">{w.say('T14')}</span>
        <p className="jn-title jn-big">{w.say('T15')}</p>
      </Panel>
      <Panel index={5} name="Phiếu Yêu Thương" className="gd-vouchers">
        <h2 className="jn-title jn-small">{w.say('T16')}</h2>
        <div className="gd-tickets">
          {vouchers.map(({ key }, i) => (
            <span key={key} className="gd-pairing">
              <VoucherFront index={i} title={w.say('T17')} />
              <span className="gd-ticket gd-ticketBack">
                <span>{w.say(key)}</span>
              </span>
            </span>
          ))}
        </div>
        <p className="jn-lead">{w.say('T21')}</p>
        <span className="jn-button">{w.say('T22')}</span>
      </Panel>
      <Panel index={6} name="Lá Thư" className="jn-final">
        <MotherLetter w={w} />
        <span className="jn-button jn-ghost jn-replay">{w.say('T25')}</span>
      </Panel>
    </>
  );
}
