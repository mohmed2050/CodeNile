export const coursesData = {
  frontend: {
    id: "frontend",
    title: { en: "Frontend Development Path", ar: "مسار تطوير واجهات المستخدم (Frontend)" },
    description: {
      en: "Master HTML, CSS, JavaScript, React, and Next.js to build stunning, responsive, and high-performance user interfaces.",
      ar: "احترف لغات HTML و CSS و JavaScript و مكتبة React و إطار العمل Next.js لبناء واجهات مستخدم مذهلة وسريعة الاستجابة."
    },
    difficulty: { en: "Beginner to Advanced", ar: "من المبتدئ إلى المتقدم" },
    duration: "12 Weeks",
    xpReward: 1200,
    modules: [
      {
        id: "fe-m1",
        title: { en: "Module 1: HTML & CSS Essentials", ar: "الوحدة 1: أساسيات HTML و CSS" },
        lessons: [
          {
            id: "fe-m1-l1",
            title: { en: "Introduction to HTML5", ar: "مقدمة في HTML5" },
            readTime: "8 min",
            difficulty: { en: "Beginner", ar: "مبتدئ" },
            language: "html",
            content: {
              en: `### What is HTML5?\nHTML (HyperText Markup Language) is the standard markup language for creating web pages. HTML5 is the latest major version, introducing semantic tags that help search engines and browsers understand page structure.\n\n### Core Semantic Elements:\n* \`<header>\` - Navigation and intro content\n* \`<main>\` - The unique core content of the document\n* \`<section>\` - A thematic grouping of content\n* \`<article>\` - Self-contained compositions (like blog posts)\n* \`<footer>\` - Author details, copyright, and links`,
              ar: `### ما هي لغة HTML5؟\nلغة HTML (HyperText Markup Language) هي لغة التوصيف القياسية لإنشاء صفحات الويب. إصدار HTML5 هو الأحدث ويقدم وسومًا دلالية (Semantic Tags) تساعد محركات البحث والمتصفحات في فهم هيكل الصفحة بشكل أفضل.\n\n### العناصر الدلالية الأساسية:\n* \`<header>\` - يحتوي على روابط التنقل والمقدمة\n* \`<main>\` - المحتوى الفريد والأساسي للمستند\n* \`<section>\` - تقسيم المحتوى إلى أقسام موضوعية\n* \`<article>\` - محتوى مستقل بحد ذاته (مثل المقالات)\n* \`<footer>\` - تذييل الصفحة وبيانات حقوق النشر`
            },
            codeExample: `<!DOCTYPE html>
<html>
<head>
  <title>My First HTML5 Page</title>
</head>
<body>
  <header>
    <h1>Welcome to CodeNeel!</h1>
  </header>
  <main>
    <section>
      <h2>Start Learning Programming</h2>
      <p>This is a paragraph inside our main section. Modify it and click run!</p>
    </section>
  </main>
  <footer>
    <p>&copy; 2026 CodeNeel. All rights reserved.</p>
  </footer>
</body>
</html>`,
            notes: {
              en: "HTML is not a programming language; it is a markup language used to structure web content.",
              ar: "لغة HTML ليست لغة برمجة، بل هي لغة توصيف (Markup Language) تُستخدم لهيكلة محتوى صفحات الويب."
            },
            warnings: {
              en: "Always close your HTML tags! Unclosed tags can lead to unpredictable layouts in browsers.",
              ar: "احرص دائمًا على إغلاق وسوم HTML! عدم إغلاقها قد يؤدي إلى تشوه في مظهر الصفحة وتصميمها."
            },
            mistakes: {
              en: "Using non-semantic elements like <div> for everything instead of <header>, <nav>, or <footer> makes your site less SEO-friendly.",
              ar: "استخدام عناصر غير دلالية مثل <div> لكل شيء بدلاً من <header> أو <nav> أو <footer> يقلل من جودة أرشفة موقعك في محركات البحث."
            },
            practices: {
              en: "Always include the 'alt' attribute in image tags for accessibility (screen readers) and search engines.",
              ar: "أضف دائمًا السمة 'alt' في وسوم الصور لمساعدة قارئي الشاشة للمكفوفين ولتحسين محركات البحث."
            },
            summary: {
              en: "HTML5 forms the structural backbone of every modern web page. Using semantic tags ensures clean code, better accessibility, and improved SEO performance.",
              ar: "تُشكل لغة HTML5 العمود الفقري الهيكلي لكل صفحة ويب حديثة. يضمن استخدام الوسوم الدلالية كتابة كود نظيف وسهل الوصول وتأرشفة أفضل."
            },
            quiz: [
              {
                question: { en: "Which HTML5 tag should contain the primary, unique content of a page?", ar: "أي من وسوم HTML5 يجب أن يحتوي على المحتوى الرئيسي والفريد للصفحة؟" },
                options: [
                  { en: "<section>", ar: "<section>" },
                  { en: "<main>", ar: "<main>" },
                  { en: "<div>", ar: "<div>" },
                  { en: "<header>", ar: "<header>" }
                ],
                correctIndex: 1,
                explanation: {
                  en: "The <main> tag is designed to wrap the main unique content, whereas <section> is for general subdivisions.",
                  ar: "تم تصميم وسم <main> ليغلف المحتوى الرئيسي الفريد للصفحة، بينما يُستخدم <section> للتقسيمات العامة."
                }
              },
              {
                question: { en: "Is HTML a programming language?", ar: "هل لغة HTML هي لغة برمجة؟" },
                options: [
                  { en: "Yes, because we write code.", ar: "نعم، لأننا نكتب تعليمات برمجية." },
                  { en: "No, it is a markup language for layout structuring.", ar: "لا، هي لغة توصيف لهيكلة وتصميم الصفحات." }
                ],
                correctIndex: 1,
                explanation: {
                  en: "HTML provides structure to documents but does not compile logic, control loops, or perform mathematical executions like programming languages do.",
                  ar: "توفر لغة HTML الهيكل للمستندات ولكنها لا تحتوي على منطق برمجي أو حلقات تكرار أو عمليات حسابية كحال لغات البرمجة."
                }
              }
            ]
          },
          {
            id: "fe-m1-l2",
            title: { en: "Styling with CSS Variables", ar: "التنسيق باستخدام متغيرات CSS" },
            readTime: "10 min",
            difficulty: { en: "Beginner", ar: "مبتدئ" },
            language: "css",
            content: {
              en: `### What are CSS Variables?\nCSS Custom Properties (commonly called CSS Variables) allow you to store values (like colors, sizes, or fonts) and reuse them throughout your stylesheet.\n\n### Declaring and Using Variables:\nVariables are declared within a selector (often \`:root\` for global scope) prefixed with double dashes (\`--\`). You access them using the \`var()\` function.\n\n\`\`\`css\n:root {\n  --primary-color: #0d6efd;\n  --base-padding: 1rem;\n}\n\nbutton {\n  background-color: var(--primary-color);\n  padding: var(--base-padding);\n}\n\`\`\``,
              ar: `### ما هي متغيرات CSS؟\nتتيح لك الخصائص المخصصة في CSS (المعروفة بمتغيرات CSS) حفظ قيم مثل الألوان، الأحجام، أو الخطوط وإعادة استخدامها في كافة أرجاء ملف التنسيق.\n\n### الإعلان والاستخدام:\nيتم الإعلان عن المتغيرات داخل محدد (غالبًا \`:root\` لجعلها عامة) بوضع شرطتين (\`--\`) قبل اسم المتغير. ويتم استدعاؤها باستخدام الدالة \`var()\`.\n\n\`\`\`css\n:root {\n  --primary-color: #0d6efd;\n  --base-padding: 1rem;\n}\n\nbutton {\n  background-color: var(--primary-color);\n  padding: var(--base-padding);\n}\n\`\`\``
            },
            codeExample: `/* Try changing --bg-color or --text-color and see the changes! */
:root {
  --bg-color: #1a1a2e;
  --accent-color: #e94560;
  --text-color: #ffffff;
}

body {
  background-color: var(--bg-color);
  color: var(--text-color);
  font-family: sans-serif;
  padding: 20px;
  text-align: center;
}

h1 {
  color: var(--accent-color);
  border-bottom: 2px solid var(--accent-color);
  padding-bottom: 10px;
}`,
            notes: {
              en: "CSS variables are dynamic: changing a variable value on-the-fly via JavaScript updates all CSS rules using it instantly.",
              ar: "متغيرات CSS ديناميكية: تعديل قيمة المتغير عبر جافاسكريبت يقوم بتحديث جميع التنسيقات التي تعتمد عليه فورًا."
            },
            warnings: {
              en: "Ensure you provide a fallback value in var() if the variable might be missing, e.g., var(--my-var, #000).",
              ar: "تأكد من كتابة قيمة احتياطية (Fallback Value) في var() في حال لم يكن المتغير متاحًا، مثل var(--my-var, #000)."
            },
            mistakes: {
              en: "Declaring variables inside a specific selector makes them local; they cannot be accessed globally. Use :root for globals.",
              ar: "الإعلان عن المتغيرات داخل محدد خاص يجعلها محلية ولا يمكن الوصول إليها من بقية الصفحة. استخدم :root للمتغيرات العامة."
            },
            practices: {
              en: "Use semantic names like '--bg-primary' instead of color names like '--dark-blue' so changing values in themes makes sense.",
              ar: "استخدم أسماء دلالية مثل '--bg-primary' بدلاً من أسماء الألوان مثل '--dark-blue' حتى يكون تبديل الثيمات متناسقًا."
            },
            summary: {
              en: "CSS variables make styles maintainable, modular, and perfect for creating dynamic themes like light and dark modes.",
              ar: "تجعل متغيرات CSS التنسيقات أسهل في الصيانة وتدعم التركيب البرمجي للموقع، وهي مثالية لبناء أنظمة الثيمات المتعددة كالوضع الليلي والنهاري."
            },
            quiz: [
              {
                question: { en: "How do you define a global CSS variable named 'brand-color'?", ar: "كيف تقوم بتعريف متغير CSS عام باسم 'brand-color'؟" },
                options: [
                  { en: "--brand-color: #ff5500;", ar: "--brand-color: #ff5500;" },
                  { en: "$brand-color: #ff5500;", ar: "$brand-color: #ff5500;" },
                  { en: "brand-color = #ff5500;", ar: "brand-color = #ff5500;" },
                  { en: "var(--brand-color): #ff5500;", ar: "var(--brand-color): #ff5500;" }
                ],
                correctIndex: 0,
                explanation: {
                  en: "CSS variables must start with double dashes (--) and are usually declared inside :root.",
                  ar: "يجب أن تبدأ متغيرات CSS دائمًا بشرطتين (--) وتُعرف عادةً داخل المحدد :root."
                }
              }
            ]
          }
        ]
      }
    ],
    projects: [
      {
        id: "fe-proj1",
        title: { en: "Personal Portfolio Website", ar: "موقع معرض الأعمال الشخصي (Portfolio)" },
        description: {
          en: "Create a fully responsive personal developer portfolio website using HTML5 semantic elements and CSS variables.",
          ar: "أنشئ موقعًا متكاملًا لعرض أعمالك الشخصية متجاوبًا مع الشاشات باستخدام عناصر HTML5 الدلالية ومتغيرات CSS."
        },
        requirements: [
          { en: "Must use HTML5 semantic tags (<header>, <nav>, <main>, <section>, <footer>)", ar: "يجب استخدام وسوم HTML5 الدلالية الأساسية" },
          { en: "Must implement CSS variables for a dark/light color palette switch", ar: "يجب استخدام متغيرات CSS لتسهيل التبديل بين الألوان" },
          { en: "Include sections: About Me, Projects, Skills, Contact Form", ar: "يجب أن يحتوي على أقسام: نبذة عني، أعمالي، مهاراتي، نموذج الاتصال" }
        ]
      }
    ]
  },
  backend: {
    id: "backend",
    title: { en: "Backend Development Path", ar: "مسار تطوير الخوادم وقواعد البيانات (Backend)" },
    description: {
      en: "Learn Node.js, Express, APIs, JWT Authentication, and relational & non-relational database design.",
      ar: "تعلم Node.js و Express وبناء واجهات البرمجة (APIs) والتحقق من الهوية (JWT) وتصميم قواعد البيانات العلائقية وغير العلائقية."
    },
    difficulty: { en: "Intermediate to Advanced", ar: "من المتوسط إلى المتقدم" },
    duration: "10 Weeks",
    xpReward: 1400,
    modules: [
      {
        id: "be-m1",
        title: { en: "Module 1: Server Basics with Node.js", ar: "الوحدة 1: أساسيات الخوادم باستخدام Node.js" },
        lessons: [
          {
            id: "be-m1-l1",
            title: { en: "Introduction to Node.js & NPM", ar: "مقدمة في Node.js ومدير الحزم NPM" },
            readTime: "7 min",
            difficulty: { en: "Intermediate", ar: "متوسط" },
            language: "javascript",
            content: {
              en: `### What is Node.js?\nNode.js is an open-source, cross-platform JavaScript runtime environment built on Chrome's V8 engine. It allows developers to run JavaScript code outside of the web browser, making it possible to build scalable backend servers.\n\n### Key Concepts:\n* **Event-Driven & Non-blocking I/O**: Node.js performs input/output operations asynchronously, making it highly efficient for real-time web apps.\n* **NPM (Node Package Manager)**: The world's largest software registry, hosting millions of reusable packages.`,
              ar: `### ما هو Node.js؟\nهو بيئة تشغيل جافاسكريبت (JavaScript Runtime) مفتوحة المصدر وعابرة للمنصات، مبنية على محرك V8 الخاص بمتصفح كروم. تتيح للمطورين تشغيل أكواد جافاسكريبت خارج المتصفح لبناء خوادم وتطبيقات ويب سريعة وقابلة للتوسع.\n\n### المفاهيم الأساسية:\n* **المعالجة غير المحظورة للمدخلات والمخرجات (Non-blocking I/O)**: يقوم Node.js بتنفيذ العمليات بشكل غير متزامن مما يجعله عالي الكفاءة.\n* **مدير الحزم NPM**: أكبر سجل برمجيات في العالم، ويحتوي على ملايين المكتبات الجاهزة للاستخدام.`
            },
            codeExample: `// Simple Node.js HTTP Server mockup
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    message: "Hello from CodeNeel backend!",
    status: "success",
    timestamp: new Date()
  }));
});

console.log("Server mock setup complete. Ready to run!");
server.listen(3000);`,
            notes: {
              en: "Node.js runs single-threaded, using an event loop to handle concurrent connections efficiently.",
              ar: "يعمل Node.js بنظام مسار أحادي الخيط (Single-Threaded) ويستخدم حلقة الأحداث (Event Loop) لإدارة الاتصالات المتزامنة بكفاءة."
            },
            warnings: {
              en: "Never write blocking code (like heavy computational synchronous loops) in Node.js, as it will freeze the server for all users.",
              ar: "تجنب كتابة أكواد تقوم بحظر العمليات (Blocking Code) مثل العمليات الحسابية الثقيلة المتزامنة، لأن ذلك سيؤدي لتجميد الخادم لكل المستخدمين."
            },
            mistakes: {
              en: "Using synchronous methods (like fs.readFileSync) in web requests degrades server concurrent request performance.",
              ar: "استخدام الدوال المتزامنة (مثل fs.readFileSync) أثناء معالجة طلبات الويب يقلل من قدرة الخادم على استقبال الطلبات المتزامنة."
            },
            practices: {
              en: "Always use environment variables (e.g. process.env) to configure settings like PORT, DB_URI, and JWT keys. Never hardcode them.",
              ar: "استخدم دائمًا متغيرات البيئة (process.env) لتكوين إعدادات الخادم ومفاتيح التشفير والمنافذ، ولا تضعها في الكود مباشرة."
            },
            summary: {
              en: "Node.js brings JavaScript to the backend. Leveraging npm, modular design, and asynchronous code, developers can deploy microservices and fast Web APIs.",
              ar: "يجلب Node.js لغة جافاسكريبت إلى الخادم. بالاستفادة من مدير الحزم ومفهوم البرمجة غير المتزامنة، يمكن للمطورين بناء واجهات برمجية وخوادم في غاية السرعة."
            },
            quiz: [
              {
                question: { en: "Which engine compiles JavaScript in Node.js?", ar: "ما هو المحرك الذي يقوم بترجمة جافاسكريبت في Node.js؟" },
                options: [
                  { en: "SpiderMonkey", ar: "SpiderMonkey" },
                  { en: "Chakra", ar: "Chakra" },
                  { en: "V8 Engine", ar: "محرك V8" },
                  { en: "Rhino", ar: "Rhino" }
                ],
                correctIndex: 2,
                explanation: {
                  en: "Node.js utilizes Google Chrome's open-source high-performance V8 engine to compile JavaScript.",
                  ar: "يعتمد Node.js على محرك V8 المفتوح المصدر وعالي الأداء الخاص بمتصفح جوجل كروم لترجمة وتشغيل جافاسكريبت."
                }
              }
            ]
          }
        ]
      }
    ],
    projects: [
      {
        id: "be-proj1",
        title: { en: "REST API for Blog Engine", ar: "واجهة برمجية (REST API) لمدونة برمجية" },
        description: {
          en: "Create a complete CRUD API for a blog application supporting posts creation, category sorting, and comment logs.",
          ar: "صمم واجهة REST API كاملة لمدونة برمجية تدعم عمليات الإضافة والقراءة والتعديل والحذف وتصنيف المقالات والتعليقات."
        },
        requirements: [
          { en: "Implement Express routing and standard HTTP status responses", ar: "استخدام توجيه مسارات Express والرد بأكواد الحالة القياسية" },
          { en: "Support CRUD on blog articles (Create, Read, Update, Delete)", ar: "دعم العمليات الأربع الأساسية (إضافة، عرض، تعديل، حذف) على المقالات" },
          { en: "Validate user request payload and sanitize user inputs", ar: "فلترة وتنقية البيانات المرسلة من المستخدم والتحقق منها" }
        ]
      }
    ]
  },
  python: {
    id: "python",
    title: { en: "Python Programming Path", ar: "مسار لغة بايثون (Python)" },
    description: {
      en: "Learn clean scripting, Object-Oriented Programming (OOP), file manipulation, SQL databases, and fundamentals of web frameworks.",
      ar: "تعلم كتابة السكربتات البرمجية، والبرمجة كائنية التوجه (OOP)، والتعامل مع الملفات، وقواعد بيانات SQL، وأساسيات أطر عمل الويب."
    },
    difficulty: { en: "Beginner to Intermediate", ar: "من المبتدئ إلى المتوسط" },
    duration: "8 Weeks",
    xpReward: 1000,
    modules: [
      {
        id: "py-m1",
        title: { en: "Module 1: Variables & Functions", ar: "الوحدة 1: المتغيرات والدوال" },
        lessons: [
          {
            id: "py-m1-l1",
            title: { en: "Syntax and Basic Types", ar: "بنية اللغة والأنواع الأساسية" },
            readTime: "6 min",
            difficulty: { en: "Beginner", ar: "مبتدئ" },
            language: "python",
            content: {
              en: `### Introduction to Python\nPython is a high-level, interpreted, general-purpose programming language. It is known for its high readability and simple syntax, making it the most recommended language for beginners.\n\n### Indentation is Key:\nUnlike other languages that use curly braces \`{}\` to define blocks, Python uses whitespace indentation. Consistent indentation is syntax-enforced in Python.\n\n### Data Types:\n* **int** - integers (e.g. 5)\n* **float** - decimals (e.g. 3.14)\n* **str** - text strings (e.g. "CodeNeel")\n* **bool** - True or False values`,
              ar: `### مقدمة في لغة بايثون\nبايثون هي لغة برمجة عالية المستوى، مفسرة (Interpreted) ومتعددة الاستخدامات. وتشتهر بسهولة قراءتها وبساطتها، مما يجعلها اللغة المفضلة للبدء لجميع المبتدئين.\n\n### المسافات البادئة (Indentation):\nعلى عكس اللغات الأخرى التي تستخدم الأقواس \`{}\` لتحديد كتل الأكواد، تعتمد بايثون بالكامل على المسافات البادئة. وتعد المسافات البادئة شرطاً أساسياً لعمل الكود.\n\n### أنواع البيانات الأساسية:\n* **int** - الأعداد الصحيحة (مثل 5)\n* **float** - الأعداد العشرية (مثل 3.14)\n* **str** - النصوص (مثل "CodeNeel")\n* **bool** - القيم المنطقية (True أو False)`
            },
            codeExample: `# Let's compute a dynamic message in Python!
def greet_student(name, current_streak):
    print("Welcome to CodeNeel, " + name + "!")
    
    if current_streak > 5:
        print("Amazing streak of " + str(current_streak) + " days! Keep it up!")
    else:
        print("Let's build your streak today. Finish this lesson!")

greet_student("Ahmad", 7)`,
            notes: {
              en: "Python is dynamically typed: you don't need to declare type when creating variables. Python infers it dynamically.",
              ar: "لغة بايثون ديناميكية النوع (Dynamically Typed): لست بحاجة لتحديد نوع المتغير عند تعريفه، حيث تتعرف بايثون على النوع تلقائيًا."
            },
            warnings: {
              en: "Mixing tabs and spaces for indentation will cause an IndentationError. Set your editor to convert tabs to spaces.",
              ar: "خلط علامات الجدولة (Tabs) والمسافات (Spaces) سيتسبب في حدوث خطأ IndentationError. تأكد من توحيدها."
            },
            mistakes: {
              en: "Trying to concatenate a string and an integer directly (e.g., 'Age: ' + 25) causes a TypeError. Convert numbers using str() first.",
              ar: "محاولة ربط نص برقم مباشرة (مثل 'العمر: ' + 25) ستؤدي لخطأ TypeError. يجب تحويل الأرقام لنص باستخدام str() أولًا."
            },
            practices: {
              en: "Follow PEP 8 styling conventions: use snake_case for variable and function names, and CamelCase for class structures.",
              ar: "اتبع قواعد تنسيق كود بايثون PEP 8: استخدم طريقة snake_case لتسمية المتغيرات والدوال، و CamelCase لتسمية الكائنات والأصناف."
            },
            summary: {
              en: "Python's syntax focuses on clarity and readability. Understanding how types work, defining functions, and respecting indentation builds the foundation of Python programming.",
              ar: "تتميز بايثون ببساطة صياغتها وتركيزها على المقروئية. فهم أنواع البيانات وتحديد الدوال وإتقان المسافات البادئة يبني أساسك البرمجي القوي."
            },
            quiz: [
              {
                question: { en: "How does Python define a code block for loops or functions?", ar: "كيف تحدد بايثون كتلة الكود البرمجية للدوال وحلقات التكرار؟" },
                options: [
                  { en: "Using curly braces {}", ar: "باستخدام الأقواس المجعدة {}" },
                  { en: "Using semicolon lines", ar: "باستخدام الفاصلة المنقوطة" },
                  { en: "Using indentation (whitespace spacing)", ar: "باستخدام المسافات البادئة (Indentation)" },
                  { en: "Using square brackets []", ar: "باستخدام الأقواس المربعة []" }
                ],
                correctIndex: 2,
                explanation: {
                  en: "Python enforces clean layouts by using spaces/tabs indentation instead of curly braces to define blocks.",
                  ar: "تفرض بايثون كتابة كود منظم باستخدام المسافات البادئة لتحديد الكتل البرمجية بدلاً من الأقواس المفتوحة والمغلقة."
                }
              }
            ]
          }
        ]
      }
    ],
    projects: [
      {
        id: "py-proj1",
        title: { en: "Command-Line Expense Tracker", ar: "برنامج إدارة المصاريف عبر سطر الأوامر" },
        description: {
          en: "Create a CLI program that records daily expenses, logs them to a text file, and displays analytics (totals, category shares).",
          ar: "صمم برنامجاً يعمل عبر سطر الأوامر لتسجيل المصاريف اليومية وحفظها في ملف نصي وعرض تحليلاتها وإجمالياتها."
        },
        requirements: [
          { en: "Must use file open/write operations to persist expense data", ar: "يجب استخدام عمليات فتح وكتابة الملفات لحفظ البيانات" },
          { en: "Implement data structures (lists and dictionaries) to parse entries", ar: "استخدام الهياكل البيانية (القوائم والقواميس) لتحليل البيانات" },
          { en: "Structure logic using custom functions with proper error handling", ar: "تنظيم المنطق البرمجي داخل دوال مع معالجة الأخطاء المحتملة" }
        ]
      }
    ]
  },
  cpp: {
    id: "cpp",
    title: { en: "C++ Foundations & OOP", ar: "تأسيس لغة C++ والبرمجة الكائنية" },
    description: {
      en: "Gain system-level clarity. Master variables, memory references, pointers, memory allocation, and object structures.",
      ar: "احصل على فهم دقيق للتعامل مع النظام. احترف المتغيرات، مؤشرات الذاكرة (Pointers)، إدارة الذاكرة، وبناء الكائنات."
    },
    difficulty: { en: "Intermediate to Advanced", ar: "من المتوسط إلى المتقدم" },
    duration: "10 Weeks",
    xpReward: 1300,
    modules: [
      {
        id: "cpp-m1",
        title: { en: "Module 1: Memory & Pointers", ar: "الوحدة 1: الذاكرة والمؤشرات" },
        lessons: [
          {
            id: "cpp-m1-l1",
            title: { en: "Introduction to Pointers", ar: "مقدمة في المؤشرات (Pointers)" },
            readTime: "9 min",
            difficulty: { en: "Advanced", ar: "متقدم" },
            language: "cpp",
            content: {
              en: `### Understanding Memory Addresses\nEvery variable in C++ is stored in a unique memory location inside the computer. A memory location is represented by a hexadecimal number.\n\n### What is a Pointer?\nA pointer is a special variable that stores the memory address of another variable. They are declared using the asterisk symbol \`*\`.\n\n\`\`\`cpp\nint val = 42;\nint* ptr = &val; // ptr stores the address of val\n\`\`\`\n\n### Dereferencing a Pointer:\nUsing the asterisk symbol \`*\` on a pointer variable retrieves the actual value stored at that address.`,
              ar: `### فهم عناوين الذاكرة\nيتم تخزين كل متغير في لغة C++ في عنوان ذاكرة مميز داخل جهاز الحاسوب. يُعبر عن هذا العنوان بنظام الأرقام السداسية عشر (Hexadecimal).\n\n### ما هو المؤشر (Pointer)؟\nالمؤشر هو متغير مخصص يقوم بتخزين عنوان الذاكرة لمتغير آخر. يتم الإعلان عنه باستخدام الرمز النجمي \`*\`.\n\n\`\`\`cpp\nint val = 42;\nint* ptr = &val; // المؤشر ptr يحفظ عنوان الذاكرة الخاص بـ val\n\`\`\`\n\n### إلغاء الإشارة (Dereferencing):\nيؤدي وضع النجمة \`*\` قبل اسم المؤشر عند استخدامه إلى جلب القيمة الفعلية المخزنة في ذلك العنوان.`
            },
            codeExample: `#include <iostream>

int main() {
    int score = 100;
    int* scorePtr = &score;

    std::cout << "Score value: " << score << std::endl;
    std::cout << "Memory Address (&score): " << &score << std::endl;
    std::cout << "Pointer value (scorePtr): " << scorePtr << std::endl;
    std::cout << "Dereferenced Pointer (*scorePtr): " << *scorePtr << std::endl;

    // Modifying value via pointer
    *scorePtr = 150;
    std::cout << "New score value (modified via pointer): " << score << std::endl;
    return 0;
}`,
            notes: {
              en: "The ampersand '&' symbol is the address-of operator; it retrieves the memory address of a variable.",
              ar: "الرمز '&' يُستخدم للحصول على عنوان الذاكرة للمتغير (Address-of Operator)."
            },
            warnings: {
              en: "Never dereference a null or uninitialized pointer. It causes a Segmentation Fault (app crash) or memory corruption.",
              ar: "تجنب تمامًا إلغاء إشارة مؤشر فارغ (NULL Pointer) أو غير معرف، حيث سيتسبب ذلك في تحطم البرنامج فورًا."
            },
            mistakes: {
              en: "Confusing '*' declaration syntax with dereferencing syntax can confuse beginners. Remember: int* ptr is declaration; *ptr = val is dereferencing.",
              ar: "الخلط بين استخدام النجمة للتعريف '*' واستخدامها لجلب القيمة. تذكر: int* ptr هو للتعريف، بينما *ptr = val هو للوصول للقيمة."
            },
            practices: {
              en: "Always initialize pointers to nullptr if they do not point to a valid memory address immediately.",
              ar: "قم دائمًا بتهيئة المؤشرات بـ nullptr إذا لم تكن تشير إلى عنوان ذاكرة صالح مباشرة لتجنب المؤشرات العشوائية."
            },
            summary: {
              en: "Pointers are powerful tools in C++ for efficient memory management, dynamic memory allocation, and building data structures like trees and graphs.",
              ar: "تعد المؤشرات أداة قوية للغاية في C++ لإدارة الذاكرة بكفاءة، وتوزيع الذاكرة الديناميكية، وبناء هياكل البيانات مثل الأشجار والمصفوفات المتشعبة."
            },
            quiz: [
              {
                question: { en: "Which operator is used to retrieve the memory address of a variable?", ar: "ما هو الرمز المستخدم للحصول على عنوان الذاكرة لمتغير ما؟" },
                options: [
                  { en: "* operator", ar: "رمز *" },
                  { en: "& operator", ar: "رمز &" },
                  { en: "-> operator", ar: "رمز ->" },
                  { en: "# operator", ar: "رمز #" }
                ],
                correctIndex: 1,
                explanation: {
                  en: "The ampersand (&) operator returns the address in memory where the variable is stored.",
                  ar: "عامل الإسناد (&) يقوم بإرجاع عنوان الذاكرة الفعلي للمتغير المحدد."
                }
              }
            ]
          }
        ]
      }
    ],
    projects: [
      {
        id: "cpp-proj1",
        title: { en: "Dynamic Library Manager", ar: "مدير المكتبة الديناميكي" },
        description: {
          en: "Create a library manager application using dynamic memory allocation, arrays of pointers, and basic sorting.",
          ar: "صمم برنامجاً لإدارة الكتب في مكتبة مع تخصيص الذاكرة الديناميكي ومصفوفات المؤشرات وترتيب الكتب."
        },
        requirements: [
          { en: "Use dynamic memory allocation with new/delete expressions", ar: "استخدام توزيع الذاكرة الديناميكي عبر تعبيرات new و delete" },
          { en: "Manage object arrays via pointers, cleaning memory on exit", ar: "إدارة مصفوفات الكائنات بالمؤشرات مع تنظيف الذاكرة تمامًا عند الإغلاق" },
          { en: "Use structs or classes to represent books and records", ar: "استخدام الهياكل (Structs) أو الأصناف (Classes) لتمثيل الكتب والبيانات" }
        ]
      }
    ]
  }
};
