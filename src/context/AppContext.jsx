import React, { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

const initialPosts = [
  {
    id: "p1",
    author: "Fatima Al-Zahra",
    avatar: "👩‍💻",
    role: "student",
    title: "How to perfectly align text inside CSS flexbox vertically and horizontally?",
    content: "I am building a card component and trying to center the header text. I tried display: flex; but it still offsets. Any advice on custom properties?",
    likes: 12,
    answers: [
      {
        id: "a1",
        author: "Ahmad Developer",
        avatar: "👨‍💻",
        role: "instructor",
        content: "Make sure you set both 'justify-content: center;' (for horizontal alignment) and 'align-items: center;' (for vertical alignment). Also, ensure the parent container has a defined height!",
        likes: 8
      }
    ],
    category: "CSS",
    timestamp: "2 hours ago"
  },
  {
    id: "p2",
    author: "Omar Khalid",
    avatar: "💻",
    role: "student",
    title: "Understanding pointer declarations vs dereferencing in C++",
    content: "I always get confused with the * symbol. Does int* ptr mean the same as *ptr = 10? Please help explain in simple terms.",
    likes: 9,
    answers: [],
    category: "C++",
    timestamp: "1 day ago"
  }
];

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('codeneel_user');
    return saved ? JSON.parse(saved) : { name: "Ahmed Salem", email: "ahmed@codeneel.com", role: "student" };
  });

  const [xp, setXp] = useState(() => {
    return parseInt(localStorage.getItem('codeneel_xp')) || 320;
  });

  const [streak, setStreak] = useState(() => {
    return parseInt(localStorage.getItem('codeneel_streak')) || 5;
  });

  const [level, setLevel] = useState(1);

  const [achievements, setAchievements] = useState(() => {
    const saved = localStorage.getItem('codeneel_achievements');
    return saved ? JSON.parse(saved) : ["First Steps", "Day Streak 5+"];
  });

  const [progress, setProgress] = useState(() => {
    const saved = localStorage.getItem('codeneel_progress');
    return saved ? JSON.parse(saved) : { "fe-m1-l1": true };
  });

  const [bookmarks, setBookmarks] = useState(() => {
    const saved = localStorage.getItem('codeneel_bookmarks');
    return saved ? JSON.parse(saved) : [];
  });

  const [forumPosts, setForumPosts] = useState(() => {
    const saved = localStorage.getItem('codeneel_forum');
    return saved ? JSON.parse(saved) : initialPosts;
  });

  const [notifications, setNotifications] = useState([
    { id: 1, type: "badge", text: "Badge Unlocked: First Steps!", read: false },
    { id: 2, type: "system", text: "New C++ courses added! Explore pointers today.", read: false }
  ]);

  const [activeTab, setActiveTab] = useState("home");
  const [selectedCoursePath, setSelectedCoursePath] = useState(null);
  const [selectedLessonId, setSelectedLessonId] = useState(null);

  // Sync Level to XP
  useEffect(() => {
    const newLevel = Math.floor(xp / 500) + 1;
    if (newLevel !== level) {
      setLevel(newLevel);
      addNotification("level", `Level Up! You reached Level ${newLevel}! 🎉`);
      unlockBadge(`Level ${newLevel}`);
    }
    localStorage.setItem('codeneel_xp', xp);
  }, [xp]);

  useEffect(() => {
    localStorage.setItem('codeneel_user', JSON.stringify(user));
  }, [user]);

  useEffect(() => {
    localStorage.setItem('codeneel_streak', streak);
  }, [streak]);

  useEffect(() => {
    localStorage.setItem('codeneel_achievements', JSON.stringify(achievements));
  }, [achievements]);

  useEffect(() => {
    localStorage.setItem('codeneel_progress', JSON.stringify(progress));
  }, [progress]);

  useEffect(() => {
    localStorage.setItem('codeneel_bookmarks', JSON.stringify(bookmarks));
  }, [bookmarks]);

  useEffect(() => {
    localStorage.setItem('codeneel_forum', JSON.stringify(forumPosts));
  }, [forumPosts]);

  const loginUser = (email, password, role = "student") => {
    const name = email.split('@')[0];
    const capitalizedName = name.charAt(0).toUpperCase() + name.slice(1);
    const mockUser = { name: capitalizedName, email, role };
    setUser(mockUser);
    addNotification("system", `Welcome back, ${capitalizedName}! 👋`);
  };

  const registerUser = (name, email, role = "student") => {
    const mockUser = { name, email, role };
    setUser(mockUser);
    addNotification("system", `Registration successful! Welcome to CodeNeel, ${name}!`);
  };

  const logoutUser = () => {
    setUser(null);
    localStorage.removeItem('codeneel_user');
  };

  const addXp = (amount) => {
    setXp((prev) => prev + amount);
  };

  const unlockBadge = (badgeName) => {
    if (!achievements.includes(badgeName)) {
      setAchievements((prev) => {
        const updated = [...prev, badgeName];
        addNotification("badge", `Achievement Unlocked: "${badgeName}"! 🏆`);
        return updated;
      });
    }
  };

  const completeLesson = (lessonId, xpReward = 50) => {
    if (!progress[lessonId]) {
      setProgress((prev) => ({ ...prev, [lessonId]: true }));
      addXp(xpReward);
      addNotification("success", `Completed Lesson! +${xpReward} XP earned.`);
      
      // Update streak
      setStreak((prev) => prev + 1);
      if (streak + 1 >= 10) {
        unlockBadge("Streak Master 10+");
      }
    }
  };

  const toggleBookmark = (lessonId) => {
    setBookmarks((prev) => {
      if (prev.includes(lessonId)) {
        return prev.filter(id => id !== lessonId);
      } else {
        return [...prev, lessonId];
      }
    });
  };

  const addNotification = (type, text) => {
    const newNotif = {
      id: Date.now(),
      type,
      text,
      read: false
    };
    setNotifications((prev) => [newNotif, ...prev]);
  };

  const clearNotifications = () => {
    setNotifications([]);
  };

  const addForumPost = (title, content, category) => {
    const newPost = {
      id: "p_" + Date.now(),
      author: user ? user.name : "Guest",
      avatar: "💻",
      role: user ? user.role : "student",
      title,
      content,
      likes: 0,
      answers: [],
      category,
      timestamp: "Just now"
    };
    setForumPosts((prev) => [newPost, ...prev]);
    addXp(20);
    addNotification("success", "Forum post created! +20 XP earned.");
  };

  const likeForumPost = (postId) => {
    setForumPosts((prev) =>
      prev.map(post => {
        if (post.id === postId) {
          return { ...post, likes: post.likes + 1 };
        }
        return post;
      })
    );
  };

  const addForumAnswer = (postId, content) => {
    const newAnswer = {
      id: "a_" + Date.now(),
      author: user ? user.name : "Guest",
      avatar: "💬",
      role: user ? user.role : "student",
      content,
      likes: 0
    };
    setForumPosts((prev) =>
      prev.map(post => {
        if (post.id === postId) {
          return { ...post, answers: [...post.answers, newAnswer] };
        }
        return post;
      })
    );
    addXp(30);
    addNotification("success", "Answer posted! +30 XP earned.");
  };

  return (
    <AppContext.Provider
      value={{
        user,
        xp,
        streak,
        level,
        achievements,
        progress,
        bookmarks,
        forumPosts,
        notifications,
        activeTab,
        selectedCoursePath,
        selectedLessonId,
        setActiveTab,
        setSelectedCoursePath,
        setSelectedLessonId,
        loginUser,
        registerUser,
        logoutUser,
        addXp,
        unlockBadge,
        completeLesson,
        toggleBookmark,
        addNotification,
        clearNotifications,
        addForumPost,
        likeForumPost,
        addForumAnswer
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);
