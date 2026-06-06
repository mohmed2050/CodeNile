import React from 'react';
import { useLanguage } from '../context/LanguageContext';

export default function Footer() {
  const { t, language } = useLanguage();

  return (
    <footer style={{ 
      backgroundColor: 'var(--bg-secondary)', 
      borderTop: '1px solid var(--border-color)', 
      padding: '2rem', 
      color: 'var(--text-secondary)',
      fontSize: '0.9rem',
      textAlign: 'center',
      marginTop: 'auto'
    }}>
      <div style={{ 
        maxWidth: '1200px', 
        margin: '0 auto', 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '2rem',
        textAlign: language === 'ar' ? 'right' : 'left',
        marginBottom: '2rem'
      }}>
        <div>
          <h3 style={{ color: 'var(--text-primary)', marginBottom: '10px' }}>{t('appName')}</h3>
          <p style={{ fontSize: '0.85rem' }}>
            {language === 'ar' 
              ? "منصة تعليمية متكاملة لتعليم البرمجة باللغة العربية من البداية وحتى الاحتراف، تركز على التعلم النصي والتفاعل البرمجي الفوري."
              : "A complete modern e-learning platform specialized in teaching programming in Arabic, focusing on text-based lessons and interactive practice."}
          </p>
        </div>
        <div>
          <h4 style={{ color: 'var(--text-primary)', marginBottom: '10px' }}>{language === 'ar' ? "مسارات التعلم" : "Learning Paths"}</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.85rem' }}>
            <li>{language === 'ar' ? "تطوير واجهات المستخدم" : "Frontend Development"}</li>
            <li>{language === 'ar' ? "تطوير الأنظمة الخلفية" : "Backend Development"}</li>
            <li>{language === 'ar' ? "تطوير تطبيقات فلاتر" : "Flutter Applications"}</li>
            <li>{language === 'ar' ? "برمجة بايثون" : "Python Programming"}</li>
            <li>{language === 'ar' ? "أساسيات لغة C++" : "C++ Foundations"}</li>
          </ul>
        </div>
        <div>
          <h4 style={{ color: 'var(--text-primary)', marginBottom: '10px' }}>{language === 'ar' ? "أدوات مساعدة" : "Coding Tools"}</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '6px', fontSize: '0.85rem' }}>
            <li>{t('playground')}</li>
            <li>{t('errorAnalyzer')}</li>
            <li>{t('visualizers')}</li>
            <li>{t('sqlQuery')}</li>
            <li>{t('resumeBuilder')}</li>
          </ul>
        </div>
      </div>
      <div style={{ 
        borderTop: '1px solid var(--border-color)', 
        paddingTop: '1.5rem', 
        fontSize: '0.8rem',
        display: 'flex',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: '10px'
      }}>
        <span>&copy; 2026 {t('appName')}. {language === 'ar' ? "جميع الحقوق محفوظة." : "All rights reserved."}</span>
        <span>{language === 'ar' ? "صنع بكل حب للمبرمجين العرب 💻" : "Crafted with love for Arabic developers 💻"}</span>
      </div>
    </footer>
  );
}
