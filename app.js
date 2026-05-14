const STORE_KEY = "ahmed-command-center-v1";

const gradePoints = {
  "A": 4,
  "A-": 3.7,
  "B+": 3.3,
  "B": 3,
  "B-": 2.7,
  "C+": 2.3,
  "C": 2,
  "D": 1,
  "F": 0
};

const routeTitles = {
  dashboard: "لوحة التحكم",
  plan: "خطة الفاينلز",
  subjects: "المواد الحالية",
  cgpa: "حاسبة CGPA",
  code: "تحديات البرمجة",
  cyber: "مسار Cyber Security",
  focus: "To-do وتركيز",
  projects: "المشاريع",
  cv: "CV والإنجازات"
};

const resources = [
  { area: "Cyber", name: "TryHackMe Cyber Security 101", url: "https://tryhackme.com/path/outline/introtocyber", note: "المسار الأنسب كبداية بعد تحديثات TryHackMe الأخيرة" },
  { area: "Cyber", name: "TryHackMe Jr Penetration Tester", url: "https://tryhackme.com/r/path/outline/jrpenetrationtester", note: "بعد الأساسيات، لمسار Red Team عملي" },
  { area: "Cyber", name: "PortSwigger Web Security Academy", url: "https://portswigger.net/web-security", note: "SQLi وXSS وWeb Security Labs" },
  { area: "Cyber", name: "OWASP Top 10", url: "https://owasp.org/www-project-top-ten/", note: "مرجع الثغرات الأشهر لتطبيقات الويب" },
  { area: "Cyber", name: "OverTheWire Bandit", url: "https://overthewire.org/wargames/bandit/", note: "Linux وSSH وshell practice" },
  { area: "C++", name: "LearnCpp", url: "https://www.learncpp.com/", note: "مرجع مرتب وحديث للـ C++" },
  { area: "C++", name: "The Cherno", url: "https://www.youtube.com/@TheCherno", note: "شرح C++ ممتاز بصريًا" },
  { area: "JavaScript", name: "Elzero JavaScript", url: "https://elzero.org/category/courses/javascript/", note: "المسار العربي الأساسي" },
  { area: "JavaScript", name: "MDN JavaScript Guide", url: "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide", note: "مرجع رسمي للغة والـ Web APIs" },
  { area: "JavaScript", name: "The Odin Project", url: "https://www.theodinproject.com/", note: "مشاريع ومسار ويب كامل" },
  { area: "YouTube", name: "NetworkChuck", url: "https://www.youtube.com/@NetworkChuck", note: "Networking وLinux وحماس البداية" },
  { area: "YouTube", name: "John Hammond", url: "https://www.youtube.com/@_JohnHammond", note: "CTF وتحليل عملي" },
  { area: "YouTube", name: "TCM Security", url: "https://www.youtube.com/@TCMSecurityAcademy", note: "Pentesting عملي ومنهجي" }
];

const challengeBank = {
  cpp: [
    { id: "cpp-1", title: "Frequency Counter", prompt: "اقرأ n أرقام واطبع أكثر رقم متكرر وعدد مرات ظهوره.", code: "Input: 8\\n4 2 4 7 2 4 9 2\\nOutput: 2 3" },
    { id: "cpp-2", title: "Prime Window", prompt: "اطبع كل الأعداد الأولية بين L و R باستخدام دالة isPrime.", code: "Input: 10 25\\nOutput: 11 13 17 19 23" },
    { id: "cpp-3", title: "Vector Cleanup", prompt: "احذف كل الأرقام الزوجية من vector ثم اطبع الباقي بترتيبه الأصلي.", code: "Input: 1 2 3 4 5\\nOutput: 1 3 5" },
    { id: "cpp-4", title: "Mini Bank", prompt: "اعمل struct لحساب بنكي فيه name وbalance ودوال deposit وwithdraw.", code: "Account ahmed{\\\"Ahmed\\\", 1000};\\nahmed.withdraw(250);" },
    { id: "cpp-5", title: "STL Sort", prompt: "رتب قائمة طلاب حسب الدرجة تنازليًا، ولو تعادلوا حسب الاسم تصاعديًا.", code: "vector<pair<string,int>> students;" }
  ],
  java: [
    { id: "java-1", title: "Linked List Add At", prompt: "اكتب method تضيف node في index معين في Singly Linked List.", code: "void addAt(int index, int data) { ... }" },
    { id: "java-2", title: "Stack Average", prompt: "اكتب method تحسب متوسط عناصر Stack من غير ما تبوظ ترتيبها النهائي.", code: "double average(Stack<Integer> st)" },
    { id: "java-3", title: "Queue Palindrome", prompt: "اكتب method تتحقق هل Queue palindrome باستخدام Stack مساعد.", code: "boolean isPalindrome(Queue<Integer> q)" },
    { id: "java-4", title: "BST Height", prompt: "اكتب recursive method لحساب height في Binary Search Tree.", code: "int height(Node root)" },
    { id: "java-5", title: "JDBC Read", prompt: "اكتب كود JDBC يقرأ users من جدول ويطبع name وemail.", code: "Connection con = DriverManager.getConnection(...);" }
  ],
  html: [
    { id: "html-1", title: "Semantic Profile", prompt: "ابن صفحة profile باستخدام header وmain وsection وfooter بدون div زائد.", code: "<main>\\n  <section>...</section>\\n</main>" },
    { id: "html-2", title: "Accessible Form", prompt: "اعمل form لتسجيل مشروع: label لكل input، وfieldset للتقنيات.", code: "<label for=\\\"title\\\">Project</label>" },
    { id: "html-3", title: "Study Table", prompt: "اعمل جدول امتحانات كامل بـ caption وthead وtbody.", code: "<table>\\n  <caption>Finals</caption>\\n</table>" }
  ],
  css: [
    { id: "css-1", title: "Responsive Cards", prompt: "اعمل grid يعرض 3 أعمدة على الديسكتوب وعمود واحد على الموبايل.", code: ".grid { display:grid; grid-template-columns:repeat(3,1fr); }" },
    { id: "css-2", title: "Button States", prompt: "صمم زر له hover وfocus-visible وdisabled بشكل واضح.", code: "button:focus-visible { outline: 3px solid #0f9f7a; }" },
    { id: "css-3", title: "Progress Bar", prompt: "اعمل progress bar بدون JavaScript بعرض متغير من CSS custom property.", code: ".bar span { width: var(--value); }" }
  ],
  js: [
    { id: "js-1", title: "Local Storage Todo", prompt: "اعمل todo صغيرة تحفظ المهام في localStorage.", code: "localStorage.setItem('tasks', JSON.stringify(tasks));" },
    { id: "js-2", title: "Daily Picker", prompt: "اختار عنصر يومي من array بناء على تاريخ اليوم.", code: "const index = Math.floor(Date.now()/86400000) % list.length;" },
    { id: "js-3", title: "Fetch Practice", prompt: "استخدم fetch تجيب posts وتعرض أول 5 عناوين.", code: "const res = await fetch(url);\\nconst data = await res.json();" },
    { id: "js-4", title: "DOM Filter", prompt: "اعمل input يفلتر كروت المشاريع حسب اللغة.", code: "cards.forEach(card => card.hidden = !card.textContent.includes(q));" },
    { id: "js-5", title: "CGPA Function", prompt: "اكتب function تستقبل المواد والساعات وتطلع GPA.", code: "function gpa(courses) { return points / hours; }" }
  ]
};

function uid(prefix = "id") {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 7)}`;
}

function makeTasks(items, source) {
  return items.map((text, index) => ({
    id: `${source}-${index + 1}`,
    text,
    done: false,
    source
  }));
}

function createDefaultState() {
  return {
    days: [
      {
        id: "2026-05-14",
        date: "14 مايو",
        title: "Advanced Programming بداية قوية",
        type: "gold",
        tasks: makeTasks([
          "Database chapter: JDBC أساسيات لمدة ساعتين",
          "مراجعة OOP وCollections بسرعة",
          "JavaFX مراجعة خفيفة مساءً",
          "C++ فيديو واحد فقط بعد إنجاز الأساسي"
        ], "day-14")
      },
      {
        id: "2026-05-15",
        date: "15 مايو",
        title: "Advanced Programming تثبيت",
        type: "gold",
        tasks: makeTasks([
          "Database chapter تطبيق عملي كامل",
          "Mock exam سريع على كل الأبواب",
          "دوائر منطقية/كهربية: محاضرة جديدة 1",
          "C++ فيديو واحد"
        ], "day-15")
      },
      {
        id: "2026-05-16",
        date: "16 مايو",
        title: "دوائر منطقية/كهربية",
        type: "gold",
        tasks: makeTasks([
          "محاضرة جديدة 2",
          "محاضرة جديدة 3",
          "مراجعة القديم 1 و2",
          "Advanced Programming تأكيد سريع"
        ], "day-16")
      },
      {
        id: "2026-05-17",
        date: "17 مايو",
        title: "دوائر ومراجعة قديم",
        type: "gold",
        tasks: makeTasks([
          "مراجعة القديم 3 و4 و5",
          "حل أسئلة قديمة شاملة",
          "System Programming: تصفح المحاضرات الجديدة"
        ], "day-17")
      },
      {
        id: "2026-05-18",
        date: "18 مايو",
        title: "System Programming",
        type: "gold",
        tasks: makeTasks([
          "محاضرات جديدة 6 و7 و8",
          "أسئلة قديمة بصمجة",
          "دوائر: مراجعة وأسئلة إضافية",
          "C++ فيديو واحد"
        ], "day-18")
      },
      {
        id: "2026-05-19",
        date: "19 مايو",
        title: "System Programming تكملة",
        type: "gold",
        tasks: makeTasks([
          "محاضرات جديدة 9 و10",
          "حل شامل لأسئلة الدكتور",
          "Multimedia محاضرات 1 و2 كملخص نقطي",
          "English لمدة 30 دقيقة"
        ], "day-19")
      },
      {
        id: "2026-05-20",
        date: "20 مايو",
        title: "Multimedia",
        type: "gold",
        tasks: makeTasks([
          "Multimedia محاضرات 3 و4 كملخص نقطي",
          "Multimedia محاضرات جديدة 5 و6",
          "Multimedia محاضرات 7 و8 مساءً",
          "System Programming بصمجة يومية"
        ], "day-20")
      },
      {
        id: "2026-05-21",
        date: "21 مايو",
        title: "Multimedia + Data Structures",
        type: "gold",
        tasks: makeTasks([
          "Multimedia مراجعة شاملة وتجميع مصطلحات في ورقة",
          "Data Structures: LinkedList وStack كتابة يدويًا",
          "Advanced Programming مراجعة تأكيد",
          "System Programming بصمجة يومية"
        ], "day-21")
      },
      {
        id: "2026-05-22",
        date: "22 مايو",
        title: "Advanced Programming نهائي",
        type: "gold",
        tasks: makeTasks([
          "مراجعة كاملة لكل الأبواب",
          "Mock exam كامل 3 ساعات",
          "تصحيح الأخطاء فورًا",
          "Data Structures: Queue وTree وSorting"
        ], "day-22")
      },
      {
        id: "2026-05-23",
        date: "23 مايو",
        title: "تأكيد أخير + Life Skills",
        type: "gold",
        tasks: makeTasks([
          "Advanced Programming نقاط الضعف فقط",
          "دوائر منطقية/كهربية تأكيد سريع",
          "Life Skills ساعة واحدة مساءً",
          "نوم مبكر"
        ], "day-23")
      },
      {
        id: "2026-05-24",
        date: "24 مايو",
        title: "بعد Life Skills",
        type: "between",
        tasks: makeTasks([
          "راحة بعد الامتحان",
          "Advanced Programming نقاط الضعف فقط",
          "ترتيب ملخصات العيد في ملف واحد"
        ], "day-24")
      },
      {
        id: "2026-05-25",
        date: "25 مايو",
        title: "آخر يوم قبل العيد",
        type: "critical",
        tasks: makeTasks([
          "Advanced Programming مراجعة جادة لكل المهم",
          "System Programming session قصيرة",
          "تجهيز ورقة آخر ليلة Advanced"
        ], "day-25")
      },
      {
        id: "2026-05-26-29",
        date: "26-29 مايو",
        title: "عيد الأضحى",
        type: "eid",
        tasks: makeTasks([
          "راحة وعيلة",
          "اختياري: 30 دقيقة Advanced Programming في يوم واحد فقط",
          "اختياري: 20 دقيقة English"
        ], "day-eid")
      },
      {
        id: "2026-05-30",
        date: "30 مايو",
        title: "آخر مراجعة Advanced Programming",
        type: "critical",
        tasks: makeTasks([
          "مراجعة نهائية 4 إلى 5 ساعات",
          "الأسئلة المتوقعة ونقاط الضعف",
          "نوم مبكر"
        ], "day-30")
      },
      {
        id: "2026-06-01",
        date: "1-2 يونيو",
        title: "دوائر منطقية/كهربية نهائي",
        type: "between",
        tasks: makeTasks([
          "حل نماذج وأسئلة",
          "مراجعة القوانين والتعريفات",
          "Multimedia تأكيد خفيف"
        ], "day-jun-1")
      },
      {
        id: "2026-06-03",
        date: "3-5 يونيو",
        title: "System + Multimedia",
        type: "between",
        tasks: makeTasks([
          "System Programming بصمجة يومية قوية",
          "Multimedia مراجعة ثابتة",
          "TOC تجهيز سريع"
        ], "day-jun-3")
      },
      {
        id: "2026-06-06",
        date: "6-8 يونيو",
        title: "TOC مراجعة",
        type: "between",
        tasks: makeTasks([
          "TOC مراجعة كاملة",
          "حل sheets المهمة",
          "System Programming تكملة بصمجة"
        ], "day-jun-6")
      },
      {
        id: "2026-06-09",
        date: "9-10 يونيو",
        title: "Multimedia آخر مراجعة",
        type: "between",
        tasks: makeTasks([
          "Multimedia مراجعة نهائية",
          "تجميع المصطلحات والتعريفات",
          "System Programming session مهمة"
        ], "day-jun-9")
      },
      {
        id: "2026-06-11",
        date: "11-12 يونيو",
        title: "Data Structures تدريب مقالي",
        type: "between",
        tasks: makeTasks([
          "كتابة أكواد Java يدويًا على ورق",
          "محاكاة امتحان مقالي",
          "System Programming آخر session قبل الضغط"
        ], "day-jun-11")
      },
      {
        id: "2026-06-13",
        date: "13-15 يونيو",
        title: "System Programming نهائي",
        type: "critical",
        tasks: makeTasks([
          "13 يونيو: مراجعة الأهم والأصعب",
          "14 يونيو: بصمجة أسئلة 6 ساعات + mock exam",
          "15 يونيو: أهم النقاط فقط وراحة ذهنية"
        ], "day-jun-13")
      }
    ],
    subjects: [
      {
        id: "advanced",
        name: "برمجة متقدمة",
        code: "040103206",
        tone: "indigo",
        current: "50/50",
        target: "A",
        exam: "31 مايو 2026 · 11:30 إلى 1:30",
        priority: "أولوية قصوى قبل العيد",
        lectures: ["OOP", "Collections", "JavaFX", "Database", "JDBC"],
        tasks: makeTasks([
          "إنهاء Database وJDBC",
          "Mock exam شامل",
          "ورقة أخطاء شخصية",
          "مراجعة نهائية يوم 30 مايو"
        ], "sub-advanced")
      },
      {
        id: "logic",
        name: "دوائر منطقية رقمية",
        code: "040103250",
        tone: "amber",
        current: "تقريبًا 5 محاضرات قديم محتاجة مراجعة",
        target: "B أو أعلى",
        exam: "3 يونيو 2026 · 9 إلى 11",
        priority: "3 محاضرات جديدة + القديم",
        lectures: ["Circuits Lec 1", "Circuits Lec 2", "Circuits Lec 3", "Circuits Lec 4", "Circuits Lec 5", "Circuits Lec 6", "Circuits Lec 7"],
        tasks: makeTasks([
          "فتح 3 محاضرات جديدة",
          "مراجعة القديم من الصفر",
          "حل نماذج بعد امتحان Advanced",
          "ورقة قوانين وتعريفات"
        ], "sub-logic")
      },
      {
        id: "toc",
        name: "نظرية الحسابات",
        code: "040103204",
        tone: "teal",
        current: "39/40",
        target: "A",
        exam: "9 يونيو 2026 · 9 إلى 11",
        priority: "مراجعة وحل sheets",
        lectures: ["TOC Lec 0", "TOC Lec 1", "TOC Lec 2", "TOC Lec 3", "TOC Lec 4", "TOC Lec 5", "TOC Lec 6", "TOC Lec 6 Part 2"],
        tasks: makeTasks([
          "مراجعة كل النظريات والأمثلة",
          "حل Sheet 0 إلى Sheet 6",
          "تلخيص خطوات الحل في صفحة واحدة"
        ], "sub-toc")
      },
      {
        id: "multimedia",
        name: "وسائط متعددة",
        code: "040103308",
        tone: "coral",
        current: "35/40 + task غير مؤكد",
        target: "B أو أعلى",
        exam: "11 يونيو 2026 · 11:30 إلى 1:30",
        priority: "نظري كثير، يحتاج تلخيص نقطي",
        lectures: ["Multimedia Lec 1", "Multimedia Lec 2", "Multimedia Lec 3", "Multimedia Lec 4", "Multimedia Lec 5", "Multimedia Lec 6", "Multimedia Lec 7", "Multimedia Lec 8"],
        tasks: makeTasks([
          "تلخيص المحاضرات 1 إلى 4",
          "تلخيص المحاضرات 5 إلى 8",
          "تجميع مصطلحات وتعريفات",
          "مراجعة نهائية يوم 9 و10 يونيو"
        ], "sub-multimedia")
      },
      {
        id: "ds",
        name: "تراكيب بيانات ومعالجة ملفات",
        code: "040103202",
        tone: "teal",
        current: "50/50",
        target: "A",
        exam: "13 يونيو 2026 · 9 إلى 11",
        priority: "كتابة أكواد Java يدويًا",
        lectures: ["Data Structure Lec 1", "Lec 2", "Lec 3", "Lec 4", "Lec 5", "Lec 6", "Lec 7"],
        tasks: makeTasks([
          "Lab 1: Singly Linked List methods",
          "Lab 2: Doubly Linked List methods",
          "Lab 3: Stack + infix/postfix",
          "Lab 4: Queue methods",
          "Lab 5: Binary Search Tree methods",
          "محاكاة امتحان مقالي على ورق"
        ], "sub-ds")
      },
      {
        id: "system",
        name: "برمجة نظم",
        code: "040103306",
        tone: "teal",
        current: "43/50",
        target: "A",
        exam: "16 يونيو 2026 · 11:30 إلى 1:30",
        priority: "بصمجة أسئلة الدكتور",
        lectures: ["System Programming Lec 1", "Lec 2", "Lec 3", "Lec 4", "Lec 5", "Lec 6", "Lec 7", "Lec 8", "Lec 9", "Lec 10"],
        tasks: makeTasks([
          "محاضرات جديدة 6 إلى 10",
          "Review Questions من Lec 1 إلى Lec 10",
          "حفظ أنماط الأسئلة المتكررة",
          "Mock exam يوم 14 يونيو"
        ], "sub-system")
      },
      {
        id: "life",
        name: "مهارات حياتية",
        code: "049900020",
        tone: "coral",
        current: "40/40",
        target: "A",
        exam: "24 مايو 2026 · 11:30 إلى 1:30",
        priority: "مراجعة خفيفة قبلها بيوم",
        lectures: ["ملخص سريع", "أسئلة متوقعة"],
        tasks: makeTasks([
          "ساعة مراجعة يوم 23 مايو",
          "قراءة العناوين والتعريفات",
          "نوم كويس قبل الامتحان"
        ], "sub-life")
      }
    ],
    cgpa: {
      current: 3.35,
      completedHours: 72,
      targetA: 3.45,
      targetB: 3.5,
      courses: [
        { id: "cg-life", name: "مهارات حياتية", hours: 2, grade: "A" },
        { id: "cg-advanced", name: "برمجة متقدمة", hours: 3, grade: "A" },
        { id: "cg-logic", name: "دوائر منطقية رقمية", hours: 3, grade: "B+" },
        { id: "cg-toc", name: "نظرية الحسابات", hours: 3, grade: "A" },
        { id: "cg-mm", name: "وسائط متعددة", hours: 3, grade: "B+" },
        { id: "cg-ds", name: "تراكيب بيانات", hours: 3, grade: "A" },
        { id: "cg-system", name: "برمجة نظم", hours: 3, grade: "A" }
      ]
    },
    tracks: [
      {
        id: "cpp-track",
        title: "C++",
        period: "بعد الفاينلز: شهر أول",
        tasks: makeTasks([
          "Syntax وLoops وFunctions",
          "Pointers وReferences بدون استعجال",
          "OOP وClasses",
          "STL: vector, map, set, stack, queue",
          "مشروع Console صغير"
        ], "track-cpp")
      },
      {
        id: "js-track",
        title: "JavaScript",
        period: "بعد C++: شهر ثاني",
        tasks: makeTasks([
          "Elzero JavaScript Fundamentals",
          "DOM وEvents",
          "Async وFetch وAPIs",
          "LocalStorage ومشروع To-do",
          "مشروع كامل على GitHub Pages"
        ], "track-js")
      },
      {
        id: "english-track",
        title: "English",
        period: "يوميًا 30 دقيقة",
        tasks: makeTasks([
          "10 كلمات Anki",
          "فيديو تقني 10 دقائق بدون ترجمة",
          "تلخيص 5 جمل بالإنجليزي",
          "قراءة docs قصيرة"
        ], "track-english")
      }
    ],
    cyber: [
      {
        id: "cyber-foundation",
        title: "Foundation",
        period: "بعد أول أسبوع راحة",
        tasks: makeTasks([
          "Linux revision: files, permissions, grep, find",
          "Networking: OSI, TCP/IP, DNS, HTTP",
          "TryHackMe Cyber Security 101",
          "OverTheWire Bandit levels 0-10",
          "Bash scripting basics"
        ], "cyber-foundation")
      },
      {
        id: "cyber-web",
        title: "Web Security",
        period: "الشهر الثاني",
        tasks: makeTasks([
          "HTTP requests وcookies وsessions",
          "PortSwigger SQL Injection labs beginner",
          "PortSwigger XSS labs beginner",
          "OWASP Top 10 قراءة مختصرة",
          "Write-up لكل lab مهم"
        ], "cyber-web")
      },
      {
        id: "cyber-jr",
        title: "Junior Pentester",
        period: "بعد الأساسيات",
        tasks: makeTasks([
          "Reconnaissance basics",
          "Nmap practice",
          "Kali Linux tools بدون حفظ أعمى",
          "TryHackMe Jr Penetration Tester",
          "مشروع portfolio: 3 write-ups"
        ], "cyber-jr")
      }
    ],
    todos: [
      { id: "todo-1", text: "رتب فولدرات المحاضرات حسب المادة", area: "تنظيم", done: false },
      { id: "todo-2", text: "اعمل ورقة أخطاء لكل مادة", area: "مذاكرة", done: false }
    ],
    projects: [
      { id: "proj-site", title: "Ahmed Command Center", stack: "HTML/CSS/JS", link: "", status: "in-progress", notes: "الموقع الشخصي ده نفسه أول مشروع portfolio" },
      { id: "proj-cpp", title: "C++ Mini Bank", stack: "C++", link: "", status: "planned", notes: "Classes + file handling" },
      { id: "proj-cyber", title: "Cyber Write-ups", stack: "Markdown/GitHub", link: "", status: "planned", notes: "3 labs من TryHackMe أو PortSwigger" }
    ],
    solvedChallenges: {},
    challengeShift: {},
    focusSessions: 0,
    gameBudgetDone: false
  };
}

let state = loadState();
let route = window.location.hash.replace("#", "") || "dashboard";
let timerSeconds = 50 * 60;
let timerInterval = null;

function loadState() {
  try {
    const stored = localStorage.getItem(STORE_KEY);
    if (!stored) return createDefaultState();
    const parsed = JSON.parse(stored);
    return { ...createDefaultState(), ...parsed };
  } catch {
    return createDefaultState();
  }
}

function saveState() {
  localStorage.setItem(STORE_KEY, JSON.stringify(state));
}

function escapeHtml(value) {
  return String(value ?? "")
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function todayKey() {
  return new Date().toISOString().slice(0, 10);
}

function formatExamDate(dateString) {
  return new Intl.DateTimeFormat("ar-EG", {
    weekday: "long",
    day: "numeric",
    month: "long"
  }).format(new Date(dateString));
}

function daysLeft(dateString) {
  const now = new Date();
  const exam = new Date(dateString);
  const diff = exam.getTime() - now.getTime();
  return Math.ceil(diff / 86400000);
}

function getExams() {
  return [
    { id: "life", subject: "مهارات حياتية", date: "2026-05-24T11:30:00+03:00", time: "11:30 - 1:30", target: "A" },
    { id: "advanced", subject: "برمجة متقدمة", date: "2026-05-31T11:30:00+03:00", time: "11:30 - 1:30", target: "A" },
    { id: "logic", subject: "دوائر منطقية رقمية", date: "2026-06-03T09:00:00+03:00", time: "9:00 - 11:00", target: "B+" },
    { id: "toc", subject: "نظرية الحسابات", date: "2026-06-09T09:00:00+03:00", time: "9:00 - 11:00", target: "A" },
    { id: "multimedia", subject: "وسائط متعددة", date: "2026-06-11T11:30:00+03:00", time: "11:30 - 1:30", target: "B+" },
    { id: "ds", subject: "تراكيب بيانات", date: "2026-06-13T09:00:00+03:00", time: "9:00 - 11:00", target: "A" },
    { id: "system", subject: "برمجة نظم", date: "2026-06-16T11:30:00+03:00", time: "11:30 - 1:30", target: "A" }
  ];
}

function nextExam() {
  const now = new Date();
  return getExams().find(exam => new Date(exam.date) >= now) || getExams().at(-1);
}

function completion(tasks) {
  if (!tasks.length) return 0;
  return Math.round((tasks.filter(task => task.done).length / tasks.length) * 100);
}

function allTaskArrays() {
  return [
    ...state.days.map(day => ({ label: day.title, type: "خطة", tasks: day.tasks })),
    ...state.subjects.map(subject => ({ label: subject.name, type: "مادة", tasks: subject.tasks })),
    ...state.tracks.map(track => ({ label: track.title, type: "لغة", tasks: track.tasks })),
    ...state.cyber.map(phase => ({ label: phase.title, type: "Cyber", tasks: phase.tasks })),
    { label: "To-do", type: "عام", tasks: state.todos }
  ];
}

function collectCompleted() {
  const completed = [];
  allTaskArrays().forEach(group => {
    group.tasks.filter(task => task.done).forEach(task => {
      completed.push({
        id: task.id,
        title: task.text,
        source: group.label,
        type: group.type
      });
    });
  });

  Object.entries(state.solvedChallenges).forEach(([key, item]) => {
    completed.push({
      id: key,
      title: item.title,
      source: item.lang,
      type: "Coding Challenge"
    });
  });

  state.projects
    .filter(project => project.status === "done")
    .forEach(project => {
      completed.push({
        id: project.id,
        title: project.title,
        source: project.stack,
        type: "Project"
      });
    });

  return completed;
}

function calculateCgpa() {
  const courses = state.cgpa.courses;
  const termHours = courses.reduce((sum, course) => sum + Number(course.hours || 0), 0);
  const termPoints = courses.reduce((sum, course) => sum + Number(course.hours || 0) * (gradePoints[course.grade] ?? 0), 0);
  const termGpa = termHours ? termPoints / termHours : 0;
  const previousPoints = Number(state.cgpa.current || 0) * Number(state.cgpa.completedHours || 0);
  const totalHours = Number(state.cgpa.completedHours || 0) + termHours;
  const cumulative = totalHours ? (previousPoints + termPoints) / totalHours : 0;
  return { termHours, termPoints, termGpa, cumulative, totalHours };
}

function taskMarkup(task, scope, parentId = "") {
  return `
    <label class="task-row ${task.done ? "done" : ""}">
      <input type="checkbox" data-action="toggle-task" data-scope="${scope}" data-parent="${escapeHtml(parentId)}" data-id="${escapeHtml(task.id)}" ${task.done ? "checked" : ""}>
      <span class="task-text">${escapeHtml(task.text)}</span>
      <button class="delete-btn" type="button" data-action="delete-task" data-scope="${scope}" data-parent="${escapeHtml(parentId)}" data-id="${escapeHtml(task.id)}" title="حذف">×</button>
    </label>
  `;
}

function renderTaskList(tasks, scope, parentId) {
  return `<div class="task-list">${tasks.map(task => taskMarkup(task, scope, parentId)).join("")}</div>`;
}

function addTaskForm(formName, parentId, placeholder = "أضف مهمة جديدة") {
  return `
    <form class="form-line" data-form="${formName}" data-parent="${escapeHtml(parentId)}">
      <input name="text" placeholder="${escapeHtml(placeholder)}" required>
      <button class="secondary-btn" type="submit">إضافة</button>
    </form>
  `;
}

function tonePill(type) {
  if (type === "critical") return "coral";
  if (type === "eid") return "amber";
  if (type === "gold") return "indigo";
  return "teal";
}

function dailyChallenge(langId) {
  const list = challengeBank[langId];
  const dayIndex = Math.floor(new Date().setHours(0, 0, 0, 0) / 86400000);
  const shift = state.challengeShift[langId] || 0;
  return list[(dayIndex + shift) % list.length];
}

function challengeSolvedKey(langId, challengeId) {
  return `${todayKey()}-${langId}-${challengeId}`;
}

function renderDashboard() {
  const exam = nextExam();
  const left = daysLeft(exam.date);
  const cgpa = calculateCgpa();
  const completed = collectCompleted();
  const allTasks = allTaskArrays().flatMap(group => group.tasks);
  const planToday = state.days.find(day => day.id === todayKey()) || state.days.find(day => day.tasks.some(task => !task.done)) || state.days[0];
  const percent = completion(allTasks);

  return `
    <section class="panel band">
      <div class="section-head">
        <div>
          <h2>المهمة الآن: ${escapeHtml(planToday.title)}</h2>
          <p class="muted">الهدف الواقعي: تقفل المواد الثقيلة قبل العيد، وتخلي ما بين الامتحانات للمراجعة والتثبيت.</p>
        </div>
        <span class="pill coral">العيد 26-29 مايو</span>
      </div>
      <div class="grid cols-4">
        <div class="mini-card stat"><strong>${left > 0 ? left : 0}</strong><span>يوم على ${escapeHtml(exam.subject)}</span></div>
        <div class="mini-card stat"><strong>${cgpa.cumulative.toFixed(2)}</strong><span>CGPA متوقع حسب السيناريو الحالي</span></div>
        <div class="mini-card stat"><strong>${percent}%</strong><span>إنجاز عام محفوظ</span></div>
        <div class="mini-card stat"><strong>${completed.length}</strong><span>عنصر دخل CV تلقائيًا</span></div>
      </div>
    </section>

    <section class="grid cols-2" style="margin-top:14px">
      <div class="panel">
        <div class="section-head">
          <div>
            <h2>امتحانك القادم</h2>
            <p class="muted">${formatExamDate(exam.date)} · ${escapeHtml(exam.time)}</p>
          </div>
          <span class="pill indigo">Target ${escapeHtml(exam.target)}</span>
        </div>
        <h3>${escapeHtml(exam.subject)}</h3>
        <div class="progress" aria-label="progress"><span style="width:${Math.min(100, Math.max(4, 100 - left * 5))}%"></span></div>
      </div>

      <div class="panel">
        <div class="section-head">
          <div>
            <h2>بلوك النهارده</h2>
            <p class="muted">${escapeHtml(planToday.date)} · ${escapeHtml(planToday.title)}</p>
          </div>
          <button class="secondary-btn" type="button" data-route="plan">فتح الخطة</button>
        </div>
        ${renderTaskList(planToday.tasks.slice(0, 4), "day", planToday.id)}
      </div>
    </section>

    <section class="grid cols-2" style="margin-top:14px">
      <div class="panel">
        <div class="section-head">
          <div>
            <h2>تحديات اليوم</h2>
            <p class="muted">واحد صغير لكل لغة، عشان التعلم يفضل ظاهر ومش محتاج مزاج.</p>
          </div>
          <button class="secondary-btn" type="button" data-route="code">كل التحديات</button>
        </div>
        <div class="grid">
          ${["cpp", "java", "js"].map(renderMiniChallenge).join("")}
        </div>
      </div>

      <div class="panel">
        <div class="section-head">
          <div>
            <h2>قانون اللعب والمشاهدة</h2>
            <p class="muted">Arc Raiders والـ Shorts بعد إنجاز 3 بلوكات، بوقت واضح لا يسرق اليوم.</p>
          </div>
          <span class="pill amber">90 دقيقة</span>
        </div>
        <div class="task-list">
          <label class="task-row ${state.gameBudgetDone ? "done" : ""}">
            <input type="checkbox" data-action="toggle-game-budget" ${state.gameBudgetDone ? "checked" : ""}>
            <span class="task-text">اللعب بعد 3 مهام أساسية فقط</span>
            <span class="pill gray">مساءً</span>
          </label>
          <label class="task-row">
            <input type="checkbox" disabled>
            <span class="task-text">Shorts: 20 دقيقة بس، ويفضل بعد العشاء</span>
            <span class="pill gray">حد أقصى</span>
          </label>
        </div>
      </div>
    </section>
  `;
}

function renderMiniChallenge(langId) {
  const challenge = dailyChallenge(langId);
  const solved = state.solvedChallenges[challengeSolvedKey(langId, challenge.id)];
  return `
    <div class="resource-row">
      <div>
        <strong>${escapeHtml(langId.toUpperCase())}: ${escapeHtml(challenge.title)}</strong>
        <p class="muted small">${escapeHtml(challenge.prompt)}</p>
      </div>
      <button class="secondary-btn" type="button" data-action="solve-challenge" data-lang="${langId}" data-id="${challenge.id}" ${solved ? "disabled" : ""}>${solved ? "تم" : "حللتها"}</button>
    </div>
  `;
}

function renderPlan() {
  return `
    <section class="panel">
      <div class="section-head">
        <div>
          <h2>Timeline الامتحانات</h2>
          <p class="muted">الامتحانات من 24 مايو إلى 16 يونيو، ومعاك buffer لحد 20 يونيو لو احتجت تهدئة أو ترتيب بعد آخر امتحان.</p>
        </div>
        <span class="pill teal">${getExams().length} مواد</span>
      </div>
      <div class="timeline">
        ${getExams().map(exam => `
          <div class="timeline-row">
            <div class="date-box">${formatExamDate(exam.date)}<br><span class="small">${escapeHtml(exam.time)}</span></div>
            <div>
              <h3>${escapeHtml(exam.subject)}</h3>
              <p class="muted">الهدف: ${escapeHtml(exam.target)} · باقي ${Math.max(0, daysLeft(exam.date))} يوم</p>
            </div>
          </div>
        `).join("")}
      </div>
    </section>

    <section class="grid cols-2" style="margin-top:14px">
      ${state.days.map(day => `
        <article class="panel">
          <div class="section-head">
            <div>
              <span class="pill ${tonePill(day.type)}">${escapeHtml(day.date)}</span>
              <h3 style="margin-top:8px">${escapeHtml(day.title)}</h3>
            </div>
            <span class="pill gray">${completion(day.tasks)}%</span>
          </div>
          ${renderTaskList(day.tasks, "day", day.id)}
          ${addTaskForm("add-day-task", day.id)}
        </article>
      `).join("")}
    </section>
  `;
}

function renderSubjects() {
  return `
    <section class="panel">
      <div class="section-head">
        <div>
          <h2>المواد الحالية</h2>
          <p class="muted">كل مادة لها target واضح ومهام قابلة للحذف والإضافة. أي مهمة تخلصها تدخل CV تلقائيًا.</p>
        </div>
        <a class="secondary-btn" href="ds-guide.html" target="_blank" rel="noreferrer">فتح دليل DS</a>
      </div>
      <form class="form-grid" data-form="add-subject">
        <input name="name" placeholder="اسم المادة" required>
        <input name="exam" placeholder="موعد الامتحان">
        <input name="target" placeholder="الهدف: A / B+">
        <button class="secondary-btn" type="submit">إضافة مادة</button>
      </form>
    </section>

    <section class="grid cols-2" style="margin-top:14px">
      ${state.subjects.map(subject => `
        <article class="subject-card" data-tone="${escapeHtml(subject.tone)}">
          <div class="section-head">
            <div>
              <h3>${escapeHtml(subject.name)}</h3>
              <p class="muted small">${escapeHtml(subject.code)} · ${escapeHtml(subject.exam)}</p>
            </div>
            <button class="delete-btn" type="button" data-action="delete-subject" data-id="${escapeHtml(subject.id)}">×</button>
          </div>
          <div class="subject-meta">
            <span class="pill teal">حاليًا: ${escapeHtml(subject.current)}</span>
            <span class="pill indigo">هدف: ${escapeHtml(subject.target)}</span>
            <span class="pill amber">${escapeHtml(subject.priority)}</span>
          </div>
          <div class="progress"><span style="width:${completion(subject.tasks)}%"></span></div>
          <p class="muted small" style="margin-top:10px">المحتوى: ${subject.lectures.map(escapeHtml).join(" · ")}</p>
          ${renderTaskList(subject.tasks, "subject", subject.id)}
          ${addTaskForm("add-subject-task", subject.id, "أضف مهمة للمادة")}
        </article>
      `).join("")}
    </section>
  `;
}

function renderCgpa() {
  const result = calculateCgpa();
  const target45 = Math.min(100, Math.max(0, ((result.cumulative - state.cgpa.current) / (state.cgpa.targetA - state.cgpa.current)) * 100));
  const target50 = Math.min(100, Math.max(0, ((result.cumulative - state.cgpa.current) / (state.cgpa.targetB - state.cgpa.current)) * 100));
  const gradeOptions = Object.keys(gradePoints).map(grade => `<option value="${grade}">${grade} (${gradePoints[grade]})</option>`).join("");

  return `
    <section class="grid cols-4">
      <div class="mini-card stat"><strong>${Number(state.cgpa.current).toFixed(2)}</strong><span>CGPA الحالي</span></div>
      <div class="mini-card stat"><strong>${result.termGpa.toFixed(2)}</strong><span>GPA الترم المتوقع</span></div>
      <div class="mini-card stat"><strong>${result.cumulative.toFixed(2)}</strong><span>CGPA بعد الترم</span></div>
      <div class="mini-card stat"><strong>${result.termHours}</strong><span>ساعات الترم</span></div>
    </section>

    <section class="panel" style="margin-top:14px">
      <div class="section-head">
        <div>
          <h2>الإعدادات الأساسية</h2>
          <p class="muted">غير الساعات القديمة حسب نظام كليتك، والنتيجة هتتحسب فورًا.</p>
        </div>
      </div>
      <div class="form-grid">
        <label>CGPA الحالي<input type="number" min="0" max="4" step="0.01" data-cgpa-root="current" value="${escapeHtml(state.cgpa.current)}"></label>
        <label>الساعات المجتازة<input type="number" min="0" step="1" data-cgpa-root="completedHours" value="${escapeHtml(state.cgpa.completedHours)}"></label>
        <label>هدف أول<input type="number" min="0" max="4" step="0.01" data-cgpa-root="targetA" value="${escapeHtml(state.cgpa.targetA)}"></label>
        <label>هدف ثاني<input type="number" min="0" max="4" step="0.01" data-cgpa-root="targetB" value="${escapeHtml(state.cgpa.targetB)}"></label>
      </div>
      <div class="grid cols-2" style="margin-top:14px">
        <div>
          <p class="small muted">نسبة الوصول إلى ${state.cgpa.targetA}</p>
          <div class="progress"><span style="width:${target45}%"></span></div>
        </div>
        <div>
          <p class="small muted">نسبة الوصول إلى ${state.cgpa.targetB}</p>
          <div class="progress"><span style="width:${target50}%"></span></div>
        </div>
      </div>
    </section>

    <section class="panel" style="margin-top:14px">
      <div class="section-head">
        <div>
          <h2>مواد الترم</h2>
          <p class="muted">كل الساعات والتقديرات قابلة للتعديل.</p>
        </div>
      </div>
      <div class="table-wrap">
        <table>
          <thead><tr><th>المادة</th><th>الساعات</th><th>التقدير المتوقع</th><th>النقاط</th><th></th></tr></thead>
          <tbody>
            ${state.cgpa.courses.map(course => `
              <tr>
                <td><input data-cgpa-course="${escapeHtml(course.id)}" data-field="name" value="${escapeHtml(course.name)}"></td>
                <td><input type="number" min="0" step="1" data-cgpa-course="${escapeHtml(course.id)}" data-field="hours" value="${escapeHtml(course.hours)}"></td>
                <td><select data-cgpa-course="${escapeHtml(course.id)}" data-field="grade">${gradeOptions.replace(`value="${course.grade}"`, `value="${course.grade}" selected`)}</select></td>
                <td>${((gradePoints[course.grade] || 0) * Number(course.hours || 0)).toFixed(1)}</td>
                <td><button class="delete-btn" type="button" data-action="delete-cgpa-course" data-id="${escapeHtml(course.id)}">×</button></td>
              </tr>
            `).join("")}
          </tbody>
        </table>
      </div>
      <form class="form-grid" data-form="add-cgpa-course">
        <input name="name" placeholder="مادة جديدة" required>
        <input name="hours" type="number" min="1" step="1" value="3" required>
        <select name="grade">${gradeOptions}</select>
        <button class="secondary-btn" type="submit">إضافة</button>
      </form>
    </section>
  `;
}

function renderCode() {
  return `
    <section class="panel">
      <div class="section-head">
        <div>
          <h2>مسائل اليوم</h2>
          <p class="muted">C++ وJava وHTML وCSS وJS. علامة الحل بتتحفظ في CV.</p>
        </div>
        <span class="pill teal">${todayKey()}</span>
      </div>
      <div class="grid cols-2">
        ${Object.keys(challengeBank).map(langId => {
          const challenge = dailyChallenge(langId);
          const key = challengeSolvedKey(langId, challenge.id);
          const solved = state.solvedChallenges[key];
          return `
            <article class="challenge-card">
              <div class="section-head">
                <div>
                  <span class="pill indigo">${escapeHtml(langId.toUpperCase())}</span>
                  <h3 style="margin-top:8px">${escapeHtml(challenge.title)}</h3>
                </div>
                <span class="pill ${solved ? "teal" : "gray"}">${solved ? "محلولة" : "جديدة"}</span>
              </div>
              <p>${escapeHtml(challenge.prompt)}</p>
              <pre class="challenge-code">${escapeHtml(challenge.code)}</pre>
              <div class="top-actions">
                <button class="primary-btn" type="button" data-action="solve-challenge" data-lang="${langId}" data-id="${challenge.id}" ${solved ? "disabled" : ""}>حفظ كإنجاز</button>
                <button class="secondary-btn" type="button" data-action="next-challenge" data-lang="${langId}">مسألة أخرى</button>
              </div>
            </article>
          `;
        }).join("")}
      </div>
    </section>

    <section class="grid cols-3" style="margin-top:14px">
      ${state.tracks.map(track => `
        <article class="panel">
          <div class="section-head">
            <div>
              <h2>${escapeHtml(track.title)}</h2>
              <p class="muted">${escapeHtml(track.period)}</p>
            </div>
            <span class="pill gray">${completion(track.tasks)}%</span>
          </div>
          ${renderTaskList(track.tasks, "track", track.id)}
          ${addTaskForm("add-track-task", track.id, "أضف خطوة في التراك")}
        </article>
      `).join("")}
    </section>

    <section class="panel" style="margin-top:14px">
      <div class="section-head">
        <div>
          <h2>مصادر البرمجة</h2>
          <p class="muted">المصادر الأساسية المختارة للمرحلة دي.</p>
        </div>
      </div>
      <div class="grid cols-2">
        ${resources.filter(res => ["C++", "JavaScript"].includes(res.area)).map(resourceMarkup).join("")}
      </div>
    </section>
  `;
}

function renderCyber() {
  return `
    <section class="panel band">
      <div class="section-head">
        <div>
          <h2>مسار السيبر بدون كسل</h2>
          <p class="muted">المشكلة غالبًا مش في قدرتك، المشكلة إن التقدم مش ظاهر. هنا كل خطوة بتتحول لإنجاز صغير.</p>
        </div>
        <span class="pill teal">ابدأ بعد الفاينلز</span>
      </div>
      <div class="grid cols-3">
        <div class="mini-card"><strong>1</strong><p class="muted">Foundation: Linux + Networking</p></div>
        <div class="mini-card"><strong>2</strong><p class="muted">Web Security: HTTP + SQLi + XSS</p></div>
        <div class="mini-card"><strong>3</strong><p class="muted">Junior Pentester + write-ups</p></div>
      </div>
    </section>

    <section class="grid cols-3" style="margin-top:14px">
      ${state.cyber.map(phase => `
        <article class="panel">
          <div class="section-head">
            <div>
              <h2>${escapeHtml(phase.title)}</h2>
              <p class="muted">${escapeHtml(phase.period)}</p>
            </div>
            <span class="pill gray">${completion(phase.tasks)}%</span>
          </div>
          ${renderTaskList(phase.tasks, "cyber", phase.id)}
          ${addTaskForm("add-cyber-task", phase.id, "أضف خطوة Cyber")}
        </article>
      `).join("")}
    </section>

    <section class="panel" style="margin-top:14px">
      <div class="section-head">
        <div>
          <h2>قنوات ومراجع</h2>
          <p class="muted">تم تحديث الاختيار على أساس المسارات الحالية، خصوصًا تغييرات TryHackMe.</p>
        </div>
      </div>
      <div class="grid cols-2">
        ${resources.filter(res => ["Cyber", "YouTube"].includes(res.area)).map(resourceMarkup).join("")}
      </div>
    </section>

    <section class="panel" style="margin-top:14px">
      <div class="section-head">
        <div>
          <h2>AI Prompts للمذاكرة</h2>
          <p class="muted">استخدمها مع أي محاضرة أو كود، وخلّي الرد مختصر وقابل للتطبيق.</p>
        </div>
      </div>
      <div class="grid cols-2">
        ${[
          "لخص المحاضرة دي في 12 نقطة، وبعد كل نقطة سؤال MCQ بإجابة.",
          "حوّل الكلام ده إلى flashcards بصيغة سؤال/إجابة.",
          "اعمل لي mock exam على نمط الدكتور، وبعدها صحح إجاباتي.",
          "اشرحلي الكود ده سطر بسطر، وبعدين اديني نسخة أبسط أكتبها على ورق.",
          "اسألني 10 أسئلة شفوي في الموضوع ده، سؤال واحد في كل مرة.",
          "طلع لي نقاط الضعف من إجابتي وخطة 30 دقيقة لإصلاحها."
        ].map(prompt => `<div class="resource-row"><span>${escapeHtml(prompt)}</span><button class="secondary-btn" type="button" data-action="copy-text" data-text="${escapeHtml(prompt)}">نسخ</button></div>`).join("")}
      </div>
    </section>
  `;
}

function resourceMarkup(resource) {
  return `
    <div class="resource-row">
      <div>
        <a href="${escapeHtml(resource.url)}" target="_blank" rel="noreferrer">${escapeHtml(resource.name)}</a>
        <p class="muted small">${escapeHtml(resource.note)}</p>
      </div>
      <span class="pill gray">${escapeHtml(resource.area)}</span>
    </div>
  `;
}

function renderFocus() {
  return `
    <section class="grid cols-2">
      <div class="panel">
        <div class="section-head">
          <div>
            <h2>Focus Timer</h2>
            <p class="muted">50 دقيقة مذاكرة + 10 راحة. عدد الجلسات محفوظ.</p>
          </div>
          <span class="pill teal">${state.focusSessions} جلسة</span>
        </div>
        <div class="timer">
          <div>
            <strong id="timerText">${formatTimer(timerSeconds)}</strong>
            <div class="timer-controls">
              <button class="primary-btn" type="button" data-action="timer-start">Start</button>
              <button class="secondary-btn" type="button" data-action="timer-pause">Pause</button>
              <button class="secondary-btn" type="button" data-action="timer-reset">Reset</button>
              <button class="secondary-btn" type="button" data-action="timer-complete">حفظ جلسة</button>
            </div>
          </div>
        </div>
      </div>

      <div class="panel">
        <div class="section-head">
          <div>
            <h2>To-do عامة</h2>
            <p class="muted">أي حاجة خارج جدول المواد.</p>
          </div>
          <span class="pill gray">${completion(state.todos)}%</span>
        </div>
        ${renderTaskList(state.todos, "todo", "")}
        <form class="form-grid" data-form="add-todo">
          <input name="text" placeholder="مهمة جديدة" required>
          <input name="area" placeholder="التصنيف" value="عام">
          <button class="secondary-btn" type="submit">إضافة</button>
        </form>
      </div>
    </section>

    <section class="panel" style="margin-top:14px">
      <div class="section-head">
        <div>
          <h2>نظام اليوم المثالي</h2>
          <p class="muted">بما إن نومك بين 11 و2 وصحيانك 9 و10، النظام ده مرن ومش محتاج كمال.</p>
        </div>
      </div>
      <div class="timeline">
        ${[
          ["10:00 - 10:30", "فطار وتجهيز مكان المذاكرة"],
          ["10:30 - 12:10", "بلوكين للمادة الثقيلة"],
          ["12:30 - 2:00", "بلوك حل أسئلة أو كتابة كود"],
          ["4:00 - 6:00", "مادة ثانية أخف"],
          ["7:00 - 8:00", "مراجعة أو English/C++ خفيف"],
          ["9:00 - 10:30", "Arc Raiders أو مشاهدة بشرط إنجاز 3 مهام"],
          ["11:00", "إغلاق الشاشات والنوم بدري قدر الإمكان"]
        ].map(row => `
          <div class="timeline-row">
            <div class="date-box">${escapeHtml(row[0])}</div>
            <div><h3>${escapeHtml(row[1])}</h3></div>
          </div>
        `).join("")}
      </div>
    </section>
  `;
}

function renderProjects() {
  return `
    <section class="panel">
      <div class="section-head">
        <div>
          <h2>مشاريعك</h2>
          <p class="muted">أي مشروع تخلصه ويتعلم Done يدخل CV تلقائيًا.</p>
        </div>
      </div>
      <form class="form-grid" data-form="add-project">
        <input name="title" placeholder="اسم المشروع" required>
        <input name="stack" placeholder="Stack: C++ / JS / Cyber">
        <input name="link" placeholder="رابط GitHub أو Demo">
        <button class="secondary-btn" type="submit">إضافة</button>
      </form>
    </section>

    <section class="grid cols-3" style="margin-top:14px">
      ${state.projects.map(project => `
        <article class="project-card">
          <div class="section-head">
            <div>
              <h3>${escapeHtml(project.title)}</h3>
              <p class="muted small">${escapeHtml(project.stack)}</p>
            </div>
            <button class="delete-btn" type="button" data-action="delete-project" data-id="${escapeHtml(project.id)}">×</button>
          </div>
          <p>${escapeHtml(project.notes || "")}</p>
          ${project.link ? `<a href="${escapeHtml(project.link)}" target="_blank" rel="noreferrer">${escapeHtml(project.link)}</a>` : ""}
          <select data-project-status="${escapeHtml(project.id)}">
            ${["planned", "in-progress", "done"].map(status => `<option value="${status}" ${project.status === status ? "selected" : ""}>${status}</option>`).join("")}
          </select>
        </article>
      `).join("")}
    </section>
  `;
}

function renderCv() {
  const completed = collectCompleted();
  const grouped = completed.reduce((acc, item) => {
    acc[item.type] = acc[item.type] || [];
    acc[item.type].push(item);
    return acc;
  }, {});

  return `
    <section class="panel band">
      <div class="section-head">
        <div>
          <h2>CV حي</h2>
          <p class="muted">ده سجل إنجازاتك العملي. كل check أو challenge أو مشروع Done بيتحفظ هنا.</p>
        </div>
        <button class="primary-btn" type="button" data-action="export-data">تصدير JSON</button>
      </div>
      <div class="grid cols-3">
        <div class="mini-card stat"><strong>${completed.length}</strong><span>إنجاز محفوظ</span></div>
        <div class="mini-card stat"><strong>${state.projects.filter(p => p.status === "done").length}</strong><span>مشروع مكتمل</span></div>
        <div class="mini-card stat"><strong>${Object.keys(state.solvedChallenges).length}</strong><span>مسألة محلولة</span></div>
      </div>
    </section>

    <section class="grid cols-2" style="margin-top:14px">
      ${Object.keys(grouped).length ? Object.entries(grouped).map(([type, items]) => `
        <article class="panel">
          <div class="section-head">
            <h2>${escapeHtml(type)}</h2>
            <span class="pill gray">${items.length}</span>
          </div>
          <div class="cv-list">
            ${items.map(item => `
              <div class="cv-item">
                <strong>${escapeHtml(item.title)}</strong>
                <span class="muted small">${escapeHtml(item.source)}</span>
              </div>
            `).join("")}
          </div>
        </article>
      `).join("") : `<article class="panel"><h2>لسه مفيش إنجازات محفوظة</h2><p class="muted">ابدأ بعمل check لأي مهمة أو حل تحدي يومي.</p></article>`}
    </section>
  `;
}

function formatTimer(seconds) {
  const minutes = Math.floor(seconds / 60).toString().padStart(2, "0");
  const rest = (seconds % 60).toString().padStart(2, "0");
  return `${minutes}:${rest}`;
}

function updateTimerText() {
  const timerText = document.getElementById("timerText");
  if (timerText) timerText.textContent = formatTimer(timerSeconds);
}

function showToast(message) {
  const toast = document.getElementById("toast");
  toast.textContent = message;
  toast.classList.add("show");
  window.clearTimeout(showToast.timeout);
  showToast.timeout = window.setTimeout(() => toast.classList.remove("show"), 2200);
}

function findTask(scope, parentId, taskId) {
  if (scope === "day") return state.days.find(day => day.id === parentId)?.tasks.find(task => task.id === taskId);
  if (scope === "subject") return state.subjects.find(subject => subject.id === parentId)?.tasks.find(task => task.id === taskId);
  if (scope === "track") return state.tracks.find(track => track.id === parentId)?.tasks.find(task => task.id === taskId);
  if (scope === "cyber") return state.cyber.find(phase => phase.id === parentId)?.tasks.find(task => task.id === taskId);
  if (scope === "todo") return state.todos.find(task => task.id === taskId);
  return null;
}

function deleteTask(scope, parentId, taskId) {
  if (scope === "day") state.days.find(day => day.id === parentId).tasks = state.days.find(day => day.id === parentId).tasks.filter(task => task.id !== taskId);
  if (scope === "subject") state.subjects.find(subject => subject.id === parentId).tasks = state.subjects.find(subject => subject.id === parentId).tasks.filter(task => task.id !== taskId);
  if (scope === "track") state.tracks.find(track => track.id === parentId).tasks = state.tracks.find(track => track.id === parentId).tasks.filter(task => task.id !== taskId);
  if (scope === "cyber") state.cyber.find(phase => phase.id === parentId).tasks = state.cyber.find(phase => phase.id === parentId).tasks.filter(task => task.id !== taskId);
  if (scope === "todo") state.todos = state.todos.filter(task => task.id !== taskId);
}

function addTaskTo(scope, parentId, text, area = "عام") {
  const task = { id: uid(scope), text, area, done: false };
  if (scope === "day") state.days.find(day => day.id === parentId)?.tasks.push(task);
  if (scope === "subject") state.subjects.find(subject => subject.id === parentId)?.tasks.push(task);
  if (scope === "track") state.tracks.find(track => track.id === parentId)?.tasks.push(task);
  if (scope === "cyber") state.cyber.find(phase => phase.id === parentId)?.tasks.push(task);
  if (scope === "todo") state.todos.push(task);
}

function render() {
  if (!routeTitles[route]) route = "dashboard";
  document.getElementById("pageTitle").textContent = routeTitles[route];
  document.querySelectorAll("[data-route]").forEach(button => {
    button.classList.toggle("active", button.dataset.route === route && button.classList.contains("nav-btn"));
  });

  const app = document.getElementById("app");
  const views = {
    dashboard: renderDashboard,
    plan: renderPlan,
    subjects: renderSubjects,
    cgpa: renderCgpa,
    code: renderCode,
    cyber: renderCyber,
    focus: renderFocus,
    projects: renderProjects,
    cv: renderCv
  };
  app.innerHTML = views[route]();
  app.focus({ preventScroll: true });
  updateTimerText();
}

document.addEventListener("click", async event => {
  const routeButton = event.target.closest("[data-route]");
  if (routeButton) {
    route = routeButton.dataset.route;
    window.location.hash = route;
    render();
    return;
  }

  const actionEl = event.target.closest("[data-action]");
  if (!actionEl) return;
  const { action } = actionEl.dataset;

  if (action === "toggle-task" || action === "delete-task") return;

  if (action === "delete-subject") {
    state.subjects = state.subjects.filter(subject => subject.id !== actionEl.dataset.id);
    saveState();
    render();
    showToast("تم حذف المادة");
  }

  if (action === "delete-cgpa-course") {
    state.cgpa.courses = state.cgpa.courses.filter(course => course.id !== actionEl.dataset.id);
    saveState();
    render();
  }

  if (action === "solve-challenge") {
    const lang = actionEl.dataset.lang;
    const challenge = dailyChallenge(lang);
    state.solvedChallenges[challengeSolvedKey(lang, challenge.id)] = {
      title: challenge.title,
      lang: lang.toUpperCase(),
      date: todayKey()
    };
    saveState();
    render();
    showToast("دخلت CV كإنجاز");
  }

  if (action === "next-challenge") {
    const lang = actionEl.dataset.lang;
    state.challengeShift[lang] = (state.challengeShift[lang] || 0) + 1;
    saveState();
    render();
  }

  if (action === "toggle-game-budget") {
    state.gameBudgetDone = !state.gameBudgetDone;
    saveState();
    render();
  }

  if (action === "timer-start") {
    if (!timerInterval) {
      timerInterval = window.setInterval(() => {
        timerSeconds = Math.max(0, timerSeconds - 1);
        updateTimerText();
        if (timerSeconds === 0) {
          window.clearInterval(timerInterval);
          timerInterval = null;
          showToast("خلص البلوك. خد راحة 10 دقائق");
        }
      }, 1000);
    }
  }

  if (action === "timer-pause") {
    window.clearInterval(timerInterval);
    timerInterval = null;
  }

  if (action === "timer-reset") {
    window.clearInterval(timerInterval);
    timerInterval = null;
    timerSeconds = 50 * 60;
    updateTimerText();
  }

  if (action === "timer-complete") {
    state.focusSessions += 1;
    addTaskTo("todo", "", `جلسة تركيز مكتملة رقم ${state.focusSessions}`, "تركيز");
    state.todos.at(-1).done = true;
    saveState();
    render();
    showToast("اتحفظت جلسة التركيز");
  }

  if (action === "delete-project") {
    state.projects = state.projects.filter(project => project.id !== actionEl.dataset.id);
    saveState();
    render();
  }

  if (action === "copy-text") {
    try {
      await navigator.clipboard.writeText(actionEl.dataset.text);
      showToast("تم النسخ");
    } catch {
      showToast("انسخ النص يدويًا من الكارت");
    }
  }

  if (action === "export-data") {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `ahmed-command-center-${todayKey()}.json`;
    link.click();
    URL.revokeObjectURL(url);
  }

  if (action === "reset-demo") {
    if (confirm("استرجاع الداتا الأساسية هيبدل البيانات الحالية. متأكد؟")) {
      state = createDefaultState();
      saveState();
      render();
      showToast("تم استرجاع الداتا الأساسية");
    }
  }
});

document.addEventListener("change", event => {
  const checkbox = event.target.closest('[data-action="toggle-task"]');
  if (checkbox) {
    const task = findTask(checkbox.dataset.scope, checkbox.dataset.parent, checkbox.dataset.id);
    if (task) {
      task.done = checkbox.checked;
      saveState();
      render();
      if (task.done) showToast("اتحفظت في CV");
    }
    return;
  }

  const deleteButton = event.target.closest('[data-action="delete-task"]');
  if (deleteButton) return;

  const rootField = event.target.closest("[data-cgpa-root]");
  if (rootField) {
    state.cgpa[rootField.dataset.cgpaRoot] = Number(rootField.value);
    saveState();
    render();
    return;
  }

  const courseField = event.target.closest("[data-cgpa-course]");
  if (courseField) {
    const course = state.cgpa.courses.find(item => item.id === courseField.dataset.cgpaCourse);
    if (course) {
      const field = courseField.dataset.field;
      course[field] = field === "hours" ? Number(courseField.value) : courseField.value;
      saveState();
      render();
    }
    return;
  }

  const projectStatus = event.target.closest("[data-project-status]");
  if (projectStatus) {
    const project = state.projects.find(item => item.id === projectStatus.dataset.projectStatus);
    if (project) {
      project.status = projectStatus.value;
      saveState();
      render();
      if (project.status === "done") showToast("المشروع دخل CV");
    }
  }
});

document.addEventListener("click", event => {
  const deleteButton = event.target.closest('[data-action="delete-task"]');
  if (!deleteButton) return;
  deleteTask(deleteButton.dataset.scope, deleteButton.dataset.parent, deleteButton.dataset.id);
  saveState();
  render();
});

document.addEventListener("submit", event => {
  const form = event.target.closest("form[data-form]");
  if (!form) return;
  event.preventDefault();
  const data = new FormData(form);
  const formType = form.dataset.form;
  const text = String(data.get("text") || "").trim();

  if (formType === "add-day-task" && text) addTaskTo("day", form.dataset.parent, text);
  if (formType === "add-subject-task" && text) addTaskTo("subject", form.dataset.parent, text);
  if (formType === "add-track-task" && text) addTaskTo("track", form.dataset.parent, text);
  if (formType === "add-cyber-task" && text) addTaskTo("cyber", form.dataset.parent, text);
  if (formType === "add-todo" && text) addTaskTo("todo", "", text, String(data.get("area") || "عام"));

  if (formType === "add-subject") {
    const name = String(data.get("name") || "").trim();
    if (name) {
      state.subjects.push({
        id: uid("subject"),
        name,
        code: "custom",
        tone: "indigo",
        current: "غير محدد",
        target: String(data.get("target") || "A"),
        exam: String(data.get("exam") || "بدون موعد"),
        priority: "مخصص",
        lectures: ["محتوى مخصص"],
        tasks: []
      });
    }
  }

  if (formType === "add-cgpa-course") {
    state.cgpa.courses.push({
      id: uid("course"),
      name: String(data.get("name") || "مادة جديدة"),
      hours: Number(data.get("hours") || 3),
      grade: String(data.get("grade") || "A")
    });
  }

  if (formType === "add-project") {
    state.projects.push({
      id: uid("project"),
      title: String(data.get("title") || "مشروع"),
      stack: String(data.get("stack") || "General"),
      link: String(data.get("link") || ""),
      status: "planned",
      notes: ""
    });
  }

  saveState();
  form.reset();
  render();
});

window.addEventListener("hashchange", () => {
  route = window.location.hash.replace("#", "") || "dashboard";
  render();
});

render();
