import React, { useState, useEffect, useRef } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { generateAIResponse } from '../utils/mockAI';
import { Bot, Send, Sparkles, HelpCircle, Code2, AlertTriangle } from 'lucide-react';

export default function AIAssistant({ activeLessonContext = null, activeCodeContext = "" }) {
  const { language: uiLang } = useLanguage();
  const { addNotification } = useApp();
  const isAr = uiLang === "ar";

  const [messages, setMessages] = useState([
    {
      id: "m_init",
      sender: "tutor",
      text: isAr 
        ? "أهلاً بك! أنا **كود نيل AI**، معلمك المساعد. كيف يمكنني مساعدتك برمجياً اليوم؟ 🤖"
        : "Hello! I am **CodeNeel AI**, your virtual programming tutor. How can I help you program today? 🤖"
    }
  ]);
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef(null);

  // Auto scroll to bottom when message list changes
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = (textToSend) => {
    const query = textToSend || inputText;
    if (!query.trim()) return;

    // Add user message
    const userMessage = {
      id: "m_u_" + Date.now(),
      sender: "user",
      text: query
    };

    setMessages(prev => [...prev, userMessage]);
    if (!textToSend) setInputText("");

    // AI thinking state mock
    setTimeout(() => {
      const aiReply = generateAIResponse(
        query, 
        { 
          lesson: activeLessonContext, 
          code: activeCodeContext || localStorage.getItem(`codeneel_saved_${activeLessonContext?.language || 'javascript'}`) || "",
          language: activeLessonContext?.language || 'javascript'
        }, 
        uiLang
      );

      setMessages(prev => [
        ...prev, 
        {
          id: "m_ai_" + Date.now(),
          sender: "tutor",
          text: aiReply
        }
      ]);
      addNotification("success", isAr ? "تلقيت إجابة من المعلم الذكي!" : "AI tutor replied!");
    }, 600);
  };

  const quickActions = [
    { label: isAr ? "شرح الدرس الحالي" : "Explain Lesson", query: "Explain Lesson", icon: HelpCircle },
    { label: isAr ? "تحليل الكود الحالي" : "Explain Code", query: "Explain Code", icon: Code2 },
    { label: isAr ? "تحدي واختبار سريع" : "Quiz Me", query: "Quiz Me", icon: Sparkles }
  ];

  return (
    <div className="chat-window animate-fade-in">
      {/* Header bar */}
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        gap: '10px', 
        padding: '0.8rem 1.2rem', 
        borderBottom: '1px solid var(--border-color)',
        backgroundColor: 'var(--bg-tertiary)'
      }}>
        <Bot size={22} style={{ color: 'var(--accent-color)' }} />
        <div>
          <h3 style={{ fontSize: '0.95rem' }}>{isAr ? "كود نيل AI المعلم الخاص" : "CodeNeel AI Tutor"}</h3>
          <span style={{ fontSize: '0.7rem', color: 'var(--success)', display: 'flex', alignItems: 'center', gap: '4px' }}>
            ● {isAr ? "متصل ومستعد للمساعدة" : "online ready"}
          </span>
        </div>
      </div>

      {/* Message Area */}
      <div className="chat-messages">
        {messages.map((msg) => (
          <div 
            key={msg.id} 
            className={`chat-message ${msg.sender === 'user' ? 'message-user' : 'message-tutor'}`}
          >
            <div 
              style={{ whiteSpace: 'pre-wrap', fontSize: '0.9rem' }}
              dangerouslySetInnerHTML={{ 
                __html: msg.text
                  .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
                  .replace(/### (.*?)\n/g, '<h4 style="margin-top: 8px; color: var(--text-primary)">$1</h4>')
                  .replace(/`([^`]+)`/g, '<code style="background: var(--bg-surface); padding: 2px 4px; border-radius: 4px; font-family: var(--font-mono)">$1</code>')
                  .replace(/```(\w*)\n([\s\S]*?)```/g, '<pre style="background: #0d0e15; padding: 10px; border-radius: 6px; margin: 8px 0; overflow-x: auto; font-family: var(--font-mono); font-size: 0.8rem; color: #a855f7">$2</pre>')
              }}
            />
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Quick Actions Shelf */}
      <div style={{ 
        display: 'flex', 
        gap: '6px', 
        padding: '0.5rem 1rem', 
        borderTop: '1px solid var(--border-color)', 
        backgroundColor: 'var(--bg-primary)',
        overflowX: 'auto'
      }}>
        {quickActions.map((act, idx) => {
          const IconComponent = act.icon;
          return (
            <button 
              key={idx}
              className="btn btn-secondary"
              onClick={() => handleSendMessage(act.query)}
              style={{ 
                fontSize: '0.75rem', 
                padding: '4px 8px', 
                whiteSpace: 'nowrap',
                display: 'flex',
                alignItems: 'center',
                gap: '4px',
                borderRadius: '15px'
              }}
            >
              <IconComponent size={12} />
              <span>{act.label}</span>
            </button>
          );
        })}
      </div>

      {/* Input Form */}
      <div className="chat-input-area">
        <input 
          type="text" 
          className="form-input" 
          style={{ flex: 1, padding: '0.6rem 1rem', fontSize: '0.9rem' }}
          placeholder={isAr ? "اسأل عن الذاكرة، المؤشرات، المحاذاة..." : "Ask about variables, flexbox, debugging..."}
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
        />
        <button className="btn btn-primary" onClick={() => handleSendMessage()} style={{ padding: '0.6rem' }}>
          <Send size={16} />
        </button>
      </div>
    </div>
  );
}
