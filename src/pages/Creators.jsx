import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { FileText, Download, Printer, Code, Eye, RefreshCw, Copy } from 'lucide-react';

export default function Creators() {
  const { language: uiLang, t } = useLanguage();
  const { addXp, addNotification } = useApp();
  const isAr = uiLang === "ar";

  // Tab: 'resume', 'portfolio'
  const [activeCreatorTab, setActiveCreatorTab] = useState("resume");

  // Resume Form State
  const [resumeName, setResumeName] = useState("Ahmed Salem");
  const [resumeTitle, setResumeTitle] = useState("Junior Frontend Developer");
  const [resumeEmail, setResumeEmail] = useState("ahmed@codeneel.com");
  const [resumeGithub, setResumeGithub] = useState("github.com/ahmed-codeneel");
  const [resumeSkills, setResumeSkills] = useState("HTML5, CSS3, JavaScript (ES6), React, Git");
  const [resumeCompany, setResumeCompany] = useState("CodeNeel Interns");
  const [resumeRole, setResumeRole] = useState("Software Engineering Intern");
  const [resumeDesc, setResumeDesc] = useState("Built dynamic learning components, integrated AI chat tools, and styled CSS grid structures.");

  // Portfolio Form State
  const [portBio, setPortBio] = useState("Passionate junior web developer focused on building interactive, responsive, and accessible web experiences.");
  const [portTheme, setPortTheme] = useState("dark"); // dark, neon
  const [portProjTitle, setPortProjTitle] = useState("Personal Weather App");
  const [portProjDesc, setPortProjDesc] = useState("A responsive JavaScript weather application calling real-time APIs to display weekly forecasts.");
  const [generatedHtml, setGeneratedHtml] = useState("");

  const handlePrint = () => {
    window.print();
    addXp(10);
    addNotification("success", isAr ? "تم إرسال السيرة الذاتية للطباعة!" : "Resume sent to printer!");
  };

  const handleGeneratePortfolio = () => {
    const bgColor = portTheme === 'dark' ? '#0f172a' : '#03001e';
    const accentColor = portTheme === 'dark' ? '#3b82f6' : '#ec008c';
    const textThemeColor = portTheme === 'dark' ? '#f8fafc' : '#ffffff';
    
    const htmlCode = `<!DOCTYPE html>
<html lang="${uiLang}">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>${resumeName} - Portfolio</title>
  <style>
    body {
      background-color: ${bgColor};
      color: ${textThemeColor};
      font-family: system-ui, sans-serif;
      margin: 0;
      padding: 0;
      display: flex;
      justify-content: center;
      align-items: center;
      min-height: 100vh;
      box-sizing: border-box;
    }
    .portfolio-card {
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 16px;
      padding: 2.5rem;
      max-width: 600px;
      width: 100%;
      box-shadow: 0 10px 30px rgba(0,0,0,0.5);
    }
    h1 {
      color: ${accentColor};
      margin-top: 0;
      font-size: 2.5rem;
    }
    h2 {
      font-size: 1.25rem;
      color: #94a3b8;
    }
    p {
      line-height: 1.6;
      color: #cbd5e1;
    }
    .project-box {
      background: rgba(255, 255, 255, 0.03);
      border-left: 4px solid ${accentColor};
      padding: 15px;
      border-radius: 8px;
      margin-top: 20px;
    }
    .project-title {
      font-weight: bold;
      color: white;
    }
    .footer {
      margin-top: 30px;
      font-size: 0.8rem;
      color: #64748b;
      text-align: center;
    }
  </style>
</head>
<body>
  <div class="portfolio-card">
    <h1>${resumeName}</h1>
    <h2>${resumeTitle}</h2>
    <p>${portBio}</p>
    
    <div class="project-box">
      <div class="project-title">🚀 ${portProjTitle}</div>
      <p>${portProjDesc}</p>
    </div>
    
    <div class="footer">
      Generated via CodeNeel Developer Toolkit. Contact: ${resumeEmail}
    </div>
  </div>
</body>
</html>`;
    
    setGeneratedHtml(htmlCode);
    addXp(20);
    addNotification("success", isAr ? "تم توليد صفحة معرض أعمالك بنجاح!" : "Portfolio website template generated!");
  };

  const handleCopyPortfolioCode = () => {
    navigator.clipboard.writeText(generatedHtml);
    addNotification("success", isAr ? "تم نسخ كود الـ HTML لمعرض أعمالك!" : "Portfolio code copied to clipboard!");
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Header and Switching Tabs */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FileText size={26} style={{ color: 'var(--accent-color)' }} />
            <span>{isAr ? "حقيبة أدوات المطور المهنية" : "Developer Career Toolkit"}</span>
          </h2>
          <p>{isAr ? "أنشئ سيرتك الذاتية الجاهزة للطباعة، أو ولد صفحة معرض أعمالك الشخصي وانطلق في حياتك المهنية." : "Create your print-ready developer CV or generate your personal responsive portfolio landing template."}</p>
        </div>

        {/* Tab Selector */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className="btn" 
            onClick={() => setActiveCreatorTab("resume")}
            style={{ 
              backgroundColor: activeCreatorTab === 'resume' ? 'var(--bg-surface)' : 'var(--bg-secondary)', 
              borderColor: activeCreatorTab === 'resume' ? 'var(--accent-color)' : 'transparent' 
            }}
          >
            <FileText size={16} />
            <span>{isAr ? "منشئ السيرة الذاتية" : "Resume CV Builder"}</span>
          </button>
          <button 
            className="btn" 
            onClick={() => setActiveCreatorTab("portfolio")}
            style={{ 
              backgroundColor: activeCreatorTab === 'portfolio' ? 'var(--bg-surface)' : 'var(--bg-secondary)', 
              borderColor: activeCreatorTab === 'portfolio' ? 'var(--accent-color)' : 'transparent' 
            }}
          >
            <Code size={16} />
            <span>{isAr ? "منشئ معرض الأعمال" : "Portfolio Builder"}</span>
          </button>
        </div>
      </div>

      {/* CREATOR SECTION 1: RESUME BUILDER */}
      {activeCreatorTab === 'resume' && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
          {/* Edit Form */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ fontSize: '1.15rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>{isAr ? "تعديل بيانات السيرة" : "Input CV Specifications"}</h3>
            
            <div className="form-group">
              <label className="form-label">{isAr ? "الاسم الثنائي" : "Full Name"}</label>
              <input type="text" className="form-input" value={resumeName} onChange={(e) => setResumeName(e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">{isAr ? "المسمى الوظيفي المستهدف" : "Target Title"}</label>
              <input type="text" className="form-input" value={resumeTitle} onChange={(e) => setResumeTitle(e.target.value)} />
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
              <div className="form-group">
                <label className="form-label">{isAr ? "البريد الإلكتروني" : "Email"}</label>
                <input type="text" className="form-input" value={resumeEmail} onChange={(e) => setResumeEmail(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">GitHub</label>
                <input type="text" className="form-input" value={resumeGithub} onChange={(e) => setResumeGithub(e.target.value)} />
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{isAr ? "المهارات البرمجية (مفصولة بفاصلة)" : "Programming Skills (comma-separated)"}</label>
              <input type="text" className="form-input" value={resumeSkills} onChange={(e) => setResumeSkills(e.target.value)} />
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '10px', marginTop: '5px' }}>
              <label style={{ fontSize: '0.8rem', fontWeight: '700', color: 'var(--text-muted)' }}>{isAr ? "الخبرات والمشاريع:" : "Project / Work Experience:"}</label>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', marginTop: '10px' }}>
                <div className="form-group">
                  <label className="form-label">{isAr ? "الشركة / المشروع" : "Company / Project"}</label>
                  <input type="text" className="form-input" value={resumeCompany} onChange={(e) => setResumeCompany(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">{isAr ? "المسمى / الدور" : "Role / Contribution"}</label>
                  <input type="text" className="form-input" value={resumeRole} onChange={(e) => setResumeRole(e.target.value)} />
                </div>
              </div>
              <div className="form-group">
                <label className="form-label">{isAr ? "شرح موجز للعمل" : "Description of work completed"}</label>
                <textarea className="form-input" style={{ height: '80px', resize: 'none' }} value={resumeDesc} onChange={(e) => setResumeDesc(e.target.value)} />
              </div>
            </div>

            <button className="btn btn-primary" onClick={handlePrint} style={{ width: '100%' }}>
              <Printer size={16} />
              <span>{isAr ? "طباعة السيرة الذاتية (PDF)" : "Print Resume / Save as PDF"}</span>
            </button>
          </div>

          {/* CV Live Print Preview */}
          <div className="card" id="printable-cv" style={{ 
            backgroundColor: '#ffffff', 
            color: '#1e293b', 
            padding: '2.5rem', 
            borderRadius: 'var(--radius)', 
            boxShadow: 'var(--shadow-xl)',
            fontFamily: 'sans-serif',
            minHeight: '620px',
            border: '1px solid #cbd5e1'
          }}>
            <div style={{ borderBottom: '2px solid #3b82f6', paddingBottom: '1rem', marginBottom: '1.5rem', textAlign: 'center' }}>
              <h1 style={{ color: '#1e293b', fontSize: '2.2rem', margin: 0 }}>{resumeName}</h1>
              <h3 style={{ color: '#3b82f6', fontWeight: '500', margin: '5px 0' }}>{resumeTitle}</h3>
              <div style={{ display: 'flex', justifyContent: 'center', gap: '15px', fontSize: '0.85rem', color: '#64748b', marginTop: '8px' }}>
                <span>✉ {resumeEmail}</span>
                <span>⛓ {resumeGithub}</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {/* Skills Section */}
              <div>
                <h4 style={{ color: '#3b82f6', borderBottom: '1px solid #e2e8f0', paddingBottom: '4px', textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '1px' }}>
                  {isAr ? "المهارات التقنية" : "Technical Skills"}
                </h4>
                <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap', marginTop: '8px' }}>
                  {resumeSkills.split(',').map((skill, idx) => (
                    <span key={idx} style={{ backgroundColor: '#f1f5f9', color: '#334155', padding: '4px 8px', borderRadius: '4px', fontSize: '0.8rem', fontWeight: '600' }}>
                      {skill.trim()}
                    </span>
                  ))}
                </div>
              </div>

              {/* Experience Section */}
              <div>
                <h4 style={{ color: '#3b82f6', borderBottom: '1px solid #e2e8f0', paddingBottom: '4px', textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '1px' }}>
                  {isAr ? "الخبرات العملية" : "Work Experience"}
                </h4>
                <div style={{ marginTop: '10px' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', fontWeight: 'bold', fontSize: '0.95rem' }}>
                    <span>{resumeRole}</span>
                    <span style={{ color: '#64748b', fontWeight: 'normal' }}>{resumeCompany}</span>
                  </div>
                  <p style={{ fontSize: '0.85rem', color: '#475569', marginTop: '6px', lineHeight: '1.5' }}>
                    {resumeDesc}
                  </p>
                </div>
              </div>

              {/* Education Section */}
              <div>
                <h4 style={{ color: '#3b82f6', borderBottom: '1px solid #e2e8f0', paddingBottom: '4px', textTransform: 'uppercase', fontSize: '0.9rem', letterSpacing: '1px' }}>
                  {isAr ? "التعليم والشهادات" : "Education & Certificates"}
                </h4>
                <div style={{ marginTop: '8px', fontSize: '0.85rem' }}>
                  <strong>{isAr ? "منصة كود نيل البرمجية" : "CodeNeel Developer Certification"}</strong>
                  <p style={{ color: '#475569', marginTop: '4px' }}>{isAr ? "أكمل بنجاح مسارات تطوير البرمجيات التفاعلية والذكاء الاصطناعي." : "Completed advanced tracks in interactive software design and algorithmic validation."}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* CREATOR SECTION 2: PORTFOLIO GENERATOR */}
      {activeCreatorTab === 'portfolio' && (
        <div style={{ display: 'grid', gridTemplateColumns: '0.9fr 1.1fr', gap: '2rem', alignItems: 'start' }}>
          {/* Settings Config */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <h3 style={{ fontSize: '1.15rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>{isAr ? "تخصيص القالب" : "Portfolio Settings"}</h3>
            
            <div className="form-group">
              <label className="form-label">{isAr ? "نبذة سريعة عنك (Bio)" : "About Me Bio"}</label>
              <textarea className="form-input" style={{ height: '80px', resize: 'none' }} value={portBio} onChange={(e) => setPortBio(e.target.value)} />
            </div>

            <div className="form-group">
              <label className="form-label">{isAr ? "طابع التصميم" : "Visual Theme"}</label>
              <select className="form-input" value={portTheme} onChange={(e) => setPortTheme(e.target.value)}>
                <option value="dark">{isAr ? "الوضع المظلم الهادئ (Slate)" : "Modern Dark Slate"}</option>
                <option value="neon">{isAr ? "طابع النيون الحيوي (Cyber)" : "Vibrant Neon Cyber"}</option>
              </select>
            </div>

            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '10px' }}>
              <label style={{ fontSize: '0.85rem', fontWeight: '700', color: 'var(--text-muted)' }}>{isAr ? "أبرز مشروع برمجتـه:" : "Highlight Project Details:"}</label>
              <div className="form-group" style={{ marginTop: '8px' }}>
                <label className="form-label">{isAr ? "عنوان المشروع" : "Project Name"}</label>
                <input type="text" className="form-input" value={portProjTitle} onChange={(e) => setPortProjTitle(e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">{isAr ? "شرح موجز للمشروع" : "Short Description"}</label>
                <textarea className="form-input" style={{ height: '60px', resize: 'none' }} value={portProjDesc} onChange={(e) => setPortProjDesc(e.target.value)} />
              </div>
            </div>

            <button className="btn btn-primary" onClick={handleGeneratePortfolio} style={{ width: '100%' }}>
              <RefreshCw size={16} />
              <span>{isAr ? "توليد صفحة كود معرض الأعمال" : "Generate Portfolio Source Code"}</span>
            </button>
          </div>

          {/* Generated Code block panel */}
          <div className="card" style={{ minHeight: '400px', display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{isAr ? "كود المصدر المولد (HTML / CSS)" : "Generated Static Source Code"}</span>
              {generatedHtml && (
                <button className="btn btn-secondary" onClick={handleCopyPortfolioCode} style={{ padding: '4px 10px', fontSize: '0.75rem' }}>
                  <Copy size={12} />
                  <span>{isAr ? "نسخ الكود" : "Copy Code"}</span>
                </button>
              )}
            </div>

            {generatedHtml ? (
              <textarea 
                className="form-input" 
                style={{ flex: 1, minHeight: '320px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', resize: 'none', backgroundColor: '#0d0e15', color: '#50fa7b' }}
                value={generatedHtml}
                readOnly
              />
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '240px', color: 'var(--text-muted)', textAlign: 'center', gap: '10px' }}>
                <Eye size={40} style={{ opacity: 0.3 }} />
                <p style={{ fontSize: '0.85rem' }}>
                  {isAr 
                    ? "املأ تفاصيل معرض أعمالك المطور واضغط على زر التوليد للحصول على ملف HTML/CSS جاهز للتشغيل مباشرة." 
                    : "Configure settings and click generate to yield standard static HTML/CSS files ready to host."}
                </p>
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
