import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { Trophy, Flame, Bell, Globe, Sun, Moon, LogOut, User, Menu } from 'lucide-react';

export default function Navbar({ onToggleSidebar }) {
  const { user, xp, streak, level, notifications, logoutUser, activeTab, setActiveTab } = useApp();
  const { language, toggleLanguage, t } = useLanguage();
  const [showNotifDropdown, setShowNotifDropdown] = useState(false);
  const [isDarkTheme, setIsDarkTheme] = useState(true);

  const toggleTheme = () => {
    setIsDarkTheme(!isDarkTheme);
    const root = document.documentElement;
    if (isDarkTheme) {
      root.classList.add('theme-light');
    } else {
      root.classList.remove('theme-light');
    }
  };

  const unreadCount = notifications.filter(n => !n.read).length;
  const xpInCurrentLevel = xp % 500;
  const xpPercent = (xpInCurrentLevel / 500) * 100;

  return (
    <header className="navbar animate-fade-in">
      <div style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
        <button className="btn btn-secondary btn-icon-only" onClick={onToggleSidebar} style={{ display: 'none' }} id="sidebar-toggle-btn">
          <Menu size={20} />
        </button>
        <div 
          onClick={() => setActiveTab('home')} 
          style={{ display: 'flex', alignItems: 'center', gap: '8px', cursor: 'pointer' }}
        >
          <span style={{ 
            fontSize: '1.6rem', 
            fontWeight: '800', 
            background: 'var(--accent-gradient)', 
            WebkitBackgroundClip: 'text', 
            WebkitTextFillColor: 'transparent' 
          }}>
            {t('appName')}
          </span>
        </div>
      </div>

      {user && (
        <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
          {/* Gamification Streak */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '6px', color: 'var(--warning)', cursor: 'default' }} title={t('streak')}>
            <Flame size={22} fill="currentColor" />
            <span style={{ fontWeight: '700', fontSize: '1.05rem' }}>{streak}</span>
          </div>

          {/* Gamification XP Bar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px', width: '150px' }} title={`${xp} XP`}>
            <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', fontWeight: '600' }}>
              <span>{t('level')} {level}</span>
              <span>{xpInCurrentLevel}/500 XP</span>
            </div>
            <div style={{ height: '6px', width: '100%', backgroundColor: 'var(--bg-surface)', borderRadius: '3px', overflow: 'hidden' }}>
              <div style={{ height: '100%', width: `${xpPercent}%`, background: 'var(--accent-gradient)', borderRadius: '3px', transition: 'width 0.3s ease' }} />
            </div>
          </div>
        </div>
      )}

      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
        {/* Language switcher */}
        <button 
          className="btn btn-secondary" 
          onClick={toggleLanguage}
          style={{ padding: '0.5rem 0.8rem', fontSize: '0.85rem' }}
        >
          <Globe size={16} />
          <span>{t('changeLang')}</span>
        </button>

        {/* Theme switcher */}
        <button 
          className="btn btn-secondary btn-icon-only" 
          onClick={toggleTheme} 
          title="Toggle Theme"
        >
          {isDarkTheme ? <Sun size={18} /> : <Moon size={18} />}
        </button>

        {user && (
          <>
            {/* Notifications Bell */}
            <div style={{ position: 'relative' }}>
              <button 
                className="btn btn-secondary btn-icon-only" 
                onClick={() => setShowNotifDropdown(!showNotifDropdown)}
              >
                <Bell size={18} />
                {unreadCount > 0 && (
                  <span style={{ 
                    position: 'absolute', 
                    top: '-4px', 
                    right: '-4px', 
                    backgroundColor: 'var(--error)', 
                    color: 'white', 
                    fontSize: '0.7rem', 
                    padding: '2px 6px', 
                    borderRadius: '50%',
                    fontWeight: '700' 
                  }}>
                    {unreadCount}
                  </span>
                )}
              </button>

              {showNotifDropdown && (
                <div style={{ 
                  position: 'absolute', 
                  top: '45px', 
                  right: language === 'ar' ? 'auto' : '0', 
                  left: language === 'ar' ? '0' : 'auto', 
                  width: '300px', 
                  backgroundColor: 'var(--bg-secondary)', 
                  border: '1px solid var(--border-color)', 
                  borderRadius: 'var(--radius)', 
                  boxShadow: 'var(--shadow-xl)', 
                  zIndex: 200, 
                  padding: '1rem' 
                }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
                    <h4 style={{ fontSize: '0.95rem' }}>{t('notifications')}</h4>
                    <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', cursor: 'pointer' }} onClick={() => notifications.forEach(n => n.read = true)}>Mark all read</span>
                  </div>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '200px', overflowY: 'auto' }}>
                    {notifications.length === 0 ? (
                      <p style={{ fontSize: '0.8rem', textAlign: 'center', padding: '10px 0' }}>No new notifications.</p>
                    ) : (
                      notifications.map(notif => (
                        <div key={notif.id} style={{ 
                          padding: '8px', 
                          borderRadius: '8px', 
                          backgroundColor: notif.type === 'badge' ? 'var(--warning-bg)' : notif.type === 'level' ? 'var(--success-bg)' : 'var(--bg-tertiary)',
                          fontSize: '0.8rem',
                          borderLeft: notif.type === 'badge' ? '3px solid var(--warning)' : notif.type === 'level' ? '3px solid var(--success)' : '3px solid var(--accent-color)'
                        }}>
                          {notif.text}
                        </div>
                      ))
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Profile trigger */}
            <button 
              className="btn btn-secondary btn-icon-only" 
              onClick={() => setActiveTab('dashboard')} 
              title={t('profile')}
            >
              <User size={18} />
            </button>

            {/* Logout button */}
            <button 
              className="btn btn-danger btn-icon-only" 
              onClick={logoutUser} 
              title={t('logout')}
            >
              <LogOut size={18} />
            </button>
          </>
        )}
      </div>
    </header>
  );
}
