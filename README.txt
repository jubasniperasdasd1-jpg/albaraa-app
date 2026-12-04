بناء تطبيق أندرويد - مكتب البراء

الطريقة أ: من الجوال بدون كمبيوتر (GitHub Actions)
1) أنشئ حسابًا على github.com وأنشئ مستودعًا جديدًا (Repository)
2) ارفع كل محتويات هذا المجلد إليه (بما فيها المجلد المخفي .github)
3) من تبويب Actions شغّل "Build Android APK" (Run workflow)
4) بعد دقائق، افتح التشغيل المكتمل ونزّل الملف albaraa-apk من قسم Artifacts
5) فك الضغط، ثبّت app-debug.apk على الجوال (اسمح بالتثبيت من مصدر غير معروف)

الطريقة ب: من كمبيوتر
المتطلبات: Node.js 18+ و Android Studio
1) npm install
2) npx cap add android
3) npx cap sync
4) npx cap open android ثم Build > Build APK(s)

عند تعديل www/index.html شغّل: npx cap sync
