XQ PORTFOLIO — O‘RNATISH YO‘RIQNOMASI

1) Fayllarni kompyuterga yuklab oling yoki GitHub repository yarating.
2) Firebase Console (https://console.firebase.google.com/) orqali yangi loyiha yarating.
3) Project settings -> Your apps -> Web app yarating. Berilgan firebaseConfig qiymatlarini firebase-config.js ichiga joylang.
4) Build -> Authentication -> Get started -> Sign-in method -> Email/Password ni yoqing.
5) Authentication -> Users orqali o‘zingiz uchun admin email va parol yarating.
6) Build -> Firestore Database -> Create database ni tanlang.
7) Firestore Rules bo‘limiga firestore.rules faylidagi qoidalarni joylang. YOUR_ADMIN_EMAIL o‘rniga admin emailingizni yozing va Publish bosing.
8) Sayt fayllarini GitHub repositoryga yuklang.
9) Netlify.com ga kiring -> Add new site -> Import an existing project -> GitHub repositoryni tanlang. Build command va publish directory bo‘sh qolsin (yoki publish directory: .).
10) Deploy qiling. Netlify bergan HTTPS havolani oching. Admin panel: saytingiz manzili/admin.html

MUHIM:
- Firebase config ichidagi web apiKey odatda brauzerda ishlatiladigan ochiq identifikator; xavfsizlik Firestore Rules va Authentication bilan ta’minlanadi.
- Admin parolini hech qachon kodga yozmang yoki GitHubga joylamang.
- Firestore Rules ichida YOUR_ADMIN_EMAIL ni haqiqiy admin emailingiz bilan almashtiring.
- Rasm URL orqali qo‘shiladi. Keyingi bosqichda Firebase Storage yuklash funksiyasini ham ulash mumkin.
- Bu boshlang‘ich versiya. Ishga topshirishdan oldin shaxsiy ma’lumotlar, haqiqiy aloqa havolalari va loyihalarni o‘zingizniki bilan almashtiring.
- Saytni lokal file:// orqali ochish o‘rniga Netlify yoki boshqa HTTPS hostingda sinang, chunki JavaScript modullari kerak.
