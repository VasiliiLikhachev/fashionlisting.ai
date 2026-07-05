# Картинки лендинга AImage

Все файлы — в этой папке `ui_kits/website/images/`. Имя должно совпадать **точно**, включая расширение.
Пока файла нет — на его месте цветной плейсхолдер с подписью. Как только файл появляется — он встаёт сам, перезагрузка не нужна.

Легенда статуса: ✅ есть · ⬜ нет (плейсхолдер)

---

## HERO — лента / мозаика вариантов (формат .png, вертикаль 3:4)
Один товар в разных сгенерированных вариантах. Используются и в бегущей ленте (marquee), и в мозаике (wall).

| Файл | Где | Статус |
|---|---|---|
| `hero-01.png` | Variant 01 | ✅ |
| `hero-02.png` | Variant 02 — помечен «Winner» | ✅ |
| `hero-03.png` | Variant 03 | ✅ |
| `hero-04.png` | Variant 04 | ✅ |
| `hero-05.png` | Variant 05 | ⬜ |
| `hero-06.png` | Variant 06 | ✅ |
| `hero-07.png` | Variant 07 | ✅ |
| `hero-08.png` | Variant 08 | ✅ |
| `hero-09.png` | Variant 09 | ✅ |
| `hero-10.png` | Variant 10 | ⬜ |
| `hero-11.png` | Variant 11 | ✅ |
| `hero-12.png` | Variant 12 | ⬜ |

## HERO — слайдер before/after (формат .png, вертикаль 4:5)
Перетаскиваемое сравнение в правой части первого экрана. Пара кадров одного товара.

| Файл | Где | Статус |
|---|---|---|
| `hero-before.png` | Левая часть слайдера (исходник) | ✅ |
| `hero-after.png` | Правая часть слайдера (наша версия) | ✅ |

---

## Блоки-пары — раздел Approach (формат .jpg, вертикаль 4:5)

| Файл | Блок | Статус |
|---|---|---|
| `pair-test.jpg` | «We don't guess — we test» — несколько вариантов товара | ⬜ |
| `hard-category.jpg` | «We win the hard categories» — купальники / нижнее бельё | ⬜ |
| `results.jpg` | «Real numbers» — коллаж результатов / CTR по категориям | ⬜ |
| `trust.jpg` | «Trusted with the catalog» — работа для брендов | ⬜ |

---

## Cases — результаты по категориям (формат .jpg, квадрат, по паре before/after)

| Файл | Категория | Статус |
|---|---|---|
| `case-tshirts-before.jpg` / `case-tshirts-after.jpg` | T-shirts | ⬜ |
| `case-swim-before.jpg` / `case-swim-after.jpg` | Swimwear / Lingerie | ⬜ |
| `case-jeans-before.jpg` / `case-jeans-after.jpg` | Jeans / Bottoms | ⬜ |
| `case-dresses-before.jpg` / `case-dresses-after.jpg` | Dresses | ⬜ |

---

## Portfolio — сетка 8 плиток (формат .jpg, вертикаль 3:4)

| Файл | Плитка | Статус |
|---|---|---|
| `portfolio-womens.jpg` | Women's apparel | ⬜ |
| `portfolio-mens.jpg` | Men's apparel | ⬜ |
| `portfolio-footwear.jpg` | Footwear | ⬜ |
| `portfolio-swimwear.jpg` | Swimwear / Lingerie | ⬜ |
| `portfolio-jeans.jpg` | Jeans / Bottoms | ⬜ |
| `portfolio-dresses.jpg` | Dresses | ⬜ |
| `portfolio-outerwear.jpg` | Outerwear | ⬜ |
| `portfolio-editorial.jpg` | Editorial | ⬜ |

---

### Итого
- ✅ Загружено: 11 (hero-01–04, 06–09, 11 + hero-before/after)
- ⬜ Осталось: 23 (hero-05/10/12 + 4 пары + 8 cases + 8 portfolio)

> Примечание: hero-плитки в коде ждут `.png`, остальные блоки — `.jpg`. Если удобнее грузить всё в `.png` — скинь как есть и скажи, поправлю расширения в коде разом.
