import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useApp } from '../context/AppContext';
import { MessageSquare, ThumbsUp, Send, Plus, Tag, CornerDownLeft } from 'lucide-react';

export default function Community() {
  const { language: uiLang } = useLanguage();
  const { forumPosts, addForumPost, likeForumPost, addForumAnswer, user } = useApp();
  const isAr = uiLang === "ar";

  // State
  const [selectedPostId, setSelectedPostId] = useState(null);
  const [filterCategory, setFilterCategory] = useState("All");

  // New Post Form
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newContent, setNewContent] = useState("");
  const [newCat, setNewCat] = useState("General");

  // New Answer Input
  const [answerText, setAnswerText] = useState("");

  const handleCreatePost = (e) => {
    e.preventDefault();
    if (!newTitle.trim() || !newContent.trim()) return;
    addForumPost(newTitle, newContent, newCat);
    setNewTitle("");
    setNewContent("");
    setShowCreateForm(false);
  };

  const handlePostAnswer = (e) => {
    e.preventDefault();
    if (!answerText.trim() || !selectedPostId) return;
    addForumAnswer(selectedPostId, answerText);
    setAnswerText("");
  };

  const categories = ["All", "General", "HTML", "CSS", "JavaScript", "Python", "C++"];

  const filteredPosts = filterCategory === "All" 
    ? forumPosts 
    : forumPosts.filter(p => p.category.toLowerCase() === filterCategory.toLowerCase());

  const activePost = forumPosts.find(p => p.id === selectedPostId);

  return (
    <div className="animate-fade-in" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
      
      {/* Header section */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>
        <div>
          <h2 style={{ fontSize: '1.8rem', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <MessageSquare size={26} style={{ color: 'var(--accent-color)' }} />
            <span>{isAr ? "منتدى نقاشات مجتمع كود نيل" : "CodeNeel Community Forum"}</span>
          </h2>
          <p>{isAr ? "تواصل مع المطورين والطلاب الآخرين، اطرح أسئلتك، وساعد الآخرين في حل مشكلاتهم البرمجية." : "Collaborate with other student developers, post questions, and share coding tips."}</p>
        </div>

        {!showCreateForm && !selectedPostId && (
          <button className="btn btn-primary" onClick={() => setShowCreateForm(true)}>
            <Plus size={16} />
            <span>{isAr ? "طرح موضوع جديد" : "Create New Topic"}</span>
          </button>
        )}
      </div>

      {/* FILTER SHELF */}
      {!showCreateForm && !selectedPostId && (
        <div style={{ display: 'flex', gap: '8px', overflowX: 'auto', paddingBottom: '5px' }}>
          {categories.map((cat, idx) => (
            <button 
              key={idx}
              className="btn"
              onClick={() => setFilterCategory(cat)}
              style={{ 
                fontSize: '0.8rem', 
                padding: '4px 12px',
                borderRadius: '15px',
                backgroundColor: filterCategory === cat ? 'var(--bg-surface)' : 'var(--bg-secondary)',
                borderColor: filterCategory === cat ? 'var(--accent-color)' : 'var(--border-color)',
                color: filterCategory === cat ? 'var(--accent-color)' : 'var(--text-secondary)'
              }}
            >
              <span>{cat}</span>
            </button>
          ))}
        </div>
      )}

      {/* VIEW 1: CREATE NEW THREAD FORM */}
      {showCreateForm && (
        <div className="card" style={{ maxWidth: '600px', margin: '0 auto', width: '100%' }}>
          <h3 style={{ fontSize: '1.2rem', marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '8px' }}>
            {isAr ? "تفاصيل السؤال والموضوع الجديد" : "Post a New Question Topic"}
          </h3>
          <form onSubmit={handleCreatePost} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
            <div className="form-group">
              <label className="form-label">{isAr ? "عنوان السؤال" : "Question Title"}</label>
              <input 
                type="text" 
                className="form-input" 
                placeholder={isAr ? "مثال: كيف أنسخ ملف نصي في بايثون؟" : "Example: How to copy text files in Python?"}
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                required
              />
            </div>
            
            <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '10px' }}>
              <div className="form-group">
                <label className="form-label">{isAr ? "تصنيف اللغة / التقنية" : "Select Category"}</label>
                <select className="form-input" value={newCat} onChange={(e) => setNewCat(e.target.value)}>
                  <option value="General">General / عام</option>
                  <option value="HTML">HTML</option>
                  <option value="CSS">CSS</option>
                  <option value="JavaScript">JavaScript</option>
                  <option value="Python">Python</option>
                  <option value="C++">C++</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">{isAr ? "المحتوى التفصيلي وكود المشكلة" : "Explain details and paste source code"}</label>
              <textarea 
                className="form-input" 
                style={{ height: '140px', resize: 'none' }}
                value={newContent}
                onChange={(e) => setNewContent(e.target.value)}
                required
              />
            </div>

            <div style={{ display: 'flex', gap: '10px', marginTop: '10px' }}>
              <button type="submit" className="btn btn-primary" style={{ flex: 1 }}>{isAr ? "نشر في المنتدى (+20 XP)" : "Publish Topic (+20 XP)"}</button>
              <button type="button" className="btn btn-secondary" onClick={() => setShowCreateForm(false)}>{isAr ? "إلغاء" : "Cancel"}</button>
            </div>
          </form>
        </div>
      )}

      {/* VIEW 2: SINGLE TOPIC DETAILS & ANSWERS */}
      {selectedPostId && activePost && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          {/* Back btn */}
          <button className="btn btn-secondary" onClick={() => setSelectedPostId(null)} style={{ alignSelf: 'flex-start' }}>
            <span>{isAr ? "← العودة للنقاشات" : "← Back to Forum"}</span>
          </button>

          {/* Original Post card */}
          <div className="card" style={{ borderLeft: '4px solid var(--accent-color)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '10px' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <span style={{ fontSize: '1.8rem' }}>{activePost.avatar}</span>
                <div>
                  <strong style={{ display: 'block', fontSize: '0.9rem' }}>{activePost.author}</strong>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{activePost.role.toUpperCase()} • {activePost.timestamp}</span>
                </div>
              </div>
              <span style={{ fontSize: '0.75rem', backgroundColor: 'var(--bg-surface)', padding: '4px 8px', borderRadius: '4px', fontWeight: '700', color: 'var(--accent-color)' }}>
                {activePost.category}
              </span>
            </div>
            
            <h3 style={{ fontSize: '1.25rem', margin: '15px 0 10px 0', color: 'var(--text-primary)' }}>{activePost.title}</h3>
            <p style={{ whiteSpace: 'pre-line', fontSize: '0.95rem', color: 'var(--text-secondary)' }}>{activePost.content}</p>

            <div style={{ display: 'flex', gap: '15px', borderTop: '1px solid var(--border-color)', paddingTop: '10px', marginTop: '15px' }}>
              <button className="btn btn-secondary" onClick={() => likeForumPost(activePost.id)} style={{ padding: '4px 8px', fontSize: '0.8rem' }}>
                <ThumbsUp size={14} />
                <span>{activePost.likes} {isAr ? "إعجابات" : "Likes"}</span>
              </button>
            </div>
          </div>

          {/* Answers List */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginInlineStart: '20px' }}>
            <h4 style={{ fontSize: '1.05rem', color: 'var(--text-primary)' }}>
              💬 {activePost.answers.length} {isAr ? "إجابات وحلول مقترحة" : "Replies"}
            </h4>

            {activePost.answers.map(ans => (
              <div key={ans.id} className="card" style={{ padding: '1.25rem', backgroundColor: ans.role === 'instructor' ? 'var(--success-bg)' : 'var(--bg-secondary)', borderLeft: ans.role === 'instructor' ? '4px solid var(--success)' : '1px solid var(--border-color)' }}>
                <div style={{ display: 'flex', gap: '8px', alignItems: 'center', marginBottom: '8px' }}>
                  <span style={{ fontSize: '1.2rem' }}>{ans.avatar}</span>
                  <div>
                    <strong style={{ fontSize: '0.85rem' }}>{ans.author}</strong>
                    <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginInlineStart: '6px' }}>{ans.role.toUpperCase()}</span>
                  </div>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-primary)', marginInlineStart: '10px' }}>{ans.content}</p>
              </div>
            ))}
          </div>

          {/* Reply Form */}
          {user && (
            <form onSubmit={handlePostAnswer} style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginInlineStart: '20px' }}>
              <div className="form-group" style={{ margin: 0 }}>
                <label className="form-label">{isAr ? "شارك بإجابة أو حل مفيد" : "Post a Helpful Answer"}</label>
                <div style={{ display: 'flex', gap: '10px' }}>
                  <textarea 
                    className="form-input" 
                    style={{ flex: 1, height: '60px', resize: 'none' }}
                    placeholder={isAr ? "اكتب حلك أو تعليقك هنا..." : "Type your helpful reply statement here..."}
                    value={answerText}
                    onChange={(e) => setAnswerText(e.target.value)}
                    required
                  />
                  <button type="submit" className="btn btn-primary" style={{ padding: '0 1.5rem' }}>
                    <Send size={16} />
                  </button>
                </div>
              </div>
            </form>
          )}
        </div>
      )}

      {/* VIEW 3: THREADS LIST */}
      {!showCreateForm && !selectedPostId && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {filteredPosts.length === 0 ? (
            <div className="card" style={{ textAlign: 'center', color: 'var(--text-muted)', padding: '3rem' }}>
              {isAr ? "لا توجد موضوعات مطروحة في هذا القسم حالياً." : "No topics published in this section."}
            </div>
          ) : (
            filteredPosts.map(post => (
              <div 
                key={post.id} 
                className="card" 
                style={{ 
                  display: 'flex', 
                  flexDirection: 'column', 
                  gap: '10px', 
                  cursor: 'pointer',
                  transition: 'var(--transition)'
                }}
                onClick={() => setSelectedPostId(post.id)}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                    <span style={{ fontSize: '1.4rem' }}>{post.avatar}</span>
                    <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{post.author} • {post.timestamp}</span>
                  </div>
                  <span style={{ fontSize: '0.7rem', backgroundColor: 'var(--bg-tertiary)', padding: '2px 8px', borderRadius: '4px', color: 'var(--accent-color)', fontWeight: '700' }}>
                    {post.category}
                  </span>
                </div>
                
                <h3 style={{ fontSize: '1.15rem', color: 'var(--text-primary)', margin: '4px 0' }}>{post.title}</h3>
                
                <div style={{ display: 'flex', gap: '15px', fontSize: '0.8rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-color)', paddingTop: '8px', marginTop: '4px' }}>
                  <span>👍 {post.likes} {isAr ? "إعجابات" : "Likes"}</span>
                  <span>💬 {post.answers.length} {isAr ? "إجابات" : "Replies"}</span>
                </div>
              </div>
            ))
          )}
        </div>
      )}

    </div>
  );
}
