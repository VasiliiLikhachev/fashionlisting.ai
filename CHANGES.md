# AImage — Change Log

## 2026-07-02

### Деплой на Vercel

- Создан `vercel.json` с rewrites: `/` → `ui_kits/website/index.html`, `/images/:path*` → `ui_kits/website/images/:path*`
- Проект задеплоен как статический сайт: **https://aimage-eta.vercel.app**
- Alias: `aimage-eta.vercel.app` (стабильная ссылка, не меняется при каждом деплое)

---

### CTR-плашки на before/after изображениях

**Задача:** показывать CTR не как текст под картинкой, а как плашку поверх фото в левом верхнем углу.

**Добавлен CSS:**
```css
.ctr-badge        — базовый стиль: mono-шрифт, highlighter-yellow фон, position: absolute top-left
.ctr-badge.pending    — тёмный полупрозрачный фон (#0B0B0D 55%), белый текст (для неподтверждённых данных)
.ctr-badge.ctr-before — красный фон (#c62828), белый текст (низкое CTR)
.ctr-badge.ctr-after  — зелёный фон (#2e7d32), белый текст (высокое CTR)
```

**Hero before/after слайдер (`ba-card`):**
- `ba-after` → `z-index: 1`, `ba-before` → `z-index: 2` — создаёт отдельные stacking context для каждого слоя, чтобы badge не вырывался наружу
- `ba-divider` поднят до `z-index: 3`
- В слой `ba-after`: `<span class="ctr-badge ctr-after">CTR 4.5%</span>`
- В слой `ba-before`: `<span class="ctr-badge ctr-before">CTR 1.5%</span>`
- Эффект: при движении слайдера значение меняется в одной точке (top-left угол)

**Блок "Results by category" (`.cases`):**
- `.case .split` → добавлено `position: relative`
- Удалён `.ctr` div из `.body` (CTR перенесён в плашку на изображении)
- Каждый кейс — своя плашка внутри `.ph`:

| Кейс              | Плашка before     | Плашка after              |
|-------------------|-------------------|---------------------------|
| T-shirts          | `ctr-before` · CTR 1.5% | `ctr-after` · CTR 4.5% |
| Swimwear/Lingerie | `pending` · —     | `pending` · Strong lift · pending |
| Jeans/Bottoms     | —                 | `pending` · Data pending  |
| Dresses           | —                 | `pending` · Data pending  |

---

### Открытые задачи

- [ ] Загрузить реальные фотографии товаров (сейчас placeholders)
- [ ] Подтвердить метрики: swimwear lift, jeans/dresses CTR — заменить `pending` плашки на реальные цифры
- [ ] Финальные шрифты (сейчас Hanken Grotesk вместо Aeonik/Helvetica Now)
- [ ] Подключить кастомный домен в Vercel
