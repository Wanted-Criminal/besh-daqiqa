import { money } from './Menu.jsx'

export default function CartBar({ count, sum, sent, onClear, onOrder }) {
  return (
    <div id="bar" className={count > 0 ? 'show' : ''}>
      <div><b key={count} className="bump">{count} ta taom</b> · <span>{money(sum)}</span> soʻm</div>
      <div className="btns">
        <button className="add" id="clr" onClick={onClear}>Tozalash</button>
        <button className="btn" onClick={onOrder}>{sent ? 'Buyurtma yuborildi' : 'Buyurtma berish'}</button>
      </div>
    </div>
  )
}
