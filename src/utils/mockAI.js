export const generateAIResponse = (prompt, context = {}, lang = "ar") => {
  const { lesson, code, errorText } = context;
  const isAr = lang === "ar";

  const lowerPrompt = prompt.toLowerCase();

  // Quick Action: Explain Lesson
  if (lowerPrompt.includes("explain lesson") || prompt.includes("اشرح الدرس")) {
    if (!lesson) {
      return isAr 
        ? "يرجى تحديد درس أولاً حتى أتمكن من شرحه لك بالتفصيل! 📚"
        : "Please select a lesson first so I can explain it in detail! 📚";
    }
    return isAr
      ? `### شرح مبسط لدرس: **${lesson.title.ar}** 🧠\n\n1. **الفكرة الأساسية**: ${lesson.summary.ar}\n\n2. **نقاط هامة**:\n   * مستوى الصعوبة: ${lesson.difficulty.ar}\n   * وقت القراءة الموصى به: ${lesson.readTime}\n\n3. **تفاصيل متقدمة**: يركز هذا الدرس على كتابة أكواد برمجية نظيفة وتجنب الأخطاء الشائعة مثل: *"${lesson.mistakes.ar}"*.\n\n4. **نصيحة ذهبية**: *"${lesson.practices.ar}"*\n\nهل ترغب في أن نكتب مثالاً عملياً معاً؟ 💻`
      : `### Simple Explanation of: **${lesson.title.en}** 🧠\n\n1. **Core Concept**: ${lesson.summary.en}\n\n2. **Important Notes**:\n   * Difficulty: ${lesson.difficulty.en}\n   * Reading Time: ${lesson.readTime}\n\n3. **Deeper Dive**: This lesson teaches you how to write standard code while avoiding pitfalls like: *"${lesson.mistakes.en}"*.\n\n4. **Best Practice**: *"${lesson.practices.en}"*\n\nWould you like us to write a practical example together? 💻`;
  }

  // Quick Action: Explain Code
  if (lowerPrompt.includes("explain code") || prompt.includes("اشرح الكود")) {
    if (!code) {
      return isAr
        ? "يرجى كتابة أو فتح كود في المحرر أولاً حتى أشرحه لك! 💻"
        : "Please write or load code in the editor first so I can analyze it! 💻";
    }
    return isAr
      ? `### تحليل برمجيات كود نيل 🔍\n\nهنا تحليل تفصيلي لسطور الكود الخاصة بك:\n\n\`\`\`${context.language || 'code'}\n${code}\n\`\`\`\n\n* **تفنيد الأسطر الرئيسية**:\n  - يقوم الكود بتهيئة المتغيرات والعمليات الضرورية.\n  - يستخدم بنية تحكم واضحة لتنفيذ المطلوب.\n* **تقييم الجودة**: الكود يبدو منظمًا ومكتوبًا بطريقة جيدة.\n* **توصية للتحسين**: تذكر دائمًا إضافة تعليقات لشرح الوظائف المعقدة، والالتزام بأسماء متغيرات واضحة ودلالية.`
      : `### CodeNeel Code Analysis 🔍\n\nHere is a detailed line-by-line review of your code:\n\n\`\`\`${context.language || 'code'}\n${code}\n\`\`\`\n\n* **Key Blocks Explained**:\n  - The structure initializes necessary logic and resources.\n  - A clear control flow is set up to execute parameters.\n* **Code Quality Rating**: Good structuring and readable formatting.\n* **Refactoring Advice**: Remember to keep functions small and focused on a single responsibility, and write clean comments for complex equations.`;
  }

  // Quick Action: Quiz Me
  if (lowerPrompt.includes("quiz me") || prompt.includes("اختبرني") || lowerPrompt.includes("quiz")) {
    return isAr
      ? `### 📝 سؤال تحدي ذكائي سريع!\n\n**السؤال**: ما هي ميزة استخدام "المسافات البادئة (Indentation)" في لغة بايثون؟\n\n1. 🟢 تحسين شكل الكود فقط دون تأثير برمي.\n2. 🔵 تحديد كتل الأكواد البرمجية (الدوال والحلقات) إجباريًا.\n3. 🔴 تسريع زمن تشغيل البرنامج في المفسر.\n\n*اكتب رقم الإجابة الصحيحة في الدردشة هنا لأرى مهارتك!*`
      : `### 📝 Quick AI Challenge!\n\n**Question**: What is the primary purpose of using 'indentation' in Python?\n\n1. 🟢 Purely aesthetic layout with no logic effect.\n2. 🔵 Enforcing code block definitions (like loops/functions).\n3. 🔴 Speeding up compiler execution time.\n\n*Type the option number in our chat to see if you get it right!*`;
  }

  // Debug Pasted Errors (Error Analyzer Integration)
  if (errorText || lowerPrompt.includes("error") || lowerPrompt.includes("bug") || prompt.includes("خطأ") || prompt.includes("مشكلة")) {
    const activeErr = errorText || prompt;
    return analyzeErrorMock(activeErr, isAr);
  }

  // General concept queries (e.g., Pointers, Flexbox, API, state)
  if (lowerPrompt.includes("pointer") || prompt.includes("مؤشر")) {
    return isAr
      ? `### 📍 فهم المؤشرات (Pointers) في C++\n\nالمؤشر هو متغير يحفظ **عنوان ذاكرة** متغير آخر بدلاً من قيمته المباشرة.\n\n**مثال عملي**:\n\`\`\`cpp\nint score = 95;      // متغير عادي يحفظ القيمة 95\nint* ptr = &score;   // مؤشر يحفظ عنوان الذاكرة الخاص بالمتغير score\n\nstd::cout << *ptr;   // يطبع 95 (عملية إلغاء الإشارة Dereferencing)\n\`\`\`\n* **العامل &**: يُسمى عامل العنوان (Address-of) ويجلب مكان المتغير في الذاكرة.\n* **العامل ***: يُستخدم لتعريف المؤشر، أو لجلب القيمة المخزنة في العنوان.`
      : `### 📍 Understanding Pointers in C++\n\nA pointer is a variable that stores the **memory address** of another variable, rather than holding a direct data value.\n\n**Quick Example**:\n\`\`\`cpp\nint score = 95;      // Normal variable holding 95\nint* ptr = &score;   // Pointer storing memory address of score\n\nstd::cout << *ptr;   // Prints 95 (Dereferencing dynamic value)\n\`\`\`\n* **& Operator**: Address-of operator, gets the hexadecimal memory address.\n* *** Operator**: Used in declaration to define pointer, and used to dereference it.`;
  }

  if (lowerPrompt.includes("flexbox") || prompt.includes("فليكس")) {
    return isAr
      ? `### 📦 نظام CSS Flexbox لتنسيق العناصر\n\nهو نظام تخطيط أحادي البعد (صف أو عمود) يسهل توزيع العناصر وتوسيطها في المساحة المتاحة.\n\n**الخصائص الأساسية**:\n\`\`\`css\n.container {\n  display: flex;\n  flex-direction: row;     /* أو column لجعل العناصر رأسية */\n  justify-content: center; /* توسيط العناصر أفقياً */\n  align-items: center;     /* توسيط العناصر رأسياً */\n}\n\`\`\``
      : `### 📦 CSS Flexbox Layout Essentials\n\nFlexbox is a 1-dimensional layout model (rows or columns) designed to align items dynamically inside parent divs.\n\n**Essential rules**:\n\`\`\`css\n.container {\n  display: flex;\n  flex-direction: row;     /* Or column to arrange vertically */\n  justify-content: center; /* Center items along main axis */\n  align-items: center;     /* Center items along cross axis */\n}\n\`\`\``;
  }

  // Default responses
  return isAr
    ? `أهلاً بك! أنا **CodeNeel AI**، معلمك البرمجي الذكي. 🤖\n\nلقد قرأت رسالتك: *"${prompt}"*.\n\nيمكنني مساعدتك في:\n* شرح الأكواد البرمجية وتصحيح الأخطاء.\n* توليد تمارين وتحديات برمجية.\n* شرح الدروس وحل المسائل خطوة بخطوة.\n\nبماذا ترغب في البدء اليوم؟ 🚀`
    : `Hello! I am **CodeNeel AI**, your virtual programming tutor. 🤖\n\nI received your query: *"${prompt}"*.\n\nI can help you:\n* Explain source code and resolve bugs.\n* Generate exercises and coding challenges.\n* Break down lesson topics step-by-step.\n\nWhat would you like to explore today? 🚀`;
};

export const analyzeErrorMock = (errorText, isAr = false) => {
  const err = errorText.toLowerCase();

  let detectedLang = "JavaScript";
  let cause = isAr 
    ? "محاولة استدعاء متغير أو دالة غير معرفة في النطاق الحالي." 
    : "Attempting to reference a variable or function that does not exist in the current scope.";
  let line = "Line 3-5 (approx)";
  let solution = isAr
    ? "تأكد من كتابة اسم المتغير بشكل صحيح، وتعرفه باستخدام let أو const أو var قبل استدعائه."
    : "Ensure you declare the variable with let, const, or var and check for spelling typos before calling it.";
  let correctedCode = `// Corrected declaration\nconst myVar = "Hello World";\nconsole.log(myVar);`;

  if (err.includes("indentationerror") || err.includes("expected an indented block")) {
    detectedLang = "Python";
    cause = isAr
      ? "عدم تطابق المسافات البادئة أو نسيانها بعد تعريف دالة (def) أو جملة شرطية (if)."
      : "Inconsistent indentation spacing or missing indented block after def, if, or loop headers.";
    line = "Line where the block starts";
    solution = isAr
      ? "تأكد من استخدام 4 مسافات أو علامة جدولة (Tab) موحدة لجميع السطور داخل نفس الكتلة البرمجية."
      : "Verify that all statements inside the block share the exact same number of spaces (standard is 4 spaces).";
    correctedCode = `def greet():\n    # Indented block with 4 spaces\n    print("Hello CodeNeel!")\n    return True`;
  } else if (err.includes("segmentation fault") || err.includes("core dumped") || err.includes("null pointer")) {
    detectedLang = "C++";
    cause = isAr
      ? "محاولة استخدام مؤشر فارغ (nullptr) أو مؤشر يشير إلى عنوان ذاكرة تم تحريره بالفعل."
      : "Attempting to dereference a null pointer or memory location that has already been deallocated.";
    line = "Line dereferencing pointers (*ptr or ptr->val)";
    solution = isAr
      ? "أضف جملة شرطية للتحقق من أن المؤشر ليس فارغًا (ptr != nullptr) قبل إلغاء الإشارة إليه."
      : "Implement a safety check (ptr != nullptr) before accessing the member values or dereferencing.";
    correctedCode = `int* ptr = nullptr;\n// Safety Check\nif (ptr != nullptr) {\n    std::cout << *ptr;\n} else {\n    std::cout << "Pointer is null!";\n}`;
  } else if (err.includes("nullpointerexception")) {
    detectedLang = "Java";
    cause = isAr
      ? "استدعاء دالة أو متغير من كائن قيمته تساوي null."
      : "Calling an instance method or accessing a field on an uninitialized null object reference.";
    line = "Line accessing object properties";
    solution = isAr
      ? "تأكد من تهيئة الكائن باستخدام الكلمة المفتاحية new قبل استخدام متغيراته."
      : "Initialize the object reference using the 'new' keyword before calling any member methods.";
    correctedCode = `String name = null;\n// Corrected:\nif (name != null) {\n    int len = name.length();\n} else {\n    name = "CodeNeel";\n    int len = name.length();\n}`;
  } else if (err.includes("typeerror") || err.includes("cannot read properties of undefined")) {
    detectedLang = "JavaScript";
    cause = isAr
      ? "محاولة قراءة خاصية من قيمة غير معرفة (undefined) أو محاولة دمج أنواع غير متوافقة."
      : "Reading properties of an undefined variable or executing incompatible type operations.";
    line = "Line reading object properties or concatenating types";
    solution = isAr
      ? "استخدم عامل التشغيل الاختياري (?.) لتجنب الانهيار، أو تحقق من تحميل البيانات أولاً."
      : "Use the optional chaining operator (?.) to avoid crashes, or ensure the data is loaded first.";
    correctedCode = `const user = null;\n// Safe property retrieval\nconst email = user?.email || "guest@codeneel.com";\nconsole.log(email);`;
  }

  return isAr
    ? `### 🛠️ تقرير تحليل الأخطاء الذكي من كود نيل\n\n* **اللغة المكتشفة**: ${detectedLang}\n* **السبب المحتمل**: ${cause}\n* **مكان الخطأ المتوقع**: ${line}\n* **الحل المقترح**: ${solution}\n\n**مثال على كود مصحح**:\n\`\`\`${detectedLang.toLowerCase()}\n${correctedCode}\n\`\`\``
    : `### 🛠️ CodeNeel Smart Error Report\n\n* **Detected Language**: ${detectedLang}\n* **Likely Cause**: ${cause}\n* **Expected Location**: ${line}\n* **Suggested Fix**: ${solution}\n\n**Corrected Code Reference**:\n\`\`\`${detectedLang.toLowerCase()}\n${correctedCode}\n\`\`\``;
};
