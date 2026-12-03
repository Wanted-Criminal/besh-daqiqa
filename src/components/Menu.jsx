import { useState } from 'react'
import { DISHES, CATS, shashlik } from '../data.js'
import Rv from './Rv.jsx'

export const money = (n) => n.toLocaleString('ru-RU')

function Ctl({ id, n, onChange }) {
  if (!n) return <button className="add" onClick={() => onChange(id, 1)}>Qoʻshish</button>
  return (
    <>
      <button className="sq" aria-label="Kamaytirish" onClick={() => onChange(id, -1)}>−</button>
      <b>{n}</b>
      <button className="sq" aria-label="Koʻpaytirish" onClick={() => onChange(id, 1)}>+</button>
    </>
  )
}

function Dish({ d, n, onChange }) {
  return (
    <Rv as="article" className="dish">
      <div className="ph">
        {d.hot && <span className="bd">Mashhur</span>}
        {d.photo
          ? <img src={d.photo} alt={d.name} />
          : <div className="em" role="img" aria-label={d.name}>{d.emoji}</div>}
      </div>
      <div className="in">
        <h3>{d.name}</h3>
        <p>{d.desc}</p>
        <div className="row">
          <span className="pr">{money(d.price)} soʻm</span>
          <div className="ctl"><Ctl id={d.id} n={n} onChange={onChange} /></div>
        </div>
      </div>
    </Rv>
  )
}

export default function Menu({ cart, onChange }) {
  const [f, setF] = useState('')
  const list = DISHES.filter((d) => !f || d.cat === f)
  return (
    <>
      <section id="menyu">
        <h2>Bugungi menyu</h2>
        <p className="sub">Narxlar soʻmda. Qoʻshish tugmasini bosing, savat pastda chiqadi.</p>
        <div className="chips">
          {CATS.map(([k, label]) => (
            <button key={k} className={'chip' + (f === k ? ' on' : '')} onClick={() => setF(k)}>{label}</button>
          ))}
        </div>
        <div className="grid">
          {list.map((d) => <Dish key={d.id} d={d} n={cart[d.id] || 0} onChange={onChange} />)}
        </div>
      </section>
      <section>
        <Rv className="feat">
          <img src={shashlik} alt="Shashlik" />
          <div className="tx">
            <span className="tag">Kunning taomi</span>
            <h2>Koʻmirda pishgan shashlik</h2>
            <p>Yumshoq goʻsht, nordon piyoz va yangi koʻkat. Buyurtma bersangiz, besh daqiqada stolda.</p>
            <button className="btn" onClick={() => onChange(3, 1)}>Savatga qoʻshish · 15 000 soʻm</button>
          </div>
        </Rv>
      </section>
    </>
  )
}
