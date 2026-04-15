# מחקר שוק: מקורות לרכישת סרטוני נוף וטבע

אתר סטטי המציג מחקר שוק מקיף של **~90 מקורות** לרכישת סרטוני נוף, טבע ו-B-roll עם רישיון מסחרי. נאסף באפריל 2026.

## 🚀 הפעלה

פשוט לפתוח את `index.html` בדפדפן:

```bash
# Windows
start index.html

# או להריץ שרת פיתוח מקומי:
python -m http.server 8000
# ואז לגשת ל-http://localhost:8000
```

אין צורך ב-build step או ב-dependencies — זה vanilla HTML/CSS/JS.

## 📦 מבנה הפרויקט

```
.
├── index.html    # דף ראשי (RTL עברית)
├── styles.css    # עיצוב (dark mode, responsive)
├── data.js       # מאגר כל הכלים (~90 כלים, 14 קטגוריות)
├── app.js        # לוגיקת חיפוש וסינון
└── README.md
```

## ✨ תכונות

- 🔍 חיפוש חופשי לפי שם, מחיר, רישיון או הערות
- 🏷️ סינון לפי קטגוריה (14 קטגוריות)
- ⭐ הדגשה של כלים מומלצים
- 🌗 Dark mode מובנה
- 📱 Responsive — עובד על מובייל ודסקטופ
- 🚀 טעינה מהירה — אין dependencies, הכל vanilla

## 📊 קטגוריות

1. **Premium / Subscription** — Artgrid, Shutterstock, Adobe Stock, Pond5...
2. **High-End / Cinematic** — Filmsupply, NatureFootage, BBC Motion Gallery...
3. **חינמי (מסחרי)** — Pexels, Pixabay, Mixkit, Coverr...
4. **AI Generators** — Veo, Kling, Runway, Luma...
5. **Mainstream נוסף** — Depositphotos, Alamy, Framepool...
6. **Drone / Aerial** — AerialStock, SkyPixel, Zeitview...
7. **Underwater / Marine** — Blue Planet Archive, Scubazoo...
8. **Wildlife / Nature** — Minden Pictures, Ammonite Films...
9. **Timelapse** — Timestorm Films, Artbeats...
10. **RAW / LUTs / Cinema** — RawFilm, ProductionCrate, MotionVFX...
11. **Space / Astronomy** — NASA, ESO, ESA/Hubble...
12. **Public Domain / ארכיונים** — Prelinger, NOAA, Wikimedia...
13. **Historical Archives** — British Pathé, AP, Reuters...
14. **Institutional / EU** — EU Audiovisual, NHK...

## ⚠️ הערה חשובה

מחירים, תנאי רישיון וזמינות **משתנים לעיתים קרובות**. תמיד לאמת את תנאי הרישיון הספציפיים של כל קליפ לפני שימוש מסחרי, במיוחד ב:

- Wikimedia Commons (CC-BY-SA מכריח share-alike)
- NASA (הלוגו עצמו מוגבל)
- EU Audiovisual (Editorial בלבד, לא מסחרי!)
- British Pathé / AP / Reuters (לא חינמיים למרות שנראים כמו "ארכיון")

## 📝 עדכון הנתונים

כל הנתונים נמצאים ב-`data.js` בפורמט JS פשוט. כדי להוסיף כלי חדש:

```js
{
  name: "שם הכלי",
  url: "https://example.com",
  category: "premium", // אחת מ-14 הקטגוריות ב-CATEGORIES
  pricing: "תמחור",
  resolution: "רזולוציה",
  license: "תנאי רישיון",
  notes: "הערות",
  recommended: true // אופציונלי
}
```

## 🤖 נבנה עם

[Claude Code](https://claude.com/claude-code) — Anthropic's CLI for Claude.
