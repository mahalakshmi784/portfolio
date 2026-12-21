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

// Initialize Bootstrap Tooltips & Toast
document.querySelectorAll('[data-bs-toggle="tooltip"]').forEach((el) => new bootstrap.Tooltip(el));
const liveToast = new bootstrap.Toast(document.getElementById('liveToast'), { delay: 2600 });
const toastBody = document.getElementById('toastBody');
function showToast(msg) {
  toastBody.textContent = msg;
  liveToast.show();
}

// 2. Scroll Progress, Active Nav & Back-to-Top
const scrollProgress = document.getElementById('scrollProgress');
const scrollTopBtn = document.getElementById('scrollTopBtn');
const footerTopBtn = document.getElementById('footerTopBtn');

window.addEventListener('scroll', () => {
  const y = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  scrollProgress.style.width = `${docHeight > 0 ? (y / docHeight) * 100 : 0}%`;
  scrollTopBtn.classList.toggle('visible', y > 400);
});

scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
footerTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const navLinks = document.querySelectorAll('.navbar-glass .nav-link');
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

// Close Bootstrap Offcanvas when clicking a mobile nav link
const mobileNavEl = document.getElementById('mobileNav');
document.querySelectorAll('.mobile-nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    const instance = bootstrap.Offcanvas.getInstance(mobileNavEl);
    if (instance) instance.hide();
  });
});

// 3. Rotating Hero Role
const roles = ['Full Stack Developer', 'Java & Spring Boot Engineer', 'AI & LLM Systems Builder'];
let roleIdx = 0;
const rotatingRole = document.getElementById('rotatingRole');
setInterval(() => {
  roleIdx = (roleIdx + 1) % roles.length;
  rotatingRole.style.opacity = '0';
  setTimeout(() => {
    rotatingRole.textContent = roles[roleIdx];
    rotatingRole.style.opacity = '1';
  }, 180);
}, 3200);

// 4. About Me Interactive Story Tabs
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
  storyPanel.innerHTML = `<h4 class="fw-bold mb-2">${s.title}</h4><p class="text-muted-custom mb-2">${s.p1}</p><p class="text-muted-custom mb-0">${s.p2}</p>`;
}
renderStory('journey');

document.querySelectorAll('.story-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.story-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    renderStory(tab.dataset.story);
  });
});

// 5. Interactive Skill Showcase (5 categories, no fake percentages)
const skillsData = [
  { name: 'Java & Advanced Java', cat: 'languages', label: 'Programming', detail: 'Core OOP, collections (ArrayList), exception handling, and backend logic for Flight Finder & enterprise labs.' },
  { name: 'Python', cat: 'languages', label: 'Programming', detail: 'NPTEL-certified programming used for data processing and AI/LLM research workflows.' },
  { name: 'JavaScript (ES6+) & TypeScript', cat: 'languages', label: 'Programming', detail: 'Interactive DOM logic, async API integration, and strongly-typed frontend components.' },
  { name: 'SQL', cat: 'languages', label: 'Programming', detail: 'Relational schema design, joins, indexing, and structured data retrieval.' },

  { name: 'React.js', cat: 'frontend', label: 'Frontend', detail: 'Component-driven UIs, state management, and responsive single-page experiences.' },
  { name: 'HTML5 & CSS3', cat: 'frontend', label: 'Frontend', detail: 'Semantic markup, Bootstrap 5 responsive grids, modern CSS, and clean UI design.' },
  { name: 'Responsive Web Design', cat: 'frontend', label: 'Frontend', detail: 'Mobile-first layouts tested across desktop, tablet, and smartphone viewports.' },

  { name: 'Spring Boot', cat: 'backend', label: 'Backend', detail: 'Building layered RESTful services, controllers, and database-backed Java applications.' },
  { name: 'Node.js', cat: 'backend', label: 'Backend', detail: 'Server-side JavaScript runtime for REST APIs and full-stack web services.' },
  { name: 'RESTful APIs & JSON', cat: 'backend', label: 'Backend', detail: 'Designing clean HTTP endpoints, request/response contracts, and frontend-backend integration.' },

  { name: 'MySQL & DBMS', cat: 'database', label: 'Database', detail: 'Relational database modeling, CRUD queries, and backend persistence.' },
  { name: 'MongoDB (NoSQL)', cat: 'database', label: 'Database', detail: 'Document-oriented storage for flexible JSON-like application schemas.' },

  { name: 'Git & GitHub', cat: 'tools', label: 'Tools & Cloud', detail: 'Branching, pull requests, collaborative version control, and repository management.' },
  { name: 'AWS Cloud Platform', cat: 'tools', label: 'Tools & Cloud', detail: 'Cloud fundamentals for deploying and scaling modern web applications.' },
  { name: 'Debugging & Troubleshooting', cat: 'tools', label: 'Tools & Cloud', detail: 'Systematic root-cause analysis across frontend UI, Java logic, and API layers.' }
];

const skillsGrid = document.getElementById('skillsGrid');
const skillDetailText = document.getElementById('skillDetailText');

function renderSkills(cat = 'all') {
  const list = cat === 'all' ? skillsData : skillsData.filter((s) => s.cat === cat);
  skillsGrid.innerHTML = list
    .map(
      (s) => `
      <div class="col-sm-6 col-lg-3">
        <button type="button" class="skill-card-btn h-100" data-skill="${s.name}">
          <span class="soft-badge mb-2">${s.label}</span>
          <h6 class="fw-bold mb-1">${s.name}</h6>
          <span class="small text-muted-custom">Click for details →</span>
        </button>
      </div>
    `
    )
    .join('');

  document.querySelectorAll('.skill-card-btn').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.skill-card-btn').forEach((c) => c.classList.remove('selected'));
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

// 6. Projects Data, Bootstrap Carousel & Filterable Cards
const projectsData = [
  {
    id: 'llm-kgmqa',
    cats: ['ai'],
    tag: 'AI & Knowledge Graphs',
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

const carouselInner = document.getElementById('carouselInner');
carouselInner.innerHTML = projectsData
  .map(
    (p, idx) => `
    <div class="carousel-item ${idx === 0 ? 'active' : ''}">
      <div class="carousel-slide-card">
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
          <span class="soft-badge">${p.tag}</span>
          <span class="font-monospace small fw-semibold" style="color: var(--accent-deep);">${p.metric}</span>
        </div>
        <h3 class="fw-bold mb-1">${p.title} — ${p.subtitle}</h3>
        <p class="text-muted-custom mb-3" style="max-width: 720px;">${p.description}</p>
        <div class="d-flex flex-wrap gap-2 mb-3">
          ${p.tech.map((t) => `<span class="tech-pill">${t}</span>`).join('')}
        </div>
        <div>
          <button class="btn btn-accent btn-sm open-project-modal" data-id="${p.id}" type="button">
            View Project Details →
          </button>
        </div>
      </div>
    </div>
  `
  )
  .join('');

const worksGrid = document.getElementById('worksGrid');
const projectModal = new bootstrap.Modal(document.getElementById('projectModal'));
const projectModalBody = document.getElementById('projectModalBody');

function openProjectDetails(id) {
  const p = projectsData.find((item) => item.id === id);
  if (!p) return;
  projectModalBody.innerHTML = `
    <span class="soft-badge mb-2">${p.tag}</span>
    <h3 class="fw-bold mb-1">${p.title}</h3>
    <p class="text-muted-custom fw-semibold mb-3">${p.subtitle} · ${p.metric}</p>
    <p class="text-muted-custom">${p.description}</p>
    <h6 class="fw-bold mt-3">My Contribution</h6>
    <p class="text-muted-custom">${p.contribution}</p>
    <h6 class="fw-bold mt-3">Key Features</h6>
    <ul class="text-muted-custom">
      ${p.features.map((f) => `<li class="mb-1">${f}</li>`).join('')}
    </ul>
    <div class="d-flex flex-wrap gap-2 my-3">
      ${p.tech.map((t) => `<span class="tech-pill">${t}</span>`).join('')}
    </div>
    <a href="${p.github}" target="_blank" rel="noopener" class="btn btn-accent btn-sm">View GitHub Profile ↗</a>
  `;
  projectModal.show();
}

function renderProjects(filter = 'all') {
  const list = filter === 'all' ? projectsData : projectsData.filter((p) => p.cats.includes(filter));
  worksGrid.innerHTML = list
    .map(
      (p) => `
      <div class="col-md-6 col-lg-4">
        <article class="glass-panel project-card" data-id="${p.id}">
          <div class="project-banner">
            <span class="soft-badge align-self-start">${p.tag}</span>
            <strong class="font-monospace small" style="color: var(--accent-deep);">${p.metric}</strong>
          </div>
          <div class="p-4 d-flex flex-column flex-grow-1">
            <h4 class="h5 fw-bold mb-1">${p.title}</h4>
            <p class="small text-muted-custom mb-3">${p.subtitle}</p>
            <div class="d-flex flex-wrap gap-1 mb-3">
              ${p.tech.map((t) => `<span class="tech-pill">${t}</span>`).join('')}
            </div>
            <div class="mt-auto d-flex justify-content-between align-items-center">
              <span class="small fw-bold" style="color: var(--accent-deep);">View Details →</span>
              <a href="${p.github}" target="_blank" rel="noopener" class="btn btn-soft-outline btn-sm" onclick="event.stopPropagation()">GitHub ↗</a>
            </div>
          </div>
        </article>
      </div>
    `
    )
    .join('');

  document.querySelectorAll('.project-card').forEach((card) => {
    card.addEventListener('click', () => openProjectDetails(card.dataset.id));
  });
}
renderProjects();

document.querySelectorAll('.open-project-modal').forEach((btn) => {
  btn.addEventListener('click', () => openProjectDetails(btn.dataset.id));
});

document.querySelectorAll('[data-proj-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-proj-filter]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.projFilter);
  });
});

// 7. Bootstrap Accordion FAQ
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

document.getElementById('faqAccordion').innerHTML = faqs
  .map(
    (f, i) => `
    <div class="accordion-item">
      <h2 class="accordion-header">
        <button class="accordion-button ${i === 0 ? '' : 'collapsed'}" type="button" data-bs-toggle="collapse" data-bs-target="#faqCol${i}">
          ${f.q}
        </button>
      </h2>
      <div id="faqCol${i}" class="accordion-collapse collapse ${i === 0 ? 'show' : ''}" data-bs-parent="#faqAccordion">
        <div class="accordion-body">${f.a}</div>
      </div>
    </div>
  `
  )
  .join('');

// 8. Interactive 3-Step Hire Me Modal (Bootstrap Modal)
const hireModal = new bootstrap.Modal(document.getElementById('hireModal'));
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

document.querySelectorAll('.open-hire-modal').forEach((btn) => {
  btn.addEventListener('click', () => {
    const offcanvas = bootstrap.Offcanvas.getInstance(mobileNavEl);
    if (offcanvas) offcanvas.hide();
    hireStepChoose.classList.remove('d-none');
    hireStepForm.classList.add('d-none');
    hireFormStatus.textContent = '';
    hireModal.show();
  });
});

document.querySelectorAll('[data-hire-mode]').forEach((card) => {
  card.addEventListener('click', () => {
    const m = hireModes[card.dataset.hireMode];
    hireModeTag.textContent = m.tag;
    hireGreeting.textContent = m.greeting;
    hireIntro.textContent = m.intro;
    hireStepChoose.classList.add('d-none');
    hireStepForm.classList.remove('d-none');
  });
});

document.getElementById('hireBackBtn').addEventListener('click', () => {
  hireStepForm.classList.add('d-none');
  hireStepChoose.classList.remove('d-none');
});

document.getElementById('hireContactForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('hName').value.trim();
  const email = document.getElementById('hEmail').value.trim();
  const msg = document.getElementById('hMessage').value.trim();

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !msg) {
    hireFormStatus.style.color = '#dc2626';
    hireFormStatus.textContent = 'Please enter your name, a valid email, and a short message.';
    return;
  }

  const subject = encodeURIComponent(`[Portfolio] ${hireModeTag.textContent} — ${name}`);
  const body = encodeURIComponent(`From: ${name} (${email})\n\n${msg}`);
  window.location.href = `mailto:chadalawadamahalakshmi78@gmail.com?subject=${subject}&body=${body}`;
  hireFormStatus.style.color = '#16a34a';
  hireFormStatus.textContent = 'Opening your email app to send directly to chadalawadamahalakshmi78@gmail.com.';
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

// 9. Contact Form
const contactForm = document.getElementById('contactForm');
const formStatus = document.getElementById('formStatus');
contactForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('cName').value.trim();
  const email = document.getElementById('cEmail').value.trim();
  const subject = document.getElementById('cSubject').value.trim();
  const message = document.getElementById('cMessage').value.trim();

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !subject || !message) {
    formStatus.style.color = '#dc2626';
    formStatus.textContent = 'Please complete all required fields with a valid email address.';
    return;
  }

  const mailSubject = encodeURIComponent(`[Portfolio] ${subject}`);
  const mailBody = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
  window.location.href = `mailto:chadalawadamahalakshmi78@gmail.com?subject=${mailSubject}&body=${mailBody}`;
  formStatus.style.color = '#16a34a';
  formStatus.textContent = 'Opening your email client to send this message to chadalawadamahalakshmi78@gmail.com.';
});

// 10. Floating Assistant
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
  }, 200);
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

// 11. Scroll Reveal Observer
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
