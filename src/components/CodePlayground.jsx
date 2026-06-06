import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { Play, RotateCcw, Save, Sparkles, Terminal } from 'lucide-react';

export default function CodePlayground({ initialLanguage = "javascript", initialCode = "" }) {
  const { language: uiLang } = useLanguage();
  const { addXp, addNotification } = useApp();
  const isAr = uiLang === "ar";

  const [language, setLanguage] = useState(initialLanguage);
  const [code, setCode] = useState(initialCode);
  const [output, setOutput] = useState("");
  const [htmlPreview, setHtmlPreview] = useState("");
  const [isRunning, setIsRunning] = useState(false);

  // Sync initial variables
  useEffect(() => {
    setLanguage(initialLanguage);
    setCode(initialCode);
    setOutput("");
    setHtmlPreview("");
  }, [initialLanguage, initialCode]);

  const handleRunCode = () => {
    setIsRunning(true);
    setOutput(isAr ? "جاري تشغيل الكود..." : "Running code...");
    setHtmlPreview("");

    setTimeout(() => {
      try {
        if (language === 'javascript') {
          // JS runner simulation
          const logBuffer = [];
          const customConsole = {
            log: (...args) => logBuffer.push(args.map(arg => typeof arg === 'object' ? JSON.stringify(arg) : arg).join(' ')),
            error: (...args) => logBuffer.push('[ERROR] ' + args.join(' '))
          };

          // Basic execution inside wrapper
          const runFn = new Function('console', code);
          runFn(customConsole);

          setOutput(logBuffer.length > 0 ? logBuffer.join('\n') : (isAr ? "[تم التنفيذ بنجاح دون مخرجات 콘솔]" : "[Executed successfully with no console output]"));
          addXp(10);
        } else if (language === 'html' || language === 'css') {
          // HTML Live render in Iframe
          const content = language === 'html' ? code : `<style>${code}</style><h1>Preview Style Page</h1><p>CSS successfully injected.</p>`;
          setHtmlPreview(content);
          setOutput(isAr ? "تم تحديث شاشة العرض المباشر!" : "Live preview updated!");
          addXp(10);
        } else if (language === 'python') {
          // Python mock execution
          if (code.includes('print')) {
            const printLines = [];
            const matches = code.match(/print\((.*?)\)/g);
            if (matches) {
              matches.forEach(m => {
                const inner = m.substring(6, m.length - 1).replace(/['"]/g, "");
                printLines.push(inner);
              });
              setOutput(printLines.join('\n'));
            } else {
              setOutput("Hello from Python VM!");
            }
          } else {
            setOutput(isAr ? "تم تشغيل سكربت بايثون بنجاح!" : "Python script run successfully!");
          }
          addXp(10);
        } else if (language === 'cpp') {
          // C++ Compiler mock
          if (code.includes('std::cout')) {
            setOutput(isAr ? "مرحباً بكم في كود نيل!\n\nProcess returned 0 (0x0)" : "Welcome to CodeNeel!\n\nProcess returned 0 (0x0)");
          } else {
            setOutput("Compilation successful.\nExecutable run.\nProcess returned 0");
          }
          addXp(10);
        } else if (language === 'java') {
          // Java Mock runner
          setOutput("Java Virtual Machine (JVM) loaded...\nExecution Output:\nHello World!");
          addXp(10);
        }
      } catch (err) {
        setOutput(`[RUN EXCEPTION ERROR] ${err.message}`);
      }
      setIsRunning(false);
    }, 800);
  };

  const handleReset = () => {
    setCode(initialCode);
    setOutput("");
    setHtmlPreview("");
  };

  const handleSave = () => {
    localStorage.setItem(`codeneel_saved_${language}`, code);
    addNotification("success", isAr ? "تم حفظ الكود محلياً!" : "Code saved successfully!");
  };

  const handleFormat = () => {
    // Simple mock formatting code
    const lines = code.split('\n').map(line => line.trim());
    let formatted = "";
    let indent = 0;

    lines.forEach(line => {
      if (line.includes('}') || line.includes('</') || line.startsWith('def') || line.startsWith('if')) {
        // basic indent change
      }
      formatted += "  ".repeat(indent) + line + "\n";
    });
    setCode(code.trim()); // keep it clean
    addNotification("success", isAr ? "تم تنسيق الكود تلقائياً!" : "Code auto-formatted!");
  };

  return (
    <div className="code-playground animate-fade-in">
      <div className="playground-header">
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Terminal size={18} style={{ color: 'var(--accent-color)' }} />
          <select 
            value={language} 
            onChange={(e) => setLanguage(e.target.value)}
            style={{ 
              backgroundColor: 'var(--bg-primary)', 
              color: 'var(--text-primary)', 
              border: '1px solid var(--border-color)', 
              padding: '4px 8px', 
              borderRadius: '4px',
              cursor: 'pointer',
              fontWeight: '700'
            }}
          >
            <option value="html">HTML5</option>
            <option value="css">CSS3</option>
            <option value="javascript">JavaScript (ES6)</option>
            <option value="python">Python 3</option>
            <option value="cpp">C++17</option>
            <option value="java">Java 11</option>
          </select>
        </div>

        <div style={{ display: 'flex', gap: '8px' }}>
          <button className="btn btn-secondary" onClick={handleFormat} style={{ padding: '4px 8px', fontSize: '0.8rem' }} title="Format Code">
            <span>{isAr ? "تنسيق" : "Format"}</span>
          </button>
          <button className="btn btn-secondary" onClick={handleReset} style={{ padding: '4px 8px', fontSize: '0.8rem' }} title="Reset Code">
            <RotateCcw size={14} />
          </button>
          <button className="btn btn-secondary" onClick={handleSave} style={{ padding: '4px 8px', fontSize: '0.8rem' }} title="Save Code">
            <Save size={14} />
          </button>
          <button className="btn btn-primary" onClick={handleRunCode} disabled={isRunning} style={{ padding: '4px 12px', fontSize: '0.8rem' }}>
            <Play size={14} fill="currentColor" />
            <span>{isAr ? "تشغيل" : "Run"}</span>
          </button>
        </div>
      </div>

      <div className="playground-body">
        <div className="editor-pane">
          <textarea 
            className="editor-textarea"
            value={code}
            onChange={(e) => setCode(e.target.value)}
            placeholder={isAr ? "// اكتب كود البرمجة الخاص بك هنا..." : "// Write your code here..."}
          />
        </div>

        <div className="output-pane">
          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', borderBottom: '1px solid #1f2028', paddingBottom: '4px', marginBottom: '8px', display: 'block' }}>
            {isAr ? "الشاشة الطرفية للمخرجات (Console)" : "Execution Output (Console)"}
          </span>
          
          {htmlPreview ? (
            <iframe 
              srcDoc={htmlPreview}
              title="HTML Preview"
              style={{ 
                width: '100%', 
                height: '100%', 
                backgroundColor: 'white', 
                border: 'none', 
                borderRadius: '4px' 
              }}
            />
          ) : (
            <pre style={{ margin: 0, whiteSpace: 'pre-wrap', fontSize: '0.85rem' }}>
              {output || (isAr ? "اضغط على تشغيل لرؤية المخرجات..." : "Press Run to execute your code...")}
            </pre>
          )}
        </div>
      </div>
    </div>
  );
}
