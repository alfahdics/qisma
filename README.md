# قسمة المصاريف · Qisma

تطبيق ويب (PWA) لتقسيم المصاريف: مجموعات، عدة عملات، قطية، رسوم بيانية، عربي وإنجليزي، ومجموعات مشتركة بصلاحيات (يعدّل / يشوف بس).

التثبيت على الآيفون: افتح الرابط في Safari ← زر المشاركة ← "إضافة إلى الشاشة الرئيسية".

## المشاركة (Firebase)
1. أنشئ مشروع في console.firebase.google.com
2. Authentication ← Sign-in method ← فعّل Anonymous
3. Firestore Database ← Create database (Production mode)
4. Firestore ← Rules ← الصق محتوى `firestore.rules` ← Publish
5. Project settings ← Your apps ← Web ← انسخ firebaseConfig إلى `config.js`:
   `window.QISMA_FB={apiKey:'…',authDomain:'…',projectId:'…',appId:'…'};`
