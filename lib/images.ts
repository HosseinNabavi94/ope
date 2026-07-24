/**
 * تمام تصاویر لندینگ اوپه از همین فایل خوانده می‌شوند.
 *
 * فایل‌های موجود در `/public/images/ope/` تصاویر موقت (placeholder) هستند.
 * برای جایگزینی با عکاسی واقعی کافی است فایل‌ها را با همان نام و همان نسبت
 * ابعاد در همان مسیر جایگزین کنید — هیچ تغییری در کامپوننت‌ها لازم نیست.
 */

export interface OpeImage {
  /** مسیر فایل در پوشه public */
  src: string;
  /** متن جایگزین برای دسترس‌پذیری و سئو */
  alt: string;
}

/**
 * تصویر اصلی و ستون‌های کناری بخش هیرو.
 * دو تصویر نخست ستون نخست (سمت راست در RTL) و دو تصویر بعدی ستون دوم را می‌سازند.
 */
export const heroImages = {
  main: {
    src: "/images/ope/hero-brand.png",
    alt: "نشان اوپه و عبارت Ope Barbecue House",
  },
  side: [
    {
      src: "/images/ope/hero-side-1.jpg",
      alt: "کباب در حال پخت روی زغال در آشپزخانه اوپه",
    },
    {
      src: "/images/ope/hero-side-2.jpg",
      alt: "بشقاب مزه‌های سرد مدیترانه‌ای",
    },
    {
      src: "/images/ope/hero-side-3.jpg",
      alt: "نان تازه از تنور رستوران اوپه",
    },
    {
      src: "/images/ope/hero-side-4.jpg",
      alt: "فضای گرم و صمیمی سالن رستوران اوپه",
    },
  ],
} as const;

/** دو غذای امضای برند در بخش معرفی */
export const signatureImages = {
  kebab: {
    src: "/images/ope/shishlik.png",
    alt: "شیشلیک گریل‌شده اوپه",
  },
  mezze: {
    src: "/images/ope/steak.png",
    alt: "استیک گریل‌شده اوپه",
  },
} as const;

/**
 * تصویر اصلی و ستون‌های کناری بخش «هنر آشپزی».
 * دو تصویر نخست ستون نخست و دو تصویر بعدی ستون دوم را می‌سازند.
 */
export const craftImages = {
  main: {
    src: "/images/ope/craft-banner-new.png",
    alt: "نشان اوپه باربیکیو هاوس با پیکره سفید روی زمینه سرمه‌ای",
  },
  side: [
    {
      src: "/images/ope/craft-side-1.jpg",
      alt: "شعله زغال بلوط زیر سیخ کباب",
    },
    {
      src: "/images/ope/craft-side-2.jpg",
      alt: "ادویه و سبزیجات تازه روی میز کار سرآشپز",
    },
    {
      src: "/images/ope/craft-side-3.jpg",
      alt: "روغن زیتون فرابکر مورد استفاده در آشپزخانه اوپه",
    },
    {
      src: "/images/ope/craft-side-4.jpg",
      alt: "دستان سرآشپز هنگام آماده‌سازی سیخ کباب",
    },
  ],
} as const;

/** تصویر پس‌زمینه بخش سفارش */
export const orderImage: OpeImage = {
  src: "/images/ope/order-ambience.png",
  alt: "میز آماده سرو در رستوران اوپه",
};
