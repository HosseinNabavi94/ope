/**
 * تنظیمات مرکزی برند اوپه.
 * هر متن یا لینکی که در چند بخش تکرار می‌شود از اینجا خوانده می‌شود.
 */

export const siteConfig = {
  name: "اوپه",
  nameLatin: "Ope",
  tagline: "طعم مدیترانه، آتش ایران",
  description:
    "اوپه، رستوران لوکس مدیترانه‌ای با کباب‌های اصیل ایرانی. زغال بلوط، روغن زیتون فرابکر و مواد اولیه روزانه — تجربه‌ای که هر شب تازه ساخته می‌شود.",
  url: "https://ope.ir",
  /** لینک سفارش آنلاین از طریق ویرکا */
  orderUrl: "https://customer.virka.ir/ope",
  orderLabel: "سفارش از اوپه با ویرکا",
  phone: "۰۱۱-۴۴۴۳۰۴۴۴",
  phoneHref: "+981144430444",
  address: "ساری، خیابان پیوندی، پیوند ۴/۱ (سروری)",
  hours: "همه‌روزه، ۸:۰۰ تا ۲۳:۴۵",
  /**
   * آدرس ویدیو فضای رستوران برای نوار تمام‌عرض.
   * تا زمانی که خالی باشد، به‌جای ویدیو تصویر فضای رستوران نمایش داده می‌شود.
   */
  ambienceVideoUrl: "" as string,
  social: {
    instagram: "https://www.instagram.com/bbq.ope/",
    whatsapp: "",
  },
  map: {
    embedUrl:
      "https://neshan.org/maps/iframe/places/b923c9836c370044d75ec0e3fda475f4#c36.559-53.068-17z-0p/36.5589999956028/53.06669999261306",
    directionsUrl:
      "https://neshan.org/maps/places/b923c9836c370044d75ec0e3fda475f4#c36.559-53.068-17z-0p",
  },
} as const;

/** لینک‌های ناوبری اصلی هدر */
export const navLinks = [
  { label: "گالری", href: "#gallery" },
  { label: "ارتباط با ما", href: "#visit" },
] as const;
