# مخزن لوگوهای ایرانی (Iran Logo Kit)

[![Live site](https://img.shields.io/badge/Live-site-0f766e?style=flat-square&logo=githubpages&logoColor=white)](https://matrixteam.cv/iran-logo-kit/) [![Telegram](https://img.shields.io/badge/Telegram-matrixteam403-26A5E4?style=flat-square&logo=telegram&logoColor=white)](https://t.me/matrixteam403) [![License: MIT](https://img.shields.io/badge/License-MIT-yellow?style=flat-square)](LICENSE)

![پیش‌نمایش سایت](og-image.png)

سایت استاتیک برای GitHub Pages: ۸۴۶ فایل لوگو (۴۲۳ لوگو، هرکدام رنگی و تک‌رنگ، SVG + PNG) در ۲۱ دسته، با جستجو، فیلتر و دانلود.

**نسخه‌ی آنلاین:** https://matrixteam403-hash.github.io/iran-logo-kit/

## طراحی (نسخه‌ی ۳)
- تم تیره‌ی مشکی/خاکستری با رنگ تاکید سبز، به سبک فروشگاه‌های بازی (هدر با جستجو، بنر گرادیانی، تب‌ها، کارت‌های گرد، ستون مشخصات)
- فونت فارسی **وزیرمتن** به‌صورت محلی (بدون CDN)
- هدر چسبان با جستجوی زنده و پیشنهاد نتایج؛ جستجوی فارسی هم کار می‌کند (مثلاً «دیجی کالا» ← Digikala)
- منوی کشویی دسته‌ها، منوی موبایل، دکمه‌ی بازگشت به بالا
- گالری: فیلتر دسته با شمارنده، تب رنگی/تک‌رنگ/همه، مرتب‌سازی، دانلود سریع SVG/PNG روی هر کارت
- پس‌زمینه‌ی کاشی‌ها: **خودکار** (لوگوهای تیره روی زمینه‌ی روشن نمایش داده می‌شوند تا دیده شوند)، **تیره** یا **روشن**
- صفحه‌ی هر لوگو: کاور، دانلود SVG/PNG، جدول مشخصات (حجم فایل‌ها، نسخه‌ی دیگر)، تبدیل به PNG/WebP/JPG تا ۴۰۹۶px، پیش‌نمایش روی چند پس‌زمینه و در اندازه‌های کوچک، کدهای آماده‌ی HTML/Markdown/CSS با دکمه‌ی کپی، لوگوهای مرتبط
- فیلترها در آدرس صفحه ذخیره می‌شوند (قابل اشتراک‌گذاری) و با «بازگشت» به همان نقطه‌ی گالری برمی‌گردید
- کاملاً واکنش‌گرا (موبایل تا دسکتاپ)، RTL، قابل استفاده با کیبورد (`/` برای جستجو، ← → برای لوگوی قبلی/بعدی)

## ساختار
- `index.html` – ساختار صفحه و آیکون‌ها (SVG sprite)
- `styles.css` – استایل‌ها (تم مشکی/خاکستری + سبز، RTL)
- `app.js` – منطق برنامه (vanilla JS، بدون وابستگی)
- `sw.js` / `manifest.webmanifest` – کار آفلاین و نصب به‌عنوان اپ
- `data/logos.json` – فهرست لوگوها (به‌همراه `tone`، `tint`، `svgSize`، `pngSize` برای نمایش)
- `logos/svg/` و `logos/png/` – فایل‌ها
- `download/iran-brand-logos-all-formats.zip` – پکیج کامل
- `fonts/` – فونت وزیرمتن و لایسنس آن (SIL OFL 1.1)
- `tools/analyze_logos.py` – اسکریپت تولید راهنمای نمایش لوگوها
- `og-image.png` – تصویر پیش‌نمایش برای اشتراک‌گذاری در شبکه‌های اجتماعی
- `.nojekyll` – غیرفعال کردن Jekyll در GitHub Pages

## افزودن یا تغییر لوگو
1. فایل‌های SVG و PNG را در `logos/` بگذارید و مدخل آن را به `data/logos.json` اضافه کنید.
2. اجرا کنید: `python3 tools/analyze_logos.py` (نیازمند `pip install pillow`).
   این اسکریپت برای هر لوگو مشخص می‌کند روی زمینه‌ی تیره دیده می‌شود یا نه، رنگ غالب آن را پیدا می‌کند و حجم فایل‌ها را ثبت می‌کند.

## انتشار روی GitHub Pages
1. ریپازیتوری جدید بسازید (مثلاً `iran-logo-kit`).
2. این پوشه را push کنید.
3. Settings → Pages → Source: `Deploy from a branch` → Branch: `main` / `(root)`.
4. آدرس: `https://<username>.github.io/iran-logo-kit/`

> نکته: سایت با `fetch` فهرست را می‌خواند، پس باید از طریق HTTP باز شود، نه با دابل‌کلیک روی فایل.

## لایسنس
کد و داده‌ها: MIT (طبق LICENSE). لوگوها متعلق به برندهای مربوطه‌اند. فونت وزیرمتن: SIL Open Font License 1.1.

## رنگ‌های برند
- زیتل: `#0AB5E0` (منبع: Brandfetch) · نیرو موتور: `#FF2929` و `#0D3B66` (منبع: Brandfetch)
- هلو: `#C60001` (منبع: Brandfetch) · کله: سبز و قرمز مطابق ثبت علامت تجاری
- برای سایر لوگوهای سیاه/سفید منبع معتبر رنگ پیدا نشد؛ آن‌ها بدون تغییر منتشر شده‌اند.

## منبع لوگوهای افزوده‌شده (دی ۱۴۰۵)
این لوگوها از فایل SVG رسمی منتشرشده روی وب‌سایت خود برند برداشته شده‌اند؛ نسخه‌ی تک‌رنگ با سفید کردن همان شکل ساخته شده است.
- کوئرا (Quera): https://quera.org — فایل `static/images/logo/logo-q.svg`
- سینماتیکت (Cinema Ticket): https://cinematicket.org — فایل `assets/images/logo.svg`
- فرادرس (Faradars): https://faradars.org — لوگوی سربرگ سایت
- رمزینکس (Ramzinex): https://ramzinex.ir — فایل `logo.svg`
- ایمالز (Emalls): https://emalls.ir — فایل `src/Emalls-Logo-2025.svg`
- تابناک (Tabnak): https://tabnak.ir — فایل `static/img/tabnak-logo.svg`

## اجرای تست‌ها
تست‌های یکپارچگی داده (بدون وابستگی؛ فقط Node.js ۱۸ به بالا):

```bash
node --test tests/*.test.js
```

بررسی می‌کنند: شناسه‌های یکتا، وجود فایل‌ها، درست‌بودن حجم‌های ثبت‌شده، امضای واقعی SVG/PNG، نبودن فایل یتیم در `logos/` و هم‌خوانی شمارنده‌های README.
