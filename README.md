# Besh Daqiqa — restoran sayti (React + Vite)

Talab: Node.js 20.19 yoki yangiroq.

```
npm install
npm run dev      # http://localhost:5173
npm run build    # tayyor sayt dist/ papkasiga
npm run preview
```

## Tuzilma
- `src/data.js` — taomlar ro'yxati (`DISHES`) va kategoriyalar (`CATS`). Yangi taom shu yerga qo'shiladi.
- `src/App.jsx` — savat va taymer holati
- `src/components/` — Hero, Menu, CartBar, Sections (fikrlar, stol band qilish, savol-javob), Rv (paydo bo'lish animatsiyasi)
- `src/style.css` — uslublar
- `src/assets/photos/` — taom rasmlari

Rasmi yo'q taom uchun `emoji` maydoni ishlatiladi. Rasm qo'shish: faylni `src/assets/photos/` ga tashlab, `data.js` da import qiling va taomga `photo:` maydonini yozing.

## GitHub Pages
`main` ga push qilsangiz sayt avtomatik joylanadi (`.github/workflows/deploy.yml`).
Repository Settings → Pages → Source: **GitHub Actions**.
