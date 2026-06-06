import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { coursesData } from '../data/coursesData';
import { 
  ArrowLeft, 
  BookOpen, 
  HelpCircle, 
  Award, 
  CheckCircle, 
  Bookmark, 
  ArrowRight, 
  Sparkles,
  AlertCircle,
  ShieldCheck,
  Zap,
  ChevronRight,
  ChevronLeft,
  Terminal,
  Bot
} from 'lucide-react';
import CodePlayground from '../components/CodePlayground';
import AIAssistant from '../components/AIAssistant';

export default function CourseViewer() {
  const { 
    progress, 
    bookmarks, 
    completeLesson, 
    toggleBookmark, 
    selectedCoursePath, 
    setSelectedCoursePath,
    selectedLessonId,
    setSelectedLessonId,
    setActiveTab
  } = useApp();
  
  const { language, t } = useLanguage();
  const isAr = language === "ar";

  // Sidebar drawers split screens inside Lesson page
  const [showEmbeddedPlayground, setShowEmbeddedPlayground] = useState(false);
  const [showEmbeddedAI, setShowEmbeddedAI] = useState(false);

  // Quiz State
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);
  const [quizScore, setQuizScore] = useState(0);

  // If no path selected, show path list
  if (!selectedCoursePath) {
    return (
      <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem' }}>{isAr ? "استكشف المسارات التعليمية" : "Explore Learning Paths"}</h2>
          <p>{isAr ? "ابدأ رحلة التعلم النصي التفاعلي مع تطبيق الكود مباشرة والذكاء الاصطناعي." : "Start your interactive text learning with instant compiler runs and AI."}</p>
        </div>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
          {Object.keys(coursesData).map(key => {
            const course = coursesData[key];
            return (
              <div 
                key={key} 
                className="card" 
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '15px', 
                  cursor: 'pointer',
                  borderLeft: '4px solid var(--accent-color)'
                }}
                onClick={() => setSelectedCoursePath(key)}
              >
                <h3 style={{ fontSize: '1.4rem' }}>{course.title[language]}</h3>
                <p style={{ fontSize: '0.9rem' }}>{course.description[language]}</p>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                  <span>🏆 +{course.xpReward} XP</span>
                  <span>⏱️ {course.duration}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const course = coursesData[selectedCoursePath];

  // If a path is selected but no lesson, show Course Index (Syllabus)
  if (!selectedLessonId) {
    return (
      <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button className="btn btn-secondary btn-icon-only" onClick={() => setSelectedCoursePath(null)}>
            <ArrowLeft size={16} />
          </button>
          <h2 style={{ fontSize: '1.6rem' }}>{course.title[language]}</h2>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1.3fr 0.7fr', gap: '2rem' }}>
          {/* Syllabus Modules list */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            {course.modules.map((module) => (
              <div key={module.id} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <h3 style={{ fontSize: '1.2rem', color: 'var(--text-primary)', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
                  {module.title[language]}
                </h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  {module.lessons.map((lesson) => {
                    const isCompleted = progress[lesson.id];
                    return (
                      <div 
                        key={lesson.id} 
                        style={{ 
                          display: 'flex', 
                          justifyContent: 'space-between', 
                          alignItems: 'center', 
                          padding: '10px 15px', 
                          borderRadius: '8px',
                          backgroundColor: 'var(--bg-primary)',
                          border: '1px solid var(--border-color)',
                          cursor: 'pointer',
                          transition: 'var(--transition)'
                        }}
                        onClick={() => {
                          setSelectedLessonId(lesson.id);
                          setQuizSubmitted(false);
                          setSelectedAnswers({});
                        }}
                      >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                          {isCompleted ? (
                            <CheckCircle size={18} style={{ color: 'var(--success)' }} />
                          ) : (
                            <BookOpen size={18} style={{ color: 'var(--accent-color)' }} />
                          )}
                          <span style={{ fontWeight: '500', fontSize: '0.95rem' }}>{lesson.title[language]}</span>
                        </div>
                        <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                          <span style={{ fontSize: '0.75rem', padding: '2px 6px', borderRadius: '4px', backgroundColor: 'var(--bg-tertiary)' }}>{lesson.readTime}</span>
                          <span style={{ fontSize: '0.75rem', padding: '2px 6px', borderRadius: '4px', backgroundColor: 'var(--bg-surface)', color: 'var(--accent-color)' }}>{lesson.difficulty[language]}</span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          {/* Course details sidebar */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '20px', height: 'fit-content' }}>
            <h3 style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>{isAr ? "معلومات المسار" : "Path Information"}</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '0.9rem' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{isAr ? "مستوى الصعوبة:" : "Difficulty:"}</span>
                <span style={{ fontWeight: '700', color: 'var(--accent-color)' }}>{course.difficulty[language]}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{isAr ? "المدة المقدرة:" : "Duration:"}</span>
                <span style={{ fontWeight: '700' }}>{course.duration}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>{isAr ? "مكافأة إتمام المسار:" : "Completion Reward:"}</span>
                <span style={{ fontWeight: '700', color: 'var(--success)' }}>+{course.xpReward} XP</span>
              </div>
            </div>
            
            {/* Certifications preview */}
            <div style={{ marginTop: '10px', padding: '10px', borderRadius: '8px', backgroundColor: 'var(--bg-tertiary)', textAlign: 'center', border: '1px dashed var(--border-color)' }}>
              <Award size={36} style={{ color: 'var(--warning)', marginBottom: '8px' }} />
              <h4 style={{ fontSize: '0.85rem' }}>{isAr ? "شهادة موثقة عند الإتمام" : "Certified Certificate on Completion"}</h4>
              <p style={{ fontSize: '0.75rem', marginTop: '4px' }}>
                {isAr ? "أكمل جميع الوحدات والاختبار النهائي للحصول على شهادة مطور معتمدة." : "Complete all lessons & modules to claim your certified developer credentials."}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Find active module & lesson index
  let activeModuleIndex = 0;
  let activeLessonIndex = 0;
  let activeLesson = null;
  let activeModule = null;

  for (let m = 0; m < course.modules.length; m++) {
    const mod = course.modules[m];
    const lIdx = mod.lessons.findIndex(l => l.id === selectedLessonId);
    if (lIdx !== -1) {
      activeModuleIndex = m;
      activeLessonIndex = lIdx;
      activeLesson = mod.lessons[lIdx];
      activeModule = mod;
      break;
    }
  }

  // Flattened lessons list to handle Next/Prev buttons
  const flatLessons = [];
  course.modules.forEach(mod => {
    mod.lessons.forEach(les => {
      flatLessons.push(les);
    });
  });

  const flatIndex = flatLessons.findIndex(l => l.id === selectedLessonId);
  const prevLesson = flatIndex > 0 ? flatLessons[flatIndex - 1] : null;
  const nextLesson = flatIndex < flatLessons.length - 1 ? flatLessons[flatIndex + 1] : null;

  const handleNextLesson = () => {
    if (nextLesson) {
      setSelectedLessonId(nextLesson.id);
      setQuizSubmitted(false);
      setSelectedAnswers({});
    }
  };

  const handlePrevLesson = () => {
    if (prevLesson) {
      setSelectedLessonId(prevLesson.id);
      setQuizSubmitted(false);
      setSelectedAnswers({});
    }
  };

  // Quiz Handling
  const handleAnswerSelect = (qIdx, optIdx) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [qIdx]: optIdx
    }));
  };

  const handleQuizSubmit = () => {
    let score = 0;
    activeLesson.quiz.forEach((q, idx) => {
      if (selectedAnswers[idx] === q.correctIndex) {
        score++;
      }
    });
    setQuizScore(score);
    setQuizSubmitted(true);
    completeLesson(activeLesson.id, 50); // complete lesson gives 50 XP
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
      
      {/* Lesson Navigation Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <button className="btn btn-secondary btn-icon-only" onClick={() => setSelectedLessonId(null)}>
            <ArrowLeft size={16} />
          </button>
          <div>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{activeModule.title[language]}</span>
            <h2 style={{ fontSize: '1.4rem' }}>{activeLesson.title[language]}</h2>
          </div>
        </div>
        
        <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
          <button 
            className="btn btn-secondary" 
            onClick={() => toggleBookmark(activeLesson.id)}
            style={{ 
              padding: '0.5rem 0.8rem', 
              fontSize: '0.85rem',
              color: bookmarks.includes(activeLesson.id) ? 'var(--warning)' : 'inherit',
              borderColor: bookmarks.includes(activeLesson.id) ? 'var(--warning)' : 'transparent'
            }}
          >
            <Bookmark size={16} fill={bookmarks.includes(activeLesson.id) ? 'currentColor' : 'none'} />
            <span>{bookmarks.includes(activeLesson.id) ? t('bookmarked') : t('bookmark')}</span>
          </button>
          
          <button 
            className={`btn ${progress[activeLesson.id] ? 'btn-secondary' : 'btn-primary'}`} 
            onClick={() => completeLesson(activeLesson.id, 50)}
            disabled={progress[activeLesson.id]}
            style={{ padding: '0.5rem 0.8rem', fontSize: '0.85rem' }}
          >
            {progress[activeLesson.id] ? <CheckCircle size={16} style={{ color: 'var(--success)' }} /> : <Zap size={16} />}
            <span>{progress[activeLesson.id] ? t('completed') : t('completeMark')}</span>
          </button>
        </div>
      </div>

      {/* Embedded Drawer controls */}
      <div style={{ display: 'flex', gap: '10px' }}>
        <button 
          className="btn btn-secondary" 
          onClick={() => {
            setShowEmbeddedPlayground(!showEmbeddedPlayground);
            setShowEmbeddedAI(false);
          }}
          style={{ 
            fontSize: '0.85rem', 
            padding: '6px 12px',
            backgroundColor: showEmbeddedPlayground ? 'var(--bg-surface)' : 'var(--bg-secondary)',
            borderColor: showEmbeddedPlayground ? 'var(--accent-color)' : 'var(--border-color)'
          }}
        >
          <Terminal size={16} />
          <span>{isAr ? "افتح محرر كود مدمج" : "Split-screen Playground"}</span>
        </button>
        <button 
          className="btn btn-secondary" 
          onClick={() => {
            setShowEmbeddedAI(!showEmbeddedAI);
            setShowEmbeddedPlayground(false);
          }}
          style={{ 
            fontSize: '0.85rem', 
            padding: '6px 12px',
            backgroundColor: showEmbeddedAI ? 'var(--bg-surface)' : 'var(--bg-secondary)',
            borderColor: showEmbeddedAI ? 'var(--accent-color)' : 'var(--border-color)'
          }}
        >
          <Bot size={16} />
          <span>{isAr ? "افتح معلم AI الخاص بالدرس" : "Ask CodeNeel AI"}</span>
        </button>
      </div>

      {/* Split Layout Container */}
      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: (showEmbeddedPlayground || showEmbeddedAI) ? '1fr 1fr' : '1fr', 
        gap: '2rem',
        alignItems: 'start'
      }}>
        
        {/* Left/Main Column: Lesson Textbook content */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* Metadata banner */}
          <div style={{ display: 'flex', gap: '15px', fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            <span>📖 {t('readingTime')}: <strong>{activeLesson.readTime}</strong></span>
            <span>🧩 {t('difficulty')}: <strong>{activeLesson.difficulty[language]}</strong></span>
          </div>

          {/* Lesson Main text content */}
          <article className="card" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', gap: '1.5rem', overflowWrap: 'break-word' }}>
            <div 
              style={{ whiteSpace: 'pre-line', fontSize: '1.05rem', lineHeight: '1.7' }}
              dangerouslySetInnerHTML={{ __html: activeLesson.content[language].replace(/\n\n/g, '<br /><br />').replace(/### (.*?)\n/g, '<h3 style="margin: 1.5rem 0 0.8rem 0; color: var(--text-primary)">$1</h3>') }}
            />

            {/* Default Code Example Box */}
            {activeLesson.codeExample && (
              <div style={{ marginTop: '1.5rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#161822', padding: '8px 12px', borderTopLeftRadius: '8px', borderTopRightRadius: '8px', borderBottom: '1px solid var(--border-color)' }}>
                  <span style={{ fontSize: '0.8rem', fontFamily: 'var(--font-mono)', color: 'var(--text-secondary)' }}>{activeLesson.language.toUpperCase()} Example</span>
                  <button 
                    className="btn btn-secondary" 
                    onClick={() => {
                      setShowEmbeddedPlayground(true);
                      setShowEmbeddedAI(false);
                    }}
                    style={{ padding: '4px 8px', fontSize: '0.75rem' }}
                  >
                    {isAr ? "تعديل في المحرر" : "Load in Playground"}
                  </button>
                </div>
                <pre style={{ margin: 0, padding: '1rem', backgroundColor: '#0d0e15', color: '#a855f7', borderBottomLeftRadius: '8px', borderBottomRightRadius: '8px', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', overflowX: 'auto' }}>
                  {activeLesson.codeExample}
                </pre>
              </div>
            )}
          </article>

          {/* Alert Boxes: Notes, Warnings, Best practices */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {activeLesson.notes && (
              <div className="alert-box alert-note">
                <AlertCircle size={20} style={{ color: 'var(--info)', flexShrink: 0 }} />
                <div>
                  <strong style={{ display: 'block', marginBottom: '4px' }}>{isAr ? "ملاحظة دراسية:" : "Study Note:"}</strong>
                  <p style={{ fontSize: '0.9rem', margin: 0, color: 'var(--text-primary)' }}>{activeLesson.notes[language]}</p>
                </div>
              </div>
            )}
            
            {activeLesson.warnings && (
              <div className="alert-box alert-warning">
                <AlertCircle size={20} style={{ color: 'var(--warning)', flexShrink: 0 }} />
                <div>
                  <strong style={{ display: 'block', marginBottom: '4px' }}>{isAr ? "تحذير برمجي هام:" : "Critical Warning:"}</strong>
                  <p style={{ fontSize: '0.9rem', margin: 0, color: 'var(--text-primary)' }}>{activeLesson.warnings[language]}</p>
                </div>
              </div>
            )}

            {activeLesson.mistakes && (
              <div className="alert-box alert-danger">
                <AlertCircle size={20} style={{ color: 'var(--error)', flexShrink: 0 }} />
                <div>
                  <strong style={{ display: 'block', marginBottom: '4px' }}>{isAr ? "خطأ شائع تجنبه:" : "Common Mistake to Avoid:"}</strong>
                  <p style={{ fontSize: '0.9rem', margin: 0, color: 'var(--text-primary)' }}>{activeLesson.mistakes[language]}</p>
                </div>
              </div>
            )}

            {activeLesson.practices && (
              <div className="alert-box alert-note" style={{ borderColor: 'var(--success)', backgroundColor: 'var(--success-bg)' }}>
                <ShieldCheck size={20} style={{ color: 'var(--success)', flexShrink: 0 }} />
                <div>
                  <strong style={{ display: 'block', marginBottom: '4px', color: 'var(--success)' }}>{isAr ? "أفضل الممارسات (Best Practices):" : "Best Practice:"}</strong>
                  <p style={{ fontSize: '0.9rem', margin: 0, color: 'var(--text-primary)' }}>{activeLesson.practices[language]}</p>
                </div>
              </div>
            )}
          </div>

          {/* Lesson Summary */}
          {activeLesson.summary && (
            <div className="card" style={{ borderLeft: '4px solid var(--success)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <h4 style={{ color: 'var(--success)' }}>{isAr ? "ملخص الدرس" : "Lesson Summary"}</h4>
              <p style={{ fontSize: '0.9rem', margin: 0 }}>{activeLesson.summary[language]}</p>
            </div>
          )}

          {/* Quiz Container */}
          {activeLesson.quiz && activeLesson.quiz.length > 0 && (
            <div className="card animate-fade-in" style={{ border: '1px solid var(--accent-color)' }}>
              <h3 style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '1.2rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
                <HelpCircle size={20} style={{ color: 'var(--accent-color)' }} />
                <span>{isAr ? "اختبر معلوماتك في الدرس" : "Lesson Knowledge Quiz"}</span>
              </h3>
              
              <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
                {activeLesson.quiz.map((q, qIdx) => (
                  <div key={qIdx} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                    <span style={{ fontWeight: '600' }}>{qIdx + 1}. {q.question[language]}</span>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                      {q.options.map((opt, optIdx) => {
                        const isSelected = selectedAnswers[qIdx] === optIdx;
                        let btnStyle = {
                          textAlign: isAr ? 'right' : 'left',
                          padding: '10px 15px',
                          border: isSelected ? '1px solid var(--accent-color)' : '1px solid var(--border-color)',
                          backgroundColor: isSelected ? 'var(--bg-surface)' : 'var(--bg-primary)'
                        };

                        if (quizSubmitted) {
                          if (optIdx === q.correctIndex) {
                            btnStyle.border = '1px solid var(--success)';
                            btnStyle.backgroundColor = 'var(--success-bg)';
                          } else if (isSelected) {
                            btnStyle.border = '1px solid var(--error)';
                            btnStyle.backgroundColor = 'var(--error-bg)';
                          }
                        }

                        return (
                          <button 
                            key={optIdx} 
                            className="btn btn-secondary" 
                            style={btnStyle}
                            onClick={() => !quizSubmitted && handleAnswerSelect(qIdx, optIdx)}
                          >
                            <span>{opt[language]}</span>
                          </button>
                        );
                      })}
                    </div>

                    {quizSubmitted && (
                      <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', backgroundColor: 'var(--bg-tertiary)', padding: '10px', borderRadius: '8px', marginTop: '5px' }}>
                        💡 <strong>{isAr ? "شرح الإجابة:" : "Explanation:"}</strong> {q.explanation[language]}
                      </p>
                    )}
                  </div>
                ))}
              </div>

              {!quizSubmitted ? (
                <button 
                  className="btn btn-primary" 
                  onClick={handleQuizSubmit} 
                  style={{ marginTop: '20px', width: '100%' }}
                  disabled={Object.keys(selectedAnswers).length < activeLesson.quiz.length}
                >
                  {isAr ? "إرسال الإجابات وكسب XP" : "Submit Quiz & Earn XP"}
                </button>
              ) : (
                <div style={{ marginTop: '20px', textAlign: 'center', padding: '10px', backgroundColor: 'var(--bg-surface)', borderRadius: 'var(--radius)' }}>
                  <span style={{ fontWeight: '700', color: 'var(--success)' }}>
                    {isAr 
                      ? `أحسنت! نتيجتك هي: ${quizScore} من ${activeLesson.quiz.length}` 
                      : `Well Done! Your score is: ${quizScore} / ${activeLesson.quiz.length}`}
                  </span>
                </div>
              )}
            </div>
          )}

          {/* Bottom Module Navigation buttons */}
          <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '2rem', borderTop: '1px solid var(--border-color)', paddingTop: '1.5rem' }}>
            <button 
              className="btn btn-secondary" 
              onClick={handlePrevLesson} 
              disabled={!prevLesson}
            >
              {isAr ? <ChevronRight size={18} /> : <ChevronLeft size={18} />}
              <span>{t('prev')}</span>
            </button>
            <button 
              className="btn btn-secondary" 
              onClick={handleNextLesson} 
              disabled={!nextLesson}
            >
              <span>{t('next')}</span>
              {isAr ? <ChevronLeft size={18} /> : <ChevronRight size={18} />}
            </button>
          </div>

        </div>

        {/* Right Column: Split Screen Embedded Sandbox / AI chat */}
        {(showEmbeddedPlayground || showEmbeddedAI) && (
          <div style={{ position: 'sticky', top: '90px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            {showEmbeddedPlayground && (
              <CodePlayground 
                initialLanguage={activeLesson.language} 
                initialCode={activeLesson.codeExample} 
              />
            )}
            {showEmbeddedAI && (
              <AIAssistant 
                activeLessonContext={activeLesson} 
                activeCodeContext={activeLesson.codeExample}
              />
            )}
          </div>
        )}

      </div>
    </div>
  );
}
