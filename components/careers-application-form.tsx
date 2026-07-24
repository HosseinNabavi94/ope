"use client";

import { FormEvent, useState } from "react";
import { Check, Send } from "lucide-react";

const fields =
  "h-14 w-full rounded-2xl border border-border bg-white px-4 text-sm text-foreground outline-none transition placeholder:text-muted-foreground focus:border-brand-alt focus:ring-4 focus:ring-brand-alt/10";

export function CareersApplicationForm() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  if (submitted) {
    return (
      <div
        className="flex min-h-[34rem] flex-col items-center justify-center rounded-[2rem] border border-brand-alt/15 bg-brand-alt-soft p-8 text-center md:p-12"
        role="status"
        aria-live="polite"
      >
        <span className="flex size-16 items-center justify-center rounded-full bg-brand-alt text-white">
          <Check size={30} aria-hidden="true" />
        </span>
        <h2 className="mt-7 text-2xl font-medium text-foreground md:text-3xl">
          ممنون که برای همراهی با اوپه وقت گذاشتید.
        </h2>
        <p className="mt-4 max-w-md text-sm leading-8 text-muted-foreground md:text-base">
          درخواست شما ثبت شد. در صورت نیاز به هم‌تیمی در واحد انتخابی، با شما
          تماس می‌گیریم.
        </p>
        <button
          type="button"
          onClick={() => setSubmitted(false)}
          className="mt-8 rounded-full border border-brand-alt/25 px-6 py-3 text-sm font-medium text-brand-alt transition hover:bg-white"
        >
          ثبت درخواست دیگر
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-[2rem] border border-border bg-secondary/60 p-5 shadow-[0_24px_80px_rgba(8,8,56,0.06)] md:p-9"
    >
      <div className="grid gap-6 md:grid-cols-2">
        <label className="space-y-2 text-sm font-medium">
          <span>نام و نام خانوادگی</span>
          <input
            name="fullName"
            autoComplete="name"
            required
            placeholder="نام کامل شما"
            className={fields}
          />
        </label>

        <label className="space-y-2 text-sm font-medium">
          <span>شماره تماس</span>
          <input
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            required
            placeholder="۰۹۱۲۱۲۳۴۵۶۷"
            className={`${fields} ltr-inline text-right`}
          />
        </label>

        <label className="space-y-2 text-sm font-medium">
          <span>واحد موردنظر</span>
          <select name="department" required defaultValue="" className={fields}>
            <option value="" disabled>
              انتخاب واحد
            </option>
            <option value="hall">سالن و پذیرایی</option>
            <option value="kitchen">آشپزخانه</option>
            <option value="delivery">ارسال و پشتیبانی سفارش</option>
            <option value="office">اداری و مالی</option>
            <option value="marketing">بازاریابی و تولید محتوا</option>
            <option value="other">سایر</option>
          </select>
        </label>

        <label className="space-y-2 text-sm font-medium">
          <span>سابقه کاری مرتبط</span>
          <select name="experience" required defaultValue="" className={fields}>
            <option value="" disabled>
              انتخاب سابقه
            </option>
            <option value="none">بدون سابقه</option>
            <option value="under-one">کمتر از یک سال</option>
            <option value="one-three">یک تا سه سال</option>
            <option value="over-three">بیشتر از سه سال</option>
          </select>
        </label>
      </div>

      <label className="mt-6 block space-y-2 text-sm font-medium">
        <span>درباره خودتان بگویید</span>
        <textarea
          name="message"
          required
          rows={6}
          placeholder="مهارت‌ها، تجربه‌ها و دلیل علاقه‌تان به همکاری با اوپه را بنویسید."
          className="w-full resize-y rounded-2xl border border-border bg-white px-4 py-4 text-sm leading-7 text-foreground outline-none transition placeholder:text-muted-foreground focus:border-brand-alt focus:ring-4 focus:ring-brand-alt/10"
        />
      </label>

      <button
        type="submit"
        className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full bg-brand-alt px-8 py-4 text-sm font-medium text-white transition hover:bg-brand-alt/90 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-alt md:w-auto"
      >
        ثبت درخواست همکاری
        <Send size={18} aria-hidden="true" />
      </button>
    </form>
  );
}
