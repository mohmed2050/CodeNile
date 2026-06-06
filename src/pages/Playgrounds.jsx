import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { executeSQLQuery } from '../utils/mockSQL';
import { Database, Network, Braces, Terminal, HelpCircle, Code2 } from 'lucide-react';

export default function Playgrounds() {
  const { language: uiLang, t } = useLanguage();
  const { addXp, addNotification } = useApp();
  const isAr = uiLang === "ar";

  // Tab: 'sql', 'api', 'json'
  const [activeSubTab, setActiveSubTab] = useState("sql");

  // SQL State
  const [sqlQuery, setSqlQuery] = useState("SELECT * FROM students WHERE level > 2 ORDER BY xp DESC");
  const [sqlOutput, setSqlOutput] = useState(null);

  // API State
  const [apiMethod, setApiMethod] = useState("GET");
  const [apiUrl, setApiUrl] = useState("/api/users/profile");
  const [apiPayload, setApiPayload] = useState('{\n  "name": "Ahmed",\n  "email": "ahmed@codeneel.com"\n}');
  const [apiResult, setApiResult] = useState(null);
  const [apiTiming, setApiTiming] = useState(0);

  // JSON State
  const [jsonText, setJsonText] = useState('{\n  "platform": "CodeNeel",\n  "tracks": ["Frontend", "Backend", "C++", "Python"],\n  "gamified": true,\n  "xpPerLesson": 50\n}');
  const [jsonFormatted, setJsonFormatted] = useState("");
  const [jsonError, setJsonError] = useState("");

  // SQL Query Execution
  const handleExecuteSQL = () => {
    if (!sqlQuery.trim()) return;
    const res = executeSQLQuery(sqlQuery);
    setSqlOutput(res);
    if (res.success) {
      addXp(15);
      addNotification("success", isAr ? "تم تنفيذ الاستعلام بنجاح!" : "SQL Query executed successfully!");
    } else {
      addNotification("warning", isAr ? "خطأ في بناء جملة SQL!" : "SQL Query Syntax error!");
    }
  };

  // API Request Simulator
  const handleSendAPI = () => {
    const start = Date.now();
    setApiResult(null);

    setTimeout(() => {
      let status = 200;
      let body = {};

      if (apiUrl === "/api/users/profile") {
        body = {
          success: true,
          user: { name: "Ahmed Salem", role: "student", level: 3, xp: 1250 },
          streaks: { active: true, days: 5 }
        };
      } else if (apiUrl === "/api/courses/list") {
        body = {
          success: true,
          count: 4,
          courses: ["Frontend Development", "Backend Development", "Python Programming", "C++ Foundations"]
        };
      } else if (apiMethod === "POST" && apiUrl === "/api/auth/login") {
        try {
          const parsed = JSON.parse(apiPayload);
          body = {
            success: true,
            token: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.mockToken",
            email: parsed.email || "user@codeneel.com",
            message: "Login verified!"
          };
        } catch (e) {
          status = 400;
          body = { success: false, error: "Invalid JSON Payload structure." };
        }
      } else {
        status = 404;
        body = { success: false, error: `Endpoint "${apiUrl}" not found. Try: /api/users/profile or /api/courses/list` };
      }

      setApiResult({ status, body });
      setApiTiming(Date.now() - start);
      addXp(10);
    }, 600);
  };

  // JSON Formatter/Validator
  const handleFormatJSON = () => {
    try {
      const parsed = JSON.parse(jsonText);
      setJsonFormatted(JSON.stringify(parsed, null, 2));
      setJsonError("");
      addXp(10);
      addNotification("success", isAr ? "تم تنسيق التحقق من JSON!" : "JSON parsed & formatted!");
    } catch (err) {
      setJsonError(err.message);
      setJsonFormatted("");
    }
  };

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Header and Switches */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Database size={26} style={{ color: 'var(--accent-color)' }} />
            <span>{t('otherPlaygrounds')}</span>
          </h2>
          <p>{isAr ? "ساحات تجارب تفاعلية إضافية لاختبار استعلامات قواعد البيانات، وفحص واجهات البرمجة وهيكلة ملفات البيانات." : "Additional sandboxes to test database statements, parse endpoints, and align JSON records."}</p>
        </div>

        {/* Tabs navigation */}
        <div style={{ display: 'flex', gap: '8px' }}>
          <button 
            className="btn" 
            onClick={() => setActiveSubTab("sql")}
            style={{ 
              backgroundColor: activeSubTab === 'sql' ? 'var(--bg-surface)' : 'var(--bg-secondary)', 
              borderColor: activeSubTab === 'sql' ? 'var(--accent-color)' : 'transparent' 
            }}
          >
            <Database size={16} />
            <span>{isAr ? "مستندات SQL" : "SQL Query"}</span>
          </button>
          <button 
            className="btn" 
            onClick={() => setActiveSubTab("api")}
            style={{ 
              backgroundColor: activeSubTab === 'api' ? 'var(--bg-surface)' : 'var(--bg-secondary)', 
              borderColor: activeSubTab === 'api' ? 'var(--accent-color)' : 'transparent' 
            }}
          >
            <Network size={16} />
            <span>{isAr ? "واجهات API" : "API Tester"}</span>
          </button>
          <button 
            className="btn" 
            onClick={() => setActiveSubTab("json")}
            style={{ 
              backgroundColor: activeSubTab === 'json' ? 'var(--bg-surface)' : 'var(--bg-secondary)', 
              borderColor: activeSubTab === 'json' ? 'var(--accent-color)' : 'transparent' 
            }}
          >
            <Braces size={16} />
            <span>JSON Editor</span>
          </button>
        </div>
      </div>

      {/* SUBTAB 1: SQL QUERY RUNNER */}
      {activeSubTab === "sql" && (
        <div style={{ display: 'grid', gridTemplateColumns: '1.4fr 0.6fr', gap: '2rem' }}>
          {/* Query console */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <span style={{ fontSize: '0.95rem', fontWeight: '600', display: 'flex', alignItems: 'center', gap: '6px' }}>
              <Terminal size={16} style={{ color: 'var(--accent-color)' }} />
              <span>{isAr ? "محرر استعلامات SQL" : "SQL Editor Console"}</span>
            </span>

            <textarea 
              className="form-input"
              style={{ height: '100px', fontFamily: 'var(--font-mono)', fontSize: '0.9rem', resize: 'none', lineHeight: '1.5', color: '#fbbf24' }}
              value={sqlQuery}
              onChange={(e) => setSqlQuery(e.target.value)}
            />

            <button className="btn btn-primary" onClick={handleExecuteSQL} style={{ width: '100%' }}>
              {isAr ? "تنفيذ الاستعلام" : "Execute SQL Statement"}
            </button>

            {/* SQL Results panel */}
            <div style={{ borderTop: '1px solid var(--border-color)', paddingTop: '15px', marginTop: '10px' }}>
              <span style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{isAr ? "جدول النتائج:" : "Results Table:"}</span>
              
              {sqlOutput ? (
                sqlOutput.success ? (
                  <div style={{ overflowX: 'auto', marginTop: '10px' }}>
                    <table className="sql-results-table">
                      <thead>
                        <tr>
                          {sqlOutput.columns.map((col, idx) => <th key={idx}>{col}</th>)}
                        </tr>
                      </thead>
                      <tbody>
                        {sqlOutput.rows.map((row, rIdx) => (
                          <tr key={rIdx}>
                            {sqlOutput.columns.map((col, cIdx) => <td key={cIdx}>{String(row[col])}</td>)}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    <span style={{ display: 'block', fontSize: '0.75rem', color: 'var(--success)', marginTop: '8px' }}>
                      {isAr ? `✓ تم جلب ${sqlOutput.rowCount} سجل بنجاح.` : `✓ ${sqlOutput.rowCount} rows returned successfully.`}
                    </span>
                  </div>
                ) : (
                  <div className="alert-box alert-danger" style={{ marginTop: '10px', fontSize: '0.8rem', padding: '10px' }}>
                    <span>{sqlOutput.error}</span>
                  </div>
                )
              ) : (
                <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '10px' }}>
                  {isAr ? "اكتب استعلامك واضغط تشغيل لرؤية النتائج." : "Type your query and execute to see rows."}
                </p>
              )}
            </div>
          </div>

          {/* Database Schema Reference */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '15px', height: 'fit-content' }}>
            <h3 style={{ fontSize: '1.1rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>{isAr ? "مخطط قاعدة البيانات" : "Schema Reference"}</h3>
            
            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', fontSize: '0.85rem' }}>
              <div>
                <strong style={{ color: 'var(--accent-color)' }}>students</strong>
                <ul style={{ paddingInlineStart: '15px', marginTop: '4px', color: 'var(--text-secondary)' }}>
                  <li>id (INT) - PK</li>
                  <li>name (VARCHAR)</li>
                  <li>email (VARCHAR)</li>
                  <li>level (INT)</li>
                  <li>xp (INT)</li>
                </ul>
              </div>
              
              <div>
                <strong style={{ color: 'var(--accent-color)' }}>courses</strong>
                <ul style={{ paddingInlineStart: '15px', marginTop: '4px', color: 'var(--text-secondary)' }}>
                  <li>id (VARCHAR) - PK</li>
                  <li>name (VARCHAR)</li>
                  <li>duration (VARCHAR)</li>
                  <li>lessons (INT)</li>
                  <li>xp_reward (INT)</li>
                </ul>
              </div>

              <div>
                <strong style={{ color: 'var(--accent-color)' }}>achievements</strong>
                <ul style={{ paddingInlineStart: '15px', marginTop: '4px', color: 'var(--text-secondary)' }}>
                  <li>student_id (INT) - FK</li>
                  <li>badge (VARCHAR)</li>
                  <li>date (DATE)</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SUBTAB 2: API TESTING PLAYGROUND */}
      {activeSubTab === "api" && (
        <div style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '2rem' }}>
          {/* Request Composer */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <span style={{ fontSize: '0.95rem', fontWeight: '600' }}>{isAr ? "منشئ الطلب (Composer)" : "HTTP Request Composer"}</span>
            
            <div style={{ display: 'flex', gap: '8px' }}>
              <select 
                value={apiMethod} 
                onChange={(e) => setApiMethod(e.target.value)}
                style={{ backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', border: '1px solid var(--border-color)', padding: '8px', borderRadius: 'var(--radius)', fontWeight: '700' }}
              >
                <option value="GET">GET</option>
                <option value="POST">POST</option>
              </select>
              <input 
                type="text" 
                className="form-input" 
                style={{ flex: 1 }}
                value={apiUrl}
                onChange={(e) => setApiUrl(e.target.value)}
              />
            </div>

            {apiMethod === "POST" && (
              <div className="form-group">
                <label className="form-label">{isAr ? "جسم الطلب (JSON Request Body)" : "Request Body (JSON)"}</label>
                <textarea 
                  className="form-input" 
                  style={{ height: '100px', fontFamily: 'var(--font-mono)', fontSize: '0.8rem', resize: 'none' }}
                  value={apiPayload}
                  onChange={(e) => setApiPayload(e.target.value)}
                />
              </div>
            )}

            <button className="btn btn-primary" onClick={handleSendAPI} style={{ width: '100%' }}>
              {isAr ? "إرسال الطلب البرمجي" : "Send API Request"}
            </button>

            {/* Helper endpoints list */}
            <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
              <span>Available endpoints: </span>
              <span style={{ color: 'var(--accent-color)', cursor: 'pointer', marginInlineEnd: '8px' }} onClick={() => setApiUrl('/api/users/profile')}>/api/users/profile</span>
              <span style={{ color: 'var(--accent-color)', cursor: 'pointer' }} onClick={() => setApiUrl('/api/courses/list')}>/api/courses/list</span>
            </div>
          </div>

          {/* Response Inspector */}
          <div className="card" style={{ backgroundColor: '#06070a', border: '1px solid var(--border-color)' }}>
            <div style={{ borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '15px', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <span style={{ fontSize: '0.9rem', fontWeight: '600' }}>{isAr ? "استجابة الخادم (Response)" : "Server Response Headers"}</span>
              {apiResult && (
                <div style={{ fontSize: '0.8rem', display: 'flex', gap: '10px' }}>
                  <span style={{ color: apiResult.status === 200 ? 'var(--success)' : 'var(--error)', fontWeight: '700' }}>
                    Status: {apiResult.status}
                  </span>
                  <span style={{ color: 'var(--text-muted)' }}>Time: {apiTiming}ms</span>
                </div>
              )}
            </div>

            {apiResult ? (
              <pre style={{ margin: 0, color: '#8be9fd', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', overflowX: 'auto', whiteSpace: 'pre-wrap' }}>
                {JSON.stringify(apiResult.body, null, 2)}
              </pre>
            ) : (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '180px', color: 'var(--text-muted)' }}>
                {isAr ? "اضغط على إرسال لرؤية استجابة واجهة البرمجة." : "Click Send to analyze server payloads."}
              </div>
            )}
          </div>
        </div>
      )}

      {/* SUBTAB 3: JSON PLAYGROUND */}
      {activeSubTab === "json" && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2rem' }}>
          {/* JSON Textarea input */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <span style={{ fontSize: '0.95rem', fontWeight: '600' }}>{isAr ? "مدخلات JSON" : "Raw JSON Input"}</span>
            <textarea 
              className="form-input" 
              style={{ height: '220px', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', resize: 'none' }}
              value={jsonText}
              onChange={(e) => setJsonText(e.target.value)}
            />
            <button className="btn btn-primary" onClick={handleFormatJSON} style={{ width: '100%' }}>
              {isAr ? "تنسيق والتحقق من صحة JSON" : "Format & Validate JSON"}
            </button>
          </div>

          {/* Format Output and Validation result */}
          <div className="card" style={{ backgroundColor: '#06070a', border: '1px solid var(--border-color)', minHeight: '300px' }}>
            <span style={{ fontSize: '0.95rem', fontWeight: '600', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px', marginBottom: '15px', display: 'block' }}>
              {isAr ? "المخرجات المنسقة" : "Formatted Output"}
            </span>

            {jsonError && (
              <div className="alert-box alert-danger" style={{ fontSize: '0.8rem', padding: '10px' }}>
                <span>❌ {isAr ? "خطأ في هيكلة JSON:" : "JSON Parse Error:"} {jsonError}</span>
              </div>
            )}

            {jsonFormatted && (
              <pre style={{ margin: 0, color: '#50fa7b', fontFamily: 'var(--font-mono)', fontSize: '0.85rem', overflowX: 'auto' }}>
                {jsonFormatted}
              </pre>
            )}

            {!jsonError && !jsonFormatted && (
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '180px', color: 'var(--text-muted)' }}>
                {isAr ? "اضغط على تنسيق لرؤية المخرجات النظيفة." : "Click format to render parsed output."}
              </div>
            )}
          </div>
        </div>
      )}

    </div>
  );
}
