/* ─────────────────────────────────────────────────────────────
   Landing image slots
   Every picture the landing page needs is listed here. Until an image
   exists, the page shows a labelled placeholder in its place.

   To add an image:
   1. Generate it with the prompt below (see also /LANDING-IMAGES.md).
   2. Save it as  public/landing/<id>.webp  (exact id, lowercase).
   3. Set  ready: true  for that id. Nothing else needs to change.
   ───────────────────────────────────────────────────────────── */

export type ImageSlotDef = {
  /** set to true once public/landing/<id>.webp exists */
  ready: boolean;
  /** export size in pixels */
  size: [number, number];
  /** alt text (Persian, shown to screen readers) */
  alt: string;
  /** where it appears on the page (Persian, for the team) */
  where: string;
  /** English prompt for the image model */
  prompt: string;
};

export const IMAGES = {
  "hero-sky": {
    ready: true,
    size: [2400, 1400],
    alt: "آسمان روشن با ابرهای نرم",
    where: "پس‌زمینه‌ی بخش اول (Hero) پشت گوشی‌ها",
    prompt:
      "Dreamy soft sky background for a SaaS landing hero: pale lavender at the top fading into light periwinkle blue, large fluffy white volumetric clouds rising from the bottom third, gentle morning light, very airy and calm, slight film grain, no sun disk, no birds, no text, lots of empty space in the upper middle for a headline, colors harmonious with violet #694FFD, ultra wide 2400x1400, photographic but soft and minimal.",
  },
  "cat-hair": {
    ready: true,
    size: [1200, 1500],
    alt: "سالن مو",
    where: "کارت دسته‌بندی «سالن مو»",
    prompt:
      "Editorial close-up photo of a stylist blow-drying a woman's glossy long brown hair in a bright minimal modern salon, soft natural window light, warm neutral tones with a subtle lavender cast, shallow depth of field, calm and premium mood, no visible faces in focus, no text, no logos, vertical 4:5, 1200x1500.",
  },
  "cat-nail": {
    ready: true,
    size: [1200, 1500],
    alt: "سالن ناخن",
    where: "کارت دسته‌بندی «ناخن»",
    prompt:
      "Close-up editorial photo of hands with elegant glossy lavender gel manicure resting on a soft cream fabric, a few small pastel nail-polish bottles nearby, soft diffused light, minimal premium beauty aesthetic, subtle violet tones, no text, no logos, vertical 4:5, 1200x1500.",
  },
  "cat-barber": {
    ready: true,
    size: [1200, 1500],
    alt: "آرایشگاه مردانه",
    where: "کارت دسته‌بندی «آرایشگاه مردانه»",
    prompt:
      "Editorial photo of a barber giving a clean skin fade to a man in a modern minimal barbershop, matte black chair, warm wood and soft gray tones, gentle side light, focus on the scissors and hair, faces partially out of frame, premium calm mood, no text, no logos, vertical 4:5, 1200x1500.",
  },
  "cat-skin": {
    ready: true,
    size: [1200, 1500],
    alt: "مراقبت پوست و اسپا",
    where: "کارت دسته‌بندی «پوست و اسپا»",
    prompt:
      "Editorial photo of a relaxed woman receiving a hydrating facial treatment, eyes closed, white towel headband, soft clean spa interior, airy white and pale lavender palette, soft diffused light, serene premium skincare mood, no text, no logos, vertical 4:5, 1200x1500.",
  },
  "salon-owner": {
    ready: true,
    size: [1200, 1500],
    alt: "مدیر یک سالن زیبایی در سالن خودش",
    where: "بخش «برای سالن‌ها» (پس‌زمینه‌ی تیره) کنار داشبورد",
    prompt:
      "Portrait of a confident Iranian woman in her 30s, owner of a modern beauty salon, wearing a stylish black outfit and a loose light scarf, standing in her bright minimal salon holding a tablet, warm friendly smile, soft natural light, blurred salon chairs and mirrors in the background, premium editorial photography, no text, no logos, vertical 4:5, 1200x1500.",
  },
  "og-cover": {
    ready: true,
    size: [1200, 630],
    alt: "اینو — رزرو آنلاین نوبت سالن‌های زیبایی",
    where: "تصویر اشتراک‌گذاری در شبکه‌های اجتماعی (og:image) — روی صفحه دیده نمی‌شود",
    prompt:
      "Social share cover 1200x630: soft lavender-to-sky gradient background with gentle clouds, a modern smartphone at the right showing a violet beauty-booking app, left side empty space for a Persian headline (leave space, do not render text), brand colors violet #694FFD and magenta #C93EFE, clean premium minimal style.",
  },
} satisfies Record<string, ImageSlotDef>;

export type ImageId = keyof typeof IMAGES;
