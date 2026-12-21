// Theme Toggle
const htmlEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

const savedTheme = localStorage.getItem('portfolio-theme') || 'dark';
htmlEl.setAttribute('data-theme', savedTheme);
themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';

themeToggle.addEventListener('click', () => {
  const next = htmlEl.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
  themeIcon.textContent = next === 'dark' ? '☀️' : '🌙';
});

// Custom Cursor Ring
const cursorRing = document.getElementById('cursorRing');
window.addEventListener('mousemove', (e) => {
  cursorRing.style.left = `${e.clientX}px`;
  cursorRing.style.top = `${e.clientY}px`;
});

// Navbar Hide on Scroll Down + Scroll Progress + Scroll Top
const navbar = document.getElementById('navbar');
const scrollProgress = document.getElementById('scrollProgress');
const scrollTopBtn = document.getElementById('scrollTopBtn');
let lastScrollY = window.scrollY;

window.addEventListener('scroll', () => {
  const currentY = window.scrollY;
  if (currentY > lastScrollY && currentY > 120) {
    navbar.classList.add('hidden');
  } else {
    navbar.classList.remove('hidden');
  }
  lastScrollY = currentY;

  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (currentY / docHeight) * 100 : 0;
  scrollProgress.style.width = `${progress}%`;

  if (currentY > 400) {
    scrollTopBtn.classList.add('visible');
  } else {
    scrollTopBtn.classList.remove('visible');
  }
});

scrollTopBtn.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

// Mobile Drawer
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const drawerClose = document.getElementById('drawerClose');

function closeDrawer() {
  mobileDrawer.classList.remove('open');
  drawerBackdrop.classList.remove('open');
}

hamburgerBtn.addEventListener('click', () => {
  mobileDrawer.classList.add('open');
  drawerBackdrop.classList.add('open');
});
drawerClose.addEventListener('click', closeDrawer);
drawerBackdrop.addEventListener('click', closeDrawer);
document.querySelectorAll('.drawer-link').forEach((link) => {
  link.addEventListener('click', closeDrawer);
});

// Rotating Hero Role
const roles = [
  'Java Full Stack Developer',
  'AI & LLM Enthusiast',
  'Backend & API Architect'
];
let roleIdx = 0;
const rotatingRole = document.getElementById('rotatingRole');
setInterval(() => {
  roleIdx = (roleIdx + 1) % roles.length;
  rotatingRole.textContent = roles[roleIdx];
}, 3000);

// Skills Data & Filtering
const skillsData = [
  { name: 'Java & Advanced Java', pct: 92, cat: 'backend' },
  { name: 'Spring Boot & REST APIs', pct: 88, cat: 'backend' },
  { name: 'Object-Oriented Programming', pct: 90, cat: 'backend' },
  { name: 'Node.js', pct: 80, cat: 'backend' },
  { name: 'HTML5 & CSS3', pct: 94, cat: 'frontend' },
  { name: 'JavaScript (ES6+)', pct: 88, cat: 'frontend' },
  { name: 'React.js & TypeScript', pct: 82, cat: 'frontend' },
  { name: 'SQL & MySQL', pct: 90, cat: 'data' },
  { name: 'MongoDB (NoSQL)', pct: 82, cat: 'data' },
  { name: 'Git, GitHub & AWS', pct: 85, cat: 'data' }
];

const skillsGrid = document.getElementById('skillsGrid');
function renderSkills(filter = 'all') {
  const filtered = filter === 'all' ? skillsData : skillsData.filter((s) => s.cat === filter);
  skillsGrid.innerHTML = filtered
    .map(
      (s) => `
      <div class="skill-card glass-card">
        <div class="skill-top">
          <span>${s.name}</span>
          <span class="skill-pct">${s.pct}%</span>
        </div>
        <div class="skill-track">
          <div class="skill-fill" style="width: ${s.pct}%"></div>
        </div>
      </div>
    `
    )
    .join('');
}
renderSkills();

document.querySelectorAll('.tab-btn').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.tab-btn').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderSkills(btn.dataset.filter);
  });
});

// Projects Data & Modal
const projectsData = [
  {
    id: 'llm-kgmqa',
    tag: 'AI & Knowledge Graphs',
    metric: '98% Accuracy',
    title: 'LLM-KGMQA',
    subtitle: 'LLM-based Medical Question Answering System',
    description:
      'Engineered a medical question-answering system integrating Large Language Models with Knowledge Graphs using ICD-10, ICD-11, and SNOMED CT clinical standards.',
    highlights: [
      'Implemented multilingual query processing and knowledge graph-based retrieval.',
      'Achieved 98% accuracy and 95% F1-score across clinical benchmarks.',
      'Benchmarked retrieval performance: EM (91.2%), nDCG (0.97), and 720 ms response latency.',
      'Presented in technical paper presentations.'
    ],
    tech: ['LLMs', 'Knowledge Graphs', 'ICD-10', 'ICD-11', 'SNOMED CT', 'Python']
  },
  {
    id: 'flight-finder',
    tag: 'Full Stack Java',
    metric: 'Team Lead (4)',
    title: 'Flight Finder',
    subtitle: 'Flight Search & Filtering Application',
    description:
      'Designed and developed a responsive flight search application using HTML, CSS, JavaScript, and Java with structured JSON and ArrayList data management.',
    highlights: [
      'Led a 4-member team, coordinating development and frontend-backend integration.',
      'Implemented fast flight search, filtering, and data retrieval using Java ArrayList and JSON.',
      'Streamlined flight information retrieval for improved usability and search efficiency.'
    ],
    tech: ['Java', 'HTML5', 'CSS3', 'JavaScript', 'JSON', 'ArrayList']
  },
  {
    id: 'fullstack-training',
    tag: 'Enterprise Web',
    metric: 'End-to-End',
    title: 'Java Full Stack Suite',
    subtitle: 'Codegnan IT Solutions Capstone & Labs',
    description:
      'End-to-end web applications built during Java Full Stack Development training, connecting responsive UIs with Spring Boot REST APIs and MySQL.',
    highlights: [
      'Built RESTful APIs with Spring Boot and Object-Oriented Java.',
      'Integrated MySQL & MongoDB databases with clean CRUD operations.',
      'Managed source code with Git & GitHub and performed systematic debugging.'
    ],
    tech: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'React.js', 'Git']
  }
];

const worksGrid = document.getElementById('worksGrid');
worksGrid.innerHTML = projectsData
  .map(
    (p) => `
    <article class="work-card glass-card" data-id="${p.id}">
      <div class="work-banner">
        <span class="work-tag">${p.tag}</span>
        <div class="work-metric">${p.metric}</div>
      </div>
      <div class="work-body">
        <h3 class="work-title">${p.title} <span>↗</span></h3>
        <p class="work-desc">${p.subtitle}</p>
      </div>
    </article>
  `
  )
  .join('');

const projectModal = document.getElementById('projectModal');
const projectModalBody = document.getElementById('projectModalBody');
const closeProjectModal = document.getElementById('closeProjectModal');

document.querySelectorAll('.work-card').forEach((card) => {
  card.addEventListener('click', () => {
    const p = projectsData.find((item) => item.id === card.dataset.id);
    if (!p) return;
    projectModalBody.innerHTML = `
      <span class="work-tag">${p.tag}</span>
      <h2 style="margin: 0.75rem 0 0.4rem; color: var(--accent);">${p.title}</h2>
      <p style="color: var(--text-muted); margin-bottom: 1rem;">${p.description}</p>
      <h4 style="margin-bottom: 0.5rem;">Key Highlights</h4>
      <ul style="padding-left: 1.25rem; color: var(--emerald); display: flex; flex-direction: column; gap: 0.4rem;">
        ${p.highlights.map((h) => `<li><span style="color: var(--text);">${h}</span></li>`).join('')}
      </ul>
      <div class="modal-tech-list">
        ${p.tech.map((t) => `<span class="tech-pill">${t}</span>`).join('')}
      </div>
    `;
    projectModal.classList.add('open');
  });
});

closeProjectModal.addEventListener('click', () => projectModal.classList.remove('open'));
projectModal.addEventListener('click', (e) => {
  if (e.target === projectModal) projectModal.classList.remove('open');
});

// Resume Modal
const resumeModal = document.getElementById('resumeModal');
document.getElementById('openResumeBtn').addEventListener('click', () => resumeModal.classList.add('open'));
document.getElementById('aboutResumeBtn').addEventListener('click', () => resumeModal.classList.add('open'));
document.getElementById('closeResumeModal').addEventListener('click', () => resumeModal.classList.remove('open'));
resumeModal.addEventListener('click', (e) => {
  if (e.target === resumeModal) resumeModal.classList.remove('open');
});

// FAQ Section
const faqs = [
  {
    q: 'What roles am I looking for?',
    a: 'I am actively seeking Java Full Stack Developer, Backend Developer (Java/Spring Boot), or Software Engineer roles where I can build reliable web applications and AI-driven solutions.'
  },
  {
    q: 'What is my core tech stack?',
    a: 'My primary stack includes Java, Advanced Java, Spring Boot, RESTful APIs, HTML, CSS, JavaScript, React.js, SQL/MySQL, MongoDB, Git/GitHub, and AWS.'
  },
  {
    q: 'Tell me about the LLM-KGMQA project.',
    a: 'LLM-KGMQA is a medical question-answering system integrating LLMs with Knowledge Graphs (ICD-10, ICD-11, SNOMED CT). It achieved 98% accuracy, 95% F1-score, 91.2% EM, 0.97 nDCG, and 720 ms latency.'
  },
  {
    q: 'Do I have team leadership experience?',
    a: 'Yes! I served as Team Lead for a 4-member team on the Flight Finder project, coordinating development, data management, and integration.'
  },
  {
    q: 'Where am I located and am I open to relocate?',
    a: 'I am based in Hyderabad, India, and I am open to on-site, hybrid, or remote opportunities.'
  }
];

const faqQuestions = document.getElementById('faqQuestions');
const faqAnswerPanel = document.getElementById('faqAnswerPanel');

function renderFaq(activeIdx = 0) {
  faqQuestions.innerHTML = faqs
    .map(
      (f, i) => `
      <button class="faq-q-btn ${i === activeIdx ? 'active' : ''}" data-idx="${i}">
        ${f.q}
      </button>
    `
    )
    .join('');

  faqAnswerPanel.innerHTML = `
    <h4>${faqs[activeIdx].q}</h4>
    <p>${faqs[activeIdx].a}</p>
  `;

  document.querySelectorAll('.faq-q-btn').forEach((btn) => {
    btn.addEventListener('click', () => renderFaq(Number(btn.dataset.idx)));
  });
}
renderFaq(0);

// Contact Form
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  formStatus.textContent = 'Thank you! Your message has been received. Mahalakshmi will get back to you soon.';
  contactForm.reset();
});

// Chatbot Widget
const chatbotFab = document.getElementById('chatbotFab');
const chatbotWindow = document.getElementById('chatbotWindow');
const chatbotClose = document.getElementById('chatbotClose');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotForm = document.getElementById('chatbotForm');
const chatbotInput = document.getElementById('chatbotInput');

chatbotFab.addEventListener('click', () => chatbotWindow.classList.toggle('open'));
chatbotClose.addEventListener('click', () => chatbotWindow.classList.remove('open'));

function replyToUser(text) {
  const userDiv = document.createElement('div');
  userDiv.className = 'chat-msg user';
  userDiv.textContent = text;
  chatbotMessages.appendChild(userDiv);

  const lower = text.toLowerCase();
  let reply = 'Thanks for reaching out! You can email Mahalakshmi at chadalawadamahalakshmi78@gmail.com or call +91-9390979849.';
  if (lower.includes('skill') || lower.includes('stack') || lower.includes('java')) {
    reply = 'Core skills: Java, Spring Boot, REST APIs, React.js, JavaScript, TypeScript, MySQL, MongoDB, Git, and AWS.';
  } else if (lower.includes('llm') || lower.includes('project') || lower.includes('kgmqa')) {
    reply = 'LLM-KGMQA achieved 98% accuracy & 95% F1-score! Flight Finder was built with Java, JSON, and ArrayList.';
  } else if (lower.includes('work') || lower.includes('hire') || lower.includes('available')) {
    reply = 'Yes! Mahalakshmi is open to Java Full Stack Developer roles in Hyderabad or remote/hybrid.';
  }

  setTimeout(() => {
    const botDiv = document.createElement('div');
    botDiv.className = 'chat-msg bot';
    botDiv.textContent = reply;
    chatbotMessages.appendChild(botDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }, 250);
}

document.querySelectorAll('.preset-chip').forEach((chip) => {
  chip.addEventListener('click', () => replyToUser(chip.textContent));
});

chatbotForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const val = chatbotInput.value.trim();
  if (!val) return;
  chatbotInput.value = '';
  replyToUser(val);
});

// Scroll Reveal Observer
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.1 }
);

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
