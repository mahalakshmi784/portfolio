// 1. Theme Toggle (Default: Light)
const htmlEl = document.documentElement;
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('portfolio-theme') || 'light';
htmlEl.setAttribute('data-theme', savedTheme);

themeToggle.addEventListener('click', () => {
  const next = htmlEl.getAttribute('data-theme') === 'light' ? 'dark' : 'light';
  htmlEl.setAttribute('data-theme', next);
  localStorage.setItem('portfolio-theme', next);
});

// Toast Helper
const toastEl = document.getElementById('toast');
let toastTimer;
function showToast(msg) {
  toastEl.textContent = msg;
  toastEl.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
}

// 2. Desktop Custom Cursor Ring & Magnetic Hover
const cursorRing = document.getElementById('cursorRing');
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  window.addEventListener('mousemove', (e) => {
    cursorRing.style.left = `${e.clientX}px`;
    cursorRing.style.top = `${e.clientY}px`;
  });

  document.querySelectorAll('.magnetic').forEach((btn) => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = (e.clientX - rect.left - rect.width / 2) * 0.16;
      const y = (e.clientY - rect.top - rect.height / 2) * 0.16;
      btn.style.transform = `translate(${x}px, ${y}px)`;
    });
    btn.addEventListener('mouseleave', () => {
      btn.style.transform = '';
    });
  });
}

// 3. Scroll Progress, Navbar State, Active Section & Back-to-Top
const navbarWrap = document.getElementById('navbar');
const scrollProgress = document.getElementById('scrollProgress');
const scrollTopBtn = document.getElementById('scrollTopBtn');
const footerTopBtn = document.getElementById('footerTopBtn');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  navbarWrap.classList.toggle('scrolled', y > 40);
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = `${docHeight > 0 ? (y / docHeight) * 100 : 0}%`;
  scrollTopBtn.classList.toggle('visible', y > 420);
});

scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
footerTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const navLinks = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle('active', link.getAttribute('href') === `#${entry.target.id}`);
        });
      }
    });
  },
  { rootMargin: '-40% 0px -50% 0px' }
);
document.querySelectorAll('main section[id]').forEach((sec) => sectionObserver.observe(sec));

// 4. Mobile Drawer
const hamburgerBtn = document.getElementById('hamburgerBtn');
const mobileDrawer = document.getElementById('mobileDrawer');
const drawerBackdrop = document.getElementById('drawerBackdrop');
const drawerClose = document.getElementById('drawerClose');

function closeDrawer() {
  mobileDrawer.classList.remove('open');
  drawerBackdrop.classList.remove('open');
  mobileDrawer.setAttribute('aria-hidden', 'true');
}

hamburgerBtn.addEventListener('click', () => {
  mobileDrawer.classList.add('open');
  drawerBackdrop.classList.add('open');
  mobileDrawer.setAttribute('aria-hidden', 'false');
});
drawerClose.addEventListener('click', closeDrawer);
drawerBackdrop.addEventListener('click', closeDrawer);
document.querySelectorAll('.drawer-link').forEach((link) => link.addEventListener('click', closeDrawer));

// 5. Rotating Hero Role
const roles = ['Full Stack Developer', 'Java & Spring Boot Engineer', 'AI & LLM Systems Builder'];
let roleIdx = 0;
const rotatingRole = document.getElementById('rotatingRole');
setInterval(() => {
  roleIdx = (roleIdx + 1) % roles.length;
  rotatingRole.style.opacity = '0';
  setTimeout(() => {
    rotatingRole.textContent = roles[roleIdx];
    rotatingRole.style.opacity = '1';
  }, 200);
}, 3200);

// 6. About Me Interactive Story Tabs & Know More Drawer
const storyContent = {
  journey: {
    title: 'From Core Computer Science to Full-Stack & AI Systems',
    p1: 'As an Information Technology graduate (2022–2026) from Vignan’s Lara Institute of Technology and Science (CGPA: 8.3), I built a strong foundation in OOP, DBMS, REST APIs, and modern web interfaces.',
    p2: 'At Codegnan IT Solutions, I completed hands-on Java Full Stack Development training—building end-to-end applications connecting responsive frontends to Java/Spring Boot backends and MySQL databases.'
  },
  education: {
    title: 'Academic Rigor & Verified Certifications',
    p1: 'Earned B.Tech in Information Technology (CGPA: 8.3) alongside industry-recognized certifications in Java Full Stack Development (Codegnan IT Solutions) and Java & Python Programming (NPTEL).',
    p2: 'My core strengths include structured debugging, troubleshooting, API integration, and leading collaborative engineering teams.'
  },
  goals: {
    title: 'Building Reliable Web Apps & Grounded AI',
    p1: 'I am seeking a Full Stack Developer role where I can contribute to production Java/Spring Boot or React/Node.js teams while continuing to learn from experienced engineers.',
    p2: 'I am especially excited by AI-driven applications like LLM-KGMQA, where Large Language Models are grounded with Knowledge Graphs for trustworthy results.'
  }
};

const storyPanel = document.getElementById('storyPanel');
function renderStory(key = 'journey') {
  const s = storyContent[key];
  storyPanel.innerHTML = `<h3>${s.title}</h3><p>${s.p1}</p><p>${s.p2}</p>`;
}
renderStory('journey');

document.querySelectorAll('.story-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.story-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    renderStory(tab.dataset.story);
  });
});

const knowMoreBtn = document.getElementById('knowMoreBtn');
const knowMoreDrawer = document.getElementById('knowMoreDrawer');
knowMoreBtn.addEventListener('click', () => {
  const open = knowMoreDrawer.classList.toggle('open');
  knowMoreDrawer.setAttribute('aria-hidden', String(!open));
});

// 7. Interactive Skill Showcase (NO invented percentages)
const skillsData = [
  { name: 'Java & Advanced Java', cat: 'languages', tone: 'tone-lavender', label: 'Programming', detail: 'Core OOP, collections (ArrayList), exception handling, and backend logic for Flight Finder & enterprise labs.' },
  { name: 'Python', cat: 'languages', tone: 'tone-lavender', label: 'Programming', detail: 'NPTEL-certified programming used for data processing and AI/LLM research workflows.' },
  { name: 'JavaScript (ES6+) & TypeScript', cat: 'languages', tone: 'tone-lavender', label: 'Programming', detail: 'Interactive DOM logic, async API integration, and strongly-typed frontend components.' },
  { name: 'SQL', cat: 'languages', tone: 'tone-lavender', label: 'Programming', detail: 'Relational schema design, joins, indexing, and structured data retrieval.' },

  { name: 'React.js', cat: 'frontend', tone: 'tone-sky', label: 'Frontend', detail: 'Component-driven UIs, state management, and responsive single-page experiences.' },
  { name: 'HTML5 & CSS3', cat: 'frontend', tone: 'tone-sky', label: 'Frontend', detail: 'Semantic markup, modern Flexbox/Grid layouts, glassmorphism, and responsive web interfaces.' },
  { name: 'Responsive Web Design', cat: 'frontend', tone: 'tone-sky', label: 'Frontend', detail: 'Mobile-first layouts tested across desktop, tablet, and smartphone viewports.' },

  { name: 'Spring Boot', cat: 'backend', tone: 'tone-sage', label: 'Backend', detail: 'Building layered RESTful services, controllers, and database-backed Java applications.' },
  { name: 'Node.js', cat: 'backend', tone: 'tone-sage', label: 'Backend', detail: 'Server-side JavaScript runtime for REST APIs and full-stack web services.' },
  { name: 'RESTful APIs & JSON', cat: 'backend', tone: 'tone-sage', label: 'Backend', detail: 'Designing clean HTTP endpoints, request/response contracts, and frontend-backend integration.' },

  { name: 'MySQL & DBMS', cat: 'database', tone: 'tone-peach', label: 'Database', detail: 'Relational database modeling, CRUD queries, and backend persistence.' },
  { name: 'MongoDB (NoSQL)', cat: 'database', tone: 'tone-peach', label: 'Database', detail: 'Document-oriented storage for flexible JSON-like application schemas.' },

  { name: 'Git & GitHub', cat: 'tools', tone: 'tone-blush', label: 'Tools & Cloud', detail: 'Branching, pull requests, collaborative version control, and repository management.' },
  { name: 'AWS Cloud Platform', cat: 'tools', tone: 'tone-blush', label: 'Tools & Cloud', detail: 'Cloud fundamentals for deploying and scaling modern web applications.' },
  { name: 'Debugging & Troubleshooting', cat: 'tools', tone: 'tone-blush', label: 'Tools & Cloud', detail: 'Systematic root-cause analysis across frontend UI, Java logic, and API layers.' }
];

const skillsGrid = document.getElementById('skillsGrid');
const skillDetailText = document.getElementById('skillDetailText');

function renderSkills(cat = 'all') {
  const list = cat === 'all' ? skillsData : skillsData.filter((s) => s.cat === cat);
  skillsGrid.innerHTML = list
    .map(
      (s) => `
      <button type="button" class="skill-item-card glass-card" data-skill="${s.name}">
        <span class="skill-cat-tag ${s.tone}">${s.label}</span>
        <h4>${s.name}</h4>
        <span class="skill-hint">Click for details →</span>
      </button>
    `
    )
    .join('');

  document.querySelectorAll('.skill-item-card').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.skill-item-card').forEach((c) => c.classList.remove('selected'));
      card.classList.add('selected');
      const found = skillsData.find((s) => s.name === card.dataset.skill);
      if (found) {
        skillDetailText.innerHTML = `<strong>${found.name}:</strong> ${found.detail}`;
      }
    });
  });
}
renderSkills();

document.querySelectorAll('[data-skill-cat]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-skill-cat]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderSkills(btn.dataset.skillCat);
  });
});

// 8. Projects Showcase & Case Study Modal
const projectsData = [
  {
    id: 'llm-kgmqa',
    cats: ['ai'],
    tag: 'AI & Knowledge Graphs',
    tone: 'linear-gradient(135deg, #ede7ff, #e6f2fc)',
    metric: '98% Accuracy · 95% F1',
    title: 'LLM-KGMQA',
    subtitle: 'Multilingual Medical Intelligence System',
    description:
      'Engineered a medical question-answering system that pairs Large Language Models with Knowledge Graphs using ICD-10, ICD-11, and SNOMED CT standards so answers are grounded in verified medical data.',
    contribution:
      'Helped build the 4-step pipeline (medical term extraction, standard code mapping, Knowledge Graph retrieval, and grounded answer generation) and presented the work in technical paper presentations.',
    features: [
      '4-step grounded retrieval pipeline reducing LLM hallucinations.',
      'Multilingual query processing mapped to ICD-10, ICD-11, and SNOMED CT.',
      'Benchmarked at 98% accuracy, 95% F1-score, 91.2% EM, 0.97 nDCG, and 720 ms latency.'
    ],
    tech: ['LLMs', 'Knowledge Graphs', 'ICD-10', 'ICD-11', 'SNOMED CT', 'Python'],
    github: 'https://github.com/mahalakshmi784'
  },
  {
    id: 'flight-finder',
    cats: ['java', 'frontend'],
    tag: 'Full Stack Java',
    tone: 'linear-gradient(135deg, #fef0e6, #fce8ef)',
    metric: 'Team Lead (4 Members)',
    title: 'Flight Finder System',
    subtitle: 'Full-Stack Flight Search & Filtering Application',
    description:
      'Designed and built a flight search web application where users enter source, destination, and journey date to view matching flights with fast filtering.',
    contribution:
      'Served as Team Lead for a 4-member team—building responsive HTML/CSS/JS pages, implementing Java ArrayList & JSON search logic, and coordinating frontend-backend integration and debugging.',
    features: [
      'Clean flight search UI by source, destination, and journey date.',
      'Structured flight retrieval using Java ArrayList and JSON data management.',
      'End-to-end team coordination and systematic troubleshooting.'
    ],
    tech: ['Java', 'HTML5', 'CSS3', 'JavaScript', 'JSON', 'ArrayList'],
    github: 'https://github.com/mahalakshmi784'
  },
  {
    id: 'codegnan-suite',
    cats: ['java', 'frontend'],
    tag: 'Java Full Stack',
    tone: 'linear-gradient(135deg, #e6f4ec, #ede7ff)',
    metric: 'End-to-End Training',
    title: 'Java Full Stack Web Labs',
    subtitle: 'Codegnan IT Solutions Capstone & Practice Apps',
    description:
      'Collection of end-to-end web applications built during Java Full Stack Development training, uniting responsive interfaces with Java/Spring Boot APIs and MySQL.',
    contribution:
      'Implemented OOP backend logic, RESTful endpoints, MySQL persistence, and managed source code with Git and GitHub.',
    features: [
      'Responsive frontend interfaces connected to Java REST APIs.',
      'MySQL database integration with structured CRUD operations.',
      'Version-controlled workflows with Git and GitHub.'
    ],
    tech: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'HTML/CSS/JS', 'Git'],
    github: 'https://github.com/mahalakshmi784'
  }
];

const worksGrid = document.getElementById('worksGrid');
const projectModal = document.getElementById('projectModal');
const projectModalBody = document.getElementById('projectModalBody');

function renderProjects(filter = 'all') {
  const list = filter === 'all' ? projectsData : projectsData.filter((p) => p.cats.includes(filter));
  worksGrid.innerHTML = list
    .map(
      (p) => `
      <article class="project-card glass-card" data-id="${p.id}">
        <div class="project-visual" style="background: ${p.tone};">
          <span class="badge-pill">${p.tag}</span>
          <strong style="font-family: 'JetBrains Mono', monospace; font-size: 0.85rem; color: var(--ink-primary);">${p.metric}</strong>
        </div>
        <div class="project-body">
          <h3>${p.title}</h3>
          <p>${p.subtitle}</p>
          <div class="tech-tags">
            ${p.tech.map((t) => `<span class="tech-pill">${t}</span>`).join('')}
          </div>
          <div class="project-actions">
            <span style="font-size: 0.84rem; font-weight: 700; color: var(--lavender-deep);">View Project Details →</span>
            <a href="${p.github}" target="_blank" rel="noopener" class="btn btn-secondary btn-sm" onclick="event.stopPropagation()">GitHub ↗</a>
          </div>
        </div>
      </article>
    `
    )
    .join('');

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => {
      const p = projectsData.find((item) => item.id === card.dataset.id);
      if (!p) return;
      projectModalBody.innerHTML = `
        <span class="badge-pill">${p.tag}</span>
        <h2 style="margin: 0.75rem 0 0.25rem;">${p.title}</h2>
        <p style="color: var(--ink-muted); margin: 0 0 1rem; font-weight: 600;">${p.subtitle} · ${p.metric}</p>
        <p style="color: var(--ink-secondary);">${p.description}</p>
        <h4 style="margin: 1rem 0 0.4rem;">My Contribution</h4>
        <p style="color: var(--ink-secondary); margin-top: 0;">${p.contribution}</p>
        <h4 style="margin: 1rem 0 0.4rem;">Key Features</h4>
        <ul style="padding-left: 1.2rem; color: var(--ink-secondary); margin-top: 0;">
          ${p.features.map((f) => `<li style="margin-bottom: 0.35rem;">${f}</li>`).join('')}
        </ul>
        <div class="tech-tags" style="margin-top: 1rem;">
          ${p.tech.map((t) => `<span class="tech-pill">${t}</span>`).join('')}
        </div>
        <div style="margin-top: 1.25rem;">
          <a href="${p.github}" target="_blank" rel="noopener" class="btn btn-primary btn-sm">View GitHub Profile ↗</a>
        </div>
      `;
      projectModal.classList.add('open');
      projectModal.setAttribute('aria-hidden', 'false');
    });
  });
}
renderProjects();

document.querySelectorAll('[data-proj-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-proj-filter]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.projFilter);
  });
});

document.getElementById('closeProjectModal').addEventListener('click', () => {
  projectModal.classList.remove('open');
  projectModal.setAttribute('aria-hidden', 'true');
});
projectModal.addEventListener('click', (e) => {
  if (e.target === projectModal) projectModal.classList.remove('open');
});

// 9. Resume Modal
const resumeModal = document.getElementById('resumeModal');
document.getElementById('openResumeBtn').addEventListener('click', () => {
  resumeModal.classList.add('open');
  resumeModal.setAttribute('aria-hidden', 'false');
});
document.getElementById('closeResumeModal').addEventListener('click', () => {
  resumeModal.classList.remove('open');
  resumeModal.setAttribute('aria-hidden', 'true');
});
resumeModal.addEventListener('click', (e) => {
  if (e.target === resumeModal) resumeModal.classList.remove('open');
});

// 10. Full-Screen Interactive HIRE ME Experience
const hireModal = document.getElementById('hireModal');
const hireStepChoose = document.getElementById('hireStepChoose');
const hireStepForm = document.getElementById('hireStepForm');
const hireModeTag = document.getElementById('hireModeTag');
const hireGreeting = document.getElementById('hireGreeting');
const hireIntro = document.getElementById('hireIntro');
const hireFormStatus = document.getElementById('hireFormStatus');

const hireModes = {
  hire: {
    tag: 'Hire Me · Full-Time / Entry-Level',
    greeting: 'Ready to contribute from day one!',
    intro: 'I am actively looking for Full Stack / Java Developer roles in Hyderabad, hybrid, or remote teams. Share your role details below.'
  },
  opportunity: {
    tag: 'Discuss an Opportunity',
    greeting: "Let's talk about your team & vision!",
    intro: 'Tell me about the position, interview process, or schedule a quick introductory chat via email.'
  },
  collaborate: {
    tag: "Let's Collaborate",
    greeting: 'Excited to build something impactful!',
    intro: 'Whether it is a Java/React web app or an AI/LLM prototype, I would love to collaborate with you.'
  }
};

function openHireModal() {
  hireStepChoose.classList.remove('hidden');
  hireStepForm.classList.add('hidden');
  hireFormStatus.textContent = '';
  hireModal.classList.add('open');
  hireModal.setAttribute('aria-hidden', 'false');
}

function closeHireModal() {
  hireModal.classList.remove('open');
  hireModal.setAttribute('aria-hidden', 'true');
}

document.querySelectorAll('.open-hire-modal').forEach((btn) => btn.addEventListener('click', () => {
  closeDrawer();
  openHireModal();
}));
document.getElementById('closeHireModal').addEventListener('click', closeHireModal);
hireModal.addEventListener('click', (e) => {
  if (e.target === hireModal) closeHireModal();
});

document.querySelectorAll('[data-hire-mode]').forEach((card) => {
  card.addEventListener('click', () => {
    const m = hireModes[card.dataset.hireMode];
    hireModeTag.textContent = m.tag;
    hireGreeting.textContent = m.greeting;
    hireIntro.textContent = m.intro;
    hireStepChoose.classList.add('hidden');
    hireStepForm.classList.remove('hidden');
  });
});

document.getElementById('hireBackBtn').addEventListener('click', () => {
  hireStepForm.classList.add('hidden');
  hireStepChoose.classList.remove('hidden');
});

document.getElementById('hireContactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('hName').value.trim();
  const email = document.getElementById('hEmail').value.trim();
  const msg = document.getElementById('hMessage').value.trim();

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !msg) {
    hireFormStatus.style.color = '#c53030';
    hireFormStatus.textContent = 'Please enter your name, a valid email, and a short message.';
    return;
  }

  const subject = encodeURIComponent(`[Portfolio] ${hireModeTag.textContent} — ${name}`);
  const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
  window.location.href = `mailto:chadalawadamahalakshmi78@gmail.com?subject=${subject}&body=${body}`;
  hireFormStatus.style.color = 'var(--sage-ink)';
  hireFormStatus.textContent = 'Opening your email app to send directly to chadalawadamahalakshmi78@gmail.com (or click Copy Email).';
});

// Copy Email Helper
document.querySelectorAll('.copy-email-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('chadalawadamahalakshmi78@gmail.com');
      showToast('Copied chadalawadamahalakshmi78@gmail.com');
    } catch {
      showToast('Email: chadalawadamahalakshmi78@gmail.com');
    }
  });
});

// 11. Contact Form (Honest mailto compose + validation)
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('cName').value.trim();
  const email = document.getElementById('cEmail').value.trim();
  const subject = document.getElementById('cSubject').value.trim();
  const message = document.getElementById('cMessage').value.trim();

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !subject || !message) {
    formStatus.style.color = '#c53030';
    formStatus.textContent = 'Please complete all required fields with a valid email address.';
    return;
  }

  const mailSubject = encodeURIComponent(`[Portfolio] ${subject}`);
  const mailBody = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
  window.location.href = `mailto:chadalawadamahalakshmi78@gmail.com?subject=${mailSubject}&body=${mailBody}`;
  formStatus.style.color = 'var(--sage-ink)';
  formStatus.textContent = 'Opening your email client to send this message to chadalawadamahalakshmi78@gmail.com.';
});

// 12. FAQ Section
const faqs = [
  {
    q: 'What roles is Mahalakshmi looking for?',
    a: 'Full Stack Developer, Java Full Stack Developer, or Software Engineer roles (on-site in Hyderabad, hybrid, or remote).'
  },
  {
    q: 'What is her core technology stack?',
    a: 'Java, Advanced Java, Spring Boot, Node.js, HTML5, CSS3, JavaScript, TypeScript, React.js, MySQL, MongoDB, Git/GitHub, and AWS.'
  },
  {
    q: 'What makes LLM-KGMQA stand out?',
    a: 'It pairs Large Language Models with Knowledge Graphs (ICD-10, ICD-11, SNOMED CT) via a 4-step pipeline so medical answers come from verified clinical data.'
  },
  {
    q: 'Does she have team leadership experience?',
    a: 'Yes—she served as Team Lead for a 4-member team on the Flight Finder System, coordinating frontend, Java backend logic, and debugging.'
  }
];

const faqQuestions = document.getElementById('faqQuestions');
const faqAnswerPanel = document.getElementById('faqAnswerPanel');
function renderFaq(idx = 0) {
  faqQuestions.innerHTML = faqs
    .map((f, i) => `<button class="faq-q-btn ${i === idx ? 'active' : ''}" data-idx="${i}">${f.q}</button>`)
    .join('');
  faqAnswerPanel.innerHTML = `<h4>${faqs[idx].q}</h4><p>${faqs[idx].a}</p>`;
  document.querySelectorAll('.faq-q-btn').forEach((btn) => {
    btn.addEventListener('click', () => renderFaq(Number(btn.dataset.idx)));
  });
}
renderFaq(0);

// 13. Floating Assistant Widget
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
  let reply = 'You can email Mahalakshmi at chadalawadamahalakshmi78@gmail.com or click "Hire Me" for an interactive intro.';
  if (lower.includes('skill') || lower.includes('stack') || lower.includes('java')) {
    reply = 'Core skills: Java, Spring Boot, Node.js, React.js, TypeScript, HTML/CSS, MySQL, MongoDB, Git, and AWS.';
  } else if (lower.includes('llm') || lower.includes('project') || lower.includes('kgmqa')) {
    reply = 'LLM-KGMQA integrates LLMs with ICD-10/11 & SNOMED CT Knowledge Graphs (98% accuracy, 95% F1). Flight Finder is a Java + JS flight search app.';
  } else if (lower.includes('work') || lower.includes('hire') || lower.includes('open')) {
    reply = 'Yes! Mahalakshmi is available for Full Stack / Java Developer opportunities.';
  }

  setTimeout(() => {
    const botDiv = document.createElement('div');
    botDiv.className = 'chat-msg bot';
    botDiv.textContent = reply;
    chatbotMessages.appendChild(botDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }, 220);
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

// 14. Scroll Reveal Observer
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  },
  { threshold: 0.08 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Close modals on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    closeHireModal();
    projectModal.classList.remove('open');
    resumeModal.classList.remove('open');
    closeDrawer();
  }
});
