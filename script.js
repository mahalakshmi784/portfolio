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
  scrollTopBtn.classList.toggle('visible', y > 380);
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

const mobileNavEl = document.getElementById('mobileNav');
document.querySelectorAll('.mobile-nav-link').forEach((link) => {
  link.addEventListener('click', () => {
    const instance = bootstrap.Offcanvas.getInstance(mobileNavEl);
    if (instance) instance.hide();
  });
});

// 3. Rotating Hero Role
const roles = ['Full Stack Developer', 'Java & Spring Boot Engineer', 'AI & LLM Builder'];
let roleIdx = 0;
const rotatingRole = document.getElementById('rotatingRole');
setInterval(() => {
  roleIdx = (roleIdx + 1) % roles.length;
  rotatingRole.style.opacity = '0';
  setTimeout(() => {
    rotatingRole.textContent = roles[roleIdx];
    rotatingRole.style.opacity = '1';
  }, 180);
}, 3000);

// 4. Concise About Story Tabs
const storyContent = {
  journey: {
    title: 'Core CS to Full-Stack & AI',
    text: 'B.Tech IT graduate (8.3 CGPA) from Vignan’s Lara Institute. Trained in Java Full Stack Development at Codegnan IT Solutions—building end-to-end apps with Java, Spring Boot, React.js, and MySQL.'
  },
  strengths: {
    title: 'Problem Solving & Team Leadership',
    text: 'Led a 4-member team on Flight Finder, aligning UI with Java backend logic. Strong in OOP, REST APIs, Git workflows, and systematic debugging.'
  },
  goals: {
    title: 'Impactful Web Apps & Grounded AI',
    text: 'Seeking a Full Stack Developer role to build reliable products and explore Knowledge-Graph-grounded AI systems like LLM-KGMQA.'
  }
};

const storyPanel = document.getElementById('storyPanel');
function renderStory(key = 'journey') {
  const s = storyContent[key];
  storyPanel.innerHTML = `<h4 class="h5 fw-bold mb-2">${s.title}</h4><p class="text-muted-custom mb-0">${s.text}</p>`;
}
renderStory('journey');

document.querySelectorAll('.story-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.story-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    renderStory(tab.dataset.story);
  });
});

// 5. Skills Showcase
const skillsData = [
  { name: 'Java & Advanced Java', cat: 'languages', label: 'Language', detail: 'OOP, collections (ArrayList), and backend logic for Flight Finder & Spring Boot services.' },
  { name: 'Python', cat: 'languages', label: 'Language', detail: 'NPTEL-certified programming for AI/LLM and data workflows.' },
  { name: 'JavaScript & TypeScript', cat: 'languages', label: 'Language', detail: 'Modern ES6+, async APIs, and type-safe UI components.' },
  { name: 'SQL', cat: 'languages', label: 'Language', detail: 'Schema design, joins, and structured data queries.' },
  { name: 'React.js', cat: 'frontend', label: 'Frontend', detail: 'Reusable UI components and responsive SPAs.' },
  { name: 'HTML5, CSS3 & Bootstrap', cat: 'frontend', label: 'Frontend', detail: 'Responsive grids, glassmorphism, and accessible layouts.' },
  { name: 'Spring Boot', cat: 'backend', label: 'Backend', detail: 'Layered RESTful APIs and database-backed Java services.' },
  { name: 'Node.js & REST APIs', cat: 'backend', label: 'Backend', detail: 'Clean HTTP endpoints, JSON contracts, and API integration.' },
  { name: 'MySQL & MongoDB', cat: 'database', label: 'Database', detail: 'Relational SQL and NoSQL document persistence.' },
  { name: 'Git, GitHub & AWS', cat: 'tools', label: 'Cloud & Tools', detail: 'Version control, debugging, and cloud deployment fundamentals.' }
];

const skillsGrid = document.getElementById('skillsGrid');
const skillDetailText = document.getElementById('skillDetailText');

function renderSkills(cat = 'all') {
  const list = cat === 'all' ? skillsData : skillsData.filter((s) => s.cat === cat);
  skillsGrid.innerHTML = list
    .map(
      (s) => `
      <div class="col-6 col-md-4 col-lg-3">
        <button type="button" class="skill-card-btn h-100" data-skill="${s.name}">
          <span class="soft-badge mb-2">${s.label}</span>
          <h6 class="fw-bold mb-0">${s.name}</h6>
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
      if (found) skillDetailText.innerHTML = `<strong>${found.name}:</strong> ${found.detail}`;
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

// 6. Projects, Carousel & Interactive 4-Step Pipeline
const projectsData = [
  {
    id: 'llm-kgmqa',
    cats: ['ai'],
    tag: 'AI & Knowledge Graphs',
    metric: '98% Accuracy · 95% F1',
    title: 'LLM-KGMQA',
    subtitle: 'Multilingual Medical Intelligence System',
    description: 'Pairs Large Language Models with clinical Knowledge Graphs (ICD-10, ICD-11, SNOMED CT) to ground answers in verified medical data.',
    contribution: 'Built the 4-step retrieval pipeline and presented the research in technical paper presentations.',
    features: ['98% accuracy, 95% F1-score', '91.2% EM, 0.97 nDCG, 720 ms latency', 'Multilingual clinical query support'],
    tech: ['LLMs', 'Knowledge Graphs', 'ICD-10/11', 'SNOMED CT', 'Python'],
    github: 'https://github.com/mahalakshmi784'
  },
  {
    id: 'flight-finder',
    cats: ['java', 'frontend'],
    tag: 'Full Stack Java',
    metric: 'Team Lead (4 Devs)',
    title: 'Flight Finder System',
    subtitle: 'Flight Search & Filtering Web App',
    description: 'Full-stack flight search application using HTML, CSS, JavaScript, and Java (ArrayList & JSON) for fast route filtering.',
    contribution: 'Led a 4-member team—building UI pages, Java search logic, and frontend-backend integration.',
    features: ['Search by source, destination & date', 'Java ArrayList & JSON data handling', 'End-to-end team coordination'],
    tech: ['Java', 'HTML5', 'CSS3', 'JavaScript', 'JSON'],
    github: 'https://github.com/mahalakshmi784'
  },
  {
    id: 'codegnan-suite',
    cats: ['java', 'frontend'],
    tag: 'Java Full Stack',
    metric: 'Codegnan Capstone',
    title: 'Java Full Stack Web Labs',
    subtitle: 'End-to-End Spring Boot & MySQL Apps',
    description: 'Web applications built during Codegnan training connecting responsive interfaces with Java/Spring Boot REST APIs and MySQL.',
    contribution: 'Implemented OOP backend services, CRUD APIs, MySQL schemas, and Git version control.',
    features: ['Spring Boot RESTful endpoints', 'MySQL CRUD persistence', 'Responsive frontend integration'],
    tech: ['Java', 'Spring Boot', 'REST APIs', 'MySQL', 'Git'],
    github: 'https://github.com/mahalakshmi784'
  }
];

document.getElementById('carouselInner').innerHTML = projectsData
  .map(
    (p, idx) => `
    <div class="carousel-item ${idx === 0 ? 'active' : ''}">
      <div class="carousel-slide-card">
        <div class="d-flex justify-content-between align-items-center flex-wrap gap-2 mb-2">
          <span class="soft-badge">${p.tag}</span>
          <span class="font-monospace small fw-semibold" style="color: var(--accent-deep);">${p.metric}</span>
        </div>
        <h3 class="fw-bold mb-1">${p.title} — ${p.subtitle}</h3>
        <p class="text-muted-custom mb-3" style="max-width: 680px;">${p.description}</p>
        <div>
          <button class="btn btn-accent btn-sm open-project-modal" data-id="${p.id}" type="button">
            View Details →
          </button>
        </div>
      </div>
    </div>
  `
  )
  .join('');

const pipelineDetails = [
  'Step 1 — Medical Term Extraction: Identifies clinical entities and symptoms from multilingual user queries.',
  'Step 2 — Standard Code Mapping: Normalizes extracted terms to ICD-10, ICD-11, and SNOMED CT clinical ontologies.',
  'Step 3 — Knowledge Graph Retrieval: Queries verified medical graph relationships in ~720 ms (0.97 nDCG).',
  'Step 4 — Grounded Answer Generation: Synthesizes accurate, citation-backed responses (98% accuracy, 95% F1).'
];
const pipelineDesc = document.getElementById('pipelineDesc');
pipelineDesc.textContent = pipelineDetails[0];
document.querySelectorAll('.pipeline-step').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.pipeline-step').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    pipelineDesc.textContent = pipelineDetails[Number(btn.dataset.pipe)];
  });
});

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
    <h6 class="fw-bold mt-3">Contribution</h6>
    <p class="text-muted-custom">${p.contribution}</p>
    <ul class="text-muted-custom">${p.features.map((f) => `<li>${f}</li>`).join('')}</ul>
    <div class="d-flex flex-wrap gap-2 my-3">${p.tech.map((t) => `<span class="tech-pill">${t}</span>`).join('')}</div>
    <a href="${p.github}" target="_blank" rel="noopener" class="btn btn-accent btn-sm">GitHub Profile ↗</a>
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
            <div class="d-flex flex-wrap gap-1 mb-3">${p.tech.map((t) => `<span class="tech-pill">${t}</span>`).join('')}</div>
            <div class="mt-auto d-flex justify-content-between align-items-center">
              <span class="small fw-bold" style="color: var(--accent-deep);">Details →</span>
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
document.querySelectorAll('.open-project-modal').forEach((btn) => btn.addEventListener('click', () => openProjectDetails(btn.dataset.id)));
document.querySelectorAll('[data-proj-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-proj-filter]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.projFilter);
  });
});

// 7. Command Palette (Ctrl+K)
const cmdModal = new bootstrap.Modal(document.getElementById('cmdModal'));
const cmdSearchInput = document.getElementById('cmdSearchInput');
const cmdList = document.getElementById('cmdList');
const commands = [
  { label: 'Go to Projects', action: () => document.querySelector('#works').scrollIntoView({ behavior: 'smooth' }) },
  { label: 'Go to Skills', action: () => document.querySelector('#skills').scrollIntoView({ behavior: 'smooth' }) },
  { label: 'Open Hire Me Experience', action: () => openHireModal() },
  { label: 'Copy Email (chadalawadamahalakshmi78@gmail.com)', action: () => copyEmail() },
  { label: 'Toggle Light / Dark Theme', action: () => themeToggle.click() }
];

function renderCommands(q = '') {
  const filtered = commands.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));
  cmdList.innerHTML = filtered
    .map((c, idx) => `<button type="button" class="list-group-item list-group-item-action bg-transparent border-0" data-cmd="${idx}">${c.label}</button>`)
    .join('');
  cmdList.querySelectorAll('[data-cmd]').forEach((el) => {
    el.addEventListener('click', () => {
      cmdModal.hide();
      filtered[Number(el.dataset.cmd)].action();
    });
  });
}

document.getElementById('openCmdBtn').addEventListener('click', () => {
  renderCommands();
  cmdModal.show();
  setTimeout(() => cmdSearchInput.focus(), 200);
});
cmdSearchInput.addEventListener('input', (e) => renderCommands(e.target.value));
document.addEventListener('keydown', (e) => {
  if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
    e.preventDefault();
    renderCommands();
    cmdModal.show();
    setTimeout(() => cmdSearchInput.focus(), 200);
  }
});

// 8. Real Email Delivery via FormSubmit AJAX + Honest Status
async function sendDirectEmail({ name, email, subject, message }) {
  const res = await fetch('https://formsubmit.co/ajax/chadalawadamahalakshmi78@gmail.com', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({ name, email, _subject: subject, message })
  });
  if (!res.ok) throw new Error('Delivery failed');
  const data = await res.json();
  if (data.success !== 'true' && data.success !== true) throw new Error('Service rejected');
  return data;
}

// 9. Hire Me 3-Step Modal
const hireModal = new bootstrap.Modal(document.getElementById('hireModal'));
const hireStepChoose = document.getElementById('hireStepChoose');
const hireStepForm = document.getElementById('hireStepForm');
const hireModeTag = document.getElementById('hireModeTag');
const hireGreeting = document.getElementById('hireGreeting');
const hireIntro = document.getElementById('hireIntro');
const hireFormStatus = document.getElementById('hireFormStatus');

const hireModes = {
  hire: { tag: 'Hire Me', greeting: 'Ready to contribute from day one!', intro: 'Share your Full Stack / Java role details below.' },
  opportunity: { tag: 'Opportunity', greeting: "Let's discuss your team!", intro: 'Share interview or role details to schedule a call.' },
  collaborate: { tag: 'Collaborate', greeting: 'Excited to build together!', intro: 'Tell me about your web or AI project.' }
};

function openHireModal() {
  const offcanvas = bootstrap.Offcanvas.getInstance(mobileNavEl);
  if (offcanvas) offcanvas.hide();
  hireStepChoose.classList.remove('d-none');
  hireStepForm.classList.add('d-none');
  hireFormStatus.textContent = '';
  hireModal.show();
}

document.querySelectorAll('.open-hire-modal').forEach((btn) => btn.addEventListener('click', openHireModal));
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

document.getElementById('hireContactForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('hName').value.trim();
  const email = document.getElementById('hEmail').value.trim();
  const message = document.getElementById('hMessage').value.trim();
  const btn = document.getElementById('hireSubmitBtn');

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !message) {
    hireFormStatus.style.color = '#dc2626';
    hireFormStatus.textContent = 'Please enter your name, valid email, and message.';
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Sending...';
  try {
    await sendDirectEmail({ name, email, subject: `[Portfolio Hire Me] ${hireModeTag.textContent} — ${name}`, message });
    hireFormStatus.style.color = '#16a34a';
    hireFormStatus.textContent = 'Message sent directly to Mahalakshmi! Thank you.';
    e.target.reset();
  } catch {
    hireFormStatus.style.color = '#dc2626';
    hireFormStatus.innerHTML = `Could not reach mail relay. <a href="mailto:chadalawadamahalakshmi78@gmail.com?subject=${encodeURIComponent(hireModeTag.textContent)}&body=${encodeURIComponent(message)}">Click to send via Email App</a>.`;
  } finally {
    btn.disabled = false;
    btn.textContent = 'Send Directly to Mahalakshmi';
  }
});

// Contact Form
document.getElementById('contactForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('cName').value.trim();
  const email = document.getElementById('cEmail').value.trim();
  const subject = document.getElementById('cSubject').value.trim();
  const message = document.getElementById('cMessage').value.trim();
  const status = document.getElementById('formStatus');
  const btn = document.getElementById('contactSubmitBtn');

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !subject || !message) {
    status.style.color = '#dc2626';
    status.textContent = 'Please fill all fields with a valid email.';
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Sending...';
  try {
    await sendDirectEmail({ name, email, subject: `[Portfolio] ${subject}`, message });
    status.style.color = '#16a34a';
    status.textContent = 'Message delivered to Mahalakshmi’s inbox!';
    e.target.reset();
  } catch {
    status.style.color = '#dc2626';
    status.innerHTML = `Delivery failed. <a href="mailto:chadalawadamahalakshmi78@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}">Send via Email App instead</a>.`;
  } finally {
    btn.disabled = false;
    btn.textContent = 'Send Message';
  }
});

async function copyEmail() {
  try {
    await navigator.clipboard.writeText('chadalawadamahalakshmi78@gmail.com');
    showToast('Copied chadalawadamahalakshmi78@gmail.com');
  } catch {
    showToast('Email: chadalawadamahalakshmi78@gmail.com');
  }
}
document.querySelectorAll('.copy-email-btn').forEach((btn) => btn.addEventListener('click', copyEmail));

document.querySelectorAll('.copy-phone-btn').forEach((btn) => {
  btn.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText('+91-9390979849');
      showToast('Copied +91-9390979849');
    } catch {
      showToast('Phone: +91-9390979849');
    }
  });
});

// Interactive 3D Tilt & Spotlight Glow on Desktop Cards
if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.querySelectorAll('.tilt-card').forEach((card) => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      card.style.setProperty('--mx', `${x}px`);
      card.style.setProperty('--my', `${y}px`);
      const rx = ((y / rect.height) - 0.5) * -4;
      const ry = ((x / rect.width) - 0.5) * 4;
      card.style.transform = `perspective(700px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-3px)`;
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
    });
  });
}

// 10. Floating Assistant
const chatbotFab = document.getElementById('chatbotFab');
const chatbotWindow = document.getElementById('chatbotWindow');
const chatbotMessages = document.getElementById('chatbotMessages');
const chatbotInput = document.getElementById('chatbotInput');

chatbotFab.addEventListener('click', () => chatbotWindow.classList.toggle('open'));
document.getElementById('chatbotClose').addEventListener('click', () => chatbotWindow.classList.remove('open'));

function replyToUser(text) {
  const userDiv = document.createElement('div');
  userDiv.className = 'chat-msg user';
  userDiv.textContent = text;
  chatbotMessages.appendChild(userDiv);

  const lower = text.toLowerCase();
  let reply = 'Email chadalawadamahalakshmi78@gmail.com or use the Contact / Hire Me form to message directly.';
  if (lower.includes('skill') || lower.includes('java')) {
    reply = 'Java, Spring Boot, React.js, Node.js, TypeScript, MySQL, MongoDB, Git, AWS.';
  } else if (lower.includes('llm') || lower.includes('project')) {
    reply = 'LLM-KGMQA (98% accuracy) & Flight Finder System (4-member Team Lead).';
  } else if (lower.includes('work') || lower.includes('open')) {
    reply = 'Yes! Open to Full Stack / Java Developer roles.';
  }

  setTimeout(() => {
    const botDiv = document.createElement('div');
    botDiv.className = 'chat-msg bot';
    botDiv.textContent = reply;
    chatbotMessages.appendChild(botDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }, 180);
}

document.querySelectorAll('.preset-chip').forEach((chip) => chip.addEventListener('click', () => replyToUser(chip.textContent)));
document.getElementById('chatbotForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const val = chatbotInput.value.trim();
  if (!val) return;
  chatbotInput.value = '';
  replyToUser(val);
});

// 11. Scroll Reveal
const revealObserver = new IntersectionObserver(
  (entries) => entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('visible'); }),
  { threshold: 0.08 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
