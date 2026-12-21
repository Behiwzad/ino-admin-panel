/* All landing copy and numbers in one place, so marketing can edit them without touching layout.
   ⚠️ The figures below are placeholders — replace them with Ino's real numbers before launch. */

/* TEMP placeholder links so the buttons are live (hover/animation testable).
   Replace with the real store URLs before launch, e.g.
   https://cafebazaar.ir/app/<package>  and  https://myket.ir/app/<package> */
export const STORE_LINKS: Record<"bazaar" | "myket" | "web", string | null> = {
  bazaar: "#download",
  myket: "#download",
  web: "#download",
};

export const NAV = [
  { href: "#features", label: "امکانات" },
  { href: "#categories", label: "دسته‌بندی‌ها" },
  { href: "#how", label: "چطور کار می‌کند" },
  { href: "#business", label: "برای سالن‌ها" },
  { href: "#faq", label: "سوالات" },
];

export const STATS = [
  { value: 2500, suffix: "+", label: "سالن و مرکز زیبایی فعال" },
  { value: 1.2, suffix: " میلیون", label: "نوبت رزرو شده", decimals: 1 },
  { value: 4.8, suffix: "", label: "میانگین امتیاز کاربران", decimals: 1 },
  { value: 32, suffix: "", label: "شهر در سراسر ایران" },
];

export const CATEGORIES = [
  { id: "cat-hair", title: "سالن مو", desc: "کوتاهی، رنگ، براشینگ و کراتین", count: "۸۴۰+ سالن" },
  { id: "cat-nail", title: "ناخن", desc: "کاشت، ژلیش، مانیکور و پدیکور", count: "۵۲۰+ سالن" },
  { id: "cat-barber", title: "آرایشگاه مردانه", desc: "اصلاح مو، ریش و فید", count: "۶۱۰+ آرایشگاه" },
  { id: "cat-skin", title: "پوست و اسپا", desc: "پاکسازی، هیدروفیشیال و ماساژ", count: "۳۳۰+ مرکز" },
] as const;

export const ALL_TYPES = [
  "سالن مو",
  "سالن زیبایی",
  "ناخن",
  "آرایشگاه مردانه",
  "مراقبت پوست",
  "اسپا و سونا",
  "مرکز ماساژ",
  "مرکز لیزر",
  "فیزیوتراپی",
  "باشگاه ورزشی",
  "خدمات حیوانات خانگی",
  "میکاپ و شینیون",
  "اکستنشن مژه",
  "اصلاح ابرو",
];

export const STEPS = [
  { n: "۱", title: "سالن دلخواهت رو پیدا کن", desc: "بر اساس محله، خدمت، قیمت و امتیاز جست‌وجو کن و نمونه‌کارها رو ببین.", app: "home" as const },
  { n: "۲", title: "روز و ساعت رو انتخاب کن", desc: "زمان‌های خالی هر آرایشگر به‌صورت زنده نمایش داده می‌شه؛ بدون تماس و انتظار.", app: "time" as const },
  { n: "۳", title: "رزرو کن و خیالت راحت باشه", desc: "پرداخت امن، رسید آنی و یادآوری قبل از نوبت. لغو و جابه‌جایی هم با یک لمس.", app: "appointment" as const },
] as const;

export const BUSINESS_POINTS = [
  "نوبت‌دهی آنلاین ۲۴ ساعته، حتی وقتی سالن تعطیله",
  "تقویم هوشمند برای همه‌ی آرایشگرها و صندلی‌ها",
  "کاهش نوبت‌های سوخته با بیعانه و یادآوری خودکار",
  "تسویه‌ی منظم درآمد و گزارش مالی شفاف",
  "دیده‌شدن توسط هزاران مشتری تازه در محله‌ی خودت",
];

export const TESTIMONIALS = [
  { name: "سارا محمدی", role: "کاربر · تهران", text: "قبلاً برای یه نوبت ناخن باید ده بار زنگ می‌زدم. الان شب ساعت ۱۲ هم می‌تونم رزرو کنم و صبح فقط برم.", hue: 262 },
  { name: "مریم کریمی", role: "مدیر سالن رز · تبریز", text: "از وقتی روی اینو اومدیم، نوبت‌های خالی وسط هفته تقریباً پر می‌شن و نوبت سوخته خیلی کم شده.", hue: 320 },
  { name: "علی رضایی", role: "کاربر · اصفهان", text: "زمان‌های خالی آرایشگر رو زنده می‌بینم، همین کافیه. دیگه پشت در منتظر نمی‌مونم.", hue: 210 },
  { name: "نگار احمدی", role: "کاربر · شیراز", text: "نظرات واقعی و نمونه‌کارها کمکم کرد سالن خوب پیدا کنم. یادآوری قبل نوبت هم عالیه.", hue: 150 },
  { name: "حمید نوری", role: "صاحب باربرشاپ · تهران", text: "پنل سالن ساده‌ست؛ هر آرایشگر تقویم خودش رو داره و تسویه‌ها هم به‌موقع انجام می‌شه.", hue: 30 },
  { name: "الهام صادقی", role: "کاربر · مشهد", text: "کیف پول و کش‌بک رو خیلی دوست دارم. برای کراتین مو کلی تخفیف گرفتم.", hue: 290 },
  { name: "پریسا جعفری", role: "مدیر مرکز پوست · کرج", text: "مشتری‌های جدیدی پیدا کردیم که قبلاً اصلاً ما رو نمی‌شناختن. پشتیبانی هم همیشه در دسترسه.", hue: 190 },
  { name: "رضا حسینی", role: "کاربر · تهران", text: "لغو و جابه‌جایی نوبت خیلی راحته. دیگه لازم نیست به کسی توضیح بدم.", hue: 0 },
];

export const FAQ = [
  { q: "استفاده از اینو برای مشتری‌ها هزینه داره؟", a: "نه. نصب و استفاده از اپلیکیشن اینو برای مشتری‌ها کاملاً رایگانه و هزینه‌ای جز قیمت خدمت سالن پرداخت نمی‌کنید." },
  { q: "اگه نتونم سر نوبت برم چی می‌شه؟", a: "تا قبل از مهلت لغو هر سالن، می‌تونید نوبت رو از داخل اپ لغو یا جابه‌جا کنید و بیعانه به کیف پولتون برمی‌گرده." },
  { q: "پرداخت در اینو امنه؟", a: "فقط بیعانه آنلاین و از درگاه بانکی یا کیف پول پرداخت می‌شه و باقی مبلغ رو در سالن می‌دید و اطلاعات کارت شما نزد اینو ذخیره نمی‌شه." },
  { q: "چطور سالنم رو در اینو ثبت کنم؟", a: "فرم ثبت سالن رو پر کنید؛ کارشناسان ما مدارک رو بررسی می‌کنن و معمولاً ظرف ۴۸ ساعت سالن شما فعال می‌شه." },
  { q: "کارمزد اینو برای سالن‌ها چقدره؟", a: "ثبت سالن رایگانه و فقط از نوبت‌هایی که از طریق اینو انجام می‌شه کارمزد کمی کسر می‌شه. جزئیات در زمان ثبت‌نام نمایش داده می‌شه." },
  { q: "اینو در کدوم شهرها فعاله؟", a: "اینو در حال حاضر در بیش از ۳۰ شهر ایران فعاله و هر ماه شهرهای جدیدی اضافه می‌شن." },
];

/* Social profiles: an icon shows in the footer only once its URL is set. */
export const SOCIAL: { instagram: string | null; telegram: string | null; linkedin: string | null } = {
  instagram: null,
  telegram: null,
  linkedin: null,
};

/* "#…" = a section of the landing page, "/…" = its own page */
export const FOOTER = [
  { title: "اینو", links: [{ href: "/about", label: "درباره ما" }, { href: "/contact", label: "تماس با ما" }, { href: "#faq", label: "سوالات متداول" }] },
  { title: "خدمات", links: [{ href: "#download", label: "دانلود اپلیکیشن" }, { href: "#categories", label: "دسته‌بندی‌ها" }, { href: "#business", label: "برای سالن‌ها" }] },
  {
    title: "قوانین",
    links: [
      { href: "/terms", label: "قوانین و مقررات" },
      { href: "/privacy", label: "حریم خصوصی" },
      { href: "/refund", label: "لغو و بازگشت وجه" },
      { href: "/salon-terms", label: "شرایط همکاری سالن‌ها" },
    ],
  },
];
