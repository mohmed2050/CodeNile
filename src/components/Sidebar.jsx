import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { coursesData } from '../data/coursesData';
import { 
  LayoutDashboard, 
  GraduationCap, 
  Code2, 
  Bot, 
  Bug, 
  Eye, 
  Database, 
  FileText, 
  MessageSquare, 
  Settings,
  Home,
  Search,
  BookOpen
} from 'lucide-react';

export default function Sidebar() {
  const { activeTab, setActiveTab, user, setSelectedCoursePath, setSelectedLessonId } = useApp();
  const { t, language } = useLanguage();
  const isAr = language === "ar";

  const [searchQuery, setSearchQuery] = useState("");

  if (!user) return null;

  const links = [
    { id: "home", label: t('home'), icon: Home },
    { id: "dashboard", label: t('dashboard'), icon: LayoutDashboard },
    { id: "courses", label: t('courses'), icon: GraduationCap },
    { id: "playground", label: t('playground'), icon: Code2 },
    { id: "aiAssistant", label: t('aiAssistant'), icon: Bot },
    { id: "errorAnalyzer", label: t('errorAnalyzer'), icon: Bug },
    { id: "visualizers", label: t('visualizers'), icon: Eye },
    { id: "otherPlaygrounds", label: t('otherPlaygrounds'), icon: Database },
    { id: "creators", label: t('creators'), icon: FileText },
    { id: "community", label: t('community'), icon: MessageSquare }
  ];

  if (user && (user.role === 'admin' || user.role === 'instructor')) {
    links.push({ id: "admin", label: t('admin'), icon: Settings });
  }

  // Global Search Engine Logic
  const getSearchResults = () => {
    if (!searchQuery.trim()) return [];
    const q = searchQuery.toLowerCase();
    const results = [];

    Object.keys(coursesData).forEach(pathKey => {
      const course = coursesData[pathKey];
      
      // Check course titles
      if (course.title[language].toLowerCase().includes(q)) {
        results.push({
          type: "course",
          label: course.title[language],
          pathId: pathKey,
          lessonId: null
        });
      }

      // Check lessons and projects
      course.modules.forEach(mod => {
        mod.lessons.forEach(les => {
          if (les.title[language].toLowerCase().includes(q)) {
            results.push({
              type: "lesson",
              label: `${course.title[language]} > ${les.title[language]}`,
              pathId: pathKey,
              lessonId: les.id
            });
          }
        });
      });

      course.projects.forEach(proj => {
        if (proj.title[language].toLowerCase().includes(q)) {
          results.push({
            type: "project",
            label: `${course.title[language]} > [Project] ${proj.title[language]}`,
            pathId: pathKey,
            lessonId: null // opens course view
          });
        }
      });
    });

    return results.slice(0, 5); // cap at 5 results
  };

  const searchResults = getSearchResults();

  const handleSearchResultClick = (res) => {
    setSelectedCoursePath(res.pathId);
    if (res.lessonId) {
      setSelectedLessonId(res.lessonId);
    } else {
      setSelectedLessonId(null);
    }
    setActiveTab("courses");
    setSearchQuery("");
  };

  return (
    <aside className="sidebar animate-fade-in" style={{ gap: '15px' }}>
      
      {/* Search Input Box */}
      <div style={{ position: 'relative', padding: '0 0.5rem' }}>
        <div style={{ position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', top: '10px', left: isAr ? 'auto' : '10px', right: isAr ? '10px' : 'auto', color: 'var(--text-muted)' }} />
          <input 
            type="text" 
            className="form-input" 
            style={{ 
              width: '100%', 
              paddingLeft: isAr ? '10px' : '30px', 
              paddingRight: isAr ? '30px' : '10px', 
              paddingTop: '6px', 
              paddingBottom: '6px', 
              fontSize: '0.8rem',
              borderRadius: '8px'
            }}
            placeholder={isAr ? "بحث شامل في المنصة..." : "Search courses, lessons..."}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* Search Results Dropdown overlay */}
        {searchQuery.trim() && (
          <div style={{ 
            position: 'absolute', 
            top: '40px', 
            left: '8px', 
            right: '8px', 
            backgroundColor: 'var(--bg-tertiary)', 
            border: '1px solid var(--border-color)', 
            borderRadius: '8px', 
            boxShadow: 'var(--shadow-xl)',
            zIndex: 150,
            maxHeight: '220px',
            overflowY: 'auto',
            padding: '5px 0'
          }}>
            {searchResults.length === 0 ? (
              <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', padding: '10px', textAlign: 'center' }}>
                {isAr ? "لا توجد نتائج مطابقة" : "No results match"}
              </div>
            ) : (
              searchResults.map((res, idx) => (
                <div 
                  key={idx}
                  onClick={() => handleSearchResultClick(res)}
                  style={{ 
                    padding: '8px 12px', 
                    fontSize: '0.75rem', 
                    cursor: 'pointer', 
                    borderBottom: idx < searchResults.length - 1 ? '1px solid var(--border-color)' : 'none',
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '2px',
                    transition: 'var(--transition)'
                  }}
                  onMouseEnter={(e) => e.target.style.backgroundColor = 'var(--bg-surface)'}
                  onMouseLeave={(e) => e.target.style.backgroundColor = 'transparent'}
                >
                  <span style={{ fontWeight: '700', color: 'var(--text-primary)' }}>{res.label}</span>
                  <span style={{ fontSize: '0.65rem', color: 'var(--accent-color)', textTransform: 'uppercase' }}>{res.type}</span>
                </div>
              ))
            )}
          </div>
        )}
      </div>

      {/* Navigation Links */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '6px', flex: 1 }}>
        {links.map((link) => {
          const IconComponent = link.icon;
          return (
            <div
              key={link.id}
              className={`sidebar-link ${activeTab === link.id ? 'active' : ''}`}
              onClick={() => setActiveTab(link.id)}
            >
              <IconComponent size={20} />
              <span>{link.label}</span>
            </div>
          );
        })}
      </div>
    </aside>
  );
}
