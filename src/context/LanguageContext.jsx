import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    appName: "CodeNeel",
    home: "Home",
    dashboard: "Dashboard",
    courses: "Courses",
    paths: "Learning Paths",
    playground: "Code Playground",
    aiAssistant: "CodeNeel AI",
    errorAnalyzer: "Error Analyzer",
    visualizers: "Visualizers",
    otherPlaygrounds: "Playgrounds",
    creators: "Resume & Portfolio",
    community: "Community",
    admin: "Admin Console",
    login: "Log In",
    logout: "Log Out",
    register: "Register",
    xp: "XP Points",
    streak: "Day Streak",
    level: "Level",
    achievements: "Achievements",
    upcomingExams: "Upcoming Exams",
    recentActivity: "Recent Activity",
    readingTime: "Reading Time",
    difficulty: "Difficulty",
    next: "Next",
    prev: "Previous",
    completeMark: "Mark as Completed",
    completed: "Completed",
    bookmark: "Bookmark Lesson",
    bookmarked: "Bookmarked",
    runCode: "Run Code",
    resetCode: "Reset Code",
    saveCode: "Save Code",
    formatCode: "Format",
    aiTutorExplain: "Explain Lesson",
    aiTutorCode: "Explain Code",
    aiTutorQuiz: "Quiz Me",
    aiTutorConcept: "Explain Concept",
    errorPlaceholder: "Paste your compiler/runtime error message here...",
    errorDetect: "Analyze Error",
    sqlQuery: "SQL Query Playground",
    apiTester: "API Testing Playground",
    jsonPlayground: "JSON Playground",
    resumeBuilder: "Resume Builder",
    portfolioBuilder: "Portfolio Builder",
    forum: "Discussion Forum",
    askQuestion: "Ask a Question",
    notifications: "Notifications",
    changeLang: "العربية",
    profile: "My Profile"
  },
  ar: {
    appName: "كود نيل",
    home: "الرئيسية",
    dashboard: "لوحة التحكم",
    courses: "المسارات التعليمية",
    paths: "مسارات التعلم",
    playground: "مختبر البرمجة",
    aiAssistant: "مساعد كود نيل AI",
    errorAnalyzer: "محلل الأخطاء",
    visualizers: "المحاكيات البصرية",
    otherPlaygrounds: "ساحات التجارب",
    creators: "السيرة الذاتية والمعرض",
    community: "مجتمع كود نيل",
    admin: "لوحة المسؤول",
    login: "تسجيل الدخول",
    logout: "تسجيل الخروج",
    register: "إنشاء حساب",
    xp: "نقاط الخبرة XP",
    streak: "سلسلة التعلم اليومي",
    level: "المستوى",
    achievements: "الإنجازات والأوسمة",
    upcomingExams: "الاختبارات القادمة",
    recentActivity: "النشاط الأخير",
    readingTime: "وقت القراءة",
    difficulty: "الصعوبة",
    next: "التالي",
    prev: "السابق",
    completeMark: "تحديد كمكتمل",
    completed: "مكتمل",
    bookmark: "حفظ الدرس",
    bookmarked: "تم الحفظ",
    runCode: "تشغيل الكود",
    resetCode: "إعادة ضبط الكود",
    saveCode: "حفظ الكود",
    formatCode: "تنسيق الكود",
    aiTutorExplain: "اشرح الدرس",
    aiTutorCode: "اشرح الكود",
    aiTutorQuiz: "اختبرني الآن",
    aiTutorConcept: "اشرح لي مفهومًا",
    errorPlaceholder: "الصق نص الخطأ البرمجي هنا...",
    errorDetect: "تحليل الخطأ",
    sqlQuery: "مختبر استعلامات SQL",
    apiTester: "مختبر واجهات البرمجة API",
    jsonPlayground: "مختبر ملفات JSON",
    resumeBuilder: "منشئ السيرة الذاتية",
    portfolioBuilder: "منشئ معرض الأعمال",
    forum: "منتدى النقاشات",
    askQuestion: "اطرح سؤالاً",
    notifications: "الإشعارات",
    changeLang: "English",
    profile: "الملف الشخصي"
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem('codeneel_lang') || 'ar'; // default to Arabic for target audience
  });

  useEffect(() => {
    localStorage.setItem('codeneel_lang', language);
    // Set HTML attribute direction
    document.documentElement.dir = language === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [language]);

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'ar' ? 'en' : 'ar'));
  };

  const t = (key) => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => useContext(LanguageContext);
