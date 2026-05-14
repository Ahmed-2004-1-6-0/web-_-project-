const I18N = {
  en: {
    navCourses: 'Courses',
    navPaths: 'Paths',
    navAbout: 'About',
    heroTag: 'Curated from YouTube · Updated daily',
    heroTitle: 'Learn to build, <em>without the noise.</em>',
    heroSub: 'Hand-picked programming courses from the best educators on YouTube. No fluff, no upsells — just focused tutorials, organized for real progress.',
    ctaBrowse: 'Browse Courses',
    ctaPaths: 'Explore Paths',
    statCourses: 'Courses',
    statHours: 'Hours of content',
    statLangs: 'Languages',
    statFree: 'Free, forever',
    sectionPaths: '— Tracks',
    pathsTitle: 'Pick a path, <em>master a craft.</em>',
    sectionLibrary: '— Library',
    coursesTitle: 'All courses',
    watchYT: 'Watch on YouTube',
    footerLeft: 'CODEX // 2026 — All videos via YouTube',
    footerRight: 'Made for learners who care',
    filterAll: 'All',
    emptyState: 'No courses match this filter.',
    by: 'by',
    chatName: 'Codex AI',
    chatStatus: 'Online · Programming Assistant',
    chatWelcomeTitle: "Hi, I'm Codex AI",
    chatWelcomeSub: 'Ask me anything about programming.',
    chatPlaceholder: 'Ask about code, concepts, debugging...',
    chatFooter: 'Powered by AI · May make mistakes',
    chatError: 'Sorry, something went wrong. Please try again.',
    searchPlaceholder: 'Search courses, authors, topics...',
    favoritesBtn: 'Favorites',
    noResults: 'No courses found',
    noResultsSub: 'Try a different search term or filter.',
    noFavorites: 'No favorites yet',
    noFavoritesSub: 'Click the heart on any course to save it here.',
    progressLabel: 'Your progress',
    markStart: 'Mark as started',
    markComplete: 'Mark as completed',
    markIncomplete: 'Mark as not done',
    setProgress: 'Set progress',
    completedBadge: 'Done',
    suggestCoursesPrefix: 'Here are some courses from our library that might help:',
    chatSuggestions: [
      'Explain JavaScript closures',
      'What is the difference between let and var?',
      'How do React hooks work?',
      'Suggest a course to learn Python',
    ],
  },
  ar: {
    navCourses: 'الكورسات',
    navPaths: 'المسارات',
    navAbout: 'عن المنصة',
    heroTag: 'مختارة من يوتيوب · تتحدث يومياً',
    heroTitle: 'اتعلم تبرمج، <em>من غير ضجيج.</em>',
    heroSub: 'كورسات برمجة مختارة بعناية من أفضل المدرسين على يوتيوب. من غير حشو، من غير إعلانات — بس محتوى مركز ومنظم عشان تتقدم فعلاً.',
    ctaBrowse: 'تصفح الكورسات',
    ctaPaths: 'استكشف المسارات',
    statCourses: 'كورس',
    statHours: 'ساعة محتوى',
    statLangs: 'لغة برمجة',
    statFree: 'مجاني تماماً',
    sectionPaths: '— المسارات',
    pathsTitle: 'اختار مسارك، <em>واحترف مجالك.</em>',
    sectionLibrary: '— المكتبة',
    coursesTitle: 'كل الكورسات',
    watchYT: 'افتح في يوتيوب',
    footerLeft: 'كودكس // 2026 — كل الفيديوهات من يوتيوب',
    footerRight: 'صُنع للمتعلمين الجادين',
    filterAll: 'الكل',
    emptyState: 'مفيش كورسات بالفلتر ده.',
    by: 'بواسطة',
    chatName: 'كودكس AI',
    chatStatus: 'متصل · مساعد البرمجة',
    chatWelcomeTitle: 'أهلاً، أنا كودكس AI',
    chatWelcomeSub: 'اسألني أي حاجة عن البرمجة.',
    chatPlaceholder: 'اسأل عن الكود، المفاهيم، أو حل المشاكل...',
    chatFooter: 'مدعوم بالذكاء الاصطناعي · ممكن يخطئ',
    chatError: 'حصلت مشكلة، حاول تاني من فضلك.',
    searchPlaceholder: 'ابحث عن كورسات، مدرسين، مواضيع...',
    favoritesBtn: 'المفضلة',
    noResults: 'مفيش نتائج',
    noResultsSub: 'جرب كلمة بحث تانية أو فلتر مختلف.',
    noFavorites: 'مفيش مفضلات لسه',
    noFavoritesSub: 'دوس على القلب في أي كورس عشان تحفظه هنا.',
    progressLabel: 'تقدمك',
    markStart: 'ابدأ المتابعة',
    markComplete: 'تمت المشاهدة',
    markIncomplete: 'إلغاء الإكمال',
    setProgress: 'حدد التقدم',
    completedBadge: 'مكتمل',
    suggestCoursesPrefix: 'في كورسات من مكتبتنا ممكن تساعدك:',
    chatSuggestions: [
      'اشرحلي الـ Closures في JavaScript',
      'إيه الفرق بين let و var؟',
      'إزاي تشتغل React Hooks؟',
      'اقترحلي كورس أتعلم منه Python',
    ],
  },
};

const LANG_COLORS = {
  JavaScript: '#f7df1e',
  TypeScript: '#3178c6',
  Python: '#4584b6',
  Rust: '#ce422b',
  Go: '#00add8',
  'Web Dev': '#e34c26',
  React: '#61dafb',
  'C++': '#00599c',
  SQL: '#f29111',
  DevOps: '#326ce5',
  Mobile: '#a4c639',
  AI: '#ff6b35',
  PHP: '#777bb4',
  Flutter: '#02569b',
};

const PATHS = {
  en: [
    { name: 'Frontend Engineer', count: 24, color: '#e34c26', icon: 'FE', desc: 'HTML, CSS, JavaScript, React, and modern web tooling.' },
    { name: 'Backend Engineer', count: 18, color: '#00add8', icon: 'BE', desc: 'APIs, databases, system design, and server architecture.' },
    { name: 'Full-Stack Developer', count: 32, color: '#ff6b35', icon: 'FS', desc: 'Build complete applications from database to deployment.' },
    { name: 'AI / ML Engineer', count: 16, color: '#a855f7', icon: 'AI', desc: 'Python, neural nets, LLMs, and applied machine learning.' },
    { name: 'Systems Programmer', count: 12, color: '#ce422b', icon: 'SYS', desc: 'Rust, C++, low-level programming and performance.' },
    { name: 'Mobile Developer', count: 14, color: '#a4c639', icon: 'MOB', desc: 'iOS, Android, React Native, and Flutter development.' },
  ],
  ar: [
    { name: 'مطور واجهات أمامية', count: 24, color: '#e34c26', icon: 'FE', desc: 'HTML, CSS, JavaScript, React وأدوات الويب الحديثة.' },
    { name: 'مطور خلفي', count: 18, color: '#00add8', icon: 'BE', desc: 'APIs، قواعد البيانات، تصميم الأنظمة وبنية السيرفر.' },
    { name: 'مطور Full-Stack', count: 32, color: '#ff6b35', icon: 'FS', desc: 'بناء تطبيقات كاملة من قاعدة البيانات للنشر.' },
    { name: 'مهندس ذكاء اصطناعي', count: 16, color: '#a855f7', icon: 'AI', desc: 'Python، الشبكات العصبية، LLMs والتعلم الآلي.' },
    { name: 'مبرمج أنظمة', count: 12, color: '#ce422b', icon: 'SYS', desc: 'Rust, C++، البرمجة منخفضة المستوى والأداء.' },
    { name: 'مطور تطبيقات موبايل', count: 14, color: '#a4c639', icon: 'MOB', desc: 'iOS، Android، React Native و Flutter.' },
  ],
};

const COURSES_EN = [
  { id: 'PkZNo7MFNFg', title: 'Learn JavaScript - Full Course for Beginners', author: 'freeCodeCamp', lang: 'JavaScript', level: 'Beginner', duration: '3h 26m', views: '12M views', desc: 'A complete introduction to JavaScript covering variables, functions, objects, the DOM, and modern ES6+ features. Perfect for absolute beginners.' },
  { id: 'rfscVS0vtbw', title: 'Python Full Course for Beginners', author: 'Programming with Mosh', lang: 'Python', level: 'Beginner', duration: '6h 14m', views: '48M views', desc: 'Master Python from scratch. Covers syntax, data structures, OOP, web scraping, and building real projects.' },
  { id: 'bMknfKXIFA8', title: "React Course - Beginner's Tutorial for React JS", author: 'freeCodeCamp', lang: 'React', level: 'Beginner', duration: '11h 55m', views: '8M views', desc: 'A complete React tutorial covering hooks, components, state management, and building real applications.' },
  { id: 'zOjov-2OZ0E', title: 'TypeScript Tutorial for Beginners', author: 'Programming with Mosh', lang: 'TypeScript', level: 'Beginner', duration: '1h 12m', views: '2.5M views', desc: 'Learn TypeScript fundamentals: types, interfaces, generics, and how to integrate with existing JavaScript projects.' },
  { id: 'MsnQ5uepIaE', title: 'Rust Programming Course for Beginners', author: 'freeCodeCamp', lang: 'Rust', level: 'Intermediate', duration: '13h 30m', views: '1.8M views', desc: 'Comprehensive Rust tutorial covering ownership, borrowing, lifetimes, traits, and building real systems software.' },
  { id: 'YS4e4q9oBaU', title: 'Learn Go Programming - Golang Tutorial', author: 'freeCodeCamp', lang: 'Go', level: 'Beginner', duration: '6h 50m', views: '3M views', desc: 'Complete Go course covering goroutines, channels, interfaces, and building concurrent applications.' },
  { id: 'mU6anWqZJcc', title: 'HTML & CSS Full Course - Beginner to Pro', author: 'SuperSimpleDev', lang: 'Web Dev', level: 'Beginner', duration: '6h 30m', views: '5M views', desc: 'Master HTML and CSS from the ground up. Build modern, responsive layouts with Flexbox, Grid, and animations.' },
  { id: 'HXV3zeQKqGY', title: 'SQL Tutorial - Full Database Course', author: 'freeCodeCamp', lang: 'SQL', level: 'Beginner', duration: '4h 20m', views: '11M views', desc: 'Learn SQL from scratch. Covers queries, joins, subqueries, database design, and working with real databases.' },
  { id: 'vLnPwxZdW4Y', title: 'C++ Tutorial for Beginners - Full Course', author: 'freeCodeCamp', lang: 'C++', level: 'Intermediate', duration: '4h 1m', views: '14M views', desc: 'Complete C++ tutorial covering syntax, OOP, memory management, STL, and modern C++ features.' },
  { id: 'Tn6-PIqc4UM', title: 'React Native Course - Build a Full App', author: 'freeCodeCamp', lang: 'Mobile', level: 'Intermediate', duration: '4h 0m', views: '2M views', desc: 'Build a complete mobile application with React Native. Covers navigation, state, APIs, and deployment.' },
  { id: 'gQojMIhELvM', title: 'Docker & Kubernetes Tutorial', author: 'TechWorld with Nana', lang: 'DevOps', level: 'Intermediate', duration: '3h 22m', views: '4M views', desc: 'Master containerization with Docker and orchestration with Kubernetes. Includes hands-on examples.' },
  { id: 'jGwO_UgTS7I', title: 'Machine Learning Course - Stanford CS229', author: 'Stanford Online', lang: 'AI', level: 'Advanced', duration: '20h+', views: '5M views', desc: 'The legendary Stanford ML course by Andrew Ng. Covers supervised learning, neural networks, and unsupervised learning.' },
  { id: 'w7ejDZ8SWv8', title: 'React JS Full Course for Beginners', author: 'Dave Gray', lang: 'React', level: 'Beginner', duration: '11h 53m', views: '2.5M views', desc: 'Complete React tutorial with modern hooks, context, routing, and a real portfolio project.' },
  { id: 'Oe421EPjeBE', title: 'Node.js and Express.js - Full Course', author: 'freeCodeCamp', lang: 'JavaScript', level: 'Intermediate', duration: '8h 16m', views: '6M views', desc: 'Learn server-side JavaScript with Node.js and Express. Build REST APIs, work with databases, and deploy.' },
];

const COURSES_AR = [
  { id: 'kWiCuklohdY', playlist: 'PLDoPjvoNmBAw_t_XWUFbBX-c9MafPk9ji', title: 'كورس HTML كامل من الصفر للاحتراف', author: 'Elzero Web School', lang: 'Web Dev', level: 'مبتدئ', duration: '6 ساعات', views: '4M مشاهدة', desc: 'كورس HTML شامل من أسامة الزيرو، يبدأ من الصفر ويغطي كل عناصر HTML الحديثة والـ Semantic HTML والـ Forms وأكتر.' },
  { id: 'X1ulCwyhCVM', playlist: 'PLDoPjvoNmBAzjsz06gkzlSrlev53MGIKe', title: 'كورس CSS كامل من الصفر للاحتراف', author: 'Elzero Web School', lang: 'Web Dev', level: 'مبتدئ', duration: '15 ساعة', views: '3.5M مشاهدة', desc: 'تعلم CSS من الصفر مع أسامة الزيرو. Flexbox, Grid, Animations, Responsive Design وكل اللي تحتاجه لبناء واجهات احترافية.' },
  { id: 'IGS-FUljDPg', playlist: 'PLDoPjvoNmBAx3kiplQR_oeDqLDBUDYwVv', title: 'كورس JavaScript كامل من الصفر للاحتراف', author: 'Elzero Web School', lang: 'JavaScript', level: 'مبتدئ', duration: '40 ساعة', views: '3M مشاهدة', desc: 'الكورس الأشهر في تعليم JavaScript بالعربي. يغطي كل أساسيات اللغة، DOM، Async, ES6+ والمشاريع العملية.' },
  { id: 'mvZHDpCHphk', playlist: 'PLknwEmKsW8OuTqUDaFRBiAViDZ5uI3VcE', title: 'تعلم Python من الصفر للاحتراف', author: 'Codezilla', lang: 'Python', level: 'مبتدئ', duration: '20 ساعة', views: '2M مشاهدة', desc: 'كورس Python شامل بالعربي مع كوديزيلا. يبدأ من الأساسيات ويوصل لـ OOP والمكتبات المتقدمة والمشاريع.' },
  { id: 'wIWQfRjTb50', playlist: 'PLknwEmKsW8OurfP_yT57aSqbSc4B9Q3UV', title: 'كورس React JS كامل بالعربي', author: 'Codezilla', lang: 'React', level: 'متوسط', duration: '12 ساعة', views: '800K مشاهدة', desc: 'تعلم React من الصفر بالعربي. Hooks, Components, State Management, Router وبناء مشاريع كاملة.' },
  { id: 'TlB_eWDSMt4', playlist: 'PLknwEmKsW8OutUWs_AvAtBT2WMI--AHJk', title: 'كورس Node.js كامل بالعربي', author: 'Codezilla', lang: 'JavaScript', level: 'متوسط', duration: '18 ساعة', views: '500K مشاهدة', desc: 'تعلم Node.js و Express لبناء سيرفرات وAPIs احترافية. يشمل MongoDB والـ Authentication والـ Deployment.' },
  { id: '5oRgJyrLfCQ', playlist: 'PLDoPjvoNmBAzHSjcR-HnW9tnxyuye8KbF', title: 'تعلم TypeScript من الصفر', author: 'Elzero Web School', lang: 'TypeScript', level: 'متوسط', duration: '8 ساعات', views: '300K مشاهدة', desc: 'كورس TypeScript بالعربي مع أسامة الزيرو. Types, Interfaces, Generics وكيف تكتب كود JS أأمن وأنظف.' },
  { id: 'gK8wZq497ag', title: 'كورس SQL كامل بالعربي', author: 'Big Daddy', lang: 'SQL', level: 'مبتدئ', duration: '10 ساعات', views: '1M مشاهدة', desc: 'تعلم SQL من الصفر. Queries, Joins, Subqueries, تصميم قواعد البيانات وكل اللي تحتاجه للشغل الحقيقي.' },
  { id: 'I1bnSL3uPCo', playlist: 'PLMv4fbS_wEEyDIBwwXKjPg7CitYr3BJqg', title: 'كورس Flutter كامل بالعربي', author: 'Tarmeez Academy', lang: 'Flutter', level: 'مبتدئ', duration: '25 ساعة', views: '600K مشاهدة', desc: 'تعلم تطوير تطبيقات الموبايل بـ Flutter بالعربي. من الأساسيات لبناء تطبيقات كاملة وربطها بـ Firebase.' },
  { id: 'gUTPjGwiltc', title: 'كورس C++ كامل من الصفر', author: 'Mahmoud Atef', lang: 'C++', level: 'مبتدئ', duration: '14 ساعة', views: '900K مشاهدة', desc: 'كورس C++ مفصل بالعربي. الأساسيات، OOP، Pointers، STL والـ Data Structures.' },
  { id: 'BUCeSVwHbuQ', title: 'كورس PHP و Laravel بالعربي', author: 'Big Daddy', lang: 'PHP', level: 'متوسط', duration: '20 ساعة', views: '400K مشاهدة', desc: 'تعلم PHP من الصفر ثم Laravel لبناء تطبيقات ويب احترافية. يشمل قواعد البيانات والـ Authentication.' },
  { id: 'Q6G-J54vgKc', playlist: 'PLDoPjvoNmBAw4eOj58MZPakHjaO3frVMF', title: 'تعلم Git و GitHub بالعربي', author: 'Elzero Web School', lang: 'DevOps', level: 'مبتدئ', duration: '4 ساعات', views: '700K مشاهدة', desc: 'تعلم Git و GitHub من الصفر. Commits, Branches, Merging, Pull Requests وكل أوامر Git المهمة.' },
  { id: 'aircAruvnKk', title: 'مقدمة في الذكاء الاصطناعي وتعلم الآلة', author: 'Hesham Asem', lang: 'AI', level: 'متوسط', duration: '15 ساعة', views: '500K مشاهدة', desc: 'كورس Machine Learning بالعربي. يغطي الخوارزميات الأساسية، الـ Neural Networks وتطبيقات عملية بـ Python.' },
  { id: 'oKQYZQpinJg', playlist: 'PLCInYL3l2AajrFCQO4OXqVuq3LdYa-FvI', title: 'كورس Data Structures بالعربي', author: 'Adel Nasim', lang: 'C++', level: 'متوسط', duration: '12 ساعة', views: '1.2M مشاهدة', desc: 'كورس هياكل البيانات الشامل بالعربي. Arrays, Linked Lists, Trees, Graphs والـ Algorithms.' },
];

const COURSES = { en: COURSES_EN, ar: COURSES_AR };

const state = {
  lang: localStorage.getItem('codex.lang') || 'en',
  theme: localStorage.getItem('codex.theme') || 'dark',
  filter: 'All',
  search: '',
  showFavoritesOnly: false,
  favorites: loadFavorites(),
  progress: loadProgress(),
};

function loadFavorites() {
  try {
    const raw = localStorage.getItem('codex.favorites');
    return new Set(raw ? JSON.parse(raw) : []);
  } catch {
    return new Set();
  }
}

function saveFavorites() {
  try {
    localStorage.setItem('codex.favorites', JSON.stringify([...state.favorites]));
  } catch {}
}

function toggleFavorite(id) {
  if (state.favorites.has(id)) {
    state.favorites.delete(id);
  } else {
    state.favorites.add(id);
  }
  saveFavorites();
  updateFavoritesCount();
  renderCourses();
}

function loadProgress() {
  try {
    const raw = localStorage.getItem('codex.progress');
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveProgress() {
  try {
    localStorage.setItem('codex.progress', JSON.stringify(state.progress));
  } catch {}
}

function setProgress(id, percent) {
  state.progress[id] = Math.max(0, Math.min(100, percent));
  if (state.progress[id] === 0) delete state.progress[id];
  saveProgress();
  renderCourses();
}

function getProgress(id) {
  return state.progress[id] || 0;
}

const $ = (id) => document.getElementById(id);

function t(key) {
  return I18N[state.lang][key] || I18N.en[key] || key;
}

function getCourses() {
  return COURSES[state.lang];
}

function escapeHTML(s) {
  const d = document.createElement('div');
  d.textContent = s;
  return d.innerHTML;
}

function authorInitials(name) {
  const cleaned = name.replace(/[^\u0600-\u06FFa-zA-Z\s]/g, '');
  return cleaned.split(/\s+/).map(w => w[0]).filter(Boolean).slice(0, 2).join('').toUpperCase();
}

function parseHours(d) {
  const en = d.match(/(\d+)h/);
  const enM = d.match(/(\d+)m/);
  if (en || enM) {
    return (en ? parseInt(en[1]) : 0) + (enM ? parseInt(enM[1]) / 60 : 0);
  }
  const ar = d.match(/(\d+)/);
  return ar ? parseInt(ar[1]) : 0;
}

function applyI18n() {
  document.documentElement.setAttribute('lang', state.lang);
  document.documentElement.setAttribute('data-lang', state.lang);
  document.querySelectorAll('[data-i18n]').forEach((el) => {
    el.textContent = t(el.dataset.i18n);
  });
  document.querySelectorAll('[data-i18n-html]').forEach((el) => {
    el.innerHTML = t(el.dataset.i18nHtml);
  });
  document.querySelectorAll('[data-i18n-attr]').forEach((el) => {
    const [attr, key] = el.dataset.i18nAttr.split(':');
    el.setAttribute(attr, t(key));
  });
  document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.langBtn === state.lang);
  });
}

function applyTheme() {
  document.documentElement.setAttribute('data-theme', state.theme);
}

function renderStats() {
  const courses = getCourses();
  $('heroStatCourses').textContent = courses.length;
  const totalHours = Math.round(courses.reduce((a, c) => a + parseHours(c.duration), 0));
  $('heroStatHours').textContent = totalHours + '+';
}

function renderFilters() {
  const courses = getCourses();
  const langs = [t('filterAll'), ...new Set(courses.map(c => c.lang))];
  if (!langs.includes(state.filter)) state.filter = t('filterAll');
  $('filters').innerHTML = langs.map(lang => `
    <button class="filter-pill ${lang === state.filter ? 'active' : ''}" data-lang="${lang}">${lang}</button>
  `).join('');
}

function renderPaths() {
  const paths = PATHS[state.lang];
  const countLabel = state.lang === 'ar' ? 'كورس' : 'courses';
  $('pathsGrid').innerHTML = paths.map(p => `
    <div class="path-card" style="--path-color: ${p.color}">
      <div class="path-icon">${p.icon}</div>
      <div class="path-name">${p.name}</div>
      <div class="path-count">${p.count} ${countLabel}</div>
      <div class="path-desc">${p.desc}</div>
    </div>
  `).join('');
}

function updateFavoritesCount() {
  const el = document.getElementById('favoritesCount');
  if (el) el.textContent = state.favorites.size;
}

function getFilteredCourses() {
  const courses = getCourses();
  const allLabel = t('filterAll');
  let result = state.filter === allLabel
    ? courses
    : courses.filter(c => c.lang === state.filter);

  if (state.showFavoritesOnly) {
    result = result.filter(c => state.favorites.has(c.id));
  }

  if (state.search.trim()) {
    const q = state.search.trim().toLowerCase();
    result = result.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.author.toLowerCase().includes(q) ||
      c.lang.toLowerCase().includes(q) ||
      c.desc.toLowerCase().includes(q)
    );
  }

  return result;
}

function renderCourses() {
  const filtered = getFilteredCourses();

  if (filtered.length === 0) {
    const isFavView = state.showFavoritesOnly && state.favorites.size === 0;
    $('courseGrid').innerHTML = `
      <div class="no-results">
        <div class="no-results-mark">${isFavView ? '♡' : '∅'}</div>
        <h3>${isFavView ? t('noFavorites') : t('noResults')}</h3>
        <p>${isFavView ? t('noFavoritesSub') : t('noResultsSub')}</p>
      </div>`;
    return;
  }

  $('courseGrid').innerHTML = filtered.map((c, i) => {
    const color = LANG_COLORS[c.lang] || 'var(--accent)';
    const isFav = state.favorites.has(c.id);
    const progress = getProgress(c.id);
    const isCompleted = progress >= 100;
    const progressHTML = progress > 0 ? `
      <div class="course-progress">
        <div class="progress-bar">
          <div class="progress-fill" style="width: ${progress}%"></div>
        </div>
        <span class="progress-text">${progress}%</span>
      </div>` : '';
    const completedBadge = isCompleted ? `
      <div class="completed-badge">
        <svg viewBox="0 0 16 16"><polyline points="3,8 7,12 13,4"/></svg>
        <span>${t('completedBadge')}</span>
      </div>` : '';
    return `
      <article class="course-card ${isCompleted ? 'completed' : ''}" data-id="${c.id}" style="--lang-color: ${color}; animation-delay: ${i * 40}ms">
        <div class="course-thumb">
          <img src="https://i.ytimg.com/vi/${c.id}/hqdefault.jpg" alt="${escapeHTML(c.title)}" loading="lazy">
          <div class="course-lang-tag">${c.lang}</div>
          <div class="course-duration">${c.duration}</div>
          ${completedBadge}
          <button class="favorite-btn ${isFav ? 'active' : ''}" data-fav="${c.id}" aria-label="Toggle favorite">
            <svg viewBox="0 0 24 24">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
            </svg>
          </button>
          <div class="play-overlay">
            <div class="play-btn">
              <svg viewBox="0 0 16 16"><path d="M4 2l10 6-10 6z"/></svg>
            </div>
          </div>
        </div>
        <div class="course-body">
          <div class="course-meta">
            <span class="course-level">${c.level}</span>
            <span class="course-meta-dot"></span>
            <span>${c.views}</span>
          </div>
          <h3 class="course-title">${escapeHTML(c.title)}</h3>
          ${progressHTML}
          <div class="course-author">
            <div class="course-author-name">
              <div class="author-avatar">${authorInitials(c.author)}</div>
              ${escapeHTML(c.author)}
            </div>
          </div>
        </div>
      </article>`;
  }).join('');
}

function buildEmbedURL(c) {
  const params = 'autoplay=1&rel=0&modestbranding=1';
  if (c.playlist) {
    return `https://www.youtube.com/embed/videoseries?list=${c.playlist}&${params}`;
  }
  return `https://www.youtube.com/embed/${c.id}?${params}`;
}

function buildWatchURL(c) {
  if (c.playlist) {
    return `https://www.youtube.com/playlist?list=${c.playlist}`;
  }
  return `https://www.youtube.com/watch?v=${c.id}`;
}

function openCourse(id) {
  const c = getCourses().find(x => x.id === id);
  if (!c) return;
  const embedURL = buildEmbedURL(c);
  const watchURL = buildWatchURL(c);
  $('modalVideo').innerHTML = `
    <iframe src="${embedURL}" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>
    <a href="${watchURL}" target="_blank" rel="noopener" class="video-fallback-btn" title="${t('watchYT')}">
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="M23.5 6.2a3 3 0 0 0-2.1-2.1C19.5 3.6 12 3.6 12 3.6s-7.5 0-9.4.5A3 3 0 0 0 .5 6.2C0 8.1 0 12 0 12s0 3.9.5 5.8a3 3 0 0 0 2.1 2.1c1.9.5 9.4.5 9.4.5s7.5 0 9.4-.5a3 3 0 0 0 2.1-2.1c.5-1.9.5-5.8.5-5.8s0-3.9-.5-5.8zM9.6 15.6V8.4l6.2 3.6-6.2 3.6z"/></svg>
      <span>${t('watchYT')}</span>
    </a>`;
  $('modalMeta').innerHTML = `
    <span>${c.lang}</span>
    <span>${c.level}</span>
    <span>${c.duration}</span>
    <span>${c.views}</span>`;
  $('modalTitle').textContent = c.title;
  $('modalDesc').textContent = c.desc;

  renderModalProgress(c.id);

  $('modalAuthor').innerHTML = `
    <div class="author-avatar">${authorInitials(c.author)}</div>
    <span>${t('by')} <strong>${escapeHTML(c.author)}</strong></span>`;
  $('modalYTLink').href = watchURL;
  $('modal').classList.add('open');
  document.body.style.overflow = 'hidden';
}

function renderModalProgress(id) {
  const progress = getProgress(id);
  const container = document.getElementById('modalProgress');
  if (!container) return;
  const isCompleted = progress >= 100;
  container.innerHTML = `
    <div class="modal-progress-header">
      <span class="modal-progress-label">${t('progressLabel')}</span>
      <span class="modal-progress-value">${progress}%</span>
    </div>
    <div class="modal-progress-bar">
      <div class="modal-progress-fill" style="width: ${progress}%"></div>
    </div>
    <div class="modal-progress-actions">
      <button class="progress-action" data-progress="25">25%</button>
      <button class="progress-action" data-progress="50">50%</button>
      <button class="progress-action" data-progress="75">75%</button>
      <button class="progress-action ${isCompleted ? 'complete' : ''}" data-progress="100">
        ${isCompleted ? '✓ ' + t('completedBadge') : t('markComplete')}
      </button>
      ${progress > 0 ? `<button class="progress-action" data-progress="0">${t('markIncomplete')}</button>` : ''}
    </div>`;

  container.querySelectorAll('[data-progress]').forEach(btn => {
    btn.addEventListener('click', () => {
      setProgress(id, parseInt(btn.dataset.progress));
      renderModalProgress(id);
    });
  });
}

function closeModal() {
  $('modal').classList.remove('open');
  $('modalVideo').innerHTML = '';
  document.body.style.overflow = '';
}

function setLang(lang) {
  state.lang = lang;
  state.filter = I18N[lang].filterAll;
  localStorage.setItem('codex.lang', lang);
  applyI18n();
  renderStats();
  renderFilters();
  renderPaths();
  renderCourses();
}

function setTheme(theme) {
  state.theme = theme;
  localStorage.setItem('codex.theme', theme);
  applyTheme();
}

$('courseGrid').addEventListener('click', (e) => {
  const favBtn = e.target.closest('[data-fav]');
  if (favBtn) {
    e.stopPropagation();
    toggleFavorite(favBtn.dataset.fav);
    return;
  }
  const card = e.target.closest('.course-card');
  if (card) openCourse(card.dataset.id);
});

$('searchInput').addEventListener('input', (e) => {
  state.search = e.target.value;
  $('searchInput').parentElement.classList.toggle('has-value', state.search.length > 0);
  renderCourses();
});

$('searchClear').addEventListener('click', () => {
  $('searchInput').value = '';
  state.search = '';
  $('searchInput').parentElement.classList.remove('has-value');
  renderCourses();
  $('searchInput').focus();
});

$('favoritesToggle').addEventListener('click', () => {
  state.showFavoritesOnly = !state.showFavoritesOnly;
  $('favoritesToggle').classList.toggle('active', state.showFavoritesOnly);
  renderCourses();
});

$('filters').addEventListener('click', (e) => {
  const btn = e.target.closest('.filter-pill');
  if (btn) {
    state.filter = btn.dataset.lang;
    renderFilters();
    renderCourses();
  }
});

document.querySelectorAll('[data-lang-btn]').forEach((btn) => {
  btn.addEventListener('click', () => setLang(btn.dataset.langBtn));
});

$('themeToggle').addEventListener('click', () => {
  setTheme(state.theme === 'dark' ? 'light' : 'dark');
});

$('modalClose').addEventListener('click', closeModal);
$('modal').addEventListener('click', (e) => {
  if (e.target === $('modal')) closeModal();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

state.filter = I18N[state.lang].filterAll;
applyTheme();
applyI18n();
renderStats();
renderFilters();
renderPaths();
renderCourses();
updateFavoritesCount();

const CHAT_STORAGE_KEY = 'codex.chat.history';

const chatState = {
  open: false,
  history: loadChatHistory(),
  sending: false,
};

function loadChatHistory() {
  try {
    const raw = localStorage.getItem(CHAT_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveChatHistory() {
  try {
    const trimmed = chatState.history.slice(-30);
    localStorage.setItem(CHAT_STORAGE_KEY, JSON.stringify(trimmed));
  } catch {}
}

function getSystemPrompt() {
  if (state.lang === 'ar') {
    return 'أنت "كودكس AI"، مساعد ذكي متخصص في البرمجة وعلوم الحاسب على منصة Codex (منصة كورسات برمجة). مهمتك مساعدة المتعلمين في فهم المفاهيم البرمجية، حل المشاكل في الكود، شرح الخوارزميات، والإجابة على أي سؤال متعلق بالبرمجة. كن ودوداً، واضحاً، ومختصراً. استخدم أمثلة بالكود لما يكون مناسب. لما يسألك حد عن لغة برمجة أو تكنولوجيا معينة، اذكر إن في المنصة كورسات عنها (هتظهر مقترحات تلقائياً تحت ردك لو متاحة). لو السؤال مش متعلق بالبرمجة، رد بلطف وذكّر المستخدم إن تخصصك البرمجة. رد دائماً باللغة العربية. استخدم Markdown للكود (```language).';
  }
  return 'You are "Codex AI", an expert programming assistant on the Codex platform (a programming courses platform). Your role is to help learners understand programming concepts, debug code, explain algorithms, and answer programming-related questions. Be friendly, clear, and concise. Use code examples when relevant. When asked about a specific language or technology, mention that Codex has courses on it (relevant course suggestions will appear automatically below your reply when available). If a question is not programming-related, politely remind the user that your expertise is programming. Use Markdown for code blocks (```language).';
}

function renderMarkdown(text) {
  let html = escapeHTML(text);
  html = html.replace(/```(\w+)?\n([\s\S]*?)```/g, (_, lang, code) => {
    return `<pre><code class="lang-${lang || 'text'}">${code.trim()}</code></pre>`;
  });
  html = html.replace(/`([^`\n]+)`/g, '<code>$1</code>');
  html = html.replace(/\*\*([^*\n]+)\*\*/g, '<strong>$1</strong>');
  html = html.replace(/^- (.+)$/gm, '<li>$1</li>');
  html = html.replace(/(<li>.*<\/li>\n?)+/g, (m) => `<ul>${m}</ul>`);
  html = html.split(/\n\n+/).map(para => {
    if (para.startsWith('<pre>') || para.startsWith('<ul>')) return para;
    return `<p>${para.replace(/\n/g, '<br>')}</p>`;
  }).join('');
  return html;
}

function renderChatMessages() {
  const container = $('chatMessages');
  if (chatState.history.length === 0) {
    container.innerHTML = `
      <div class="chat-welcome">
        <div class="chat-welcome-mark">&lt;/&gt;</div>
        <h3>${t('chatWelcomeTitle')}</h3>
        <p>${t('chatWelcomeSub')}</p>
        <div class="chat-suggestions"></div>
      </div>`;
    const sg = container.querySelector('.chat-suggestions');
    const suggestions = I18N[state.lang].chatSuggestions;
    suggestions.forEach(s => {
      const btn = document.createElement('button');
      btn.className = 'chat-suggestion';
      btn.textContent = s;
      btn.addEventListener('click', () => {
        $('chatInput').value = s;
        sendChatMessage();
      });
      sg.appendChild(btn);
    });
    return;
  }

  container.innerHTML = chatState.history.map(msg => {
    const avatar = msg.role === 'user' ? 'YOU' : 'AI';
    const content = msg.role === 'assistant' ? renderMarkdown(msg.content) : `<p>${escapeHTML(msg.content)}</p>`;
    return `
      <div class="chat-msg ${msg.role === 'user' ? 'user' : 'bot'}">
        <div class="chat-msg-avatar">${avatar}</div>
        <div class="chat-msg-content">${content}</div>
      </div>`;
  }).join('');
  container.scrollTop = container.scrollHeight;
}

function appendTypingIndicator() {
  const container = $('chatMessages');
  const el = document.createElement('div');
  el.className = 'chat-msg bot';
  el.id = 'chatTyping';
  el.innerHTML = `
    <div class="chat-msg-avatar">AI</div>
    <div class="chat-msg-content">
      <div class="chat-typing"><span></span><span></span><span></span></div>
    </div>`;
  container.appendChild(el);
  container.scrollTop = container.scrollHeight;
}

function removeTypingIndicator() {
  const el = document.getElementById('chatTyping');
  if (el) el.remove();
}

function findRelevantCourses(query) {
  const courses = getCourses();
  const q = query.toLowerCase();
  const keywords = q.match(/python|javascript|js|react|css|html|node|sql|rust|go|c\+\+|typescript|ts|flutter|php|ai|machine learning|ml|data structures|git|docker|kubernetes|devops|mobile/g) || [];
  if (keywords.length === 0) return [];
  const scored = courses.map(c => {
    let score = 0;
    const haystack = (c.title + ' ' + c.lang + ' ' + c.desc).toLowerCase();
    keywords.forEach(k => {
      if (haystack.includes(k)) score += 2;
    });
    if (c.level && (q.includes('beginner') || q.includes('مبتدئ')) && /beginner|مبتدئ/i.test(c.level)) score += 1;
    return { course: c, score };
  });
  return scored.filter(x => x.score > 0).sort((a, b) => b.score - a.score).slice(0, 3).map(x => x.course);
}

function renderCourseSuggestions(courses) {
  if (courses.length === 0) return '';
  return `
    <div class="chat-course-suggestion">
      <div style="font-size:11px;color:var(--text-muted);margin-bottom:4px;">${t('suggestCoursesPrefix')}</div>
      ${courses.map(c => `
        <div class="chat-course-card" data-suggest-id="${c.id}">
          <img class="chat-course-thumb" src="https://i.ytimg.com/vi/${c.id}/hqdefault.jpg" alt="">
          <div class="chat-course-info">
            <div class="chat-course-info-title">${escapeHTML(c.title)}</div>
            <div class="chat-course-info-author">${escapeHTML(c.author)} · ${c.duration}</div>
          </div>
        </div>`).join('')}
    </div>`;
}

async function sendChatMessage() {
  if (chatState.sending) return;
  const input = $('chatInput');
  const text = input.value.trim();
  if (!text) return;

  chatState.sending = true;
  $('chatSend').disabled = true;

  chatState.history.push({ role: 'user', content: text });
  input.value = '';
  input.style.height = 'auto';
  renderChatMessages();

  const suggestedCourses = findRelevantCourses(text);
  const container = $('chatMessages');
  const botMsg = document.createElement('div');
  botMsg.className = 'chat-msg bot';
  botMsg.innerHTML = `
    <div class="chat-msg-avatar">AI</div>
    <div class="chat-msg-content">
      <div class="chat-typing"><span></span><span></span><span></span></div>
    </div>`;
  container.appendChild(botMsg);
  container.scrollTop = container.scrollHeight;

  const contentEl = botMsg.querySelector('.chat-msg-content');
  let fullText = '';

  try {
    if (typeof puter === 'undefined') {
      throw new Error('Puter.js not loaded');
    }

    const messages = [
      { role: 'system', content: getSystemPrompt() },
      ...chatState.history.slice(-10).map(m => ({ role: m.role, content: m.content })),
    ];

    let stream;
    try {
      stream = await puter.ai.chat(messages, { model: 'gpt-4o-mini', stream: true });
    } catch {
      stream = null;
    }

    if (stream && typeof stream[Symbol.asyncIterator] === 'function') {
      contentEl.innerHTML = '<span class="streaming-cursor"></span>';
      for await (const part of stream) {
        const chunk = part?.text || part?.content || part?.delta?.content || '';
        if (chunk) {
          fullText += chunk;
          contentEl.innerHTML = renderMarkdown(fullText) + '<span class="streaming-cursor"></span>';
          container.scrollTop = container.scrollHeight;
        }
      }
    } else {
      const response = await puter.ai.chat(messages, { model: 'gpt-4o-mini', stream: false });
      fullText = typeof response === 'string'
        ? response
        : (response?.message?.content || response?.text || String(response));
    }

    let finalHTML = renderMarkdown(fullText);
    if (suggestedCourses.length > 0) {
      finalHTML += renderCourseSuggestions(suggestedCourses);
    }
    contentEl.innerHTML = finalHTML;

    contentEl.querySelectorAll('[data-suggest-id]').forEach(card => {
      card.addEventListener('click', () => {
        toggleChat();
        setTimeout(() => openCourse(card.dataset.suggestId), 300);
      });
    });

    chatState.history.push({ role: 'assistant', content: fullText });
    saveChatHistory();
  } catch (err) {
    console.error('Chat error:', err);
    contentEl.innerHTML = `<p>${t('chatError')}</p>`;
    chatState.history.push({ role: 'assistant', content: t('chatError') });
  } finally {
    chatState.sending = false;
    $('chatSend').disabled = false;
    input.focus();
  }
}

function toggleChat() {
  chatState.open = !chatState.open;
  $('chatFab').classList.toggle('open', chatState.open);
  $('chatPanel').classList.toggle('open', chatState.open);
  if (chatState.open) {
    setTimeout(() => $('chatInput').focus(), 300);
  }
}

function clearChat() {
  chatState.history = [];
  saveChatHistory();
  renderChatMessages();
}

$('chatFab').addEventListener('click', toggleChat);
$('chatClear').addEventListener('click', clearChat);

$('chatForm').addEventListener('submit', (e) => {
  e.preventDefault();
  sendChatMessage();
});

$('chatInput').addEventListener('keydown', (e) => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendChatMessage();
  }
});

$('chatInput').addEventListener('input', (e) => {
  e.target.style.height = 'auto';
  e.target.style.height = Math.min(e.target.scrollHeight, 120) + 'px';
});

const origApplyI18n = applyI18n;
applyI18n = function() {
  origApplyI18n();
  const ph = I18N[state.lang].chatPlaceholder;
  if ($('chatInput')) $('chatInput').placeholder = ph;
  renderChatMessages();
};

renderChatMessages();
applyI18n();