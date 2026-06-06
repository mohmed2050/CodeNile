import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { analyzeErrorMock } from '../utils/mockAI';
import { Bug, Terminal, Play, Clipboard, HelpCircle } from 'lucide-react';

export default function ErrorAnalyzer() {
  const { language: uiLang, t } = useLanguage();
  const { addXp, addNotification } = useApp();
  const isAr = uiLang === "ar";

  const [errorText, setErrorText] = useState("");
  const [analysisResult, setAnalysisResult] = useState("");
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = () => {
    if (!errorText.trim()) return;
    setIsAnalyzing(true);
    setAnalysisResult("");

    setTimeout(() => {
      const result = analyzeErrorMock(errorText, isAr);
      setAnalysisResult(result);
      setIsAnalyzing(false);
      addXp(15);
      addNotification("success", isAr ? "تم تحليل الخطأ بنجاح!" : "Error analysis completed!");
    }, 800);
  };

  const loadSampleError = (lang) => {
    let sample = "";
    if (lang === 'js') {
      sample = "TypeError: Cannot read properties of undefined (reading 'email')\n    at index.js:14:26";
    } else if (lang === 'py') {
      sample = "IndentationError: expected an indented block after 'def' statement on line 4";
    } else if (lang === 'cpp') {
      sample = "Segmentation fault (core dumped) inside dereferenced std::shared_ptr address";
    } else if (lang === 'java') {
      sample = "java.lang.NullPointerException: Cannot invoke \"String.length()\" because \"name\" is null";
    }
    setErrorText(sample);
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      <div>
        <h2 style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Bug size={26} style={{ color: 'var(--accent-color)' }} />
          <span>{isAr ? "محلل الأخطاء البرمجية الذكي" : "Smart Error Analyzer"}</span>
        </h2>
        <p>
          {isAr 
            ? "هل تواجه مشكلة في الكومبيلر؟ الصق رسالة الخطأ هنا وسنقوم بتحليل المشكلة وشرح السبب وطرح الحل مصححاً فوراً." 
            : "Facing compiler/runtime crash errors? Paste the log trace below to break down causes and solutions step-by-step."}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem', alignItems: 'start' }}>
        
        {/* Input Pane */}
        <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '10px' }}>
            <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{isAr ? "نص الخطأ البرمجي" : "Paste Error Log"}</span>
            {/* Sample loaders */}
            <div style={{ display: 'flex', gap: '6px' }}>
              <button className="btn btn-secondary" onClick={() => loadSampleError('py')} style={{ padding: '2px 6px', fontSize: '0.7rem' }}>Python</button>
              <button className="btn btn-secondary" onClick={() => loadSampleError('js')} style={{ padding: '2px 6px', fontSize: '0.7rem' }}>JS</button>
              <button className="btn btn-secondary" onClick={() => loadSampleError('cpp')} style={{ padding: '2px 6px', fontSize: '0.7rem' }}>C++</button>
            </div>
          </div>

          <textarea 
            className="form-input" 
            style={{ height: '200px', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', resize: 'none', lineHeight: '1.5' }}
            placeholder={t('errorPlaceholder')}
            value={errorText}
            onChange={(e) => setErrorText(e.target.value)}
          />

          <button className="btn btn-primary" onClick={handleAnalyze} disabled={isAnalyzing || !errorText.trim()} style={{ padding: '0.8rem' }}>
            <Terminal size={16} />
            <span>{isAnalyzing ? (isAr ? "جاري التحليل..." : "Analyzing...") : t('errorDetect')}</span>
          </button>
        </div>

        {/* Output Diagnostic Report */}
        <div className="card" style={{ minHeight: '300px', backgroundColor: '#06070a', border: '1px solid var(--border-color)' }}>
          <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '10px', marginBottom: '15px', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Clipboard size={16} style={{ color: 'var(--accent-color)' }} />
            <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{isAr ? "تقرير التشخيص البرمجي" : "Diagnostic Report Output"}</span>
          </div>

          {analysisResult ? (
            <div 
              style={{ display: 'flex', flexDirection: 'column', gap: '15px', lineHeight: '1.6' }}
              dangerouslySetInnerHTML={{ 
                __html: analysisResult
                  .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                  .replace(/### (.*?)\n/g, '<h3 style="margin-top: 15px; border-bottom: 1px solid var(--border-color); padding-bottom: 6px; color: var(--text-primary)">$1</h3>')
                  .replace(/\* \*\*(.*?)\*\*/g, '<li style="margin-inline-start: 15px; margin-top: 6px;"><strong>$1</strong>')
                  .replace(/`([^`]+)`/g, '<code style="background: var(--bg-surface); padding: 2px 6px; border-radius: 4px; font-family: var(--font-mono)">$1</code>')
                  .replace(/```(\w*)\n([\s\S]*?)```/g, '<pre style="background: #0d0e15; padding: 12px; border-radius: 8px; margin: 10px 0; overflow-x: auto; font-family: var(--font-mono); font-size: 0.8rem; color: #a855f7">$2</pre>')
              }}
            />
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '200px', color: 'var(--text-muted)', textAlign: 'center', gap: '10px' }}>
              <HelpCircle size={40} style={{ opacity: 0.3 }} />
              <p style={{ fontSize: '0.85rem' }}>
                {isAr 
                  ? "سيظهر تقرير فحص المشكلة وتفاصيل السطر المصحح هنا بمجرد نقرك على زر التحليل." 
                  : "Diagnostic crash insights, bug summaries, and corrected snippets will output here."}
              </p>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
