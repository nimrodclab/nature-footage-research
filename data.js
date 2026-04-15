// מחקר שוק — מקורות לרכישת סרטוני נוף וטבע
// נאסף באפריל 2026

const categories = {
  premium: { label: "Premium / Subscription", icon: "⭐", color: "#6366f1" },
  highend: { label: "High-End / Cinematic", icon: "🎬", color: "#8b5cf6" },
  free: { label: "חינמי (מסחרי)", icon: "🆓", color: "#10b981" },
  ai: { label: "AI Generators", icon: "🤖", color: "#f59e0b" },
  mainstream: { label: "Mainstream נוסף", icon: "📚", color: "#0ea5e9" },
  drone: { label: "Drone / Aerial", icon: "🚁", color: "#ef4444" },
  underwater: { label: "Underwater / Marine", icon: "🌊", color: "#06b6d4" },
  wildlife: { label: "Wildlife / Nature", icon: "🦁", color: "#84cc16" },
  timelapse: { label: "Timelapse", icon: "⏱️", color: "#a855f7" },
  raw: { label: "RAW / LUTs / Cinema", icon: "🎨", color: "#ec4899" },
  space: { label: "Space / Astronomy", icon: "🚀", color: "#3b82f6" },
  publicdomain: { label: "Public Domain / ארכיונים", icon: "🏛️", color: "#64748b" },
  historical: { label: "Historical Archives (בתשלום)", icon: "📽️", color: "#78716c" },
  institutional: { label: "Institutional / EU", icon: "🇪🇺", color: "#0891b2" },
};

const tools = [
  // ===== PREMIUM / SUBSCRIPTION =====
  { name: "Artgrid", url: "https://artgrid.io", category: "premium", pricing: "$19.99–$49.92/mo (שנתי); Pro $599/yr", resolution: "4K–8K, ProRes/RAW/LOG", license: "Royalty-free, לכל החיים גם אחרי ביטול", notes: "⭐ הכי מומלץ — איכות קולנועית, טבע חזק, מחיר סביר", recommended: true },
  { name: "Adobe Stock", url: "https://stock.adobe.com", category: "premium", pricing: "$29.99–$249.99/mo", resolution: "4K", license: "Royalty-free, מסחרי", notes: "אידיאלי אם כבר יש Creative Cloud, אינטגרציה ל-Premiere" },
  { name: "Shutterstock", url: "https://shutterstock.com", category: "premium", pricing: "$79–$669/mo או $8–$120/קליפ", resolution: "4K (חלק 6K/8K)", license: "Royalty-free", notes: "ספרייה ענקית (~50M קליפים), טבע חזק" },
  { name: "Storyblocks", url: "https://storyblocks.com", category: "premium", pricing: "$15–$30/mo", resolution: "4K", license: "⚠️ הרישיון פוקע כשמבטלים", notes: "הכי זול ל-unlimited אבל שים לב לסעיף הביטול" },
  { name: "Pond5", url: "https://pond5.com", category: "premium", pricing: "לפי קליפ ($25–$200) או ~$49/mo", resolution: "4K/6K/8K/RAW", license: "Royalty-free", notes: "השוק הכי גדול (25M+), טוב לקליפים ספציפיים" },
  { name: "Motion Array", url: "https://motionarray.com", category: "premium", pricing: "$29.99/mo או $249/yr", resolution: "4K", license: "Royalty-free, לכל החיים", notes: "כולל ספריית Filmpac, ניסיון 7 ימים" },
  { name: "Envato Elements", url: "https://elements.envato.com", category: "premium", pricing: "$16.50/mo (שנתי)", resolution: "4K", license: "Royalty-free", notes: "ערך מעולה — כולל מוזיקה, תבניות ועוד" },
  { name: "iStock (Getty)", url: "https://istockphoto.com", category: "premium", pricing: "חבילות מ-$70 או מנוי מ-$40/mo", resolution: "4K", license: "Royalty-free", notes: "איכות גבוהה, יותר זול מ-Getty הראשי" },

  // ===== HIGH-END / CINEMATIC =====
  { name: "Filmsupply", url: "https://filmsupply.com", category: "highend", pricing: "$219–$1,099+/קליפ (RM)", resolution: "6K/8K ProRes/LOG", license: "Rights-managed", notes: "Gold standard לקולנוע/פרסום ברמה הוליוודית" },
  { name: "NatureFootage", url: "https://naturefootage.com", category: "highend", pricing: "מ-$60/קליפ (RM)", resolution: "עד 8K HDR", license: "RM + RF אופציות", notes: "⭐ מומחי הטבע וחיות הבר — 50K+ קליפים של צלמי BBC/Nat Geo", recommended: true },
  { name: "BBC Motion Gallery (Getty)", url: "https://gettyimages.com/collections/bbc-motion-gallery", category: "highend", pricing: "לפי ציטוט", resolution: "4K/8K", license: "Rights-managed", notes: "ארכיון טבע BBC (Planet Earth וכו'), איכות אגדית" },
  { name: "Dissolve", url: "https://dissolve.com", category: "highend", pricing: "$49–$499+/קליפ", resolution: "4K", license: "Royalty-free", notes: "בוטיק מאוצר ידנית, aerials ונוף" },
  { name: "Getty Images", url: "https://gettyimages.com", category: "highend", pricing: "$170–$500+/קליפ", resolution: "4K+", license: "RF + RM", notes: "פרימיום + שותפות עם National Geographic" },

  // ===== FREE (COMMERCIAL) =====
  { name: "Pexels", url: "https://pexels.com/videos", category: "free", pricing: "חינם", resolution: "4K", license: "מסחרי, ללא ייחוס", notes: "ספרייה ענקית וקלה לחיפוש", recommended: true },
  { name: "Pixabay", url: "https://pixabay.com/videos", category: "free", pricing: "חינם", resolution: "4K", license: "מסחרי, ללא ייחוס", notes: "1M+ קליפים" },
  { name: "Mixkit", url: "https://mixkit.co", category: "free", pricing: "חינם", resolution: "4K", license: "מסחרי, בלי הרשמה", notes: "נקי וקל לשימוש" },
  { name: "Coverr", url: "https://coverr.co", category: "free", pricing: "חינם", resolution: "4K", license: "מסחרי, ללא ייחוס", notes: "Loops קולנועיים, lifestyle + טבע" },
  { name: "Videvo", url: "https://videvo.net", category: "free", pricing: "חינם + Pro $11.99/mo", resolution: "4K", license: "מעורב — חלק דורש ייחוס", notes: "חזק ב-drone/aerials" },
  { name: "Life of Vids", url: "https://lifeofvids.com", category: "free", pricing: "חינם (10/day)", resolution: "4K", license: "מסחרי, ללא ייחוס", notes: "טיולים, טבע, עירוני — אוצרות יפה" },
  { name: "Mazwai / Dareful", url: "https://mazwai.com", category: "free", pricing: "חינם", resolution: "4K/8K", license: "CC BY 3.0 — דורש ייחוס", notes: "קולנועי, מאוצר" },
  { name: "Splitshire", url: "https://splitshire.com", category: "free", pricing: "חינם", resolution: "4K", license: "מסחרי, ללא ייחוס", notes: "Lifestyle, אמנותי, ספרייה קטנה" },
  { name: "Vimeo Free Stock", url: "https://vimeo.com/stock", category: "free", pricing: "חינם (סקשן) + בתשלום", resolution: "4K+", license: "חינם בחלק מהקליפים", notes: "איכות פרו, קטגוריה חינמית מוגבלת" },

  // ===== AI GENERATORS =====
  { name: "Google Veo 3.1", url: "https://labs.google", category: "ai", pricing: "$19.99/mo (Gemini) או API $0.15–0.75/sec", resolution: "1080p / 4K (Vertex)", license: "מסחרי", notes: "⭐ הכי פוטוריאליסטי לטבע, כולל אודיו טבעי", recommended: true },
  { name: "Kling 2.x", url: "https://klingai.com", category: "ai", pricing: "$6.99–$64.99/mo", resolution: "1080p–2K", license: "מסחרי בתוכניות בתשלום", notes: "ערך הכי טוב למחיר, פיזיקה טובה" },
  { name: "Runway Gen-4", url: "https://runwayml.com", category: "ai", pricing: "$15–$95/mo", resolution: "1080p (4K upscale)", license: "מסחרי", notes: "הכי טוב לעריכה ושליטת מצלמה" },
  { name: "Luma Ray 3", url: "https://lumalabs.ai/dream-machine", category: "ai", pricing: "$9.99–$399/mo", resolution: "1080p / 4K", license: "מסחרי", notes: "מושלם ל-drone/parallax, עומק 3D" },
  { name: "Hailuo MiniMax", url: "https://hailuoai.video", category: "ai", pricing: "$9.99–$94.99/mo", resolution: "1080p", license: "מסחרי", notes: "זול ומהיר, פוטוריאליזם טוב" },
  { name: "Pika 2.x", url: "https://pika.art", category: "ai", pricing: "$8–$58/mo", resolution: "1080p", license: "מסחרי מ-Pro", notes: "יותר סגנוני מפוטוריאליסטי" },
  { name: "Adobe Firefly Video", url: "https://firefly.adobe.com", category: "ai", pricing: "$9.99–$29.99/mo", resolution: "1080p", license: "IP indemnification", notes: "הכי בטוח משפטית — Adobe מבטחים אותך" },
  { name: "OpenAI Sora", url: "https://openai.com/sora", category: "ai", pricing: "—", resolution: "—", license: "❌ נסגר 2026-04-26", notes: "אל תבנה workflows על זה" },

  // ===== MAINSTREAM נוסף =====
  { name: "Depositphotos Video", url: "https://depositphotos.com/video", category: "mainstream", pricing: "מנוי מ-$19/mo + credits", resolution: "4K", license: "RF Standard/Extended", notes: "חבילות זולות, אוצרות מעורבת" },
  { name: "123RF Video", url: "https://123rf.com/stock-footage", category: "mainstream", pricing: "מנוי ~$29/mo", resolution: "4K", license: "RF מסחרי", notes: "זול, ספרייה קטנה יותר" },
  { name: "Dreamstime Video", url: "https://dreamstime.com/stock-footage", category: "mainstream", pricing: "$12–$100/קליפ", resolution: "4K", license: "RF + editorial", notes: "נישת טבע חזקה, UI מיושן" },
  { name: "Alamy Video", url: "https://alamy.com/stock-video", category: "mainstream", pricing: "$50–$500/קליפ", resolution: "4K/6K", license: "RF + RM", notes: "Documentary-grade, כיסוי אירופאי חזק" },
  { name: "Vecteezy Video", url: "https://vecteezy.com/free-videos", category: "mainstream", pricing: "חינם + Pro $14/mo", resolution: "4K", license: "Free דורש ייחוס, Pro נקי", notes: "ספרייה נדיבה" },
  { name: "Canva Video Library", url: "https://canva.com", category: "mainstream", pricing: "Pro $12.99/mo", resolution: "4K", license: "RF בתוך Canva", notes: "משולב עם עריכת Canva" },
  { name: "Creative Market", url: "https://creativemarket.com", category: "mainstream", pricing: "$5–$200/נכס", resolution: "4K", license: "Standard/Extended", notes: "אמנים עצמאיים, overlays ו-LUTs" },
  { name: "Stockfootage.com", url: "https://stockfootage.com", category: "mainstream", pricing: "$49–$199/קליפ", resolution: "4K", license: "RF מסחרי", notes: "קולנועי מאוצר" },
  { name: "Wedistill.io", url: "https://wedistill.io", category: "mainstream", pricing: "חינם + חבילות", resolution: "4K", license: "RF (בדוק חבילה)", notes: "אסתטיקת indie filmmaker" },
  { name: "Framepool", url: "https://framepool.com", category: "mainstream", pricing: "ציטוט (RM)", resolution: "4K/6K/8K", license: "RM + RF", notes: "Broadcast-grade טבע + ארכיון מדעי" },
  { name: "Footage.net", url: "https://footage.net", category: "mainstream", pricing: "מטא-חיפוש", resolution: "משתנה עד 8K", license: "משתנה", notes: "⭐ מטא-חיפוש ב-30+ ארכיונים במקביל" },

  // ===== DRONE / AERIAL =====
  { name: "AerialStock", url: "https://aerialstock.com", category: "drone", pricing: "$49–$199/קליפ", resolution: "HD–6K", license: "RF מסחרי", notes: "Cityscapes, חופים, נופים עולמיים" },
  { name: "Dronestock", url: "https://dronestock.net", category: "drone", pricing: "$25–$150/קליפ", resolution: "4K", license: "RF מסחרי", notes: "רשת טייסים מורשים" },
  { name: "SkyPixel (DJI)", url: "https://skypixel.com", category: "drone", pricing: "יצירת קשר ישיר", resolution: "עד 8K", license: "משתנה ליוצר", notes: "קהילת DJI, Inspire 3/Mavic 3 Pro" },
  { name: "Zeitview (DroneBase)", url: "https://zeitview.com", category: "drone", pricing: "ציטוט enterprise", resolution: "4K+", license: "Enterprise", notes: "גם צילום בהזמנה" },
  { name: "AirVuz", url: "https://airvuz.com", category: "drone", pricing: "לפי קליפ", resolution: "4K", license: "RF", notes: "קהילת טייסים, איכות משתנה" },
  { name: "Monsterstock", url: "https://monsterstockfootage.com", category: "drone", pricing: "לפי קליפ/חבילה", resolution: "4K/6K", license: "RF מסחרי", notes: "Drone קולנועי + action" },

  // ===== UNDERWATER / MARINE =====
  { name: "Blue Planet Archive", url: "https://bluplanetarchive.com", category: "underwater", pricing: "$200–$1,500+ (RM)", resolution: "עד 8K", license: "Commercial RM", notes: "Scientific-grade, מינים נדירים" },
  { name: "Scubazoo", url: "https://scubazoo.com", category: "underwater", pricing: "ציטוט", resolution: "עד 8K RED", license: "RM", notes: "Broadcast quality, מזרח אסיה" },
  { name: "Coral Morphologic", url: "https://coralmorphologic.com", category: "underwater", pricing: "ציטוט", resolution: "4K/6K", license: "Custom", notes: "Macro coral אמנותי" },
  { name: "NatureFootage Underwater", url: "https://naturefootage.com/stock-video/underwater", category: "underwater", pricing: "$75–$500+", resolution: "HD–8K", license: "RM + RF", notes: "תורמי BBC/NatGeo" },

  // ===== WILDLIFE =====
  { name: "Minden Pictures", url: "https://mindenpictures.com", category: "wildlife", pricing: "$200–$2,000/קליפ (RM)", resolution: "4K/6K", license: "RM", notes: "חיות בר ברמת National Geographic" },
  { name: "Nature Picture Library", url: "https://naturepl.com", category: "wildlife", pricing: "ציטוט RM", resolution: "4K/6K", license: "RM", notes: "בריטי, broadcast grade" },
  { name: "Ammonite Films", url: "https://ammonite.co.uk", category: "wildlife", pricing: "ציטוט", resolution: "עד 8K", license: "RM", notes: "Macro ו-Natural history" },
  { name: "Wildlife Film", url: "https://wildlife-film.com", category: "wildlife", pricing: "RM", resolution: "4K/8K", license: "RM", notes: "רמת BBC, טבעונים מקצוענים" },
  { name: "NatureStock.nl", url: "https://naturestock.nl", category: "wildlife", pricing: "ציטוט", resolution: "4K/6K", license: "RF/RM", notes: "חיות בר אירופאיות, macro, botany" },

  // ===== TIMELAPSE =====
  { name: "Timestorm Films", url: "https://timestormfilms.com", category: "timelapse", pricing: "לפי קליפ", resolution: "4K/8K", license: "RF מסחרי", notes: "מהמובילים ב-timelapse נופים" },
  { name: "Artbeats", url: "https://artbeats.com", category: "timelapse", pricing: "$49–$399/קליפ או $79–$249/mo", resolution: "4K", license: "RF broadcast", notes: "ספרייה קלאסית — ענני, סאנסטים" },
  { name: "Beachfront (paid)", url: "https://beachfrontbroll.com", category: "timelapse", pricing: "$15–$79/קליפ", resolution: "4K/6K/8K", license: "RF מסחרי", notes: "נופים, שמיים, ערים" },
  { name: "LRTimelapse Stock", url: "https://lrtimelapse.com", category: "timelapse", pricing: "לפי קליפ", resolution: "4K/6K", license: "RF", notes: "Astro + landscape TL" },

  // ===== RAW / LUTs / CINEMA =====
  { name: "RawFilm", url: "https://raw.film", category: "raw", pricing: "~$49/mo unlimited", resolution: "4K–8K ProRes/RAW", license: "Commercial unlimited", notes: "⭐ קליפי RED/ARRI native — לקולוריסטים רציניים", recommended: true },
  { name: "ProductionCrate", url: "https://productioncrate.com", category: "raw", pricing: "$19–$39/mo", resolution: "4K RAW/ProRes/LOG", license: "RF מסחרי", notes: "VFX + RAW/LOG B-roll" },
  { name: "MotionVFX", url: "https://motionvfx.com", category: "raw", pricing: "$29–$199/חבילה", resolution: "4K", license: "מסחרי", notes: "LUTs + חבילות RAW, תוספים ל-FCP/Premiere/Resolve" },
  { name: "Lutify.me", url: "https://lutify.me", category: "raw", pricing: "$15/mo או $99+/חבילה", resolution: "—", license: "מסחרי", notes: "LUTs מקצועיים + דוגמאות RAW" },
  { name: "Gorilla Grain", url: "https://gorillagrain.com", category: "raw", pricing: "$29–$149/חבילה", resolution: "4K/6K/8K", license: "RF מסחרי", notes: "Industry-standard film grain 16mm/35mm" },
  { name: "Cinegrain", url: "https://cinegrain.com", category: "raw", pricing: "$99–$399/חבילה", resolution: "4K/6K", license: "RF מסחרי", notes: "Film grain + light leaks פרימיום" },
  { name: "RocketStock", url: "https://rocketstock.com", category: "raw", pricing: "$29–$199/חבילה", resolution: "4K", license: "RF מסחרי", notes: "Light leaks, overlays, VFX elements" },

  // ===== SPACE / ASTRONOMY =====
  { name: "NASA Image Library", url: "https://images.nasa.gov", category: "space", pricing: "חינם", resolution: "HD/4K", license: "Public Domain", notes: "⚠️ לוגו NASA מוגבל, קליפי SpaceX/ESA בתוכו לא ב-PD", recommended: true },
  { name: "ESO", url: "https://eso.org", category: "space", pricing: "חינם", resolution: "HD/4K", license: "CC (שימוש מסחרי)", notes: "מצפה הכוכבים האירופאי" },
  { name: "ESA/Hubble", url: "https://esahubble.org", category: "space", pricing: "חינם", resolution: "HD/4K", license: "CC עם ייחוס", notes: "הסוכנות האירופאית לחלל" },
  { name: "Science Photo Library", url: "https://sciencephoto.com", category: "space", pricing: "$150–$1,500 (RM)", resolution: "4K+", license: "RM", notes: "Astrophotography + ויזואליזציה מדעית" },

  // ===== PUBLIC DOMAIN / ARCHIVES =====
  { name: "Prelinger Archives", url: "https://archive.org/details/prelinger", category: "publicdomain", pricing: "חינם", resolution: "SD/HD", license: "Public Domain מלא", notes: "⭐ מקור חינמי ענק, 20th century Americana", recommended: true },
  { name: "NOAA Photo Library", url: "https://photolib.noaa.gov", category: "publicdomain", pricing: "חינם", resolution: "HD", license: "Public Domain (לוגו מוגבל)", notes: "מזג אוויר, אוקיינוסים, חיי ים" },
  { name: "USGS Multimedia", url: "https://usgs.gov/media/videos", category: "publicdomain", pricing: "חינם", resolution: "HD", license: "Public Domain", notes: "געש, רעידות אדמה, חיות בר" },
  { name: "Pond5 Public Domain", url: "https://pond5.com/free", category: "publicdomain", pricing: "חינם", resolution: "משתנה", license: "Public Domain", notes: "אגרגטור של NASA/Prelinger" },
  { name: "Internet Archive", url: "https://archive.org/details/movies", category: "publicdomain", pricing: "חינם", resolution: "משתנה", license: "⚠️ מעורב — סנן לפי רישיון", notes: "בדוק כל פריט בנפרד" },
  { name: "Library of Congress", url: "https://loc.gov/audio-video/", category: "publicdomain", pricing: "חינם", resolution: "משתנה", license: '⚠️ "No known restrictions" ≠ PD', notes: "חובה לבדוק פריט פריט" },
  { name: "NARA (US Archives)", url: "https://catalog.archives.gov", category: "publicdomain", pricing: "חינם", resolution: "משתנה", license: "רוב הפריטים PD", notes: "⚠️ אוספים שנתרמו עשויים לשאת זכויות צד ג׳" },
  { name: "Wikimedia Commons", url: "https://commons.wikimedia.org", category: "publicdomain", pricing: "חינם", resolution: "משתנה", license: "⚠️ CC מעורב", notes: "CC-BY-SA מכריח share-alike — בעייתי למסחר" },
  { name: "Smithsonian Open Access", url: "https://si.edu/openaccess", category: "publicdomain", pricing: "חינם", resolution: "משתנה", license: "CC0 (רק ב-subset)", notes: "בעיקר תמונות, מעט וידאו" },

  // ===== HISTORICAL (בתשלום) =====
  { name: "British Pathé", url: "https://britishpathe.com", category: "historical", pricing: "רישיון מסחרי בתשלום", resolution: "HD רסקאן", license: "Commercial paid", notes: "News 1896–1976. ⚠️ YouTube previews **אינם** מורשים" },
  { name: "AP Archive", url: "https://aparchive.com", category: "historical", pricing: "RM בתשלום", resolution: "HD", license: "RM", notes: "חדשות גלובליות" },
  { name: "Reuters Archive", url: "https://reuters.screenocean.com", category: "historical", pricing: "RM בתשלום", resolution: "HD", license: "RM", notes: "חדשות גלובליות" },
  { name: "Periscope Film", url: "https://periscopefilm.com", category: "historical", pricing: "ציטוט RM", resolution: "HD רסקאן", license: "RM", notes: "סלילי פילם ארכיוניים — צבא, אמצע המאה" },
  { name: "CriticalPast", url: "https://criticalpast.com", category: "historical", pricing: "$45–$250/קליפ", resolution: "HD", license: "מסחרי", notes: "WWII + newsreels היסטוריים" },
  { name: "Historic Films", url: "https://historicfilms.com", category: "historical", pricing: "רישיון בתשלום", resolution: "HD", license: "RM", notes: "מוזיקה, חדשות, תרבות 20th century" },
  { name: "PublicDomainFootage.com", url: "https://publicdomainfootage.com", category: "historical", pricing: "דמי שירות", resolution: "משתנה", license: "PD אבל משלמים על גישה", notes: "משלמים על scans ולא על הרישיון" },

  // ===== INSTITUTIONAL =====
  { name: "EU Audiovisual Service", url: "https://audiovisual.ec.europa.eu", category: "institutional", pricing: "חינם", resolution: "HD", license: "⚠️ Editorial בלבד", notes: "פרסום/מסחר אסור למרות ש'free'" },
  { name: "NHK Creative Library", url: "https://www.nhk.or.jp/archives/creative/", category: "institutional", pricing: "חינם", resolution: "640×360 (low-res)", license: "CC BY-NC (לא מסחרי)", notes: "לגרסה מסחרית → NHK Video Bank (בתשלום)" },
];

// Make available globally for the simple HTML page
if (typeof window !== "undefined") {
  window.TOOLS_DATA = tools;
  window.CATEGORIES = categories;
}
