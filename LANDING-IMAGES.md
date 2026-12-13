# Ino landing — image brief

The landing page (`/`) shows a labelled placeholder (🖼 id · size) wherever an image is still missing.
This file lists every slot, with the prompt to generate it and where to put it.

## How to add an image

1. Generate the image with the prompt of its slot (GPT image / any model). Keep the exact size.
2. Export as **WebP** (quality ~82) and save it as `public/landing/<id>.webp`, for example `public/landing/hero-sky.webp`.
3. In `src/components/landing/images.ts`, set `ready: true` for that id. The placeholder is replaced automatically.

### Notes for the image model

- Brand colours: violet **#694FFD** (primary), magenta **#C93EFE** (secondary), soft lavender backgrounds.
- The site is Persian (RTL).
- App screens in the phone mockups are **not** images: they are coded from the Figma app design (`src/components/landing/app-screens.tsx`).
- Photos: no text, no logos, no watermarks. Keep the light soft and premium.

| id | size | where it appears |
|---|---|---|
| `hero-sky` | 2400×1400 | پس‌زمینه‌ی بخش اول (Hero) پشت گوشی‌ها |
| `cat-hair` | 1200×1500 | کارت دسته‌بندی «سالن مو» |
| `cat-nail` | 1200×1500 | کارت دسته‌بندی «ناخن» |
| `cat-barber` | 1200×1500 | کارت دسته‌بندی «آرایشگاه مردانه» |
| `cat-skin` | 1200×1500 | کارت دسته‌بندی «پوست و اسپا» |
| `salon-owner` | 1200×1500 | بخش «برای سالن‌ها» (پس‌زمینه‌ی تیره) کنار داشبورد |
| `og-cover` | 1200×630 | تصویر اشتراک‌گذاری در شبکه‌های اجتماعی (og:image) — روی صفحه دیده نمی‌شود |

---

## `hero-sky`

- **File:** `public/landing/hero-sky.webp`
- **Size:** 2400×1400
- **Where:** پس‌زمینه‌ی بخش اول (Hero) پشت گوشی‌ها
- **Alt:** آسمان روشن با ابرهای نرم

**Prompt**

```text
Dreamy soft sky background for a SaaS landing hero: pale lavender at the top fading into light periwinkle blue, large fluffy white volumetric clouds rising from the bottom third, gentle morning light, very airy and calm, slight film grain, no sun disk, no birds, no text, lots of empty space in the upper middle for a headline, colors harmonious with violet #694FFD, ultra wide 2400x1400, photographic but soft and minimal.
```

## `cat-hair`

- **File:** `public/landing/cat-hair.webp`
- **Size:** 1200×1500
- **Where:** کارت دسته‌بندی «سالن مو»
- **Alt:** سالن مو

**Prompt**

```text
Editorial close-up photo of a stylist blow-drying a woman's glossy long brown hair in a bright minimal modern salon, soft natural window light, warm neutral tones with a subtle lavender cast, shallow depth of field, calm and premium mood, no visible faces in focus, no text, no logos, vertical 4:5, 1200x1500.
```

## `cat-nail`

- **File:** `public/landing/cat-nail.webp`
- **Size:** 1200×1500
- **Where:** کارت دسته‌بندی «ناخن»
- **Alt:** سالن ناخن

**Prompt**

```text
Close-up editorial photo of hands with elegant glossy lavender gel manicure resting on a soft cream fabric, a few small pastel nail-polish bottles nearby, soft diffused light, minimal premium beauty aesthetic, subtle violet tones, no text, no logos, vertical 4:5, 1200x1500.
```

## `cat-barber`

- **File:** `public/landing/cat-barber.webp`
- **Size:** 1200×1500
- **Where:** کارت دسته‌بندی «آرایشگاه مردانه»
- **Alt:** آرایشگاه مردانه

**Prompt**

```text
Editorial photo of a barber giving a clean skin fade to a man in a modern minimal barbershop, matte black chair, warm wood and soft gray tones, gentle side light, focus on the scissors and hair, faces partially out of frame, premium calm mood, no text, no logos, vertical 4:5, 1200x1500.
```

## `cat-skin`

- **File:** `public/landing/cat-skin.webp`
- **Size:** 1200×1500
- **Where:** کارت دسته‌بندی «پوست و اسپا»
- **Alt:** مراقبت پوست و اسپا

**Prompt**

```text
Editorial photo of a relaxed woman receiving a hydrating facial treatment, eyes closed, white towel headband, soft clean spa interior, airy white and pale lavender palette, soft diffused light, serene premium skincare mood, no text, no logos, vertical 4:5, 1200x1500.
```

## `salon-owner`

- **File:** `public/landing/salon-owner.webp`
- **Size:** 1200×1500
- **Where:** بخش «برای سالن‌ها» (پس‌زمینه‌ی تیره) کنار داشبورد
- **Alt:** مدیر یک سالن زیبایی در سالن خودش

**Prompt**

```text
Portrait of a confident Iranian woman in her 30s, owner of a modern beauty salon, wearing a stylish black outfit and a loose light scarf, standing in her bright minimal salon holding a tablet, warm friendly smile, soft natural light, blurred salon chairs and mirrors in the background, premium editorial photography, no text, no logos, vertical 4:5, 1200x1500.
```

## `og-cover`

- **File:** `public/landing/og-cover.webp`
- **Size:** 1200×630
- **Where:** تصویر اشتراک‌گذاری در شبکه‌های اجتماعی (og:image) — روی صفحه دیده نمی‌شود
- **Alt:** اینو — رزرو آنلاین نوبت سالن‌های زیبایی

**Prompt**

```text
Social share cover 1200x630: soft lavender-to-sky gradient background with gentle clouds, a modern smartphone at the right showing a violet beauty-booking app, left side empty space for a Persian headline (leave space, do not render text), brand colors violet #694FFD and magenta #C93EFE, clean premium minimal style.
```
