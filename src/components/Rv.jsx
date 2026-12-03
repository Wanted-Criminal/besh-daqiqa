import { useEffect, useRef, useState } from 'react'

// Ekranga kirganda yumshoq paydo bo'ladigan o'ram
export default function Rv({ as: T = 'div', className = '', children, ...rest }) {
  const ref = useRef(null)
  const [on, setOn] = useState(false)
  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) { setOn(true); return }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) { setOn(true); io.disconnect() }
    }, { threshold: 0.12 })
    io.observe(el)
    return () => io.disconnect()
  }, [])
  return <T ref={ref} className={`${className} rv${on ? ' in' : ''}`} {...rest}>{children}</T>
}
