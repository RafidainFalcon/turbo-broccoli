// =============================================
// إعداد التخزين السحابي عبر GitHub Gist
// =============================================
// للعمل على أكثر من جهاز (موبايل + كمبيوتر)
//
// خطوات الإعداد:
//
// 1. اذهب إلى: https://github.com/settings/tokens
// 2. اضغط "Generate new token (classic)"
// 3. اختر صلاحية "gist"
// 4. اضغط "Generate token" وانسخ التوكن
//
// 5. اذهب إلى: https://gist.github.com
// 6. أنشئ Gist جديد:
//    - Filename: employee_data.json
//    - المحتوى: {"employees":[],"activities":[],"dismissed":[]}
//    - اختر "Create secret gist"
// 7. انسخ الـ GIST_ID من رابط الصفحة (الجزء الأخير بعد /**)
//    مثال: https://gist.github.com/user/abc123def456
//          الـ GIST_ID = abc123def456
//
// بعد ذلك ضع التوكن والـ ID أدناه:
// =============================================

const STORAGE_CONFIG = {
  // وضع التخزين: "local" أو "github"
  // غيّر إلى "github" بعد إعداد التوكن
  mode: "local",

  // بيانات GitHub Gist
  github: {
    token: "",        // ضع Personal Access Token هنا
    gistId: "",       // ضع GIST_ID هنا
    fileName: "employee_data.json",
  },
};
