import React from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { Trophy, Flame, Award, BookOpen, Clock, Calendar, CheckCircle2 } from 'lucide-react';
import { coursesData } from '../data/coursesData';

export default function Dashboard() {
  const { xp, streak, level, achievements, progress, setActiveTab, setSelectedCoursePath } = useApp();
  const { t, language } = useLanguage();
  const isAr = language === "ar";

  const xpInCurrentLevel = xp % 500;
  const xpPercent = (xpInCurrentLevel / 500) * 100;

  // Active courses progress calculation
  const activePaths = Object.keys(coursesData).map(pathKey => {
    const course = coursesData[pathKey];
    // Count total lessons
    let totalLessons = 0;
    let completedLessons = 0;
    course.modules.forEach(mod => {
      mod.lessons.forEach(les => {
        totalLessons++;
        if (progress[les.id]) {
          completedLessons++;
        }
      });
    });

    const percent = totalLessons > 0 ? Math.round((completedLessons / totalLessons) * 100) : 0;
    return {
      id: pathKey,
      title: course.title[language],
      percent,
      total: totalLessons,
      completed: completedLessons
    };
  });

  const upcomingExams = [
    { id: "ex-fe", title: isAr ? "الاختبار النهائي لمسار واجهات المستخدم" : "Frontend Final Certification Exam", date: "June 12, 2026", duration: "45 min" },
    { id: "ex-py", title: isAr ? "تحدي خوارزميات بايثون المتقدمة" : "Advanced Python Challenge", date: "June 18, 2026", duration: "30 min" }
  ];

  const recentActivity = [
    { id: "act-1", action: isAr ? "أكملت درس 'مقدمة في HTML5'" : "Completed 'Introduction to HTML5'", time: isAr ? "منذ ساعتين" : "2 hours ago" },
    { id: "act-2", action: isAr ? "حصلت على وسام 'سلسلة التعلم 5+ أيام'" : "Earned 'Day Streak 5+' Badge", time: isAr ? "أمس" : "Yesterday" },
    { id: "act-3", action: isAr ? "أجريت استعلام SQL في ساحة الاختبار" : "Executed SQL queries in SQL playground", time: isAr ? "منذ يومين" : "2 days ago" }
  ];

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Top Metrics Banner */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1.5rem' }}>
        
        {/* Level & XP Circular Dial */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '1.25rem' }}>
          <div className="xp-dial-container" style={{ '--percent': xpPercent }}>
            <div className="xp-dial-circle">
              <div className="xp-dial-inner">
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{t('level')}</span>
                <span style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--accent-color)' }}>{level}</span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            <h3 style={{ fontSize: '1.1rem' }}>{t('xp')}</h3>
            <span style={{ fontSize: '1.4rem', fontWeight: '800', color: 'var(--text-primary)' }}>{xp} XP</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {isAr ? `باقي ${500 - xpInCurrentLevel} XP للمستوى التالي` : `${500 - xpInCurrentLevel} XP to Level ${level + 1}`}
            </span>
          </div>
        </div>

        {/* Streak Counter */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '1.25rem' }}>
          <div style={{ 
            backgroundColor: 'var(--warning-bg)', 
            padding: '1rem', 
            borderRadius: '50%', 
            color: 'var(--warning)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Flame size={32} fill="currentColor" className="pulse-badge" />
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem' }}>{t('streak')}</h3>
            <span style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--warning)' }}>{streak} {isAr ? "أيام" : "Days"}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {isAr ? "استمر بالتعلم يومياً لتجنب كسر السلسلة!" : "Learn daily to keep the fire burning!"}
            </span>
          </div>
        </div>

        {/* Achievements count */}
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '20px', padding: '1.25rem' }}>
          <div style={{ 
            backgroundColor: 'var(--success-bg)', 
            padding: '1rem', 
            borderRadius: '50%', 
            color: 'var(--success)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Trophy size={32} />
          </div>
          <div>
            <h3 style={{ fontSize: '1.1rem' }}>{t('achievements')}</h3>
            <span style={{ fontSize: '2rem', fontWeight: '800', color: 'var(--success)' }}>{achievements.length}</span>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              {isAr ? "أوسمة وإنجازات برمجية فخورة" : "Developer credentials earned"}
            </span>
          </div>
        </div>
      </div>

      {/* Main Grid: Active Courses & Activities */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 0.6fr', gap: '2rem' }}>
        
        {/* Left Side: Active Path Cards */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <h2 style={{ fontSize: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <BookOpen size={22} style={{ color: 'var(--accent-color)' }} />
            <span>{isAr ? "مساراتي التعليمية النشطة" : "Active Learning Paths"}</span>
          </h2>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {activePaths.map(path => (
              <div 
                key={path.id} 
                className="card" 
                style={{ 
                  display: 'grid', 
                  gridTemplateColumns: '1fr auto', 
                  alignItems: 'center', 
                  gap: '20px',
                  cursor: 'pointer'
                }}
                onClick={() => {
                  setSelectedCoursePath(path.id);
                  setActiveTab('courses');
                }}
              >
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <h3 style={{ fontSize: '1.15rem' }}>{path.title}</h3>
                  <div style={{ display: 'flex', gap: '15px', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <span>{path.completed} / {path.total} {isAr ? "درسًا منجزًا" : "completed"}</span>
                  </div>
                  {/* Progress Bar */}
                  <div style={{ height: '6px', width: '100%', backgroundColor: 'var(--bg-surface)', borderRadius: '3px', overflow: 'hidden', marginTop: '4px' }}>
                    <div style={{ height: '100%', width: `${path.percent}%`, background: 'var(--accent-gradient)', borderRadius: '3px' }} />
                  </div>
                </div>
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                  <span style={{ fontSize: '1.8rem', fontWeight: '800', color: 'var(--accent-color)' }}>{path.percent}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Badges & Exams */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Unlocked Badges list */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              <Award size={18} style={{ color: 'var(--success)' }} />
              <span>{isAr ? "الأوسمة الحالية" : "My Badges"}</span>
            </h3>
            <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
              {achievements.map((badge, idx) => (
                <span key={idx} style={{ 
                  fontSize: '0.75rem', 
                  fontWeight: '600', 
                  backgroundColor: 'var(--success-bg)', 
                  color: 'var(--success)', 
                  border: '1px solid var(--success)', 
                  padding: '4px 10px', 
                  borderRadius: '15px' 
                }}>
                  🏅 {badge}
                </span>
              ))}
            </div>
          </div>

          {/* Upcoming Exams list */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              <Calendar size={18} style={{ color: 'var(--accent-color)' }} />
              <span>{t('upcomingExams')}</span>
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {upcomingExams.map(ex => (
                <div key={ex.id} style={{ display: 'flex', flexDirection: 'column', gap: '4px', padding: '8px', borderRadius: '8px', backgroundColor: 'var(--bg-tertiary)' }}>
                  <span style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-primary)' }}>{ex.title}</span>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                    <span>{ex.date}</span>
                    <span>{ex.duration}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Activity Logs */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <h3 style={{ fontSize: '1.1rem', display: 'flex', alignItems: 'center', gap: '8px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
              <Clock size={18} style={{ color: 'var(--text-secondary)' }} />
              <span>{t('recentActivity')}</span>
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              {recentActivity.map(act => (
                <div key={act.id} style={{ display: 'flex', gap: '10px', alignItems: 'flex-start', fontSize: '0.8rem' }}>
                  <CheckCircle2 size={14} style={{ color: 'var(--success)', marginTop: '2px', flexShrink: 0 }} />
                  <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <span style={{ color: 'var(--text-primary)' }}>{act.action}</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{act.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
