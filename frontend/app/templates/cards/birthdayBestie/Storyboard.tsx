import type { Words } from '../journey/hooks';
import { AlbumBoard, Panel } from '../journey/Panel';
import { Cassette, PlayIcon, Popper, noPhoto } from './Art';
import { LinerNotes } from './Letter';
import { questions } from './Quiz';
export function Storyboard({ w }: { w: Words }) {
  return (
    <>
      <Panel index={1} name="Cuộn Băng" className="mx-first">
        <h1 className="jn-title jn-big">{w.say('Greeting')}</h1>
        <span className="mx-tapeButton">
          <Cassette playing={false} side="A">
            {w.say('T3')} {w.fill('card:recipient', w.d.recipient, 'Người Nhận', 'missing')}
          </Cassette>
        </span>
        <div className="jn-foot">
          <p className="jn-lead">{w.say('T1')}</p>
          <span className="jn-button">
            <PlayIcon />
            {w.say('T2')}
          </span>
        </div>
      </Panel>
      <Panel index={2} name="Bài Kiểm Tra Tình Bạn" className="mx-quiz">
        <h2 className="jn-title jn-small">{w.say('T4')}</h2>
        {questions.map(([ask, first, second, reply], i) => (
          <div key={ask} className="mx-sheet">
            <p className="mx-number">
              Câu {i + 1}/{questions.length}
            </p>
            <p className="mx-ask">{w.say(ask)}</p>
            <div className="mx-options">
              {[first, second].map((key) => (
                <span key={key} className="mx-option">
                  <i aria-hidden="true" />
                  <span>{w.say(key)}</span>
                </span>
              ))}
            </div>
            <p className="mx-reply">
              <span>{w.say(reply)}</span>
            </p>
          </div>
        ))}
        <div className="mx-sheet mx-result">
          <span className="mx-stamp">{w.say('T17')}</span>
          <p className="mx-verdict">{w.say('T18')}</p>
        </div>
      </Panel>
      <Panel index={3} name="Vé Cào" className="mx-prize">
        <h2 className="jn-title jn-small">{w.say('T19')}</h2>
        <div className="mx-ticket">
          <p className="mx-ticketHead">{w.say('T20')}</p>
          <div className="mx-hidden" data-open="">
            <p>{w.say('T21')}</p>
          </div>
        </div>
        <p className="jn-lead">{w.say('T22')}</p>
        <p className="mx-link">{w.say('T23')}</p>
      </Panel>
      <Panel index={4} name="Album" className="jn-album">
        <h2 className="jn-title jn-small">{w.say('T24')}</h2>
        <AlbumBoard w={w} empty="T25" fallback={noPhoto} />
        <span className="jn-button">{w.say('T33')}</span>
      </Panel>
      <Panel index={5} name="Pháo Giấy" className="mx-party">
        <h2 className="jn-title jn-small">{w.say('T26')}</h2>
        <Popper />
        <p className="jn-lead">{w.say('T27')}</p>
        <p className="mx-poster">{w.say('T28')}</p>
        <span className="jn-button">{w.say('T29')}</span>
      </Panel>
      <Panel index={6} name="Lá Thư" className="jn-final">
        <LinerNotes w={w} />
        <span className="jn-button jn-ghost jn-replay">{w.say('T32')}</span>
      </Panel>
    </>
  );
}
