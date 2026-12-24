/* ==========================================
   APURVA portfolio - CORE LOGIC & INTERACTION
   ========================================== */

document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initApproachTabs();
  initHeaderScroll();
  initMobileMenu();
  initScrollSpy();
  initCaseStudyModal();
  initContactForm();
});

/* ==========================================
   LIGHT / DARK THEME TOGGLE
   ========================================== */
function initThemeToggle() {
  const btn = document.getElementById('themeToggle');
  const icon = document.getElementById('themeToggleIcon');
  const label = document.getElementById('themeToggleLabel');
  if (!btn) return;

  const root = document.documentElement;
  const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

  const getEffectiveTheme = () => {
    const explicit = root.getAttribute('data-theme');
    if (explicit === 'dark' || explicit === 'light') return explicit;
    return mediaQuery.matches ? 'dark' : 'light';
  };

  const syncButton = () => {
    const theme = getEffectiveTheme();
    const isDark = theme === 'dark';
    if (icon) icon.textContent = isDark ? '☀️' : '🌙';
    if (label) label.textContent = isDark ? 'Light' : 'Dark';
    btn.setAttribute('aria-pressed', String(isDark));
    btn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
  };

  try {
    const saved = localStorage.getItem('portfolio-theme');
    if (saved === 'dark' || saved === 'light') {
      root.setAttribute('data-theme', saved);
    }
  } catch (_) {}

  syncButton();

  btn.addEventListener('click', () => {
    const next = getEffectiveTheme() === 'dark' ? 'light' : 'dark';
    root.setAttribute('data-theme', next);
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch (_) {}
    syncButton();
  });

  if (mediaQuery.addEventListener) {
    mediaQuery.addEventListener('change', () => {
      if (!root.getAttribute('data-theme')) syncButton();
    });
  }
}

/* ==========================================
   APPROACH TABS (ACCESSIBLE KEYBOARD SUPPORT)
   ========================================== */
function initApproachTabs() {
  const tabs = Array.from(document.querySelectorAll('[role="tab"]'));
  if (!tabs.length) return;

  const show = (index) => {
    tabs.forEach((tab, j) => {
      const selected = j === index;
      tab.setAttribute('aria-selected', String(selected));
      tab.setAttribute('tabindex', selected ? '0' : '-1');
      const panel = document.getElementById('p' + j);
      if (panel) panel.hidden = !selected;
    });
  };

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => show(i));
    tab.addEventListener('keydown', (e) => {
      let next = null;
      if (e.key === 'ArrowRight') next = (i + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') next = (i - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') next = 0;
      else if (e.key === 'End') next = tabs.length - 1;
      if (next === null) return;
      e.preventDefault();
      show(next);
      tabs[next].focus();
    });
  });
}

/* ==========================================
   HEADER SCROLL EFFECT
   ========================================== */
function initHeaderScroll() {
  const header = document.getElementById('mainHeader');
  if (!header) return;
  
  const handleScroll = () => {
    if (window.scrollY > 50) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  };

  window.addEventListener('scroll', handleScroll);
  handleScroll(); // Initial check
}


/* ==========================================
   MOBILE NAVIGATION MENU
   ========================================== */
function initMobileMenu() {
  const toggle = document.getElementById('mobileToggle');
  const menu = document.getElementById('navMenu');
  const links = document.querySelectorAll('.nav-link');

  if (!toggle || !menu) return;

  const toggleMenu = () => {
    toggle.classList.toggle('active');
    menu.classList.toggle('active');
  };

  toggle.addEventListener('click', toggleMenu);

  links.forEach(link => {
    link.addEventListener('click', () => {
      toggle.classList.remove('active');
      menu.classList.remove('active');
    });
  });
}

/* ==========================================
   SCROLLSPY ACTIVE NAV HIGHLIGHT
   ========================================== */
function initScrollSpy() {
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  const onScroll = () => {
    let scrollPos = window.scrollY + 120; // offset header

    sections.forEach(section => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(link => {
          link.classList.remove('active');
          if (link.getAttribute('href') === `#${id}`) {
            link.classList.add('active');
          }
        });
      }
    });
  };

  window.addEventListener('scroll', onScroll);
}

/* ==========================================
   CASE STUDIES DATABASE & MODAL HANDLER
   ========================================== */
const CASE_STUDIES = {
  'legal-saas': {
    category: 'SaaS Product Design',
    title: 'Simplifying Legal Operations – Case Management SaaS Platform',
    client: 'Legal Conveyancing Management System',
    duration: '14 Months',
    role: 'UI UX Designer',
    industry: 'LegalTech (Property & Conveyancing)',
    overview: 'A role-based SaaS platform designed to streamline legal case workflows, billing, and document management for law firms. The platform simplifies complex legal operations through intuitive dashboards, smart search, financial metrics, and visual analytics.',
    problem: 'Law firms were operating with outdated, fragmented systems. Key pain points included redundant features across tabs, inaccessible workflows for non-admin roles, and a lack of role-specific dashboards or quick insights.',
    research: [
      'Discovery interviews: Visited client UK offices to observe conveyancing solicitors in action.',
      'Usability audits: Discovered system status confusion (users did not know when actions completed) and excessive admin-heavy jargon (like "Entities") which confused associates.',
      'Participated in bi-weekly sprints with iterative design updates, checking technical feasibility with UK/India dev teams.'
    ],
    solutions: [
      'Visibility of System Status: Added clear loading states, success toasts, and indicators for transaction stages.',
      'Real-World Match: Replaced admin jargon with legal-industry terms (Matter, Client, Hearing, Invoice).',
      'User Control & Consistency: Standardized input designs and enabled cancel options, editable form stages, and recognition-based filters.'
    ],
    impact: 'Strategic UX fixes led to fewer user errors, reduced support queries, and significantly faster onboarding timelines for new conveyancing teams.'
  },
  'facility-ops': {
    category: 'Operational Intelligence',
    title: 'Smart Facility Operations System',
    client: 'Hospital Operations Team',
    duration: '6 Months',
    role: 'UI UX designer',
    industry: 'Healthcare Facilities',
    overview: 'Transforming reactive hospital maintenance into a proactive operational intelligence platform. Large hospital facilities rely on disconnected systems to track building infrastructure, inspection logs, and incidents, causing critical coordination delays.',
    problem: 'Most maintenance workflows are reactive and fragmented. Facility managers are forced to manually switch between maintenance logs, location sheets, and technician dispatcher dashboards, increasing operational risks.',
    research: [
      'Conducted interviews with facility managers and hospital administrators to understand critical failure timelines.',
      'Observed dispatch cycles showing that technician assignment based on proximity and skill level was done entirely through manual calls.',
      'Identified critical infrastructure risks (HVAC, power grids, backup generators) where failure notifications were often delayed.'
    ],
    solutions: [
      'Centralized Monitoring: Created an integrated view combining infrastructure health, issue tracking, and dispatch.',
      'Smart Dispatch: Standardized technician coordination workflows with live mapping views and skill-check parameters.',
      'Predictive Insights: Integrated visual indicators showing preventative check statuses and AI-assisted logs.'
    ],
    impact: 'Centralizing building health indicators and automating scheduling patterns reduced coordination blockages and helped technicians respond to critical hospital system failures faster.'
  },
  'smart-banking': {
    category: 'Adaptive UX Design Case Study',
    title: 'Smart Banking App (Adaptive UX)',
    client: 'Fintech Exploratory Project',
    duration: 'Fintech Case Study',
    role: 'UI/UX Lead Designer',
    industry: 'Fintech / Banking',
    overview: 'Adaptive UX represents a paradigm shift where interfaces dynamically mutate prioritization and information density based on user telemetry. Rather than static layouts, this study maps user telemetry (like repeat balance inquiries or receipt checking) to trigger specialized, distraction-free views.',
    problem: 'Standard banking apps show the same layout to everyone, despite differing immediate needs—like anxiety over a delayed salary or a pending large transfer.',
    research: [
      'Identified key stress scenarios in mobile banking (e.g., waiting for salary, transaction anxiety).',
      'Mapped out user telemetry triggers that indicate specific financial intents.',
      'Explored how UI can adapt its hierarchy to address immediate user concerns directly.'
    ],
    solutions: [
      'Scenario A: Salary Wait State - Prioritizes expected salary countdown and hides promotional banners.',
      'Scenario B: Transaction Anxiety - Surfaces transaction status tracker and support shortcuts at the top.'
    ],
    impact: 'Demonstrated how adaptive interfaces can proactively address user anxiety and reduce unnecessary navigation friction.'
  },
  'beyond-the-queue': {
    category: 'Healthcare · Independent UX Exploration · Accessibility',
    title: 'Beyond the Queue',
    subtitle: 'Designing a more informed and accessible OPD waiting experience.'
  }
};

function initCaseStudyModal() {
  const cards = document.querySelectorAll('.project-card');
  const backdrop = document.getElementById('modalBackdrop');
  const closeBtn = document.getElementById('modalCloseBtn');
  const contentArea = document.getElementById('modalContentArea');
  const container = document.getElementById('modalContainer');

  if (!backdrop || !closeBtn || !contentArea || !container) return;

  const PROJECT_COLORS = {
    'legal-saas': 'var(--legal)',
    'facility-ops': 'var(--facility)',
    'smart-banking': 'var(--finance)',
    'beyond-the-queue': 'var(--health)'
  };
  let lastFocusedEl = null;

  const openModal = (projectId) => {
    const data = CASE_STUDIES[projectId];
    if (!data) return;

    lastFocusedEl = document.activeElement;
    container.style.setProperty('--c', PROJECT_COLORS[projectId] || 'var(--edtech)');

    if (data.isInteractive) {
      // Set container width slightly wider for the side-by-side banking app layout
      container.style.maxWidth = '960px';
      
      // Inject Interactive Banking Demo Shell
      contentArea.innerHTML = `
        <div class="modal-header" style="border-bottom: none; margin-bottom: 12px; padding-bottom: 0;">
          <span class="category">${data.category}</span>
          <h2>${data.title}</h2>
          <div class="modal-meta-row">
            <span>Role: <strong>${data.role}</strong></span>
            <span>Duration: <strong>${data.duration}</strong></span>
            <span>Industry: <strong>${data.industry}</strong></span>
          </div>
        </div>

        <div class="modal-section" style="margin-bottom: 12px;">
          <p>${data.overview}</p>
        </div>

        <!-- Interactive side-by-side container -->
        <div class="banking-demo-layout">
          
          <!-- Trigger Switch Tabs -->
          <div class="banking-toggle-tabs">
            <button class="banking-toggle-btn active" id="btnShowSalary" data-view="salary">
              Scenario A: Waiting for Salary
            </button>
            <button class="banking-toggle-btn" id="btnShowAnxiety" data-view="anxiety">
              Scenario B: Transaction Anxiety
            </button>
          </div>

          <!-- Smartphone Frame -->
          <div class="banking-phone-mockup">
            <div class="phone-screen" id="phoneScreen">
              <!-- Content injected dynamically by tab trigger -->
            </div>
          </div>

          <!-- UX Insights Annotation Panel -->
          <div class="ux-insights-panel" id="uxInsightsPanel">
            <!-- Content injected dynamically by tab trigger -->
          </div>

        </div>
      `;

      // Set up the dynamic toggles
      initBankingDemoInteractivity();
    } else if (projectId === 'beyond-the-queue') {
      container.style.maxWidth = '920px';
      contentArea.innerHTML = `
        <div class="modal-header">
          <span class="category">${data.category}</span>
          <h2>${data.title}</h2>
          <p style="margin-top: 0.35rem; font-size: 1.08rem; color: var(--muted);">${data.subtitle}</p>
        </div>

        <figure class="btq-figure">
          <img src="./Projects/Queue/waiting-hall.jpg" alt="Patients waiting in a hospital OPD hall with a queue display showing token A-42 and the next tokens" loading="lazy" decoding="async" />
          <figcaption>Context images are AI-generated illustrations. The interface screens are my own designs.</figcaption>
        </figure>

        <div class="modal-section">
          <h3>1. Project overview</h3>
          <p>Beyond the Queue is an independent UX exploration focused on how patients experience waiting in a hospital’s Outpatient Department (OPD). Patients depend on registration counters, token numbers, verbal announcements and staff communication to understand their turn. But a token does not tell them how long the wait will be, whether the queue has changed, or what to do if the doctor becomes unavailable.</p>
          <div class="tw">
            <table class="btq-table">
              <thead>
                <tr><th>Item</th><th>Detail</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Project type</strong></td><td>Independent UX exploration</td></tr>
                <tr><td><strong>Domain</strong></td><td>Healthcare / High-stakes UX</td></tr>
                <tr><td><strong>Focus</strong></td><td>OPD queue and waiting experience</td></tr>
                <tr><td><strong>Primary users</strong></td><td>Patients and accompanying caregivers</td></tr>
                <tr><td><strong>Touchpoints</strong></td><td>Public display, mobile interface and staff assistance</td></tr>
                <tr><td><strong>Design focus</strong></td><td>Information clarity, accessibility and decision support</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="modal-section">
          <h3>2. Why is this a problem?</h3>
          <p>A queue provides an order of service, but it doesn’t necessarily provide information.</p>
          <p>Consider a patient who arrives at a hospital with an appointment or registers as a walk-in patient. They receive a token and sit in the waiting area. They may have questions throughout the experience:</p>
          <ul class="btq-list">
            <li>How many patients are ahead of me?</li>
            <li>Is the queue moving?</li>
            <li>Has my turn been called?</li>
            <li>Has the doctor been delayed?</li>
            <li>Has the consultation room changed?</li>
            <li>What happens if the doctor is unavailable?</li>
          </ul>
          <p>These questions are not just about convenience. In a healthcare environment, uncertainty can lead to missed turns, repeated enquiries, confusion and unnecessary movement between counters.</p>
          <p>The problem I wanted to explore was the information gap between receiving a token and actually reaching the doctor.</p>
        </div>

        <div class="modal-section">
          <h3>3. What problem did I initially think we were solving?</h3>
          <p>Initially, I looked at the OPD experience as a queue-management problem. But the more I broke down the experience, the more I realised that simply displaying token numbers would not address the entire problem. There were several connected challenges:</p>
          <ol class="btq-list">
            <li><strong>Limited queue visibility:</strong> Patients may know their token number but have little information about queue progress.</li>
            <li><strong>Dependence on verbal communication:</strong> Patients may rely on announcements or repeatedly ask staff for updates.</li>
            <li><strong>Changes are difficult to communicate:</strong> Delays, room changes or doctor unavailability can disrupt the expected journey.</li>
            <li><strong>Different accessibility needs:</strong> Not every patient can depend on a smartphone, read small text or hear announcements clearly.</li>
          </ol>
          <p>This shifted my focus from displaying a queue to designing a communication experience around it.</p>
        </div>

        <div class="modal-section">
          <h3>4. Narrowing the scope</h3>
          <p>A hospital OPD involves registration, appointments, doctors, nurses, emergency cases, rooms and administration. Redesigning all of it would be too broad, so I focused on the waiting experience, from registration to reaching the doctor.</p>
          <div class="flow" aria-label="OPD waiting journey">
            <span>Registration / Appointment</span>
            <span aria-hidden="true">→</span>
            <span>Token generation</span>
            <span aria-hidden="true">→</span>
            <span class="on">Waiting and queue updates (design focus)</span>
            <span aria-hidden="true">→</span>
            <span>Turn notification</span>
            <span aria-hidden="true">→</span>
            <span>Consultation</span>
          </div>
          <p>Appointment patients book online, then check in to activate a queue token. Walk-in patients register at the hospital and receive a token. An appointment time and an actual queue position are not necessarily the same thing.</p>
        </div>

        <div class="modal-section">
          <h3>5. Understanding different users</h3>
          <p>These are design segments for the exploration, not validated research personas. A smartphone should not be required to access basic queue information.</p>
          <div class="tw">
            <table class="btq-table">
              <thead>
                <tr><th>User segment</th><th>Main concern</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Elderly patients</strong></td><td>Clear instructions, readable information and assistance</td></tr>
                <tr><td><strong>Visual impairments</strong></td><td>Accessible text, contrast and audio alternatives</td></tr>
                <tr><td><strong>Hearing impairments</strong></td><td>Visual notifications instead of audio-only announcements</td></tr>
                <tr><td><strong>Unfamiliar with digital services</strong></td><td>Simple language and staff-assisted options</td></tr>
                <tr><td><strong>Accompanying caregivers</strong></td><td>Understanding queue progress and changes</td></tr>
                <tr><td><strong>Limited mobility</strong></td><td>Avoiding unnecessary movement and repeated enquiries</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="modal-section">
          <h3>6. Mapping the complete waiting experience</h3>
          <ul class="btq-list">
            <li><strong>Stage 1, doctor available:</strong> Patient gets a token, sees queue progress and is told when their turn approaches.</li>
            <li><strong>Stage 2, planned unavailability:</strong> The hospital knows in advance, informs affected patients and offers approved alternatives or rescheduling.</li>
            <li><strong>Stage 3, unexpected unavailability:</strong> Patients are told the consultation cannot proceed as planned, with clear next steps and access to assistance.</li>
          </ul>
          <p>A planned absence can be communicated proactively. An unexpected disruption needs timely updates and an appropriate response.</p>
        </div>

        <div class="modal-section">
          <h3>7. The proposed solution</h3>
          <p>Three communication channels: a public waiting display, a patient mobile interface and staff-assisted communication.</p>

          <h4 class="btq-subhead">A. Public waiting display</h4>
          <p>It answers the most immediate question: what’s happening with the queue? Hierarchy: currently serving token, doctor and room, upcoming tokens, queue status or delays, and clear visual and audio turn announcements. No patient names or personal details are shown, and it stays focused on shared information, not an admin dashboard.</p>
          <figure class="btq-figure">
            <img src="./Projects/Queue/queue-display.png" alt="Public OPD queue display showing now serving token A-42, the doctor and room, and upcoming tokens" loading="lazy" decoding="async" />
            <figcaption>Public waiting display concept.</figcaption>
          </figure>

          <h4 class="btq-subhead">B. Patient mobile interface</h4>
          <p>It carries information that should not be public: the patient’s own token and status, whether their turn is approaching, queue or room updates, directions or assistance, and next steps if the doctor becomes unavailable. It complements the public display and does not replace it.</p>
          <figure class="btq-figure">
            <img src="./Projects/Queue/mobile-phone.jpg" alt="A patient in a hospital waiting area viewing an appointment update on a phone" loading="lazy" decoding="async" />
            <figcaption>Concept visualisation</figcaption>
          </figure>

          <h4 class="btq-subhead">C. Staff-assisted communication</h4>
          <p>Digital communication cannot cover every situation. Staff help remains important for patients without smartphones, those who cannot access information independently, and those who need help understanding an unexpected change.</p>
        </div>

        <div class="modal-section">
          <h3>8. Handling doctor availability</h3>
          <p><strong>Doctor available:</strong> the system shows queue progress and turn information. The goal is to reduce uncertainty, not to promise an exact consultation time the data cannot support.</p>
          <p><strong>Planned unavailability:</strong> affected patients can be informed before or during their visit and offered another eligible doctor (subject to hospital approval), rescheduling, or help desk assistance.</p>
          <p><strong>Unexpected unavailability:</strong> the system communicates the disruption without implying that a replacement doctor or immediate consultation is guaranteed. Any transfer must be approved by the hospital and be clinically appropriate.</p>
          <figure class="btq-figure">
            <img src="./Projects/Queue/doctor-unavailable.png" alt="Doctor temporarily unavailable screen with three options: consult another doctor, reschedule, or get assistance" loading="lazy" decoding="async" />
            <figcaption>Doctor-unavailable screen with three clear next steps.</figcaption>
          </figure>
        </div>

        <div class="modal-section">
          <h3>9. Accessibility considerations</h3>
          <p>Accessibility shaped how information is communicated across the experience. Statuses should use text and recognisable cues, not colour alone.</p>
          <div class="tw">
            <table class="btq-table">
              <thead>
                <tr><th>Consideration</th><th>Design response</th></tr>
              </thead>
              <tbody>
                <tr><td><strong>Low vision</strong></td><td>Large readable text, strong contrast and clear hierarchy</td></tr>
                <tr><td><strong>Hearing impairment</strong></td><td>Visual turn notifications and status changes</td></tr>
                <tr><td><strong>Language differences</strong></td><td>Multilingual information and simple wording</td></tr>
                <tr><td><strong>Low digital literacy</strong></td><td>Familiar patterns, clear labels and minimal steps</td></tr>
                <tr><td><strong>Limited mobility</strong></td><td>Fewer unnecessary trips to the reception desk</td></tr>
                <tr><td><strong>No smartphone</strong></td><td>Public display and staff-assisted alternatives</td></tr>
              </tbody>
            </table>
          </div>
        </div>

        <div class="modal-section">
          <h3>10. What does this actually solve?</h3>
          <p>It does not solve doctor shortages, consultation delays, emergency prioritisation or inefficient scheduling. It addresses the patient-facing information gap.</p>
          <div class="tw">
            <table class="btq-table">
              <thead>
                <tr><th>Before</th><th>Proposed experience</th></tr>
              </thead>
              <tbody>
                <tr><td>Dependence on verbal announcements</td><td>Multiple communication channels</td></tr>
                <tr><td>Limited queue visibility</td><td>Shared queue progress information</td></tr>
                <tr><td>Repeated enquiries for updates</td><td>More accessible status information</td></tr>
                <tr><td>Confusion when plans change</td><td>Clearer next steps</td></tr>
                <tr><td>Smartphone-dependent communication</td><td>Display and staff-assisted alternatives</td></tr>
              </tbody>
            </table>
          </div>
          <div class="modal-metric-box">
            <h5>Intended Outcomes</h5>
            <p>Better awareness of queue progress, fewer avoidable enquiries, clearer communication during disruptions, more accessible waiting information and better-informed decisions. <strong>These are intended outcomes, not measured results.</strong> They would need validation through usability testing and real OPD workflow evaluation.</p>
          </div>
        </div>

        <div class="modal-section">
          <h3>11. What would need to be validated?</h3>
          <ol class="btq-list">
            <li>How appointments and walk-in tokens are currently managed.</li>
            <li>Whether reliable queue-position and waiting-time data is available.</li>
            <li>Who can authorise a patient transfer to another doctor.</li>
            <li>How urgent cases affect the queue.</li>
            <li>How missed turns and re-entry into the queue are handled.</li>
            <li>How staff update patients when a doctor becomes unavailable.</li>
            <li>Whether the information is understandable across patient groups.</li>
          </ol>
          <p>A communication interface is only as reliable as the operational information behind it.</p>
        </div>

        <div class="modal-section">
          <h3>12. Reflection</h3>
          <p>A queue display might seem like a screen showing token numbers. In a hospital, the information behind those numbers, how it changes and how patients respond can make a significant difference. I approached this as a system-level problem with a deliberately limited design intervention: improving communication and decision-making during OPD waiting. The goal wasn’t to make patients wait less through a screen. It was to make sure they aren’t left wondering what is happening while they wait.</p>
        </div>
      `;
    } else if (projectId === 'legal-saas') {
      container.style.maxWidth = '900px';
      contentArea.innerHTML = `
        <div class="modal-header">
          <span class="category">Enterprise SaaS · Legal Tech · Workflow Design</span>
          <h2>Legal Case Management Platform</h2>
        </div>
        
        <div class="modal-section" style="margin-bottom: 24px;">
          <p style="font-size: 16px; line-height: 1.6;">A workflow-heavy legal case management platform designed to help legal professionals manage cases, documents, tasks, billing, conflicts, and related information in one connected workspace.</p>
          <div style="margin-top: 16px; color: var(--text-secondary);">
            <p><strong>My role:</strong> UI/UX Designer</p>
            <p><strong>Focus:</strong> UX Research · Information Architecture · Workflow Design · Interaction Design · UI · Design System</p>
          </div>
        </div>

        <div class="modal-section" style="background: var(--bg-surface); border: 1px solid var(--border-glass); padding: 24px; border-radius: 8px; margin-bottom: 40px;">
          <h4 style="margin-bottom: 16px; color: var(--text-primary); font-size: 16px;">Project Snapshot</h4>
          <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px; font-size: 14px;">
            <div>
              <strong style="color: var(--text-muted); display: block; margin-bottom: 4px;">Domain</strong>
              <span style="color: var(--text-secondary);">Legal Technology</span>
            </div>
            <div>
              <strong style="color: var(--text-muted); display: block; margin-bottom: 4px;">Product</strong>
              <span style="color: var(--text-secondary);">Enterprise Legal Case Management</span>
            </div>
            <div>
              <strong style="color: var(--text-muted); display: block; margin-bottom: 4px;">My Role</strong>
              <span style="color: var(--text-secondary);">UI/UX Designer</span>
            </div>
            <div>
              <strong style="color: var(--text-muted); display: block; margin-bottom: 4px;">Focus Areas</strong>
              <span style="color: var(--text-secondary);">Research · IA · User Flows · Interaction Design · UI · Design System</span>
            </div>
            <div style="grid-column: 1 / -1;">
              <strong style="color: var(--text-muted); display: block; margin-bottom: 4px;">Team</strong>
              <span style="color: var(--text-secondary);">Stakeholders · Legal Professionals · Product/Project Team · Developers</span>
            </div>
          </div>
        </div>

        <div class="modal-section" style="margin-bottom: 40px;">
          <h3 style="margin-bottom: 16px; color: var(--text-primary);">The Challenge</h3>
          <p style="color: var(--text-secondary); margin-bottom: 16px;">Legal professionals were working across multiple areas of the product to manage cases, documents, tasks, billing, and related information. Different roles also had different responsibilities and information needs, making it difficult to create a single experience that worked effectively for everyone.</p>
          <p style="color: var(--text-secondary);">The challenge was to create a clearer, role-aware experience that could support complex legal workflows without overwhelming users.</p>
        </div>

        <div class="modal-section" style="margin-bottom: 40px;">
          <h3 style="margin-bottom: 16px; color: var(--text-primary);">What I Needed to Understand</h3>
          <ul style="list-style-type: none; padding: 0; color: var(--text-secondary);">
            <li style="margin-bottom: 16px;"><strong>Who uses the platform?</strong><br>Different roles have different responsibilities, priorities, and information needs.</li>
            <li style="margin-bottom: 16px;"><strong>How do cases move through the system?</strong><br>Identify the major stages, tasks, dependencies, and handoffs.</li>
            <li style="margin-bottom: 16px;"><strong>Where does friction occur?</strong><br>Look for repeated work, scattered information, unclear ownership, and difficult-to-track tasks.</li>
            <li><strong>What needs to be visible at each stage?</strong><br>Determine which information users need to make decisions and complete their work.</li>
          </ul>
        </div>

        <div class="modal-section" style="margin-bottom: 40px;">
          <h3 style="margin-bottom: 24px; color: var(--text-primary);">My Approach</h3>
          
          <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px;">
            <div class="glass-panel" style="padding: 20px; border: 1px solid var(--border-glass);">
              <h5 style="color: var(--text-primary); margin-bottom: 12px;">01 — Understand</h5>
              <div style="font-size: 13px; color: var(--text-muted); margin-bottom: 12px; font-weight: 500;">Stakeholder discussions · Domain walkthroughs · Existing workflow analysis · Review of current product structure</div>
              <p style="font-size: 14px; color: var(--text-secondary);">I first focused on understanding the legal domain, existing workflows, user roles, and the constraints of the current product.</p>
            </div>
            
            <div class="glass-panel" style="padding: 20px; border: 1px solid var(--border-glass);">
              <h5 style="color: var(--text-primary); margin-bottom: 12px;">02 — Collaborate</h5>
              <div style="font-size: 13px; color: var(--text-muted); margin-bottom: 12px; font-weight: 500;">Stakeholder workshops/discussions · Whiteboarding · Cross-functional discussions · Developer collaboration</div>
              <p style="font-size: 14px; color: var(--text-secondary);">I worked with legal professionals, stakeholders, and developers to validate assumptions, understand constraints, and explore practical solutions.</p>
            </div>
            
            <div class="glass-panel" style="padding: 20px; border: 1px solid var(--border-glass);">
              <h5 style="color: var(--text-primary); margin-bottom: 12px;">03 — Map the Complexity</h5>
              <div style="font-size: 13px; color: var(--text-muted); margin-bottom: 12px; font-weight: 500;">Role mapping · Workflow mapping · Task analysis · Pain-point identification · Dependency mapping</div>
              <p style="font-size: 14px; color: var(--text-secondary);">I mapped how different roles interacted with cases and identified where tasks, information, and dependencies became difficult to manage.</p>
            </div>
            
            <div class="glass-panel" style="padding: 20px; border: 1px solid var(--border-glass);">
              <h5 style="color: var(--text-primary); margin-bottom: 12px;">04 — Structure the Experience</h5>
              <div style="font-size: 13px; color: var(--text-muted); margin-bottom: 12px; font-weight: 500;">Information architecture · User flows · Role-based navigation · Content grouping · Task prioritisation</div>
              <p style="font-size: 14px; color: var(--text-secondary);">I explored ways to structure the product around user roles and the tasks they needed to accomplish rather than simply organising around features.</p>
            </div>
            
            <div class="glass-panel" style="padding: 20px; border: 1px solid var(--border-glass);">
              <h5 style="color: var(--text-primary); margin-bottom: 12px;">05 — Explore & Design</h5>
              <div style="font-size: 13px; color: var(--text-muted); margin-bottom: 12px; font-weight: 500;">Whiteboarding · Paper wireframes · Low-fidelity wireframes · Interaction design · UI design · Design system patterns</div>
              <p style="font-size: 14px; color: var(--text-secondary);">I used low-fidelity exploration to test different structures before moving into detailed interaction and interface design.</p>
            </div>
            
            <div class="glass-panel" style="padding: 20px; border: 1px solid var(--border-glass);">
              <h5 style="color: var(--text-primary); margin-bottom: 12px;">06 — Refine</h5>
              <div style="font-size: 13px; color: var(--text-muted); margin-bottom: 12px; font-weight: 500;">Stakeholder walkthroughs · Design reviews · Developer feedback · Iterative refinement</div>
              <p style="font-size: 14px; color: var(--text-secondary);">I refined the experience through stakeholder feedback and developer discussions, balancing user needs with technical and product constraints.</p>
            </div>
          </div>
        </div>

        <div class="modal-section" style="margin-bottom: 40px; padding: 24px; background: rgba(16, 185, 129, 0.05); border-left: 3px solid #10B981; border-radius: 4px;">
          <h3 style="margin-bottom: 12px; color: var(--text-primary);">Design wasn't done in isolation.</h3>
          <p style="color: var(--text-secondary); font-style: italic;">I worked through the design with stakeholders, legal professionals, and developers—using discussions, walkthroughs, whiteboarding, and iterative reviews to challenge assumptions and shape practical solutions.</p>
        </div>

        <div class="modal-section" style="margin-bottom: 40px;">
          <h3 style="margin-bottom: 24px; color: var(--text-primary);">What I Learned From the Problem</h3>
          <div style="margin-bottom: 24px;">
            <h5 style="color: var(--text-primary); margin-bottom: 8px;">Different roles needed different information.</h5>
            <p style="color: var(--text-secondary); padding-left: 16px; border-left: 2px solid var(--border-glass);">A single dashboard structure could not effectively serve every user. The information hierarchy needed to reflect what each role was responsible for.</p>
          </div>
          <div style="margin-bottom: 24px;">
            <h5 style="color: var(--text-primary); margin-bottom: 8px;">Workflow dependencies were easy to lose.</h5>
            <p style="color: var(--text-secondary); padding-left: 16px; border-left: 2px solid var(--border-glass);">Tasks were often connected to other actions, documents, or people. Making these relationships visible became an important part of the experience.</p>
          </div>
          <div>
            <h5 style="color: var(--text-primary); margin-bottom: 8px;">Scattered information increased cognitive load.</h5>
            <p style="color: var(--text-secondary); padding-left: 16px; border-left: 2px solid var(--border-glass);">Users needed context across different areas of the product, which created unnecessary navigation and made it harder to understand the current state of a case.</p>
          </div>
        </div>

        <div class="modal-section" style="margin-bottom: 40px;">
          <h3 style="margin-bottom: 16px; color: var(--text-primary);">Key Design Decision</h3>
          <h4 style="color: var(--text-primary); margin-bottom: 16px; font-weight: 500;">Moving from feature-based navigation to role-based information architecture</h4>
          <p style="color: var(--text-secondary); margin-bottom: 16px;">One of the key design decisions was to structure the experience around the needs of different user roles rather than treating every feature as equally important.</p>
          <p style="color: var(--text-secondary); margin-bottom: 24px;">This allowed the interface to surface relevant tasks, information, and actions based on what the user needed to accomplish.</p>
          
          <div style="display: flex; flex-direction: column; align-items: center; background: var(--bg-surface); padding: 24px; border-radius: 8px; border: 1px solid var(--border-glass);">
            <div style="text-align: center; margin-bottom: 16px;">
              <strong style="display: block; color: var(--text-primary);">Before</strong>
              <span style="color: var(--text-muted); font-size: 14px;">Feature-oriented / scattered areas</span>
            </div>
            <div style="color: var(--text-muted); margin-bottom: 16px;">↓</div>
            <div style="text-align: center; margin-bottom: 16px;">
              <strong style="display: block; color: var(--text-primary);">Exploration</strong>
              <span style="color: var(--text-muted); font-size: 14px;">Role + task mapping</span>
            </div>
            <div style="color: var(--text-muted); margin-bottom: 16px;">↓</div>
            <div style="text-align: center;">
              <strong style="display: block; color: var(--text-primary);">After</strong>
              <span style="color: var(--text-muted); font-size: 14px;">Role-based information architecture</span>
            </div>
          </div>
        </div>

        <div class="modal-section" style="margin-bottom: 40px;">
          <h3 style="margin-bottom: 24px; color: var(--text-primary);">Design Decisions</h3>
          
          <div style="margin-bottom: 24px;">
            <h5 style="color: var(--text-primary); margin-bottom: 8px;">Decision 01: Role-based information architecture</h5>
            <p style="color: var(--text-secondary);"><strong>Why:</strong> Different users interacted with the same case from different responsibilities, so the information hierarchy needed to adapt to their role.</p>
          </div>
          
          <div style="margin-bottom: 24px;">
            <h5 style="color: var(--text-primary); margin-bottom: 8px;">Decision 02: Make workflow status visible</h5>
            <p style="color: var(--text-secondary);"><strong>Why:</strong> Users needed to understand what had happened, what was currently happening, and what needed attention next.</p>
          </div>
          
          <div>
            <h5 style="color: var(--text-primary); margin-bottom: 8px;">Decision 03: Use structured inputs instead of fragmented information</h5>
            <p style="color: var(--text-secondary);"><strong>Why:</strong> Standardised forms and structured data reduced ambiguity and made information easier to review and act on.</p>
          </div>
        </div>

        <div class="modal-section" style="margin-bottom: 40px;">
          <h3 style="margin-bottom: 24px; color: var(--text-primary);">Design Artifacts</h3>
          
          <div class="case-study-gallery" style="margin-bottom: 24px;">
            <div class="gallery-item">
              <span class="gallery-caption">High-fidelity UI: Translating the validated structure into reusable product patterns.</span>
              <img src="./Projects/Legal/Dashboard.png" alt="Legal SaaS Dashboard" class="gallery-image" />
            </div>
            <div class="gallery-item">
              <span class="gallery-caption">User flows: Mapping role-specific paths through the case lifecycle.</span>
              <img src="./Projects/Legal/Plot details.png" alt="Legal SaaS Plot details" class="gallery-image" />
            </div>
          </div>
        </div>

        <div class="modal-section" style="margin-bottom: 40px;">
          <h3 style="margin-bottom: 16px; color: var(--text-primary);">My Contribution</h3>
          <ul style="color: var(--text-secondary); line-height: 1.6; padding-left: 20px;">
            <li>Investigated existing legal workflows and product structure.</li>
            <li>Participated in discussions with legal professionals and stakeholders.</li>
            <li>Mapped user roles, tasks, dependencies, and information needs.</li>
            <li>Explored alternative information architectures and workflows.</li>
            <li>Created paper and low-fidelity wireframes to explore solutions.</li>
            <li>Designed role-based dashboards and key workflows.</li>
            <li>Developed interaction patterns and UI using reusable design-system components.</li>
            <li>Collaborated with developers to refine solutions around technical constraints.</li>
            <li>Iterated designs based on stakeholder and development feedback.</li>
          </ul>
        </div>

        <div class="modal-section" style="margin-bottom: 40px;">
          <h3 style="margin-bottom: 16px; color: var(--text-primary);">Impact</h3>
          
          <div style="background: var(--bg-surface); border: 1px solid var(--border-glass); padding: 24px; border-radius: 8px;">
            <div style="margin-bottom: 24px;">
              <strong style="color: var(--text-primary); display: block; margin-bottom: 4px;">Clearer role-based navigation</strong>
              <span style="color: var(--text-secondary);">Information and actions were structured around the needs of different user roles.</span>
            </div>
            <div style="margin-bottom: 24px;">
              <strong style="color: var(--text-primary); display: block; margin-bottom: 4px;">More visible workflow dependencies</strong>
              <span style="color: var(--text-secondary);">Related tasks, ownership, and deadlines became easier to understand within the workflow.</span>
            </div>
            <div>
              <strong style="color: var(--text-primary); display: block; margin-bottom: 4px;">Reduced information fragmentation</strong>
              <span style="color: var(--text-secondary);">Related case information was brought into a more connected experience.</span>
            </div>
          </div>
        </div>

        <div class="modal-section" style="margin-bottom: 40px;">
          <h3 style="margin-bottom: 16px; color: var(--text-primary);">What This Project Taught Me</h3>
          <p style="color: var(--text-secondary);">Designing for legal professionals reinforced the importance of understanding the workflow behind the interface. The challenge wasn't simply to make individual screens easier to use—it was to make the relationships between roles, tasks, information, and decisions easier to understand.</p>
        </div>

        <div class="modal-section" style="text-align: center; margin-top: 60px; margin-bottom: 20px;">
          <p style="color: var(--text-primary); font-weight: 500; font-size: 18px; margin-bottom: 24px;">Want to understand how I approach complex product problems?</p>
          <div style="display: flex; justify-content: center; gap: 16px;">
            <a href="https://www.linkedin.com/in/apurva-tadas-7441151ab/" target="_blank" class="btn btn-secondary">LinkedIn →</a>
            <a href="#contact" class="btn btn-primary" onclick="document.getElementById('modalCloseBtn').click();">Get in touch →</a>
          </div>
        </div>
      `;
    } else {
      // Standard static project modal rendering
      container.style.maxWidth = '800px';

      const researchHtml = data.research.map(item => `<li>${item}</li>`).join('');
      const solutionsHtml = data.solutions.map(item => `<li>${item}</li>`).join('');

      let galleryHtml = '';
      if (projectId === 'facility-ops') {
        galleryHtml = `
          <div class="modal-section">
            <h4>Design Artifacts</h4>
            <div class="case-study-gallery">
              <div class="gallery-item">
                <span class="gallery-caption">Facilities Overview</span>
                <img src="./Projects/Facility/Facilities.png" alt="Facility Operations Facilities" class="gallery-image" />
              </div>
              <div class="gallery-item">
                <span class="gallery-caption">Building Information View</span>
                <img src="./Projects/Facility/Building information.png" alt="Building Information View" class="gallery-image" />
              </div>
              <div class="gallery-item">
                <span class="gallery-caption">Issue Details & Dispatch Status</span>
                <img src="./Projects/Facility/Issue details.png" alt="Issue Details View" class="gallery-image" />
              </div>
            </div>
          </div>
        `;
      } else if (projectId === 'smart-banking') {
        galleryHtml = `
          <div class="modal-section">
            <h4>Adaptive Scenarios & Screen Layouts</h4>
            
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-bottom: 30px;">
              <div class="gallery-item">
                <span class="gallery-caption">Salary Wait Scenario</span>
                <img src="./Projects/Bank/salary-wait.png" alt="Salary Wait State" class="gallery-image" />
              </div>
              <div class="gallery-item">
                <span class="gallery-caption">Salary Wait Context</span>
                <img src="./Projects/Bank/salary-wait%20info.png" alt="Salary Wait Info" class="gallery-image" />
              </div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-bottom: 30px;">
              <div class="gallery-item">
                <span class="gallery-caption">Transaction Anxiety Scenario</span>
                <img src="./Projects/Bank/transaction-anxity.png" alt="Transaction Anxiety" class="gallery-image" />
              </div>
              <div class="gallery-item">
                <span class="gallery-caption">Transaction Anxiety Context</span>
                <img src="./Projects/Bank/transaction-anxiety-.png" alt="Transaction Anxiety Info" class="gallery-image" />
              </div>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 20px; margin-bottom: 10px;">
              <div class="gallery-item">
                <span class="gallery-caption">System Error Handling</span>
                <img src="./Projects/Bank/when-the-system-gets-wrong.png" alt="System Error" class="gallery-image" />
              </div>
              <div class="gallery-item">
                <span class="gallery-caption">System Error Context</span>
                <img src="./Projects/Bank/when-the-system-gets-wrong-emplaination.png" alt="System Error Info" class="gallery-image" />
              </div>
            </div>

          </div>
        `;
      }

      contentArea.innerHTML = `
        <div class="modal-header">
          <span class="category">${data.category}</span>
          <h2>${data.title}</h2>
          <div class="modal-meta-row">
            <span>Client: <strong>${data.client}</strong></span>
            <span>Role: <strong>${data.role}</strong></span>
            <span>Duration: <strong>${data.duration}</strong></span>
          </div>
        </div>
        
        <div class="modal-section">
          <h4>Context & Overview</h4>
          <p>${data.overview}</p>
        </div>

        <div class="modal-section">
          <h4>The Challenge</h4>
          <p>${data.problem}</p>
        </div>

        <div class="modal-section">
          <h4>User Research & Audits</h4>
          <ul class="modal-bullets">
            ${researchHtml}
          </ul>
        </div>

        <div class="modal-section">
          <h4>Solution Design</h4>
          <ul class="modal-bullets">
            ${solutionsHtml}
          </ul>
        </div>

        <div class="modal-section">
          <div class="modal-metric-box">
            <h5>Project Outcomes & Impact</h5>
            <p>${data.impact}</p>
          </div>
        </div>

        ${galleryHtml}
      `;
    }

    backdrop.classList.remove('hidden');
    document.body.style.overflow = 'hidden'; // Lock background scrolling
    container.scrollTop = 0;
    closeBtn.focus();
  };

  const closeModal = () => {
    backdrop.classList.add('hidden');
    document.body.style.overflow = ''; // Unlock background scrolling
    if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
      lastFocusedEl.focus();
    }
  };

  cards.forEach(card => {
    card.addEventListener('click', (e) => {
      // Avoid double triggering if a nested button inside card already bubbles here
      const projectId = card.getAttribute('data-project');
      openModal(projectId);
    });
  });

  closeBtn.addEventListener('click', closeModal);
  
  backdrop.addEventListener('click', (e) => {
    if (e.target === backdrop) {
      closeModal();
    }
  });

  window.addEventListener('keydown', (e) => {
    if (backdrop.classList.contains('hidden')) return;
    if (e.key === 'Escape') {
      closeModal();
      return;
    }
    if (e.key === 'Tab') {
      const focusable = Array.from(
        container.querySelectorAll('a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])')
      ).filter(el => el.offsetParent !== null);
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });
}

/* ==========================================
   BANKING DEMO INTERACTIVE VIEWS
   ========================================== */
function initBankingDemoInteractivity() {
  const tabSalary = document.getElementById('btnShowSalary');
  const tabAnxiety = document.getElementById('btnShowAnxiety');
  const screen = document.getElementById('phoneScreen');
  const insights = document.getElementById('uxInsightsPanel');

  if (!tabSalary || !tabAnxiety || !screen || !insights) return;

  const renderSalaryView = () => {
    // 1. Render expected salary mockup screen
    screen.innerHTML = `
      <div class="notch"></div>
      <div class="phone-notch-bar">
        <span>9:41 AM</span>
        <span>📶 🔋 100%</span>
      </div>
      
      <div class="phone-app-header">
        <h5>TrustBank Mobile</h5>
        <span style="font-size: 14px;">🔔</span>
      </div>

      <!-- Contextual banner message (Strict text requested) -->
      <div class="adaptive-contextual-banner">
        We thought this information might be helpful based on your recent activity.
      </div>

      <!-- Expected Salary tracker card -->
      <div class="phone-card">
        <div class="salary-tracker-pill">Expected Salary Tracker</div>
        <p class="salary-countdown-text">Payout Expected in <strong>2 Days</strong></p>
        <div class="salary-amount-large">$3,250.00</div>
        <div class="salary-verif-pill">Status: Verified by Employer Ledger</div>
      </div>

      <!-- Upcoming payments stack -->
      <div>
        <div class="stack-title">Upcoming Payments</div>
        <div class="payment-stack-list">
          
          <div class="payment-stack-item">
            <div class="payment-icon-detail">
              <span class="pay-icon">⚡</span>
              <div>
                <p class="pay-name">Electricity Bill</p>
                <p class="pay-due">Due: Jun 24</p>
              </div>
            </div>
            <span class="pay-value">$112.50</span>
          </div>

          <div class="payment-stack-item">
            <div class="payment-icon-detail">
              <span class="pay-icon">🌐</span>
              <div>
                <p class="pay-name">Internet Utility</p>
                <p class="pay-due">Due: Jun 25</p>
              </div>
            </div>
            <span class="pay-value">$60.00</span>
          </div>

          <div class="payment-stack-item">
            <div class="payment-icon-detail">
              <span class="pay-icon">🏠</span>
              <div>
                <p class="pay-name">Home EMI Payment</p>
                <p class="pay-due">Auto-debit: Jun 28</p>
              </div>
            </div>
            <span class="pay-value">$850.00</span>
          </div>

        </div>
      </div>

      <!-- Recent Balance activities -->
      <div class="phone-card" style="margin-top: auto; padding: 10px 14px;">
        <div class="stack-title" style="margin-bottom: 6px;">Recent Balance Activity</div>
        <div class="activity-item">
          <span class="activity-name">Available Funds</span>
          <span class="activity-balance">$420.75</span>
        </div>
      </div>
    `;

    // 2. Render insights panel
    insights.innerHTML = `
      <div class="ux-insights-header">
        <h5>UX Case Study Insights</h5>
      </div>
      
      <div class="insights-list">
        <div class="insight-item">
          <span class="insight-label">Telemetry Input</span>
          <span class="insight-value">Checked balance <strong>18 times today</strong>, transactions checked <strong>7 times</strong> near the 28th of the month.</span>
        </div>
        
        <div class="insight-item">
          <span class="insight-label">Inferred User Intent</span>
          <span class="insight-value">Anxiously waiting for the payroll direct deposit.</span>
        </div>

        <div class="insight-item">
          <span class="insight-label">Intent Confidence</span>
          <span class="insight-value-highlight">87%</span>
        </div>

        <div class="insight-item">
          <span class="insight-label">Interface Adaptation</span>
          <span class="insight-value">Prioritizes expected salary countdown. Hides standard credit card and loan promo banners to reduce cognitive clutter.</span>
        </div>
      </div>

      <div class="insight-footer-note">
        Adaptive rule: Mutates view order based on frequency metrics and date proximity.
      </div>
    `;
  };

  const renderAnxietyView = () => {
    // 1. Render transaction status tracker mockup screen
    screen.innerHTML = `
      <div class="notch"></div>
      <div class="phone-notch-bar">
        <span>9:41 AM</span>
        <span>📶 🔋 100%</span>
      </div>
      
      <div class="phone-app-header">
        <h5>TrustBank Mobile</h5>
        <span style="font-size: 14px;">🔔</span>
      </div>

      <!-- Contextual banner message (Strict text requested) -->
      <div class="adaptive-contextual-banner">
        We noticed you've been tracking this transaction. Here's the latest status.
      </div>

      <!-- Status Tracker Card -->
      <div class="phone-card">
        <span class="tracker-badge-warning">Processing Transfer</span>
        <div class="tracker-title">Recipient Verification</div>
        
        <div class="tracker-recip-row">
          <div class="recip-avatar">AT</div>
          <div>
            <p style="font-size: 13px; font-weight: 700;">Apurva Tadas</p>
            <p style="font-size: 10px; color: var(--fintech-text-muted);">Ref ID: TXN8924108</p>
          </div>
          <span style="margin-left: auto;" class="recip-amount-large">$1,500.00</span>
        </div>

        <!-- Visual progress bar steps -->
        <div class="progress-bar-steps">
          <div class="progress-bar-steps-fill"></div>
          <span class="p-step completed" title="Sent"></span>
          <span class="p-step active" title="Processing"></span>
          <span class="p-step" title="Cleared"></span>
        </div>

        <p class="tracker-copy-alert">
          Payment is being processed by the receiving bank. Expected completion within 2 hours.
        </p>
      </div>

      <!-- Actionable support shortcuts -->
      <div class="banking-action-shortcuts">
        <button class="banking-shortcut-btn">
          <span>Contact Support Hotline</span>
          <span class="arrow-indicator">&rarr;</span>
        </button>
        <button class="banking-shortcut-btn">
          <span>Raise Transaction Dispute</span>
          <span class="arrow-indicator">&rarr;</span>
        </button>
        <button class="banking-shortcut-btn">
          <span>View Metadata Details</span>
          <span class="arrow-indicator">&rarr;</span>
        </button>
      </div>
    `;

    // 2. Render insights panel
    insights.innerHTML = `
      <div class="ux-insights-header">
        <h5>UX Case Study Insights</h5>
      </div>
      
      <div class="insights-list">
        <div class="insight-item">
          <span class="insight-label">Telemetry Input</span>
          <span class="insight-value">Same transaction opened <strong>12 times today</strong>, support accessed <strong>twice</strong> in 20 minutes after large transfer.</span>
        </div>
        
        <div class="insight-item">
          <span class="insight-label">Inferred User Intent</span>
          <span class="insight-value">Anxiety regarding whether a critical transfer has failed or gone to the wrong account.</span>
        </div>

        <div class="insight-item">
          <span class="insight-label">Intent Confidence</span>
          <span class="insight-value-highlight">92%</span>
        </div>

        <div class="insight-item">
          <span class="insight-label">Interface Adaptation</span>
          <span class="insight-value">Hides marketing updates and investment upsells. Surfaces live tracking status bar and support shortcuts at the very top.</span>
        </div>
      </div>

      <div class="insight-footer-note">
        Adaptive rule: Surfaces troubleshooting pipelines directly in path of repeat inquiries.
      </div>
    `;
  };

  // Toggle button actions
  tabSalary.addEventListener('click', () => {
    tabSalary.classList.add('active');
    tabAnxiety.classList.remove('active');
    renderSalaryView();
  });

  tabAnxiety.addEventListener('click', () => {
    tabAnxiety.classList.add('active');
    tabSalary.classList.remove('active');
    renderAnxietyView();
  });

  // Render Scenario A initially
  renderSalaryView();
}

/* ==========================================
   CONTACT FORM HANDLER
   ========================================== */
function initContactForm() {
  const form = document.getElementById('contactForm');
  const successMsg = document.getElementById('formSuccess');
  
  if (!form || !successMsg) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    
    const submitBtn = form.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;
    
    // Loading State
    submitBtn.disabled = true;
    submitBtn.textContent = 'Sending Message...';
    
    // Simulate API Post latency
    setTimeout(() => {
      form.classList.add('hidden');
      successMsg.classList.remove('hidden');
      form.reset();
      
      setTimeout(() => {
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
      }, 5000);
      
    }, 1200);
  });
}
