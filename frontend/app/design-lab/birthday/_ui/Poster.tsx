import type { CSSProperties, ReactNode } from 'react';
import { type Greeting, type InviteConcept, art, formatDate, moodOf } from '../data';
import styles from './poster.module.css';
export type Mark = (field: string, value: ReactNode) => ReactNode;
const plain: Mark = (_, value) => value;
const roman = (value: number) => {
  let rest = value;
  return ([[100, 'C'], [90, 'XC'], [50, 'L'], [40, 'XL'], [10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']] as const).reduce((out, [n, s]) => {
    while (rest >= n) {
      out += s;
      rest -= n;
    }
    return out;
  }, '');
};
// Mỗi phong cách có bố cục chữ riêng, không chỉ đổi màu
export function Poster({ concept, mark = plain, eager }: { concept: InviteConcept; mark?: Mark; eager?: boolean }) {
  const mood = moodOf(concept.mood);
  const name = mark('name', concept.person || 'Tên người được mừng');
  const age = mark('age', concept.age || '?');
  // Chữ giữ chỗ chỉ hiện trong trình sửa; khách chỉ thấy thông tin thật
  const editing = mark !== plain;
  const hasDate = editing || !!formatDate(concept.date);
  const hasTime = editing || !!concept.time;
  const date = hasDate && mark('date', formatDate(concept.date) || 'Chọn ngày');
  const time = hasTime && mark('time', concept.time || 'Chọn giờ');
  const dot = hasDate && hasTime && ' · ';
  const kicker = mark('kicker', concept.kicker);
  return (
    <div className={`${styles.poster} ${styles[concept.mood]}`}>
      <img src={mood.image} alt="" loading={eager ? 'eager' : 'lazy'} />
      {concept.mood === 'pastel' && (
        <div className={styles.body}>
          <p className={styles.kicker}>{kicker}</p>
          <h3>{name}</h3>
          <p className={styles.badge}><b>{age}</b><span>tuổi</span></p>
          <p className={styles.when}>{date}{dot}{time}</p>
        </div>
      )}
      {concept.mood === 'romantic' && (
        <div className={styles.body}>
          <p className={styles.when}>{date}{hasDate && hasTime && ', lúc '}{time}</p>
          <h3>{name}</h3>
          <p className={styles.kicker}>{kicker}</p>
          <p className={styles.sub}>mừng tuổi {age}</p>
        </div>
      )}
      {concept.mood === 'luxury' && (
        <div className={styles.body}>
          <p className={styles.kicker}>{kicker}</p>
          <p className={styles.roman}>{concept.age ? roman(concept.age) : '?'}</p>
          <h3>{name}</h3>
          <p className={styles.sub}>Sinh nhật lần thứ {age}</p>
          <p className={styles.when}>{date} {hasDate && hasTime && <i />} {time}</p>
        </div>
      )}
      {concept.mood === 'kawaii' && (
        <div className={styles.body}>
          <p className={styles.kicker}>{kicker}</p>
          <h3>{name}</h3>
          <p className={styles.badge}><b>{age}</b> tuổi</p>
          <p className={styles.when}>{date}{dot}{time}</p>
        </div>
      )}
      {concept.mood === 'fantasy' && (
        <div className={styles.body}>
          <p className={styles.kicker}>{kicker}</p>
          <h3>{name}</h3>
          <p className={styles.sub}>{age} tuổi</p>
          <p className={styles.when}>{date}{dot}{time}</p>
        </div>
      )}
      {concept.mood === 'minimal' && (
        <div className={styles.body}>
          <p className={styles.big}>{age}</p>
          <h3>{name}</h3>
          <dl>
            {hasDate && <div><dt>Ngày</dt><dd>{date}</dd></div>}
            {hasTime && <div><dt>Giờ</dt><dd>{time}</dd></div>}
          </dl>
          <p className={styles.kicker}>{kicker}</p>
        </div>
      )}
      {concept.mood === 'playful' && (
        <div className={styles.body}>
          <p className={styles.big}>{age}</p>
          <h3>{name}</h3>
          <p className={styles.kicker}>{kicker}</p>
          <p className={styles.when}>{date}{dot}{time}</p>
        </div>
      )}
    </div>
  );
}

export function GreetCover({ greeting, mark = plain, message }: { greeting: Greeting; mark?: Mark; message?: string }) {
  const id = greeting.id;
  return (
    <div className={`${styles.cover} ${styles[id]}`} style={{ '--tint': greeting.tint, '--ink': greeting.ink } as CSSProperties}>
      {id === 'hopQuaLua' && <img className={styles.full} src={art('giftClosed')} alt="" loading="lazy" />}
      {id === 'namNen' && (
        <>
          <img className={styles.full} src={art('cake')} alt="" loading="lazy" />
          {[37.2, 43.6, 50, 56.3, 62.4].map((x) => (
            <span key={x} className={styles.flame} style={{ left: `${x}%` }} />
          ))}
        </>
      )}
      {id === 'thuChuaNoi' && (
        <>
          <img className={styles.full} src={art('letter')} alt="" loading="lazy" />
          <p className={styles.ink}>{mark('message', message || 'Có những điều mình định nói từ lâu lắm rồi…')}</p>
        </>
      )}
      {id === 'cuonPhim' && (
        <>
          <figure><img src={art('memory4')} alt="" loading="lazy" /><figcaption>2024</figcaption></figure>
          <figure><img src={art('memory2')} alt="" loading="lazy" /><figcaption>2022</figcaption></figure>
        </>
      )}
      {id === 'denTroi' && (
        <>
          <span className={styles.wire} />
          {[14, 38, 62, 86].map((x, i) => (
            <span key={x} className={styles.bulb} style={{ left: `${x}%`, top: `${[17, 22, 22, 17][i]}%` }} />
          ))}
          <figure><img src={art('memory6')} alt="" loading="lazy" /></figure>
        </>
      )}
      {id === 'vongQuay' && (
        <>
          <span className={styles.disc} />
          <img className={styles.discGift} src={art('giftButter')} alt="" loading="lazy" />
        </>
      )}
      {id === 'muaQua' && (
        <>
          {(['giftButter', 'star', 'giftCoral'] as const).map((n, i) => (
            <img key={n} className={styles[`drop${i}`]} src={art(n)} alt="" loading="lazy" />
          ))}
          <img className={styles.hero} src={art('bunny')} alt="" loading="lazy" />
        </>
      )}
      {id === 'yeuKhong' && (
        <>
          <img className={styles.balloon} src={art('heartBalloon')} alt="" loading="lazy" />
          <span className={styles.yesNo}><b>Có</b><i>Không</i></span>
        </>
      )}
      <h3>{greeting.name}</h3>
    </div>
  );
}
