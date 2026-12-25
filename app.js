/* ==========================================================================
   VISHAL SONAVANE PORTFOLIO — INTERACTIVE LOGIC
   Pure vanilla ES script: project catalog, filter tabs, native <dialog>
   case studies, scroll reveals, sticky nav spy, copy-to-clipboard, form actions.
   ========================================================================== */

(() => {
  'use strict';

  const PROJECTS = [
    {
      id: 'tryon-live',
      title: 'Virtual Try On Clothes: TryOn',
      subtitle: 'Live Android App · com.tryon.the.clothes',
      category: 'mobile',
      sectorLabel: 'Mobile · AI Fashion',
      status: 'Live on Play Store',
      isLive: true,
      role: 'Mobile App Developer',
      platform: 'Android (Google Play)',
      image: 'assets/app-tryon.jpg',
      imageAlt: 'Editorial showcase artwork for Virtual Try On Clothes: TryOn',
      description: 'AI-powered virtual fitting room allowing users to preview outfits on their photo while preserving natural pose and identity.',
      summary: 'Virtual Try On Clothes: TryOn is a live Android application on Google Play that helps shoppers preview garments before purchasing. Users upload a clear photo along with any garment image to visualize casual, western, formal, and ethnic wear while keeping their original face and pose intact.',
      highlights: [
        'Published live on Google Play Store (com.tryon.the.clothes).',
        'Supports everyday casual, formal suits, western dresses, and ethnic attire such as sarees and kurtas.',
        'Automatic virtual dressing room history to compare saved looks side-by-side and share easily.'
      ],
      stack: ['Mobile App', 'Android', 'AI Virtual Try-On', 'Cloud Storage'],
      liveUrl: 'https://play.google.com/store/apps/details?id=com.tryon.the.clothes',
      liveLabel: 'Open on Google Play'
    },
    {
      id: 'cleaner-live',
      title: 'AI Storage Cleaner: Clean All',
      subtitle: 'Live iOS App · App Store ID 6796193831',
      category: 'mobile',
      sectorLabel: 'Mobile · AI Utility',
      status: 'Live on App Store',
      isLive: true,
      role: 'Mobile App Developer',
      platform: 'iOS (Apple App Store)',
      image: 'assets/app-cleaner.jpg',
      imageAlt: 'Editorial showcase artwork for AI Storage Cleaner: Clean All',
      description: 'Smart iOS utility app for scanning galleries, clearing duplicate photos & videos, and reclaiming storage effortlessly.',
      summary: 'AI Storage Cleaner: Clean All is a live utility application on the Apple App Store designed to help iPhone users declutter storage quickly. It scans media libraries to identify duplicate pictures, similar shots, and large videos with an intuitive cleanup flow.',
      highlights: [
        'Published live on the Apple App Store (ID 6796193831).',
        'Automated scanning to categorize duplicates, burst/similar photos, and oversized media files.',
        'Streamlined review-and-clean workflow focused on speed and ease of use.'
      ],
      stack: ['Mobile App', 'iOS', 'Media Scanning', 'Storage Utility'],
      liveUrl: 'https://apps.apple.com/in/app/ai-storage-cleaner-clean-all/id6796193831',
      liveLabel: 'Open on App Store'
    },
    {
      id: 'healthcare-hospital-portal',
      title: 'Multi-Specialty Hospital Website & CMS',
      subtitle: 'Healthcare · Consultant Physician & Critical Care',
      category: 'healthcare',
      sectorLabel: 'Healthcare',
      status: 'Web + WP Theme',
      isLive: false,
      role: 'Full-Stack Freelance Developer',
      platform: 'Next.js 16 & Custom WordPress Theme',
      image: 'assets/sector-healthcare.jpg',
      imageAlt: 'Minimalist healthcare digital platform showcase',
      description: 'Calm, high-trust multi-specialty hospital website engineered in Next.js 16 alongside a custom client-editable WordPress theme.',
      summary: 'Designed and developed a modern digital presence for a multi-specialty healthcare facility focused on immediate patient clarity, doctor profiles, critical care service highlights, and mobile-first inquiry flows — delivered with both a high-performance Next.js build and a custom WordPress theme.',
      highlights: [
        'Built with Next.js 16, React 19, Framer Motion, GSAP, and smooth Lenis scrolling.',
        'Companion custom WordPress theme (front-page, doctor, about, and contact templates) for easy staff updates.',
        'Clear clinical hierarchy designed for rapid access on mobile devices during urgent visits.'
      ],
      stack: ['Next.js', 'React', 'WordPress', 'PHP', 'GSAP', 'Framer Motion']
    },
    {
      id: 'healthcare-fertility-platform',
      title: "Women's Care & Fertility Center Platform",
      subtitle: 'Healthcare · Maternity & IVF Web Platform',
      category: 'healthcare',
      sectorLabel: 'Healthcare',
      status: 'Next.js Build',
      isLive: false,
      role: 'Freelance Web Developer',
      platform: 'Next.js 16 & TypeScript',
      image: 'assets/sector-healthcare.jpg',
      imageAlt: "Healthcare website showcase for women's hospital",
      description: 'Reassuring maternity & IVF center web platform with validated appointment forms, rich motion choreography, and responsive care guides.',
      summary: "Created a warm, trustworthy digital platform for a women's healthcare and fertility center centered around maternal care and patient journeys. Built on Next.js 16 with type-safe Zod validation, smooth interactive sections, and mobile-friendly patient navigation.",
      highlights: [
        'Engineered with Next.js 16, React 19, TypeScript, and React Hook Form + Zod validation.',
        'Interactive visual polish powered by Framer Motion, GSAP, and subtle 3D accents via Three.js / R3F.',
        'Structured around doctor credibility, treatment clarity, and straightforward consultation booking.'
      ],
      stack: ['Next.js', 'TypeScript', 'Zod', 'GSAP', 'Framer Motion']
    },
    {
      id: 'healthcare-clinic-wp-theme',
      title: 'Maternity & Gynecology WordPress Theme',
      subtitle: 'Healthcare · Reusable Clinic CMS Theme',
      category: 'healthcare',
      sectorLabel: 'Healthcare',
      status: 'WordPress Theme',
      isLive: false,
      role: 'WordPress Theme Developer',
      platform: 'Custom WordPress Theme (PHP)',
      image: 'assets/sector-healthcare.jpg',
      imageAlt: 'Clinic WordPress theme showcase',
      description: 'Lightweight custom WordPress theme tailored for maternity clinics needing fast load speeds and simple editorial updates.',
      summary: 'Built a reusable, clean WordPress theme crafted specifically for women’s care and gynecology clinics, separating presentation cleanly into template parts so hospital teams can update announcements, doctors, and services without touching code.',
      highlights: [
        'Clean modular PHP template architecture (header, footer, front-page, page, functions).',
        'Mobile-first responsive sections designed for appointment conversion.',
        'Packaged cleanly as an installable WordPress theme zip.'
      ],
      stack: ['WordPress', 'PHP', 'HTML5', 'CSS3', 'Responsive UI']
    },
    {
      id: 'education-bilingual-school',
      title: 'Bilingual School Admissions Portal',
      subtitle: 'Education · School Website & WP Theme',
      category: 'education',
      sectorLabel: 'Education',
      status: 'Web + WP Theme',
      isLive: false,
      role: 'Freelance Web Developer',
      platform: 'Web Portal & WordPress Theme',
      image: 'assets/sector-education.jpg',
      imageAlt: 'Modern school digital portal showcase',
      description: 'Bilingual admissions-focused school website and packaged WordPress theme designed for parent clarity and fast mobile browsing.',
      summary: 'Developed a welcoming school web platform for an academic institution supporting annual admissions cycles, pairing structured program highlights with an installable custom WordPress theme so administrators can update notices and events easily.',
      highlights: [
        'Dedicated admissions-ready layout with bilingual content support.',
        'Packaged custom WordPress theme for straightforward content administration.',
        'Clear mobile navigation optimized for parents browsing on smartphones.'
      ],
      stack: ['WordPress', 'PHP', 'HTML5', 'CSS3', 'JavaScript']
    },
    {
      id: 'education-k12-school',
      title: 'K–12 Regional Medium School Website',
      subtitle: 'Education · Balmandir to Class 12 Institutional Site',
      category: 'education',
      sectorLabel: 'Education',
      status: 'Web Portal',
      isLive: false,
      role: 'Freelance Web Developer',
      platform: 'Responsive Web Portal',
      image: 'assets/sector-education.jpg',
      imageAlt: 'Educational website showcase for K-12 school',
      description: 'Complete school website covering preschool through Class 12 with crisp academic sections and direct inquiry paths.',
      summary: 'Designed a calm, structured institutional site for a regional-medium K–12 school showcasing academic programs from early learning through higher secondary classes. Built to load rapidly across devices and make campus details and admissions immediately accessible.',
      highlights: [
        'Covers full academic journey from Balmandir through Class 12 HSC.',
        'Mobile-optimized typography and scannable section architecture for families.',
        'Deployed static-ready for ultra-fast load performance and zero server overhead.'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design']
    },
    {
      id: 'education-preschool-landing',
      title: 'Preschool Admissions Landing Site',
      subtitle: 'Education · Early Learning Admissions Portal',
      category: 'education',
      sectorLabel: 'Education',
      status: 'Landing Site',
      isLive: false,
      role: 'Freelance Web Developer',
      platform: 'Responsive Admissions Site',
      image: 'assets/sector-education.jpg',
      imageAlt: 'Preschool admissions web showcase',
      description: 'Friendly, image-optimized early learning admissions website crafted with AVIF visuals and fast parent inquiry flows.',
      summary: 'Built a warm, joyful preschool admissions site focused on trust, safety, early-learning programs, and streamlined mobile inquiries using optimized AVIF imagery for quick first-paint loading.',
      highlights: [
        'Lightweight static build with optimized AVIF hero media for speedy mobile rendering.',
        'Clear program highlights and admissions calls to action for parents.',
        'Clean brand presentation across desktop, tablet, and mobile viewports.'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'AVIF Optimization']
    },
    {
      id: 'industry-textile-erp',
      title: 'Textile Factory Management & Payroll',
      subtitle: '100% Offline Flutter Windows Desktop Software',
      category: 'industries',
      sectorLabel: 'Industries · ERP',
      status: 'Flutter Desktop',
      isLive: false,
      role: 'Flutter & SQLite Architect',
      platform: 'Windows x64 Desktop (Flutter)',
      image: 'assets/sector-industries.jpg',
      imageAlt: 'Industrial textile ERP desktop software showcase',
      description: 'Complete regional-language textile factory ERP with phonetic transliteration, integer-paise payroll accuracy, SQLite WAL, and 15 PDF/Excel reports.',
      summary: 'Engineered a 100% offline-first Flutter Windows Desktop system for textile manufacturing units. Tracks employees, locked historical design rates, work issues/returns, rework jobs, attendance, advances, ledger accounting, and exact integer-paise payroll — all with a built-in Roman-to-Gujarati phonetic transliteration engine.',
      highlights: [
        'Built with Flutter Desktop, Dart, GetX reactive state, and SQLite WAL mode with automated VACUUM backups.',
        'Custom Roman-to-Gujarati phonetic transliteration engine with 1,500+ dictionary entries and bi-directional search.',
        'Integer-paise arithmetic prevents floating-point payroll rounding errors; includes 15 printable PDF & Excel reports.',
        'Passed 20/20 unit tests and flutter analyze with zero warnings; compiled to standalone Windows installer.'
      ],
      stack: ['Flutter Desktop', 'Dart', 'GetX', 'SQLite WAL', 'PDF & Excel']
    },
    {
      id: 'industry-packaging-b2b',
      title: 'Bulk Packaging Manufacturer Website',
      subtitle: 'Industries · B2B Wholesale Catalog & Inquiry Site',
      category: 'industries',
      sectorLabel: 'Industries · B2B',
      status: 'B2B Website',
      isLive: false,
      role: 'Freelance Web Developer',
      platform: 'Static Web Deployment',
      image: 'assets/sector-industries.jpg',
      imageAlt: 'Packaging manufacturer website showcase',
      description: 'B2B manufacturing showcase website designed for wholesale carry-bag inquiries and clean product cataloging.',
      summary: 'Built a crisp, conversion-focused website for a bulk packaging and carry bag manufacturer targeting retail and industrial buyers, configured for fast edge deployment and smooth mobile browsing.',
      highlights: [
        'Structured B2B product presentation highlighting bulk order capabilities.',
        'Configured with clean redirect rules and fast static edge delivery.',
        'Streamlined contact paths tailored for wholesale quotation inquiries.'
      ],
      stack: ['HTML5', 'CSS3', 'JavaScript', 'Edge Deploy']
    },
    {
      id: 'industry-apparel-wp-theme',
      title: 'Handwoven Saree Storefront & WP Theme',
      subtitle: 'Industries · Textile Brand Web & CMS Theme',
      category: 'industries',
      sectorLabel: 'Industries · Apparel',
      status: 'Web + WP Theme',
      isLive: false,
      role: 'Freelance Web Developer',
      platform: 'Web Storefront & WordPress Theme',
      image: 'assets/sector-industries.jpg',
      imageAlt: 'Handwoven Indian saree web theme showcase',
      description: 'Editorial handwoven saree storefront and companion custom WordPress theme focused on textile craft and visual elegance.',
      summary: 'Crafted an editorial digital storefront and custom WordPress theme tailored for handwoven textile collections, emphasizing visual storytelling, generous whitespace, and effortless collection management inside WordPress.',
      highlights: [
        'Clean editorial storefront layout highlighting fabric texture and craftsmanship.',
        'Custom WordPress theme (front-page, functions, index, style) for simple catalog updates.',
        'Fully responsive layout across mobile shopping and desktop screens.'
      ],
      stack: ['WordPress', 'PHP', 'HTML5', 'CSS3']
    },
    {
      id: 'recipe-discovery',
      title: 'Recipe Discovery App',
      subtitle: 'Flutter Mobile Project · 3,000+ Recipes',
      category: 'mobile',
      sectorLabel: 'Mobile · Flutter',
      status: 'Flutter Project',
      isLive: false,
      role: 'Flutter Developer',
      platform: 'Android & iOS (Flutter)',
      description: 'Feature-rich recipe app containing 3,000+ recipes with full online access and offline curated recipes for uninterrupted cooking.',
      summary: 'Built a responsive Flutter recipe discovery application designed around real-world kitchen usage — serving 3,000+ recipes when online while seamlessly caching offline-ready recipes so users can browse anytime without connectivity.',
      highlights: [
        'Catalog of 3,000+ recipes supporting smooth discovery and browsing.',
        'Dual online and offline mode ensuring uninterrupted access on low-connectivity devices.',
        'Clean, responsive Flutter UI with scalable state and data architecture.'
      ],
      stack: ['Flutter', 'Dart', 'REST API', 'Offline Mode']
    },
    {
      id: 'quotation-maker',
      title: 'Quotation Maker App',
      subtitle: 'Flutter Business Utility',
      category: 'mobile',
      sectorLabel: 'Mobile · Flutter',
      status: 'Flutter Project',
      isLive: false,
      role: 'Flutter Developer',
      platform: 'Android & iOS (Flutter)',
      description: 'Mobile utility application enabling business owners and freelancers to create professional quotations and invoices quickly.',
      summary: 'Developed a practical Flutter-based Quotation Maker that streamlines generating polished business quotations and invoices right from a phone — helping small businesses respond to client requests faster.',
      highlights: [
        'Fast entry flow for itemized pricing, client details, and totals.',
        'Produces clean, client-ready quotation and invoice outputs.',
        'Built for everyday speed and clarity on mobile screens.'
      ],
      stack: ['Flutter', 'Dart', 'PDF Generation', 'Business Utility']
    },
    {
      id: 'advertisement-creator',
      title: 'Advertisement Creator App',
      subtitle: 'Flutter Marketing Utility',
      category: 'mobile',
      sectorLabel: 'Mobile · Flutter',
      status: 'Flutter Project',
      isLive: false,
      role: 'Flutter Developer',
      platform: 'Android & iOS (Flutter)',
      description: 'Flutter application allowing users to design, manage, and share professional promotional advertisements effortlessly.',
      summary: 'Built a mobile advertisement management tool in Flutter that simplifies creating clean promotional creatives, organizing campaigns, and sharing finished ads directly across social channels.',
      highlights: [
        'Streamlined creation, organization, and sharing of promotional graphics.',
        'Responsive layouts adapted across diverse Android and iOS screen ratios.',
        'Focused on quick turnaround for small businesses and marketers.'
      ],
      stack: ['Flutter', 'Dart', 'Cross-Platform', 'Share Flow']
    },
    {
      id: 'translator-app',
      title: 'Real-Time Translator App',
      subtitle: 'Flutter API Integration Project',
      category: 'mobile',
      sectorLabel: 'Mobile · Flutter',
      status: 'Flutter Project',
      isLive: false,
      role: 'Flutter Developer',
      platform: 'Android & iOS (Flutter)',
      description: 'Flutter-based translator converting text across languages in real time using live translation APIs.',
      summary: 'Developed a crisp text translation utility powered by live REST translation APIs, focused on low-latency conversion, clean error handling, and effortless language switching.',
      highlights: [
        'Real-time text conversion via REST API integration.',
        'Intuitive source/target language switching for fast everyday use.',
        'Clean Flutter architecture with responsive feedback states.'
      ],
      stack: ['Flutter', 'Dart', 'REST API', 'State Management']
    },
    {
      id: 'food-delivery-app',
      title: 'Food Delivery App',
      subtitle: 'Flutter Ordering Experience',
      category: 'mobile',
      sectorLabel: 'Mobile · Flutter',
      status: 'Flutter Project',
      isLive: false,
      role: 'Flutter Developer',
      platform: 'Android & iOS (Flutter)',
      description: 'Visually appealing Flutter app simulating a smooth, modern online food browsing and ordering flow.',
      summary: 'Crafted an engaging Flutter mobile interface modeling end-to-end online food ordering — from restaurant and dish discovery through cart review and checkout simulation.',
      highlights: [
        'Clean card hierarchy tailored for mouth-watering imagery and fast scanning.',
        'Smooth simulated browsing, item selection, and cart interaction flows.',
        'Built with reusable Flutter widgets and responsive layout spacing.'
      ],
      stack: ['Flutter', 'Dart', 'UI Engineering', 'Responsive Layout']
    }
  ];

  const projectsGrid = document.getElementById('projectsGrid');
  const filterCount = document.getElementById('filterCount');
  const filterTabs = Array.from(document.querySelectorAll('.filter-tab'));
  const dialog = document.getElementById('projectDialog');
  const dialogClose = document.getElementById('dialogClose');
  const toastEl = document.getElementById('toast');
  let lastTriggerEl = null;
  let toastTimer = null;

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message) {
    if (!toastEl) return;
    toastEl.textContent = message;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.hidden = true;
    }, 2800);
  }

  function renderProjects(filter = 'all') {
    if (!projectsGrid) return;
    const filtered = filter === 'all'
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === filter);

    projectsGrid.innerHTML = filtered.map((project) => {
      const stackChips = project.stack.slice(0, 4)
        .map((tech) => `<span class="tag-chip">${escapeHtml(tech)}</span>`)
        .join('');
      const statusClass = project.isLive ? 'project-status project-status-live' : 'project-status';

      return `
        <button type="button" class="project-card" data-project-id="${escapeHtml(project.id)}" aria-label="View case study for ${escapeHtml(project.title)}">
          <div class="project-card-top">
            <span class="mono-tag">${escapeHtml(project.sectorLabel)}</span>
            <span class="${statusClass}">${escapeHtml(project.status)}</span>
          </div>
          <h3 class="project-card-title">${escapeHtml(project.title)}</h3>
          <p class="project-card-desc">${escapeHtml(project.description)}</p>
          <div class="project-card-footer">
            <div class="tag-list">${stackChips}</div>
            <div class="project-cta-line">
              <span>${project.isLive ? 'Live App · Details' : 'View Case Study'}</span>
              <span aria-hidden="true">→</span>
            </div>
          </div>
        </button>
      `;
    }).join('');

    if (filterCount) {
      const label = filtered.length === 1 ? 'project' : 'projects';
      filterCount.textContent = `Showing ${filtered.length} ${label}`;
    }
  }

  function setActiveFilter(filter) {
    filterTabs.forEach((tab) => {
      const active = tab.dataset.filter === filter;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    renderProjects(filter);
  }

  // Filter tab clicks + keyboard navigation
  filterTabs.forEach((tab, idx) => {
    tab.addEventListener('click', () => {
      setActiveFilter(tab.dataset.filter || 'all');
    });
    tab.addEventListener('keydown', (e) => {
      let nextIdx = null;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % filterTabs.length;
      if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + filterTabs.length) % filterTabs.length;
      if (e.key === 'Home') nextIdx = 0;
      if (e.key === 'End') nextIdx = filterTabs.length - 1;
      if (nextIdx !== null) {
        e.preventDefault();
        const nextTab = filterTabs[nextIdx];
        nextTab.focus();
        setActiveFilter(nextTab.dataset.filter || 'all');
      }
    });
  });

  // Sector trio banners act as quick filter jump triggers
  document.querySelectorAll('[data-filter-trigger]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const target = btn.getAttribute('data-filter-trigger');
      if (!target) return;
      setActiveFilter(target);
      const bar = document.querySelector('.filter-bar');
      if (bar) bar.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // Open project dialog
  function openProjectDialog(projectId, triggerEl) {
    const project = PROJECTS.find((p) => p.id === projectId);
    if (!project || !dialog) return;

    lastTriggerEl = triggerEl || document.activeElement;

    document.getElementById('dialogCategory').textContent = project.sectorLabel;
    document.getElementById('dialogSubtitle').textContent = project.subtitle;
    document.getElementById('dialogTitle').textContent = project.title;
    document.getElementById('dialogSummary').textContent = project.summary;
    document.getElementById('dialogRole').textContent = project.role;
    document.getElementById('dialogPlatform').textContent = project.platform;

    const visualWrap = document.getElementById('dialogVisualWrap');
    const dialogImg = document.getElementById('dialogImage');
    if (project.image) {
      dialogImg.src = project.image;
      dialogImg.alt = project.imageAlt || project.title;
      visualWrap.classList.toggle('is-portrait-app', project.isLive === true);
      visualWrap.hidden = false;
    } else {
      dialogImg.removeAttribute('src');
      visualWrap.classList.remove('is-portrait-app');
      visualWrap.hidden = true;
    }

    const highlightsEl = document.getElementById('dialogHighlights');
    highlightsEl.innerHTML = project.highlights
      .map((line) => `<li>${escapeHtml(line)}</li>`)
      .join('');

    const stackEl = document.getElementById('dialogStack');
    stackEl.innerHTML = project.stack
      .map((item) => `<span class="tag-chip">${escapeHtml(item)}</span>`)
      .join('');

    const footerEl = document.getElementById('dialogFooter');
    const inquiryMsg = encodeURIComponent(`Hi Vishal, I saw "${project.title}" in your portfolio and would like to discuss a similar project.`);
    const storeBtn = project.liveUrl
      ? `<a href="${escapeHtml(project.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${escapeHtml(project.liveLabel)} ↗</a>`
      : '';
    footerEl.innerHTML = `
      ${storeBtn}
      <a href="https://wa.me/917874794022?text=${inquiryMsg}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
        Discuss Similar Project on WhatsApp ↗
      </a>
    `;

    dialog.showModal();
    dialogClose.focus();
  }

  document.addEventListener('click', (e) => {
    const trigger = e.target.closest('[data-project-id]');
    if (!trigger) return;
    openProjectDialog(trigger.getAttribute('data-project-id'), trigger);
  });

  if (dialogClose && dialog) {
    dialogClose.addEventListener('click', () => dialog.close());
    // Light dismiss when clicking outside modal panel
    dialog.addEventListener('click', (e) => {
      if (e.target === dialog) dialog.close();
    });
    // Return focus to opener
    dialog.addEventListener('close', () => {
      if (lastTriggerEl && typeof lastTriggerEl.focus === 'function') {
        lastTriggerEl.focus();
      }
      lastTriggerEl = null;
    });
  }

  // Mobile Menu Drawer
  const menuToggle = document.getElementById('menuToggle');
  const mobileNav = document.getElementById('mobileNav');

  function setMenuOpen(open) {
    if (!menuToggle || !mobileNav) return;
    menuToggle.setAttribute('aria-expanded', String(open));
    menuToggle.setAttribute('aria-label', open ? 'Close navigation menu' : 'Open navigation menu');
    mobileNav.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (menuToggle && mobileNav) {
    menuToggle.addEventListener('click', () => {
      const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });
    mobileNav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => setMenuOpen(false));
    });
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !mobileNav.hidden) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });
  }

  // Sticky Header border + Scroll Progress Bar + Active Nav Spy
  const siteHeader = document.getElementById('siteHeader');
  const scrollProgress = document.getElementById('scrollProgress');
  const navLinks = Array.from(document.querySelectorAll('.desktop-nav .nav-link'));
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute('href')))
    .filter(Boolean);

  let ticking = false;
  function updateScrollUI() {
    const scrollY = window.scrollY;
    const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    if (siteHeader) siteHeader.classList.toggle('is-scrolled', scrollY > 12);
    if (scrollProgress) scrollProgress.style.transform = `scaleX(${Math.min(1, scrollY / maxScroll)})`;

    let activeId = '';
    const offset = scrollY + 140;
    sections.forEach((sec) => {
      if (sec.offsetTop <= offset) activeId = sec.id;
    });
    navLinks.forEach((link) => {
      link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
    });
    ticking = false;
  }

  window.addEventListener('scroll', () => {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(updateScrollUI);
    }
  }, { passive: true });
  updateScrollUI();

  // Progressive Scroll Reveals
  const revealEls = Array.from(document.querySelectorAll('.reveal'));
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });
    revealEls.forEach((el) => observer.observe(el));
  }

  // Copy Email to Clipboard
  const copyBtn = document.getElementById('copyEmailBtn');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const value = copyBtn.getAttribute('data-copy') || 'vishalsonavne95@gmail.com';
      const labelSpan = copyBtn.querySelector('span');
      try {
        await navigator.clipboard.writeText(value);
      } catch {
        const temp = document.createElement('textarea');
        temp.value = value;
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        document.execCommand('copy');
        document.body.removeChild(temp);
      }
      if (labelSpan) labelSpan.textContent = 'Copied!';
      showToast('Email copied: vishalsonavne95@gmail.com');
      setTimeout(() => {
        if (labelSpan) labelSpan.textContent = 'Copy';
      }, 2200);
    });
  }

  // Contact Form Validation + Mailto / WhatsApp Send
  const form = document.getElementById('contactForm');
  const sendWhatsAppBtn = document.getElementById('sendWhatsAppBtn');
  const feedbackEl = document.getElementById('formFeedback');

  function validateForm() {
    const nameInput = document.getElementById('senderName');
    const contactInput = document.getElementById('senderEmail');
    const msgInput = document.getElementById('projectMessage');
    const nameErr = document.getElementById('nameError');
    const contactErr = document.getElementById('contactError');
    const msgErr = document.getElementById('messageError');

    let valid = true;
    const nameVal = nameInput.value.trim();
    const contactVal = contactInput.value.trim();
    const msgVal = msgInput.value.trim();

    if (nameVal.length < 2) {
      nameErr.textContent = 'Please enter your name.';
      nameInput.setAttribute('aria-invalid', 'true');
      valid = false;
    } else {
      nameErr.textContent = '';
      nameInput.setAttribute('aria-invalid', 'false');
    }

    if (contactVal.length < 5) {
      contactErr.textContent = 'Please enter a valid email or mobile number.';
      contactInput.setAttribute('aria-invalid', 'true');
      valid = false;
    } else {
      contactErr.textContent = '';
      contactInput.setAttribute('aria-invalid', 'false');
    }

    if (msgVal.length < 10) {
      msgErr.textContent = 'Please share a brief note about your project (at least 10 characters).';
      msgInput.setAttribute('aria-invalid', 'true');
      valid = false;
    } else {
      msgErr.textContent = '';
      msgInput.setAttribute('aria-invalid', 'false');
    }

    if (!valid) {
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return null;
    }

    return {
      name: nameVal,
      contact: contactVal,
      service: document.getElementById('projectType').value,
      message: msgVal
    };
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const data = validateForm();
      if (!data) return;

      const subject = encodeURIComponent(`Project Inquiry: ${data.service} — ${data.name}`);
      const body = encodeURIComponent(
        `Hi Vishal,\n\nName: ${data.name}\nContact: ${data.contact}\nService: ${data.service}\n\nProject Details:\n${data.message}\n`
      );
      window.location.href = `mailto:vishalsonavne95@gmail.com?subject=${subject}&body=${body}`;
      if (feedbackEl) {
        feedbackEl.textContent = 'Opening your email app with your project brief ready to send.';
      }
      showToast('Draft opened in your email app');
    });
  }

  if (sendWhatsAppBtn) {
    sendWhatsAppBtn.addEventListener('click', () => {
      const data = validateForm();
      if (!data) return;

      const text = encodeURIComponent(
        `Hi Vishal,\n*Project Inquiry (${data.service})*\nName: ${data.name}\nContact: ${data.contact}\n\n${data.message}`
      );
      window.open(`https://wa.me/917874794022?text=${text}`, '_blank', 'noopener,noreferrer');
      if (feedbackEl) {
        feedbackEl.textContent = 'WhatsApp chat opened in a new tab with your brief.';
      }
      showToast('Opened WhatsApp inquiry');
    });
  }

  // Dynamic Year
  const yearEl = document.getElementById('currentYear');
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  // Initial Render
  setActiveFilter('all');
})();
