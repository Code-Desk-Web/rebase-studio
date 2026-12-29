# Rebase Studio

موقع Rebase Studio: الخدمات، وأعمال العملاء، والأعمال التجريبية، والتواصل. عربي وإنجليزي، HTML و CSS و JavaScript من غير أي build.

## فين كل حاجة

| الملف | فيه إيه |
| --- | --- |
| `index.html` | محتوى الصفحة، والترجمة الإنجليزي في `data-en` |
| `js/data.js` | لينكات التواصل وقايمة المشاريع |
| `js/main.js` | الحركات وتبديل اللغة |
| `css/theme.css` | ألوان الموقع، في أول سطر `:root` |
| `css/style.css` | التنسيق والأحجام |
| `img/` | صور المشاريع |

## إضافة مشروع

1. حطي الصور في `img/` بالاسم `ID-d0.webp` للكمبيوتر و `ID-m0.webp` للموبايل.
2. ضيفي سطر للمشروع في `PROJECTS` جوه `js/data.js`، و `kind` يبقى `client` أو `concept`.

## النشر على Cloudflare Pages

- Build command: فاضي
- Build output directory: `/`
