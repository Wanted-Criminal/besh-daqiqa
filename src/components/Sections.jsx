import { useState } from 'react'
import Rv from './Rv.jsx'

const PROMISE = [
  ['Oldindan tayyor', 'Eng koʻp buyurtma qilinadigan taomlar doim issiq holda turadi.'],
  ['Bitta oshxona', 'Buyurtma toʻgʻridan-toʻgʻri oshpazga tushadi, oraliq yoʻq.'],
  ['Kechiksak, bepul', 'Besh daqiqadan oshsa, buyurtma narxi qaytariladi.'],
]
const REVIEWS = [
  ['★★★★★', 'Tushlikka chiqdim, buyurtma berib telefonga qaradim, osh allaqachon stolda edi.', 'Aziza, Yunusobod'],
  ['★★★★★', 'Somsalari issiq va xamiri yupqa. Ofisga ham tez olib kelishdi.', 'Jasur, Chilonzor'],
  ['★★★★☆', 'Lagʻmon mazali, porsiyasi katta. Bolalar bilan kelsak ham kutmaymiz.', 'Malika, Mirobod'],
]
const FAQ = [
  ['5 daqiqa qanday hisoblanadi?', 'Buyurtma qabul qilingan paytdan taom sizga yetib borguncha.'],
  ['Yetkazib berish pullikmi?', 'Restoran ichida va yaqin atrofda (1 km gacha) bepul. Uzoqroqqa narx buyurtma paytida koʻrsatiladi.'],
  ['Qanday toʻlash mumkin?', 'Naqd, Uzcard, Humo va Click orqali.'],
  ['Halol goʻsht ishlatiladimi?', 'Ha, barcha goʻsht halol sertifikatli yetkazib beruvchilardan olinadi.'],
]

export function Band() {
  return (
    <div className="band"><div className="wrap">
      <h2>Nega bunchalik tez?</h2>
      <div className="promise">
        {PROMISE.map(([t, d]) => <Rv key={t}><b>{t}</b>{d}</Rv>)}
      </div>
    </div></div>
  )
}

export function Reviews() {
  return (
    <section id="fikr">
      <h2>Mehmonlar nima deydi</h2>
      <p className="sub">Namunaviy fikrlar. Oʻzingizniki bilan almashtiring.</p>
      <div className="grid">
        {REVIEWS.map(([s, t, n]) => (
          <Rv key={n} className="rev"><div className="stars">{s}</div><p>{t}</p><b>{n}</b></Rv>
        ))}
      </div>
    </section>
  )
}

export function Reserve() {
  const [f, setF] = useState({ name: '', phone: '', guests: '2 kishi', time: '19:00' })
  const [msg, setMsg] = useState('')
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value })
  const submit = () => {
    if (!f.name.trim() || f.phone.trim().length < 7) { setMsg('Ism va telefon raqamini toʻliq kiriting.'); return }
    setMsg(`${f.name.trim()}, stolingiz ${f.time} ga band qilindi. Tez orada qoʻngʻiroq qilamiz.`)
  }
  return (
    <section id="band">
      <h2>Stol band qilish</h2>
      <p className="sub">Oilaviy yoki doʻstlar davrasi uchun joy ajratib qoʻyamiz.</p>
      <div className="form">
        <input placeholder="Ismingiz" aria-label="Ismingiz" value={f.name} onChange={set('name')} />
        <input type="tel" placeholder="Telefon raqami" aria-label="Telefon raqami" value={f.phone} onChange={set('phone')} />
        <select aria-label="Mehmonlar soni" value={f.guests} onChange={set('guests')}>
          <option>2 kishi</option><option>4 kishi</option><option>6 kishi</option><option>8 va undan koʻp</option>
        </select>
        <input type="time" aria-label="Vaqt" value={f.time} onChange={set('time')} />
        <button className="btn" onClick={submit}>Stol band qilish</button>
        <p id="rmsg" aria-live="polite">{msg}</p>
      </div>
    </section>
  )
}

export function Faq() {
  return (
    <section>
      <h2>Koʻp soʻraladigan savollar</h2>
      <p className="sub"></p>
      {FAQ.map(([q, a]) => <Rv as="details" key={q}><summary>{q}</summary><p>{a}</p></Rv>)}
    </section>
  )
}

export function Footer() {
  return (
    <footer><div className="wrap">
      <div><div className="logo"><i>5</i>Besh Daqiqa</div><p>Toshkent, Amir Temur koʻchasi 12</p></div>
      <div><p>Har kuni 08:00–23:00</p><p>+998 71 000 00 00</p></div>
    </div></footer>
  )
}
