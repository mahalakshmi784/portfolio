// =========================================================
// EmailJS Configuration
// Replace these three placeholder values with your EmailJS
// account credentials from https://dashboard.emailjs.com/
// =========================================================
const EMAILJS_CONFIG = {
  publicKey: 'YOUR_EMAILJS_PUBLIC_KEY',
  serviceId: 'YOUR_EMAILJS_SERVICE_ID',
  templateId: 'YOUR_EMAILJS_TEMPLATE_ID'
};

const isEmailJSConfigured =
  typeof emailjs !== 'undefined' &&
  EMAILJS_CONFIG.publicKey &&
  !EMAILJS_CONFIG.publicKey.startsWith('YOUR_') &&
  !EMAILJS_CONFIG.serviceId.startsWith('YOUR_') &&
  !EMAILJS_CONFIG.templateId.startsWith('YOUR_');

if (isEmailJSConfigured) {
  emailjs.init({ publicKey: EMAILJS_CONFIG.publicKey });
}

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

const liveToast = new bootstrap.Toast(document.getElementById('liveToast'), { delay: 2400 });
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
  scrollTopBtn.classList.toggle('visible', y > 360);
});

scrollTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
footerTopBtn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const navLinks = document.querySelectorAll('.site-header .nav-link');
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
const roles = ['Full Stack Developer', 'Java & Spring Boot Developer', 'Applied AI Builder'];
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

// 4. About Tabs
const storyContent = {
  journey: {
    title: 'From coursework to full-stack apps',
    text: 'I completed my B.Tech in Information Technology (8.3 CGPA) at Vignan’s Lara Institute and trained in Java Full Stack Development at Codegnan IT Solutions, building web apps with Java, Spring Boot, React.js, and MySQL.'
  },
  strengths: {
    title: 'Practical debugging and teamwork',
    text: 'I led a 4-member team on Flight Finder, connecting frontend screens to Java backend search logic. I’m comfortable with OOP, REST APIs, Git workflows, and breaking down problems step by step.'
  },
  goals: {
    title: 'Entry-level Full Stack or Java role',
    text: 'Looking to join a product or engineering team where I can ship reliable web features, learn from experienced developers, and keep working on grounded AI systems like LLM-KGMQA.'
  }
};

const storyPanel = document.getElementById('storyPanel');
function renderStory(key = 'journey') {
  const s = storyContent[key];
  storyPanel.innerHTML = `<h3 class="h5 fw-semibold mb-2">${s.title}</h3><p class="text-muted-custom mb-0">${s.text}</p>`;
}
renderStory('journey');

document.querySelectorAll('.story-tab').forEach((tab) => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.story-tab').forEach((t) => t.classList.remove('active'));
    tab.classList.add('active');
    renderStory(tab.dataset.story);
  });
});

// 5. Skills with Animated Progress Bars
const skillsData = [
  { name: 'Java & Advanced Java', cat: 'languages', label: 'Language', level: 88, detail: 'OOP, collections (ArrayList), and backend logic for Flight Finder and Spring Boot services.' },
  { name: 'HTML5, CSS3 & Bootstrap', cat: 'frontend', label: 'Frontend', level: 90, detail: 'Responsive layouts, clean CSS systems, and accessible UI components.' },
  { name: 'SQL & MySQL', cat: 'database', label: 'Database', level: 85, detail: 'Relational schema design, joins, and CRUD persistence across Java projects.' },
  { name: 'JavaScript & TypeScript', cat: 'languages', label: 'Language', level: 82, detail: 'ES6+, async API calls, DOM scripting, and structured UI code.' },
  { name: 'Spring Boot', cat: 'backend', label: 'Backend', level: 80, detail: 'Layered RESTful APIs and MySQL-backed Java web applications.' },
  { name: 'React.js', cat: 'frontend', label: 'Frontend', level: 78, detail: 'Reusable components, state handling, and responsive single-page apps.' },
  { name: 'Python', cat: 'languages', label: 'Language', level: 76, detail: 'NPTEL-certified programming used for data prep and LLM-KGMQA experiments.' },
  { name: 'Node.js & REST APIs', cat: 'backend', label: 'Backend', level: 75, detail: 'HTTP endpoints, JSON contracts, and frontend-backend integration.' },
  { name: 'MongoDB', cat: 'database', label: 'Database', level: 70, detail: 'Document-based NoSQL storage for flexible web app schemas.' },
  { name: 'Git, GitHub & AWS', cat: 'tools', label: 'Tools & Cloud', level: 78, detail: 'Version control, team branching, debugging, and basic cloud deployment.' }
];

const skillsGrid = document.getElementById('skillsGrid');
const skillDetailText = document.getElementById('skillDetailText');

function renderSkills(cat = 'all') {
  const list = cat === 'all' ? skillsData : skillsData.filter((s) => s.cat === cat);
  skillsGrid.innerHTML = list
    .map(
      (s) => `
      <div class="col-md-6 col-lg-4">
        <button type="button" class="skill-progress-card h-100" data-skill="${s.name}">
          <div class="d-flex justify-content-between align-items-start gap-2">
            <div>
              <span class="mono-tag mb-1">${s.label}</span>
              <h3 class="h6 fw-semibold mb-0 mt-1">${s.name}</h3>
            </div>
            <span class="skill-pct">${s.level}%</span>
          </div>
          <div class="skill-track" role="progressbar" aria-valuenow="${s.level}" aria-valuemin="0" aria-valuemax="100" aria-label="${s.name} proficiency">
            <div class="skill-fill" data-level="${s.level}"></div>
          </div>
        </button>
      </div>
    `
    )
    .join('');

  // Trigger smooth progress bar fill
  requestAnimationFrame(() => {
    skillsGrid.querySelectorAll('.skill-fill').forEach((bar) => {
      bar.style.width = `${bar.dataset.level}%`;
    });
  });

  document.querySelectorAll('.skill-progress-card').forEach((card) => {
    card.addEventListener('click', () => {
      document.querySelectorAll('.skill-progress-card').forEach((c) => c.classList.remove('selected'));
      card.classList.add('selected');
      const found = skillsData.find((s) => s.name === card.dataset.skill);
      if (found) {
        skillDetailText.innerHTML = `<strong>${found.name} (${found.level}%):</strong> ${found.detail}`;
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

// 6. Projects, Slider & Pipeline
const projectsData = [
  {
    id: 'llm-kgmqa',
    cats: ['ai'],
    tag: 'AI & Knowledge Graphs',
    metric: '98% Accuracy · 95% F1',
    title: 'LLM-KGMQA',
    subtitle: 'Multilingual Medical QA System',
    description: 'Pairs Large Language Models with clinical Knowledge Graphs (ICD-10, ICD-11, SNOMED CT) so answers stay grounded in verified medical data.',
    contribution: 'Built the 4-step retrieval pipeline and presented the work in technical paper presentations.',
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
    description: 'Flight search web app using HTML, CSS, JavaScript, and Java (ArrayList & JSON) for route and schedule filtering.',
    contribution: 'Led a 4-member team — handling UI pages, Java search logic, and frontend-backend integration.',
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
    subtitle: 'Spring Boot & MySQL Applications',
    description: 'Web applications built during Codegnan training connecting responsive UIs with Spring Boot REST APIs and MySQL.',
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
          <span class="mono-tag">${p.tag}</span>
          <span class="font-monospace small text-muted-custom">${p.metric}</span>
        </div>
        <h3 class="h4 fw-semibold mb-1">${p.title} — ${p.subtitle}</h3>
        <p class="text-muted-custom mb-3" style="max-width: 660px;">${p.description}</p>
        <div>
          <button class="btn btn-primary-custom btn-sm open-project-modal" data-id="${p.id}" type="button">
            View Details
          </button>
        </div>
      </div>
    </div>
  `
  )
  .join('');

const pipelineDetails = [
  'Step 1 — Medical Term Extraction: Identifies clinical entities and symptoms from multilingual user queries.',
  'Step 2 — Standard Code Mapping: Normalizes extracted terms to ICD-10, ICD-11, and SNOMED CT ontologies.',
  'Step 3 — Knowledge Graph Retrieval: Queries verified medical graph relationships in ~720 ms (0.97 nDCG).',
  'Step 4 — Grounded Answer Generation: Produces citation-backed responses (98% accuracy, 95% F1).'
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
    <span class="mono-tag mb-2">${p.tag}</span>
    <h3 class="h4 fw-semibold mb-1">${p.title}</h3>
    <p class="text-muted-custom fw-medium mb-3">${p.subtitle} · ${p.metric}</p>
    <p class="text-muted-custom">${p.description}</p>
    <h6 class="fw-semibold mt-3">My Contribution</h6>
    <p class="text-muted-custom">${p.contribution}</p>
    <ul class="text-muted-custom">${p.features.map((f) => `<li>${f}</li>`).join('')}</ul>
    <div class="d-flex flex-wrap gap-2 my-3">${p.tech.map((t) => `<span class="plain-chip">${t}</span>`).join('')}</div>
    <a href="${p.github}" target="_blank" rel="noopener" class="btn btn-primary-custom btn-sm">GitHub Profile &rarr;</a>
  `;
  projectModal.show();
}

function renderProjects(filter = 'all') {
  const list = filter === 'all' ? projectsData : projectsData.filter((p) => p.cats.includes(filter));
  worksGrid.innerHTML = list
    .map(
      (p) => `
      <div class="col-md-6 col-lg-4">
        <article class="surface-card project-card" data-id="${p.id}">
          <div class="project-top">
            <span class="mono-tag">${p.tag}</span>
            <span class="font-monospace small text-muted-custom">${p.metric}</span>
          </div>
          <div class="p-4 pt-3 d-flex flex-column flex-grow-1">
            <h3 class="h5 fw-semibold mb-1">${p.title}</h3>
            <p class="small text-muted-custom mb-3">${p.subtitle}</p>
            <div class="d-flex flex-wrap gap-1 mb-3">${p.tech.map((t) => `<span class="plain-chip">${t}</span>`).join('')}</div>
            <div class="mt-auto d-flex justify-content-between align-items-center pt-2 border-top border-subtle">
              <span class="small fw-medium" style="color: var(--accent-deep);">Details &rarr;</span>
              <a href="${p.github}" target="_blank" rel="noopener" class="btn btn-outline-custom btn-sm" onclick="event.stopPropagation()">GitHub</a>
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
document.querySelectorAll('.open-project-modal').forEach((btn) =>
  btn.addEventListener('click', () => openProjectDetails(btn.dataset.id))
);
document.querySelectorAll('[data-proj-filter]').forEach((btn) => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('[data-proj-filter]').forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    renderProjects(btn.dataset.projFilter);
  });
});

// 7. Design Palette Swatch Copy
document.querySelectorAll('.swatch-card').forEach((card) => {
  card.addEventListener('click', async () => {
    const hex = card.dataset.hex;
    try {
      await navigator.clipboard.writeText(hex);
      showToast(`Copied ${hex}`);
    } catch {
      showToast(`Color: ${hex}`);
    }
  });
});

// 8. Quick Search Modal
const cmdModal = new bootstrap.Modal(document.getElementById('cmdModal'));
const cmdSearchInput = document.getElementById('cmdSearchInput');
const cmdList = document.getElementById('cmdList');
const commands = [
  { label: 'Go to Projects', action: () => document.querySelector('#works').scrollIntoView({ behavior: 'smooth' }) },
  { label: 'Go to Skills', action: () => document.querySelector('#skills').scrollIntoView({ behavior: 'smooth' }) },
  { label: 'Go to Design & Palette', action: () => document.querySelector('#design').scrollIntoView({ behavior: 'smooth' }) },
  { label: 'Go to Resume', action: () => document.querySelector('#resume').scrollIntoView({ behavior: 'smooth' }) },
  { label: 'Quick Inquiry Form', action: () => openHireModal() },
  { label: 'Copy Email Address', action: () => copyEmail() },
  { label: 'Toggle Light / Dark Theme', action: () => themeToggle.click() }
];

function renderCommands(q = '') {
  const filtered = commands.filter((c) => c.label.toLowerCase().includes(q.toLowerCase()));
  cmdList.innerHTML = filtered
    .map(
      (c, idx) =>
        `<button type="button" class="list-group-item list-group-item-action bg-transparent border-0 small" data-cmd="${idx}">${c.label}</button>`
    )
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

// 9. EmailJS Delivery Helper
async function sendEmailWithEmailJS({ name, email, subject, message }) {
  if (!isEmailJSConfigured) {
    const err = new Error('EMAILJS_NOT_CONFIGURED');
    err.code = 'EMAILJS_NOT_CONFIGURED';
    throw err;
  }

  return emailjs.send(EMAILJS_CONFIG.serviceId, EMAILJS_CONFIG.templateId, {
    from_name: name,
    from_email: email,
    reply_to: email,
    subject,
    message,
    to_email: 'chadalawadamahalakshmi78@gmail.com'
  });
}

// 10. Quick Inquiry Modal
const hireModal = new bootstrap.Modal(document.getElementById('hireModal'));
const hireStepChoose = document.getElementById('hireStepChoose');
const hireStepForm = document.getElementById('hireStepForm');
const hireModeTag = document.getElementById('hireModeTag');
const hireGreeting = document.getElementById('hireGreeting');
const hireIntro = document.getElementById('hireIntro');
const hireFormStatus = document.getElementById('hireFormStatus');

const hireModes = {
  hire: { tag: 'Job Role', greeting: 'Share role details', intro: 'Let me know about the Full Stack or Java position.' },
  opportunity: { tag: 'Interview / Call', greeting: 'Schedule a conversation', intro: 'Share timing or interview details below.' },
  collaborate: { tag: 'Collaboration', greeting: 'Tell me about the project', intro: 'Share a brief overview of what you’re building.' }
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
    hireFormStatus.style.color = '#b91c1c';
    hireFormStatus.textContent = 'Please enter your name, a valid email, and a message.';
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Sending...';
  try {
    await sendEmailWithEmailJS({
      name,
      email,
      subject: `[Portfolio] ${hireModeTag.textContent} — ${name}`,
      message
    });
    hireFormStatus.style.color = '#15803d';
    hireFormStatus.textContent = 'Message sent via EmailJS. Thank you!';
    e.target.reset();
  } catch (err) {
    hireFormStatus.style.color = '#b91c1c';
    const mailto = `mailto:chadalawadamahalakshmi78@gmail.com?subject=${encodeURIComponent(hireModeTag.textContent)}&body=${encodeURIComponent(message)}`;
    if (err.code === 'EMAILJS_NOT_CONFIGURED') {
      hireFormStatus.innerHTML = `EmailJS keys aren’t configured yet. <a href="${mailto}" style="text-decoration: underline;">Send via your email app instead</a>.`;
    } else {
      hireFormStatus.innerHTML = `Could not send right now. <a href="${mailto}" style="text-decoration: underline;">Send via your email app instead</a>.`;
    }
  } finally {
    btn.disabled = false;
    btn.textContent = 'Send Message';
  }
});

// Main Contact Form (EmailJS)
document.getElementById('contactForm').addEventListener('submit', async (e) => {
  e.preventDefault();
  const name = document.getElementById('cName').value.trim();
  const email = document.getElementById('cEmail').value.trim();
  const subject = document.getElementById('cSubject').value.trim();
  const message = document.getElementById('cMessage').value.trim();
  const status = document.getElementById('formStatus');
  const btn = document.getElementById('contactSubmitBtn');

  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !subject || !message) {
    status.style.color = '#b91c1c';
    status.textContent = 'Please fill all fields with a valid email address.';
    return;
  }

  btn.disabled = true;
  btn.textContent = 'Sending...';
  try {
    await sendEmailWithEmailJS({
      name,
      email,
      subject: `[Portfolio] ${subject}`,
      message
    });
    status.style.color = '#15803d';
    status.textContent = 'Message sent via EmailJS. Thank you!';
    e.target.reset();
  } catch (err) {
    status.style.color = '#b91c1c';
    const mailto = `mailto:chadalawadamahalakshmi78@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    if (err.code === 'EMAILJS_NOT_CONFIGURED') {
      status.innerHTML = `EmailJS keys aren’t configured yet. <a href="${mailto}" style="text-decoration: underline;">Send via your email app instead</a>.`;
    } else {
      status.innerHTML = `Could not send right now. <a href="${mailto}" style="text-decoration: underline;">Send via your email app instead</a>.`;
    }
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

// 11. Minimal FAQ Drawer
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
  let reply = 'Use the Contact form or email chadalawadamahalakshmi78@gmail.com directly.';
  if (lower.includes('skill') || lower.includes('java')) {
    reply = 'Java, Spring Boot, React.js, Node.js, TypeScript, MySQL, MongoDB, Git, and AWS.';
  } else if (lower.includes('llm') || lower.includes('project')) {
    reply = 'LLM-KGMQA (98% accuracy, 95% F1) and Flight Finder System (4-member Team Lead).';
  } else if (lower.includes('work') || lower.includes('open')) {
    reply = 'Yes, open to Full Stack and Java Developer roles.';
  }

  setTimeout(() => {
    const botDiv = document.createElement('div');
    botDiv.className = 'chat-msg bot';
    botDiv.textContent = reply;
    chatbotMessages.appendChild(botDiv);
    chatbotMessages.scrollTop = chatbotMessages.scrollHeight;
  }, 150);
}

document.querySelectorAll('.preset-chip').forEach((chip) =>
  chip.addEventListener('click', () => replyToUser(chip.textContent))
);
document.getElementById('chatbotForm').addEventListener('submit', (e) => {
  e.preventDefault();
  const val = chatbotInput.value.trim();
  if (!val) return;
  chatbotInput.value = '';
  replyToUser(val);
});

// 12. Subtle Scroll Reveal
const revealObserver = new IntersectionObserver(
  (entries) => entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add('visible'); }),
  { threshold: 0.08 }
);
document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));
