# Elmugtaba Ahmed | Portfolio

موقع شخصي ثنائي اللغة (عربي / English) جاهز للنشر على GitHub Pages. بدون أدوات بناء أو مكتبات.

## هيكل المشروع
```
index.html            الصفحة الرئيسية (الهيكل فقط)
assets/
  css/style.css       التصميم
  js/data.js          كل المحتوى: النصوص، الخبرات، المشاريع، الروابط
  js/app.js           منطق العرض وتبديل اللغة والحركة
  img/photo.webp       صورتك
.nojekyll             يمنع GitHub من معالجة الملفات
```

## التعديل
- **النصوص والخبرات والمهارات:** `assets/js/data.js`
- **إضافة مشروع:** في `projects` انسخ المثال المعلّق وعدّله. صور المشاريع تُوضع في `assets/img/`.
- **إضافة حساب سوشيال:** سطر جديد في `social`.
- **الألوان والخطوط:** المتغيرات في أول `assets/css/style.css`.

## النشر على GitHub Pages
1. أنشئ مستودعاً Public باسم `username.github.io`.
2. ارفع **محتويات** المجلد (وليس المجلد نفسه) بحيث يكون `index.html` في الجذر.
3. Settings ← Pages ← Deploy from a branch ← `main` / `(root)` ← Save.
4. افتح `https://username.github.io` بعد دقائق.

## التجربة محلياً
افتح `index.html` في المتصفح مباشرة، أو شغّل `python3 -m http.server` وافتح `localhost:8000`.
