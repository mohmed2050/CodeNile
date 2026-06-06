import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { useLanguage } from '../context/LanguageContext';
import { Lock, Mail, User, ShieldAlert, Key } from 'lucide-react';

export default function Auth() {
  const { loginUser, registerUser, setActiveTab } = useApp();
  const { t, language } = useLanguage();
  const isAr = language === "ar";

  const [activeTab, setLocalActiveTab] = useState("login"); // login, register, forgot, verify
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [role, setRole] = useState("student"); // student, instructor, admin
  const [verifyCode, setVerifyCode] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (activeTab === "login") {
      if (!email || !password) {
        setFeedback(isAr ? "يرجى تعبئة كافة الحقول" : "Please fill in all fields");
        return;
      }
      loginUser(email, password, role);
      setActiveTab("dashboard");
    } else if (activeTab === "register") {
      if (!name || !email || !password) {
        setFeedback(isAr ? "يرجى تعبئة كافة الحقول" : "Please fill in all fields");
        return;
      }
      // Switch to verify email simulator
      setFeedback(isAr ? "تم إرسال رمز التحقق (123456) إلى بريدك الإلكتروني" : "Verification code (123456) sent to your email");
      setLocalActiveTab("verify");
    } else if (activeTab === "verify") {
      if (verifyCode === "123456") {
        registerUser(name, email, role);
        setActiveTab("dashboard");
      } else {
        setFeedback(isAr ? "رمز التحقق غير صحيح! استخدم الرمز: 123456" : "Invalid verification code! Use: 123456");
      }
    } else if (activeTab === "forgot") {
      setFeedback(isAr ? "تم إرسال رابط إعادة تعيين كلمة المرور إلى بريدك الإلكتروني" : "Password reset link has been sent to your email");
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh', padding: '2rem 0' }}>
      <div className="card" style={{ width: '100%', maxWidth: '420px', padding: '2.5rem', display: 'flex', flexDirection: 'column', gap: '20px' }}>
        
        {/* Logo/Title */}
        <div style={{ textAlign: 'center' }}>
          <h2 style={{ fontSize: '1.8rem', background: 'var(--accent-gradient)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', display: 'inline-block' }}>
            {t('appName')}
          </h2>
          <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: '4px' }}>
            {isAr ? "بوابة التعليم والتمكين البرمجي" : "Your gateway to coding education"}
          </p>
        </div>

        {/* Tab Headers */}
        {activeTab !== "verify" && activeTab !== "forgot" && (
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border-color)', marginBottom: '10px' }}>
            <button 
              onClick={() => { setLocalActiveTab("login"); setFeedback(""); }}
              style={{ 
                flex: 1, 
                backgroundColor: 'transparent', 
                color: activeTab === 'login' ? 'var(--accent-color)' : 'var(--text-secondary)',
                borderBottom: activeTab === 'login' ? '2px solid var(--accent-color)' : 'none',
                borderRadius: 0,
                padding: '10px 0'
              }}
            >
              {t('login')}
            </button>
            <button 
              onClick={() => { setLocalActiveTab("register"); setFeedback(""); }}
              style={{ 
                flex: 1, 
                backgroundColor: 'transparent', 
                color: activeTab === 'register' ? 'var(--accent-color)' : 'var(--text-secondary)',
                borderBottom: activeTab === 'register' ? '2px solid var(--accent-color)' : 'none',
                borderRadius: 0,
                padding: '10px 0'
              }}
            >
              {t('register')}
            </button>
          </div>
        )}

        {/* Feedback Message */}
        {feedback && (
          <div className="alert-box alert-note" style={{ padding: '8px 12px', fontSize: '0.8rem', margin: 0 }}>
            <span>{feedback}</span>
          </div>
        )}

        {/* Form elements */}
        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          
          {activeTab === "register" && (
            <div className="form-group">
              <label className="form-label">{isAr ? "الاسم الكامل" : "Full Name"}</label>
              <div style={{ position: 'relative' }}>
                <User size={18} style={{ position: 'absolute', top: '12px', left: isAr ? 'auto' : '12px', right: isAr ? '12px' : 'auto', color: 'var(--text-muted)' }} />
                <input 
                  type="text" 
                  className="form-input" 
                  style={{ paddingLeft: isAr ? '12px' : '40px', paddingRight: isAr ? '40px' : '12px', width: '100%' }}
                  placeholder={isAr ? "احمد سالم" : "Ahmad Salem"}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          {activeTab !== "verify" && (
            <div className="form-group">
              <label className="form-label">{isAr ? "البريد الإلكتروني" : "Email Address"}</label>
              <div style={{ position: 'relative' }}>
                <Mail size={18} style={{ position: 'absolute', top: '12px', left: isAr ? 'auto' : '12px', right: isAr ? '12px' : 'auto', color: 'var(--text-muted)' }} />
                <input 
                  type="email" 
                  className="form-input" 
                  style={{ paddingLeft: isAr ? '12px' : '40px', paddingRight: isAr ? '40px' : '12px', width: '100%' }}
                  placeholder="student@codeneel.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          {activeTab !== "verify" && activeTab !== "forgot" && (
            <div className="form-group">
              <label className="form-label">{isAr ? "كلمة المرور" : "Password"}</label>
              <div style={{ position: 'relative' }}>
                <Lock size={18} style={{ position: 'absolute', top: '12px', left: isAr ? 'auto' : '12px', right: isAr ? '12px' : 'auto', color: 'var(--text-muted)' }} />
                <input 
                  type="password" 
                  className="form-input" 
                  style={{ paddingLeft: isAr ? '12px' : '40px', paddingRight: isAr ? '40px' : '12px', width: '100%' }}
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          {activeTab === "verify" && (
            <div className="form-group">
              <label className="form-label">{isAr ? "أدخل رمز التحقق (أدخل: 123456)" : "Enter Verification Code (Enter: 123456)"}</label>
              <div style={{ position: 'relative' }}>
                <Key size={18} style={{ position: 'absolute', top: '12px', left: isAr ? 'auto' : '12px', right: isAr ? '12px' : 'auto', color: 'var(--text-muted)' }} />
                <input 
                  type="text" 
                  className="form-input" 
                  style={{ paddingLeft: isAr ? '12px' : '40px', paddingRight: isAr ? '40px' : '12px', width: '100%', textAlign: 'center', letterSpacing: '8px', fontWeight: '700' }}
                  maxLength={6}
                  placeholder="000000"
                  value={verifyCode}
                  onChange={(e) => setVerifyCode(e.target.value)}
                  required
                />
              </div>
            </div>
          )}

          {/* Role selector (critical for demonstrating roles Student/Instructor/Admin) */}
          {activeTab !== "verify" && activeTab !== "forgot" && (
            <div className="form-group">
              <label className="form-label">{isAr ? "صلاحية الحساب (للتجربة)" : "Select Account Role (For Demo)"}</label>
              <select 
                className="form-input"
                style={{ width: '100%', cursor: 'pointer' }}
                value={role}
                onChange={(e) => setRole(e.target.value)}
              >
                <option value="student">{isAr ? "طالب (Student)" : "Student"}</option>
                <option value="instructor">{isAr ? "معلم (Instructor)" : "Instructor"}</option>
                <option value="admin">{isAr ? "مسؤول المنصة (Admin)" : "Admin"}</option>
              </select>
            </div>
          )}

          {/* Action Button */}
          <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '0.8rem' }}>
            {activeTab === 'login' && (isAr ? "تسجيل الدخول" : "Log In")}
            {activeTab === 'register' && (isAr ? "إنشاء حساب جديد" : "Register")}
            {activeTab === 'verify' && (isAr ? "تأكيد بريدي الإلكتروني" : "Verify Email")}
            {activeTab === 'forgot' && (isAr ? "إرسال رابط الاستعادة" : "Request Reset")}
          </button>
        </form>

        {/* Footer switches */}
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.8rem', marginTop: '10px' }}>
          {activeTab === "login" && (
            <span 
              onClick={() => setLocalActiveTab("forgot")} 
              style={{ color: 'var(--accent-color)', cursor: 'pointer' }}
            >
              {isAr ? "نسيت كلمة المرور؟" : "Forgot Password?"}
            </span>
          )}
          {activeTab !== "login" && activeTab !== "verify" && (
            <span 
              onClick={() => { setLocalActiveTab("login"); setFeedback(""); }} 
              style={{ color: 'var(--accent-color)', cursor: 'pointer', margin: '0 auto' }}
            >
              {isAr ? "العودة لتسجيل الدخول" : "Back to Log In"}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
