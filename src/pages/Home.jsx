import React from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { 
  BookOpen, 
  Terminal, 
  Sparkles, 
  Briefcase, 
  MapPin, 
  ArrowRight,
  TrendingUp,
  Users,
  Award,
  Star
} from 'lucide-react';

export default function Home() {
  const { setActiveTab, setSelectedCoursePath, user } = useApp();
  const { t, language } = useLanguage();
  const isAr = language === "ar";

  const paths = [
    { id: "frontend", title: isAr ? "تطوير واجهات المستخدم" : "Frontend Development", desc: isAr ? "تعلم HTML و CSS و JS و React لتصميم مواقع متفاعلة." : "Learn HTML, CSS, JS, and React to design websites.", lessons: 15, level: isAr ? "مبتدئ" : "Beginner" },
    { id: "backend", title: isAr ? "تطوير الأنظمة الخلفية" : "Backend Development", desc: isAr ? "تعلم Node.js و Express وقواعد البيانات لتأمين البيانات." : "Learn Node.js, Express, and Databases to secure servers.", lessons: 12, level: isAr ? "متوسط" : "Intermediate" },
    { id: "python", title: isAr ? "برمجة بايثون" : "Python Programming", desc: isAr ? "تأسس في البرمجة وعلوم البيانات وتطوير الويب السريع." : "Get grounded in scripting, data science, and web scripting.", lessons: 10, level: isAr ? "مبتدئ" : "Beginner" },
    { id: "cpp", title: isAr ? "أساسيات لغة C++" : "C++ Foundations", desc: isAr ? "افهم هيكلة الذاكرة، المؤشرات والبرمجة كائنية التوجه." : "Understand memory management, pointers, and object logic.", lessons: 14, level: isAr ? "متقدم" : "Advanced" }
  ];

  const handleStartPath = (pathId) => {
    if (!user) {
      setActiveTab('auth');
    } else {
      setSelectedCoursePath(pathId);
      setActiveTab('courses');
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '4rem', paddingBottom: '3rem' }}>
      {/* Hero Section */}
      <section style={{ 
        display: 'grid', 
        gridTemplateColumns: '1.2fr 0.8fr', 
        gap: '2rem', 
        alignItems: 'center',
        padding: '3rem 0',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div>
          <span style={{ 
            color: 'var(--accent-color)', 
            fontWeight: '700', 
            fontSize: '0.9rem', 
            textTransform: 'uppercase', 
            letterSpacing: '1.5px',
            backgroundColor: 'var(--accent-glow)',
            padding: '6px 12px',
            borderRadius: '20px',
            marginBottom: '1rem',
            display: 'inline-block'
          }}>
            {isAr ? "🚀 مستقبل التعليم البرمجي العربي" : "🚀 The Future of Arabic Programming Education"}
          </span>
          <h1 style={{ fontSize: '3rem', lineHeight: '1.2', margin: '0.5rem 0 1.5rem 0', color: 'var(--text-primary)' }}>
            {isAr ? (
              <>تعلم البرمجة من <span style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>الصفر إلى الاحتراف</span> بالقراءة والتطبيق المباشر</>
            ) : (
              <>Learn Programming from <span style={{ background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Zero to Professional</span> by Reading & Coding</>
            )}
          </h1>
          <p style={{ fontSize: '1.15rem', color: 'var(--text-secondary)', marginBottom: '2rem', maxWidth: '600px' }}>
            {isAr 
              ? "منصة كود نيل تقدم لك تعليماً نصياً عالي الجودة مدعوماً بمحرر كود مدمج، ومساعد ذكاء اصطناعي تفاعلي، ومشاريع حقيقية تصنع بها معرض أعمالك."
              : "CodeNeel offers high-quality text lessons backed by an integrated coding playground, an interactive AI tutor, and real portfolio projects."}
          </p>
          <div style={{ display: 'flex', gap: '15px' }}>
            <button 
              className="btn btn-primary" 
              onClick={() => setActiveTab(user ? 'courses' : 'auth')}
              style={{ padding: '0.8rem 1.8rem', fontSize: '1.05rem' }}
            >
              <span>{isAr ? "ابدأ رحلتك الآن مجاناً" : "Start Learning For Free"}</span>
              <ArrowRight size={18} />
            </button>
            <button 
              className="btn btn-secondary" 
              onClick={() => setActiveTab('playground')}
              style={{ padding: '0.8rem 1.8rem', fontSize: '1.05rem' }}
            >
              <span>{isAr ? "جرب المحرر" : "Try Playground"}</span>
              <Terminal size={18} />
            </button>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'center', position: 'relative' }}>
          <div style={{ 
            width: '280px', 
            height: '280px', 
            borderRadius: '50%', 
            background: 'var(--accent-gradient)', 
            filter: 'blur(50px)', 
            position: 'absolute', 
            opacity: 0.15,
            zIndex: 0
          }} />
          <div className="card pulse-badge" style={{ 
            padding: '2rem', 
            width: '100%', 
            maxWidth: '350px', 
            zIndex: 1, 
            display: 'flex', 
            flexDirection: 'column', 
            gap: '15px',
            backgroundColor: 'var(--bg-tertiary)' 
          }}>
            <div style={{ display: 'flex', gap: '8px' }}>
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#ef4444' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#f59e0b' }} />
              <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: '#10b981' }} />
            </div>
            <pre style={{ fontFamily: 'var(--font-mono)', color: '#a855f7', fontSize: '0.85rem', overflowX: 'auto' }}>
{`// CodeNeel Challenge
#include <iostream>

int main() {
    std::cout << "مرحباً بكم في كود نيل!" 
              << std::endl;
    return 0;
}`}
            </pre>
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '10px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>C++ Compiler Mock</span>
              <span style={{ fontSize: '0.75rem', color: 'var(--success)', fontWeight: '700' }}>● Compilation Success</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem' }}>{isAr ? "لماذا تتعلم عبر منصة كود نيل؟" : "Why Learn on CodeNeel?"}</h2>
          <p style={{ maxWidth: '600px', margin: '0.5rem auto 0 auto' }}>
            {isAr ? "لقد صممنا بيئة تعليمية ذكية مخصصة بالكامل للمطورين العرب لتضمن الاستيعاب والتمكين." : "We built an educational workspace geared for Arabic speakers to optimize absorption and mastery."}
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
          <div className="card">
            <BookOpen size={30} style={{ color: 'var(--accent-color)', marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>{isAr ? "تعلم بالقراءة المركزة" : "Learn by Reading"}</h3>
            <p style={{ fontSize: '0.88rem' }}>{isAr ? "شروحات نصية غنية بعيداً عن تشتت الفيديوهات الطويلة، مع إمكانية القراءة بالسرعة المريحة لك." : "Rich text explanations away from long video distractions, allowing you to learn at your comfortable pace."}</p>
          </div>
          <div className="card">
            <Terminal size={30} style={{ color: 'var(--accent-color)', marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>{isAr ? "محرر كود مدمج" : "Interactive Playground"}</h3>
            <p style={{ fontSize: '0.88rem' }}>{isAr ? "طبق كل سطر تتعلمه فوراً في المحرر المدمج دون الحاجة لتثبيت أي برامج على جهازك." : "Execute every line you learn directly in the built-in editor without installing local developer setups."}</p>
          </div>
          <div className="card">
            <Sparkles size={30} style={{ color: 'var(--accent-color)', marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>{isAr ? "مساعد برمجـي بالذكاء الاصطناعي" : "AI Learning Assistant"}</h3>
            <p style={{ fontSize: '0.88rem' }}>{isAr ? "تحدث مع معلمك الخاص 'كود نيل AI' لشرح الأكواد المعقدة، واكتشاف الأخطاء خطوة بخطوة." : "Chat with your private tutor 'CodeNeel AI' to break down algorithms and debug compiler errors."}</p>
          </div>
          <div className="card">
            <Briefcase size={30} style={{ color: 'var(--accent-color)', marginBottom: '1rem' }} />
            <h3 style={{ fontSize: '1.15rem', marginBottom: '8px' }}>{isAr ? "مشاريع حقيقية ومعرض أعمال" : "Real Portfolio Projects"}</h3>
            <p style={{ fontSize: '0.88rem' }}>{isAr ? "تتضمن المسارات بناء مشاريع كاملة يمكنك تحميل كودها وتصديرها لمعرض أعمالك الشخصي." : "Paths require building comprehensive projects that you can download and host on your personal portfolios."}</p>
          </div>
        </div>
      </section>

      {/* Course Paths Grid */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem' }}>{isAr ? "المسارات التعليمية الاحترافية" : "Professional Learning Paths"}</h2>
          <p style={{ maxWidth: '600px', margin: '0.5rem auto 0 auto' }}>
            {isAr ? "اختر التخصص الذي ترغب في احترافه وابدأ رحلتك التعليمية الممنهجة." : "Select your target engineering field and start your structured education."}
          </p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
          {paths.map(path => (
            <div key={path.id} className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: '15px' }}>
              <div>
                <span style={{ fontSize: '0.75rem', fontWeight: '700', padding: '4px 8px', borderRadius: '4px', backgroundColor: 'var(--bg-tertiary)', color: 'var(--accent-color)' }}>{path.level}</span>
                <h3 style={{ fontSize: '1.3rem', margin: '8px 0' }}>{path.title}</h3>
                <p style={{ fontSize: '0.9rem' }}>{path.desc}</p>
              </div>
              <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '12px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{path.lessons} {isAr ? "درسًا تفاعليًا" : "Lessons"}</span>
                <button className="btn btn-secondary btn-icon-only" onClick={() => handleStartPath(path.id)}>
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', borderTop: '1px solid var(--border-color)', paddingTop: '3rem' }}>
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '2rem' }}>{isAr ? "ماذا يقول طلابنا؟" : "Student Testimonials"}</h2>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))', gap: '2rem' }}>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', color: '#fbbf24', gap: '4px' }}>
              <Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" />
            </div>
            <p style={{ fontStyle: 'italic', fontSize: '0.9rem' }}>
              {isAr 
                ? "“منصة كود نيل غيرت طريقتي في التعلم. المحرر المدمج ومحلل الأخطاء ساعداني على فهم C++ بسهولة دون أي تعقيد في تثبيت المترجمات.”"
                : "“CodeNeel changed how I learn. The code playground and the compiler error analyzer helped me grasp C++ pointers without server setups.”"}
            </p>
            <span style={{ fontWeight: '700', fontSize: '0.85rem', color: 'var(--text-primary)' }}>— {isAr ? "عبدالرحمن علي (طالب علوم حاسب)" : "Abdulrahman Ali (CS Student)"}</span>
          </div>
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <div style={{ display: 'flex', color: '#fbbf24', gap: '4px' }}>
              <Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" /><Star size={16} fill="currentColor" />
            </div>
            <p style={{ fontStyle: 'italic', fontSize: '0.9rem' }}>
              {isAr 
                ? "“أروع ما في المنصة هو الدعم الكامل للغة العربية والمحتوى النصي المنظم. مساعد الذكاء الاصطناعي كود نيل يعطيني حلولاً دقيقة فوراً.”"
                : "“The absolute best thing is the thorough Arabic layout and structural text learning. The CodeNeel AI tutor responds with localized answers.”"}
            </p>
            <span style={{ fontWeight: '700', fontSize: '0.85rem', color: 'var(--text-primary)' }}>— {isAr ? "منى سعيد (مطور واجهات مستقل)" : "Mona Saeed (Freelance Web Dev)"}</span>
          </div>
        </div>
      </section>

      {/* Platform Statistics */}
      <section style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))', 
        gap: '1.5rem', 
        backgroundColor: 'var(--bg-secondary)', 
        border: '1px solid var(--border-color)',
        borderRadius: 'var(--radius)',
        padding: '2rem',
        textAlign: 'center'
      }}>
        <div>
          <Users size={32} style={{ color: 'var(--accent-color)', marginBottom: '8px' }} />
          <h4 style={{ fontSize: '1.8rem', color: 'var(--text-primary)' }}>+15,000</h4>
          <p style={{ fontSize: '0.85rem' }}>{isAr ? "طالب نشط" : "Active Students"}</p>
        </div>
        <div>
          <Terminal size={32} style={{ color: 'var(--accent-color)', marginBottom: '8px' }} />
          <h4 style={{ fontSize: '1.8rem', color: 'var(--text-primary)' }}>+2.5M</h4>
          <p style={{ fontSize: '0.85rem' }}>{isAr ? "أكواد برمجية نُفذت" : "Code Executions"}</p>
        </div>
        <div>
          <Award size={32} style={{ color: 'var(--accent-color)', marginBottom: '8px' }} />
          <h4 style={{ fontSize: '1.8rem', color: 'var(--text-primary)' }}>+5,000</h4>
          <p style={{ fontSize: '0.85rem' }}>{isAr ? "شهادة تخرج مُنحت" : "Certificates Issued"}</p>
        </div>
        <div>
          <TrendingUp size={32} style={{ color: 'var(--accent-color)', marginBottom: '8px' }} />
          <h4 style={{ fontSize: '1.8rem', color: 'var(--text-primary)' }}>98%</h4>
          <p style={{ fontSize: '0.85rem' }}>{isAr ? "معدل الرضا والنجاح" : "Satisfaction Rating"}</p>
        </div>
      </section>
    </div>
  );
}
