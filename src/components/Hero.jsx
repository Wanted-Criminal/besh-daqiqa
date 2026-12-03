import { DISHES, osh, somsa, lagmon } from '../data.js'

const STEPS = ['Qabul', 'Tayyor', 'Yoʻlda', 'Qoʻlingizda']
const LABELS = ['Buyurtmangiz qabul qilindi', 'Oshpaz taomni tayyorlamoqda', 'Kuryer yoʻlda', 'Yoqimli ishtaha!']
const fmt = (s) => '0' + Math.floor(s / 60) + ':' + ('0' + (s % 60)).slice(-2)

export default function Hero({ left, clockRef }) {
  const idx = left === null ? -1 : left > 240 ? 0 : left > 150 ? 1 : left > 0 ? 2 : 3
  const names = DISHES.slice(0, 8).map((d) => d.name)
  return (
    <>
      <header className="hero"><div className="wrap">
        <nav>
          <div className="logo"><i>5</i>Besh Daqiqa</div>
          <div><a href="#menyu">Menyu</a><a href="#fikr">Fikrlar</a><a href="#band">Stol band qilish</a></div>
        </nav>
        <div className="hg">
          <div>
            <h1>Taom besh daqiqada qoʻlingizda</h1>
            <p>Osh, somsa, lagʻmon va shashlik oldindan tayyor turadi. Tanlang, buyurtma bering, issiq holda yetkazamiz.</p>
            <a className="btn" href="#menyu">Taom tanlash</a>
          </div>
          <div className="cl">
            <img className="c1" src={osh} alt="Osh" />
            <img className="c2" src={somsa} alt="Somsa" />
            <img className="c3" src={lagmon} alt="Lagʻmon" />
            <div className={'clock' + (left > 0 ? ' live' : '')} ref={clockRef} aria-live="polite">
              <small>{idx < 0 ? 'Buyurtmadan keyin hisoblash boshlanadi' : LABELS[idx]}</small>
              <div className="t">{fmt(left === null ? 300 : Math.max(left, 0))}</div>
              <div className="steps">{STEPS.map((s, j) => <i key={s} className={j <= idx ? 'on' : ''}>{s}</i>)}</div>
            </div>
          </div>
        </div>
      </div></header>
      <div className="mq" aria-hidden="true"><div>
        {[...names, ...names].map((n, i) => <span key={i}>{n}</span>)}
      </div></div>
    </>
  )
}
