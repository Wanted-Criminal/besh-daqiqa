import { useEffect, useRef, useState } from 'react'
import { DISHES } from './data.js'
import Hero from './components/Hero.jsx'
import Menu from './components/Menu.jsx'
import CartBar from './components/CartBar.jsx'
import { Band, Reviews, Reserve, Faq, Footer } from './components/Sections.jsx'

export default function App() {
  const [cart, setCart] = useState({})
  const [left, setLeft] = useState(null) // null = buyurtma yo'q, aks holda soniyalar
  const [sent, setSent] = useState(false)
  const clock = useRef(null)

  const change = (id, d) => {
    setCart((c) => {
      const n = Math.max(0, (c[id] || 0) + d)
      const x = { ...c }
      if (n) x[id] = n; else delete x[id]
      return x
    })
    setSent(false)
  }
  const count = Object.values(cart).reduce((a, b) => a + b, 0)
  const sum = DISHES.reduce((s, d) => s + (cart[d.id] || 0) * d.price, 0)

  useEffect(() => {
    if (left === null || left <= 0) return
    const t = setTimeout(() => setLeft((l) => l - 1), 1000)
    return () => clearTimeout(t)
  }, [left])

  useEffect(() => {
    if (left === 0) { setCart({}); setSent(false) }
  }, [left])

  const order = () => {
    setLeft(300)
    setSent(true)
    clock.current?.scrollIntoView({ block: 'center', behavior: 'smooth' })
  }

  return (
    <>
      <Hero left={left} clockRef={clock} />
      <div className="wrap"><Menu cart={cart} onChange={change} /></div>
      <Band />
      <div className="wrap"><Reviews /><Reserve /><Faq /></div>
      <Footer />
      <CartBar count={count} sum={sum} sent={sent} onClear={() => { setCart({}); setSent(false) }} onOrder={order} />
    </>
  )
}
