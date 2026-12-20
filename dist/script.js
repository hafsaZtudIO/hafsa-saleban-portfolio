const projects = {
  blood: {
    title:'Blood Bank Management', category:'HEALTHCARE · TEAM PROJECT',
    intro:'A shared workspace for donor records, donation history and inventory.',
    purpose:'Staff need to look up donors and track stock without losing the history behind each record. Our team brought those workflows together in one application.',
    workflows:['Search the donor directory by name and filter by blood group.', 'Record donation dates and locations, then review the history for a selected donor.', 'Filter stock by facility and track quantities and expiry dates.'],
    thinking:'The full project uses a React interface with an Express API and MongoDB. The portfolio preview uses the same donor and inventory screens with isolated, fictional data that resets on refresh.',
    stack:['React','Node.js','Express','MongoDB'],
    links:[{label:'Live demo',url:'https://hafsa-blood-bank-demo.vercel.app/'},{label:'Team repository',url:'https://github.com/Ahmed-Yasin1/Blood-Bank-donation-Project'}],
    note:'For portfolio review only. Do not enter personal or medical information.'
  },
  garaad: {
    category: 'EDUCATION & LOCAL AI', title: 'GaraadAI',
    intro: 'A bilingual study companion that runs on a student’s own computer.',
    purpose: 'When a lecture is in English, a student may want to discuss one concept in Somali before practising in English. I made the tutor language independent of the interface so students can switch without translating their original notes.',
    workflows: ['Save notes by subject and keep summaries separate from the source.', 'Generate practice questions and flashcards, or write them by hand without a model.', 'Review quiz explanations, revisit difficult cards and schedule focused study sessions.'],
    thinking: 'React sends requests to Django, which checks ownership and stores study records in SQLite. Django calls Ollama locally, validates generated questions and grades attempts on the server.',
    stack: ['React', 'Django REST Framework', 'SQLite', 'Ollama', 'Recharts'],
    links: [{label:'Live Demo',url:'./garaad-ai/'},{label:'Explore the source',url:'https://github.com/hafsaZtudIO/garaad-ai'},{label:'Setup guide',url:'https://github.com/hafsaZtudIO/garaad-ai#readme'}],
    note: 'The guest demo uses sample material and keeps changes in this tab. AI requires a supported browser with a ready model. The full version uses Django and local Ollama.'
  },
  voice: { disclaimer: 'Fictional data only. Not for confidential real-world reporting or emergencies.', category: 'FICTIONAL SUPPORT DEMO', title: 'Her Voice', intro: 'A fictional demo of reporting and support workflows.', purpose: 'Her Voice demonstrates how reporting, case progress, and messaging with assigned support teams can fit together in a web application. The demo uses fictional data.', workflows: ['Reporters can submit concerns, track case status, and communicate through private case messages.', 'Reviewers, consultants, and administrators have role-based dashboards for reviewing cases and assigning specialists.', 'Community publishing uses consent and moderation workflows.'], thinking: 'The application includes authentication, validation, ownership checks, rate limiting, and API tests. These controls support the separation between private case activity and moderated community content.', stack: ['React', 'Vite', 'Node.js', 'Express', 'MongoDB', 'JWT', 'REST APIs'], links: [{ label: 'Explore the source', url: 'https://github.com/hafsaZtudIO/Her-Voice' }], note: 'The project preview shows the public homepage.' },
  shop: { category: 'RETAIL & OPERATIONS', title: 'Barwaaqo Electronics', intro: 'One connected workspace for the everyday rhythm of a shop.', purpose: 'An electronics shop needs sales, stock, credit, and purchasing records to work together. Barwaaqo connects those tasks through a full-stack retail workspace.', workflows: ['Checkout supports product search, item discounts, receipts, and partial returns, alongside customer credit and repayments.', 'Inventory movements connect stock receipts, issues, supplier purchases, and product records.', 'Sales history combines search, date filters, return status, sorting, and pagination. Administrators can also review expenses and reports.'], thinking: 'The connected shop uses Next.js, Express, and Supabase PostgreSQL with employee access controls and offline invoice synchronization. The public demo adapts the workspace to PGlite in the browser, with fictional sample data and local persistence.', stack: ['Next.js', 'React', 'Node.js', 'Express', 'PostgreSQL', 'Supabase', 'PGlite'], links: [{ label: 'Try the live demo', url: 'https://hafsaztudio.github.io/barwaaqo-electronics-demo/' }, { label: 'View demo source', url: 'https://github.com/hafsaZtudIO/barwaaqo-electronics-demo' }], note: 'The public demo uses fictional records saved in your browser. The screenshot shows the public retail preview.' },
};
const dialog = document.querySelector('#project-dialog');
const content = document.querySelector('#dialog-content');
let trigger;
function element(tag, text, className) { const node = document.createElement(tag); if (text) node.textContent = text; if (className) node.className = className; return node; }
function section(title, text) { const node = element('section', '', 'dialog-section'); node.append(element('h3', title), element('p', text)); return node; }
document.querySelectorAll('[data-project]').forEach(button => button.addEventListener('click', () => {
  const project = projects[button.dataset.project]; if (!project) return; trigger = button;
  const title = element('h2', project.title, 'dialog-title'); title.id = 'dialog-title';
  const workflows = element('section', '', 'dialog-section'); workflows.append(element('h3', project === projects.blood ? 'What we built' : 'What I built'));
  const list = element('ul'); project.workflows.forEach(item => list.append(element('li', item))); workflows.append(list);
  const tags = element('div', '', 'tags'); project.stack.forEach(item => tags.append(element('span', item)));
  const links = element('div', '', 'dialog-links'); project.links.forEach((link, index) => { const anchor = element('a', link.label, index ? 'under-link' : 'pill dark'); anchor.href = link.url; links.append(anchor); });
  content.replaceChildren(element('p', project.category, 'dialog-category'), title, element('p', project.intro, 'dialog-intro'), section('The problem and purpose', project.purpose), workflows, section('Technical approach', project.thinking), tags, links, element('p', project.note, 'dialog-note'));
  if (project.disclaimer) { const notice = element('p', project.disclaimer, 'project-disclaimer dialog-disclaimer'); notice.id = 'dialog-disclaimer'; content.querySelector('.dialog-intro').after(notice); dialog.setAttribute('aria-describedby', notice.id); } else { dialog.removeAttribute('aria-describedby'); }
  dialog.showModal(); dialog.scrollTop = 0; document.body.classList.add('modal-open'); document.querySelector('#close-dialog').focus();
}));
document.querySelector('#close-dialog').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target !== dialog) return; const b = dialog.getBoundingClientRect(); if (event.clientX < b.left || event.clientX > b.right || event.clientY < b.top || event.clientY > b.bottom) dialog.close(); });
dialog.addEventListener('close', () => { document.body.classList.remove('modal-open'); trigger?.focus({preventScroll:true}); });
document.querySelector('#copy-email').addEventListener('click', async () => { const status = document.querySelector('#copy-status'); try { await navigator.clipboard.writeText('haphsa.eee@gmail.com'); status.textContent = 'Email copied'; } catch { status.textContent = 'Select the email address to copy it.'; } setTimeout(() => { status.textContent = ''; }, 4500); });
const progress = document.querySelector('.progress'); let scheduled = false;
function updateProgress() { const height = document.documentElement.scrollHeight - innerHeight; progress.style.width = `${height > 0 ? Math.min(100, scrollY / height * 100) : 0}%`; scheduled = false; }
addEventListener('scroll', () => { if (!scheduled) { scheduled = true; requestAnimationFrame(updateProgress); } }, {passive:true}); addEventListener('resize', updateProgress); updateProgress();
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) { document.body.classList.add('js-ready'); const observer = new IntersectionObserver(entries => { entries.forEach(entry => { if (entry.isIntersecting) { entry.target.classList.remove('waiting'); observer.unobserve(entry.target); } }); }, {threshold:.08}); document.querySelectorAll('[data-reveal]').forEach(node => { node.classList.add('waiting'); observer.observe(node); }); }

// Project filtering keeps all case studies accessible without navigating away.
const filterButtons = [...document.querySelectorAll('[data-filter]')];
const projectCards = [...document.querySelectorAll('[data-category]')];
filterButtons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filterButtons.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let count = 0;
  projectCards.forEach(card => {
    card.hidden = filter !== 'all' && card.dataset.category !== filter;
    if (!card.hidden) { count++; card.classList.remove('waiting'); }
  });
  const grid = document.querySelector('.project-grid');
  grid.hidden = ![...grid.querySelectorAll('[data-category]')].some(card => !card.hidden);
  document.querySelector('#filter-status').textContent = `Showing ${count} ${count === 1 ? 'project' : 'projects'}`;
}));
// Mark the section currently being read in the main navigation.
const navLinks = [...document.querySelectorAll('.header nav a')];
const navSections = navLinks.map(link => document.querySelector(link.getAttribute('href'))).filter(Boolean);
let navScheduled = false;
function updateActiveSection() {
  const offset = document.querySelector('.header').getBoundingClientRect().height + 130;
  let active;
  navSections.forEach(section => { if (section.getBoundingClientRect().top <= offset) active = section.id; });
  navLinks.forEach(link => {
    if (link.getAttribute('href') === `#${active}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
  navScheduled = false;
}
addEventListener('scroll', () => {
  if (!navScheduled) { navScheduled = true; requestAnimationFrame(updateActiveSection); }
}, { passive: true });
addEventListener('resize', updateActiveSection);
updateActiveSection();

// Keep a stable screen-reader label while the visual role line changes.
const roleElement = document.querySelector('#rotating-role');
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const roles = ['Full Stack Developer', 'Software Engineering Student'];
let roleTimer;
function startRoleAnimation() {
  clearTimeout(roleTimer);
  if (motionPreference.matches) {
    roleElement.textContent = roles.join(' | ');
    return;
  }
  let roleIndex = 0;
  let character = roles[0].length;
  let erasing = true;
  roleElement.textContent = roles[0];
  function tick() {
    if (document.hidden) { roleTimer = setTimeout(tick, 600); return; }
    const role = roles[roleIndex];
    character += erasing ? -1 : 1;
    roleElement.textContent = role.slice(0, character);
    let delay = erasing ? 35 : 70;
    if (erasing && character === 0) { erasing = false; roleIndex = (roleIndex + 1) % roles.length; delay = 250; }
    else if (!erasing && character === roles[roleIndex].length) { erasing = true; delay = 2400; }
    roleTimer = setTimeout(tick, delay);
  }
  roleTimer = setTimeout(tick, 2400);
}
startRoleAnimation();
motionPreference.addEventListener('change', startRoleAnimation);

// FormSubmit delivers messages without an email client or client-side credentials.
async function postContactMessage(payload, signal) {
  const response = await fetch('https://formsubmit.co/ajax/haphsa.eee@gmail.com', {
    method: 'POST',
    headers: { 'Accept': 'application/json' },
    body: new URLSearchParams(payload),
    signal
  });
  if (!response.ok) throw new Error('The message service is unavailable.');
  const result = await response.json();
  if (!(result.success === true || result.success === 'true')) {
    if (/activat|confirm.*email|verif/i.test(String(result.message || ''))) {
      throw new Error('This form is awaiting email activation. Please use the email link for now.');
    }
    throw new Error('Your message could not be sent. Please try again or use the email link.');
  }
  return result;
}

document.querySelector('#contact-form').addEventListener('submit', async event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (form.dataset.submitting === 'true' || !form.reportValidity()) return;
  const name = form.elements.namedItem('name').value.trim();
  const email = form.elements.namedItem('email').value.trim();
  const message = form.elements.namedItem('message').value.trim();
  const status = document.querySelector('#contact-form-status');
  if (![name, email, message].every(Boolean)) {
    status.textContent = 'Please complete every field.';
    status.dataset.state = 'error';
    return;
  }
  const button = form.querySelector('[type="submit"]');
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 30000);
  form.dataset.submitting = 'true';
  form.setAttribute('aria-busy', 'true');
  button.disabled = true;
  button.textContent = 'Sending…';
  status.dataset.state = 'sending';
  status.textContent = 'Sending your message…';
  try {
    await postContactMessage({
      name, email, message,
      _replyto: email,
      _subject: 'New portfolio enquiry — Hafsa Saleban',
      _template: 'table',
      _honey: form.elements.namedItem('_honey').value
    }, controller.signal);
    form.reset();
    status.dataset.state = 'success';
    status.textContent = 'Thank you! Your message has been submitted.';
  } catch (error) {
    status.dataset.state = 'error';
    status.textContent = error.name === 'AbortError'
      ? 'The request timed out. Please try again or use the email link.'
      : (error.message || 'Your message could not be sent. Please try again or use the email link.');
  } finally {
    clearTimeout(timeout);
    form.removeAttribute('aria-busy');
    delete form.dataset.submitting;
    button.disabled = false;
    button.textContent = 'Send message';
  }
});
