import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { Settings, Plus, Trash2, Edit, Users, Award, FileText, Check } from 'lucide-react';
import { coursesData } from '../data/coursesData';

export default function AdminDashboard() {
  const { language: uiLang } = useLanguage();
  const { addNotification, addXp } = useApp();
  const isAr = uiLang === "ar";

  // State
  const [courses, setCourses] = useState(coursesData);
  const [newTitle, setNewTitle] = useState("");
  const [newPathKey, setNewPathKey] = useState("frontend");
  const [newDuration, setNewDuration] = useState("6 Weeks");

  // Admin student records
  const [studentsList, setStudentsList] = useState([
    { id: 201, name: "Ahmad Salem", role: "student", level: 3, xp: 1250, certs: 1 },
    { id: 202, name: "Fatima Zahra", role: "student", level: 5, xp: 2450, certs: 2 },
    { id: 203, name: "Omar Khalid", role: "student", level: 2, xp: 850, certs: 0 }
  ]);

  const handleCreateCourse = (e) => {
    e.preventDefault();
    if (!newTitle.trim()) return;

    const newCourse = {
      id: "c_" + Date.now(),
      title: { en: newTitle, ar: newTitle },
      description: { en: "Custom created curriculum", ar: "مسار تعليمي مخصص مضاف من الإدارة" },
      difficulty: { en: "Beginner", ar: "مبتدئ" },
      duration: newDuration,
      xpReward: 800,
      modules: []
    };

    setCourses(prev => ({
      ...prev,
      [newCourse.id]: newCourse
    }));

    setNewTitle("");
    addNotification("success", isAr ? "تم إنشاء المسار التعليمي بنجاح!" : "New learning course created!");
  };

  const handleDeleteCourse = (key) => {
    setCourses(prev => {
      const copy = { ...prev };
      delete copy[key];
      return copy;
    });
    addNotification("warning", isAr ? "تم حذف المسار بنجاح!" : "Course deleted successfully!");
  };

  const handleIssueCertificateMock = (studentName, courseName) => {
    addNotification("success", isAr 
      ? `تم إصدار شهادة تخرج بنجاح للمبرمج: ${studentName}` 
      : `Certificate successfully issued to dev: ${studentName}`);
    addXp(10);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Header */}
      <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <h2 style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Settings size={26} style={{ color: 'var(--accent-color)' }} />
          <span>{isAr ? "لوحة الإشراف وإدارة المنصة" : "Admin Management Console"}</span>
        </h2>
        <p>{isAr ? "أنت تسجل الدخول بصفتك معلماً/مسؤولاً. يمكنك إدارة المناهج البرمجية، واعتماد شهادات الطلاب." : "You are logged in with Instructor/Admin permissions. Manage curriculum and issue student certificates."}</p>
      </div>

      {/* Analytics Row */}
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Users size={28} style={{ color: 'var(--accent-color)' }} />
          <div>
            <h4 style={{ fontSize: '1.3rem', color: 'var(--text-primary)' }}>12,850</h4>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{isAr ? "إجمالي الطلاب" : "Total Students"}</span>
          </div>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <FileText size={28} style={{ color: 'var(--success)' }} />
          <div>
            <h4 style={{ fontSize: '1.3rem', color: 'var(--text-primary)' }}>{Object.keys(courses).length}</h4>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{isAr ? "المسارات التعليمية" : "Learning Paths"}</span>
          </div>
        </div>
        <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
          <Award size={28} style={{ color: 'var(--warning)' }} />
          <div>
            <h4 style={{ fontSize: '1.3rem', color: 'var(--text-primary)' }}>3,420</h4>
            <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{isAr ? "شهادات معتمدة مُنحت" : "Certificates Issued"}</span>
          </div>
        </div>
      </div>

      {/* Main Grid Panels */}
      <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '2rem' }}>
        
        {/* Left Side: Syllabus Management */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          <div className="card">
            <h3 style={{ fontSize: '1.15rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '15px' }}>
              {isAr ? "إضافة مسار برمجـي جديد" : "Create a New Programming Track"}
            </h3>
            
            <form onSubmit={handleCreateCourse} style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <div className="form-group">
                <label className="form-label">{isAr ? "عنوان المسار" : "Course Title"}</label>
                <input 
                  type="text" 
                  className="form-input" 
                  placeholder={isAr ? "مثال: أساسيات هندسة البيانات" : "Example: Data Engineering Basics"}
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  required
                />
              </div>

              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
                <div className="form-group">
                  <label className="form-label">{isAr ? "المدة الزمنية" : "Duration Weeks"}</label>
                  <input type="text" className="form-input" value={newDuration} onChange={(e) => setNewDuration(e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">{isAr ? "المستوى التقديري" : "Estimated Level"}</label>
                  <select className="form-input" value={newPathKey} onChange={(e) => setNewPathKey(e.target.value)}>
                    <option value="frontend">{isAr ? "مبتدئ" : "Beginner"}</option>
                    <option value="backend">{isAr ? "متوسط" : "Intermediate"}</option>
                    <option value="cpp">{isAr ? "متقدم" : "Advanced"}</option>
                  </select>
                </div>
              </div>

              <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                <Plus size={16} />
                <span>{isAr ? "إضافة المسار للكتالوج" : "Add Course to Catalog"}</span>
              </button>
            </form>
          </div>

          {/* Current Catalog List */}
          <div className="card">
            <h3 style={{ fontSize: '1.15rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '15px' }}>
              {isAr ? "المسارات الحالية في الكتالوج" : "Syllabus Catalog Items"}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {Object.keys(courses).map(key => (
                <div key={key} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px', borderRadius: '8px', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)' }}>
                  <div>
                    <strong style={{ fontSize: '0.95rem' }}>{courses[key].title[uiLang]}</strong>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{courses[key].duration}</span>
                  </div>
                  <button className="btn btn-secondary" onClick={() => handleDeleteCourse(key)} style={{ padding: '6px', color: 'var(--error)' }} title="Delete">
                    <Trash2 size={16} />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Side: Student Credentials Verification */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Certificate approval list */}
          <div className="card">
            <h3 style={{ fontSize: '1.15rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '15px' }}>
              {isAr ? "اعتماد شهادات التخرج المعلقة" : "Approve Student Graduation Certs"}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
              <div style={{ padding: '10px', borderRadius: '8px', backgroundColor: 'var(--bg-tertiary)', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem' }}>
                  <strong>Fatima Zahra</strong>
                  <span style={{ color: 'var(--success)' }}>100% Completed</span>
                </div>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>Course: Frontend Development Path</span>
                <button 
                  className="btn btn-primary" 
                  onClick={() => handleIssueCertificateMock("Fatima Zahra", "Frontend Development Path")}
                  style={{ padding: '6px 10px', fontSize: '0.75rem', marginTop: '4px' }}
                >
                  <Check size={14} />
                  <span>{isAr ? "اعتماد وإصدار الشهادة" : "Approve & Issue Certificate"}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Student list grid */}
          <div className="card">
            <h3 style={{ fontSize: '1.15rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '15px' }}>
              {isAr ? "سجل نقاط الطلاب النشطين" : "Active Students Ledger"}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {studentsList.map(std => (
                <div key={std.id} style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.85rem', padding: '8px', borderRadius: '6px', backgroundColor: 'var(--bg-primary)', border: '1px solid var(--border-color)' }}>
                  <div>
                    <strong>{std.name}</strong>
                    <span style={{ display: 'block', fontSize: '0.7rem', color: 'var(--text-muted)' }}>Level {std.level}</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end' }}>
                    <span style={{ color: 'var(--accent-color)', fontWeight: '700' }}>{std.xp} XP</span>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>Certs: {std.certs}</span>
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
