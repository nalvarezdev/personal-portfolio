(() => {
  'use strict';

  const EMAIL = 'nicolasalvareztrabajo@gmail.com';
  const GITHUB_USER = 'nalvarezdev';
  const STORAGE = { language: 'portfolio-language', theme: 'portfolio-theme' };
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  const copy = {
    en: {
      skip: 'Skip to content', navWork: 'Work', navLogbook: 'Logbook', navToolkit: 'Toolkit', navAbout: 'About', navContact: 'Contact', navCV: 'CV', command: 'Command',
      heroKicker: 'PERSONAL SYSTEMS / ISSUE 001', heroLocation: 'SEVILLE, ES · 37°23′N', heroIntro: 'Nicolás Álvarez · Developer in progress', heroLine1: 'Curiosity,', heroLine2: 'in motion.',
      heroDescription: 'I build web experiences, take things apart to understand how they work, and turn what I learn into something useful.', heroWork: 'Explore selected work', heroTerminal: 'Open terminal', heroFootnote: 'LEARNING BY BUILDING — SINCE DAY ONE', systemReady: 'SYSTEM READY', scrollCue: 'SCROLL TO EXPLORE', heroNote: 'A portfolio with a little forward thrust.',
      workTitle: 'Selected work<span class="heading-mark">.</span>', workAside: 'A small collection of things made to solve, test or explore an idea.', viewCase: 'VIEW CASE', projectStatus: 'LIVE PROJECT', projectDescription: "A web app that generates a random baby name from the parameters you choose — for when two people can't agree on a name.", liveDemo: 'Live demo', sourceCode: 'Source code', readCase: 'Read the project notes', projectNote: 'Small idea. Clear purpose. Real interaction.', workCounter: '01 PROJECT DOCUMENTED', workNext: 'MORE IDEAS IN THE WORKSHOP — STAY TUNED ↗',
      logbookTitle: 'Progress, not polish<span class="heading-mark">.</span>', logbookAside: 'The milestones that are part of the journey so far.', studyType: 'STUDIES', studyTitle: 'Web Application Development', studyText: 'First-year student. Current subjects include programming, databases, markup languages and computer systems.', awsType: 'TEAM CHALLENGE', awsTitle: 'AWS GameDay National Championship 2026', awsText: 'Took part with a team of classmates, solving cloud challenges on AWS.', englishType: 'CERTIFICATE', englishText: 'Certified B1 level in English.', logbookStamp: 'A record of what I learn, not a list of claims.',
      toolkitTitle: 'Tools of the trade<span class="heading-mark">.</span>', toolkitAside: "The technologies I'm currently learning and using.", toolkitStatus: 'CURRENTLY IN USE', toolkitHint: 'SELECT A TOOL TO INSPECT ITS ROLE', toolDefault: "Pick a technology. No inflated skill bars — just the tools I'm working with.",
      signalIndex: 'SIDE FREQUENCIES / 04', signalTitle: "Curiosity doesn't stay in one lane.", interestAviation: 'Commercial aviation', interestAviationText: 'Routes, aircraft, systems and the engineering behind getting people across the world.', interestCars: 'Automotive', interestCarsText: 'The design, mechanics and detail behind machines built to move.', interestPhysics: 'Physics & mathematics', interestPhysicsText: 'Patterns, models and the satisfaction of understanding why something works.',
      githubTitle: 'Open-source footprint<span class="heading-mark">.</span>', githubLive: 'PUBLIC GITHUB DATA', githubLoading: 'CONNECTING…', githubRepos: 'PUBLIC REPOS', githubFollowers: 'FOLLOWERS', githubSince: 'MEMBER SINCE', githubRecent: 'RECENT PUBLIC REPOSITORIES', githubLoadingRepos: 'Fetching public repositories…', githubFootnote: 'Live information from the GitHub public API. Not a made-up activity score.', githubUnavailable: 'GitHub data is temporarily unavailable.', githubNoRepos: 'No public repositories were returned.', githubUpdated: 'UPDATED {date}',
      contactTitle: 'Have something<br>in mind<span class="heading-mark">?</span>', contactText: 'A project, an opportunity, a question or just a good conversation. My inbox is open.', formHeading: 'SEND A TRANSMISSION', formName: 'Your name', formEmail: 'Your email', formMessage: 'Message', formSend: 'Send message', formPrivacy: 'Your details are only used to reply to this message.', formService: 'Contact delivery is handled by FormSubmit. First-time activation of the email address is required.', formSending: 'TRANSMITTING…', formSent: 'MESSAGE SENT — THANK YOU. I WILL BE IN TOUCH.', formError: 'Something went wrong. Please email me directly at ' + EMAIL, formValidation: 'Please complete all fields with a valid email address.', placeholderName: 'Jane Doe', placeholderEmail: 'jane@example.com', placeholderMessage: "Tell me what you are thinking…",
      footerLine: 'DESIGNED TO KEEP MOVING · BUILT BY NICOLÁS ÁLVAREZ', backTop: 'BACK TO TOP ↑', commandTitle: 'COMMAND CENTER', commandPlaceholder: 'Search a section or action…', commandNoResults: 'No matching commands.', commandHints: ['GO TO / WORK', 'GO TO / LOGBOOK', 'GO TO / TOOLKIT', 'GO TO / ABOUT', 'GO TO / CONTACT', 'OPEN / TERMINAL', 'OPEN / CV', 'ACTION / TOGGLE THEME', 'ACTION / SWITCH LANGUAGE'],
      terminalHint: 'TRY: help · about · projects · skills · contact · easteregg', terminalHelp: 'Available commands: help, about, projects, skills, contact, cv, theme, language, easteregg, clear.', terminalAbout: "I'm Nicolás, a Web Application Development student in Seville. I like building things and understanding how they work.", terminalProjects: 'PROJECT 001 — MomentumBaby: a baby-name generator based on user-selected parameters.', terminalSkills: 'CURRENT TOOLKIT — HTML5 / CSS3 / JavaScript / Java / Git / GitHub.', terminalContact: 'EMAIL — ' + EMAIL, terminalCV: 'Opening the CV preview.', terminalTheme: 'Theme switched.', terminalLanguage: 'Language switched.', terminalEaster: 'CLEARANCE GRANTED. ROUTE LIGHTS ON. You found the hidden mode.', terminalUnknown: 'Command not recognised. Type "help" to see the available commands.', terminalWelcome: 'Welcome aboard. This terminal is a small shortcut layer for the portfolio.',
      caseKicker: 'INTERACTIVE WEB PROJECT', caseWhatTitle: 'What it does', caseWhat: 'Generates a random baby name based on the parameters selected by the user, making the decision process a little more playful.', caseBuildTitle: 'Project details', caseBuild: 'The project is documented with HTML5 and CSS3. The live version and source repository are available below.',
      cvPreview: 'CV / QUICK PROFILE', cvSummary: 'First-year student building practical web projects while developing foundations in programming, databases, markup languages and computer systems.', cvStudy: 'STUDIES', cvStudyValue: 'Web Application Development · First year', cvCertificate: 'CERTIFICATE', cvExperience: 'TEAM EXPERIENCE', cvExperienceValue: 'AWS GameDay National Championship 2026 · Team participant', cvSkills: 'TECHNOLOGIES', cvLocation: 'Seville, Spain', cvDisclaimer: 'DRAFT PROFILE — add your education centre, dates and any further experience before using as a formal CV.', cvPrint: 'Print / Save as PDF', cvPrintHint: "Opens your browser's print dialog.", cvTitle: 'Web Application Development Student', cvPrintProfile: 'PROFILE', cvPrintEducation: 'EDUCATION', cvPrintExperience: 'ACTIVITY', cvPrintCertificates: 'CERTIFICATIONS', cvPrintSkills: 'TECHNICAL SKILLS'
    },
    es: {
      skip: 'Saltar al contenido', navWork: 'Proyectos', navLogbook: 'Bitácora', navToolkit: 'Herramientas', navAbout: 'Sobre mí', navContact: 'Contacto', navCV: 'CV', command: 'Comandos',
      heroKicker: 'SISTEMAS PERSONALES / EDICIÓN 001', heroLocation: 'SEVILLA, ES · 37°23′N', heroIntro: 'Nicolás Álvarez · Desarrollador en construcción', heroLine1: 'Curiosidad,', heroLine2: 'en movimiento.',
      heroDescription: 'Construyo experiencias web, desmonto ideas para entender cómo funcionan y convierto lo que aprendo en algo útil.', heroWork: 'Explorar proyectos', heroTerminal: 'Abrir terminal', heroFootnote: 'APRENDER CONSTRUYENDO — DESDE EL PRIMER DÍA', systemReady: 'SISTEMA LISTO', scrollCue: 'DESLIZA PARA EXPLORAR', heroNote: 'Un portfolio con algo de empuje.',
      workTitle: 'Proyectos seleccionados<span class="heading-mark">.</span>', workAside: 'Una pequeña colección de cosas hechas para resolver, probar o explorar una idea.', viewCase: 'VER CASO', projectStatus: 'PROYECTO PUBLICADO', projectDescription: 'Una aplicación web que genera un nombre de bebé aleatorio según los parámetros que eliges, para cuando dos personas no consiguen ponerse de acuerdo.', liveDemo: 'Demo en vivo', sourceCode: 'Código fuente', readCase: 'Leer las notas del proyecto', projectNote: 'Idea pequeña. Propósito claro. Interacción real.', workCounter: '01 PROYECTO DOCUMENTADO', workNext: 'MÁS IDEAS EN EL TALLER — PRÓXIMAMENTE ↗',
      logbookTitle: 'Progreso, no apariencia<span class="heading-mark">.</span>', logbookAside: 'Los hitos que forman parte del camino hasta ahora.', studyType: 'ESTUDIOS', studyTitle: 'Desarrollo de Aplicaciones Web', studyText: 'Estudiante de primer curso. Entre las asignaturas actuales están programación, bases de datos, lenguajes de marcas y sistemas informáticos.', awsType: 'RETO EN EQUIPO', awsTitle: 'Campeonato Nacional AWS GameDay 2026', awsText: 'Participé con un equipo de compañeros resolviendo retos de computación en la nube con AWS.', englishType: 'CERTIFICADO', englishText: 'Nivel B1 de inglés certificado.', logbookStamp: 'Un registro de lo que aprendo, no una lista de afirmaciones.',
      toolkitTitle: 'Herramientas de trabajo<span class="heading-mark">.</span>', toolkitAside: 'Las tecnologías que estoy aprendiendo y utilizando actualmente.', toolkitStatus: 'EN USO ACTUALMENTE', toolkitHint: 'SELECCIONA UNA HERRAMIENTA PARA VER SU FUNCIÓN', toolDefault: 'Elige una tecnología. Sin barras de habilidad infladas: solo las herramientas con las que trabajo.',
      signalIndex: 'FRECUENCIAS LATERALES / 04', signalTitle: 'La curiosidad no circula por un solo carril.', interestAviation: 'Aviación comercial', interestAviationText: 'Rutas, aeronaves, sistemas y la ingeniería que permite conectar lugares del mundo.', interestCars: 'Automoción', interestCarsText: 'El diseño, la mecánica y los detalles de las máquinas creadas para moverse.', interestPhysics: 'Física y matemáticas', interestPhysicsText: 'Patrones, modelos y la satisfacción de entender por qué funciona algo.',
      githubTitle: 'Huella de código abierto<span class="heading-mark">.</span>', githubLive: 'DATOS PÚBLICOS DE GITHUB', githubLoading: 'CONECTANDO…', githubRepos: 'REPOS PÚBLICOS', githubFollowers: 'SEGUIDORES', githubSince: 'MIEMBRO DESDE', githubRecent: 'REPOSITORIOS PÚBLICOS RECIENTES', githubLoadingRepos: 'Consultando repositorios públicos…', githubFootnote: 'Información en directo desde la API pública de GitHub. No es una puntuación inventada.', githubUnavailable: 'Los datos de GitHub no están disponibles temporalmente.', githubNoRepos: 'No se han encontrado repositorios públicos.', githubUpdated: 'ACTUALIZADO {date}',
      contactTitle: '¿Tienes algo<br>en mente<span class="heading-mark">?</span>', contactText: 'Un proyecto, una oportunidad, una pregunta o simplemente una buena conversación. Mi bandeja está abierta.', formHeading: 'ENVIAR UN MENSAJE', formName: 'Tu nombre', formEmail: 'Tu email', formMessage: 'Mensaje', formSend: 'Enviar mensaje', formPrivacy: 'Tus datos solo se utilizarán para responder a este mensaje.', formService: 'El envío de mensajes se gestiona mediante FormSubmit. Es necesario activar el email la primera vez.', formSending: 'ENVIANDO…', formSent: 'MENSAJE ENVIADO. ¡GRACIAS! ME PONDRÉ EN CONTACTO.', formError: 'Algo ha fallado. Escríbeme directamente a ' + EMAIL, formValidation: 'Completa todos los campos e introduce un email válido.', placeholderName: 'Tu nombre', placeholderEmail: 'tu@email.com', placeholderMessage: 'Cuéntame qué tienes en mente…',
      footerLine: 'DISEÑADO PARA SEGUIR EN MOVIMIENTO · CREADO POR NICOLÁS ÁLVAREZ', backTop: 'VOLVER ARRIBA ↑', commandTitle: 'CENTRO DE COMANDOS', commandPlaceholder: 'Busca una sección o acción…', commandNoResults: 'No hay comandos coincidentes.', commandHints: ['IR A / PROYECTOS', 'IR A / BITÁCORA', 'IR A / HERRAMIENTAS', 'IR A / SOBRE MÍ', 'IR A / CONTACTO', 'ABRIR / TERMINAL', 'ABRIR / CV', 'ACCIÓN / CAMBIAR TEMA', 'ACCIÓN / CAMBIAR IDIOMA'],
      terminalHint: 'PRUEBA: help · about · projects · skills · contact · easteregg', terminalHelp: 'Comandos disponibles: help, about, projects, skills, contact, cv, theme, language, easteregg, clear.', terminalAbout: 'Soy Nicolás, estudiante de Desarrollo de Aplicaciones Web en Sevilla. Me gusta construir cosas y entender cómo funcionan.', terminalProjects: 'PROYECTO 001 — MomentumBaby: generador de nombres de bebé según los parámetros elegidos por el usuario.', terminalSkills: 'HERRAMIENTAS ACTUALES — HTML5 / CSS3 / JavaScript / Java / Git / GitHub.', terminalContact: 'EMAIL — ' + EMAIL, terminalCV: 'Abriendo la vista previa del CV.', terminalTheme: 'Tema cambiado.', terminalLanguage: 'Idioma cambiado.', terminalEaster: 'AUTORIZACIÓN CONCEDIDA. LUCES DE PISTA ACTIVADAS. Has encontrado el modo secreto.', terminalUnknown: 'No reconozco ese comando. Escribe "help" para consultar los comandos disponibles.', terminalWelcome: 'Bienvenido a bordo. Esta terminal es una pequeña capa de accesos directos al portfolio.',
      caseKicker: 'PROYECTO WEB INTERACTIVO', caseWhatTitle: 'Qué hace', caseWhat: 'Genera un nombre de bebé aleatorio según los parámetros que selecciona el usuario, haciendo que el proceso de decisión sea algo más divertido.', caseBuildTitle: 'Detalles del proyecto', caseBuild: 'El proyecto está documentado con HTML5 y CSS3. Debajo tienes la versión publicada y el repositorio del código.',
      cvPreview: 'CV / PERFIL RÁPIDO', cvSummary: 'Estudiante de primer curso que desarrolla proyectos web prácticos mientras construye una base en programación, bases de datos, lenguajes de marcas y sistemas informáticos.', cvStudy: 'ESTUDIOS', cvStudyValue: 'Desarrollo de Aplicaciones Web · Primer curso', cvCertificate: 'CERTIFICADO', cvExperience: 'EXPERIENCIA EN EQUIPO', cvExperienceValue: 'Campeonato Nacional AWS GameDay 2026 · Participante en equipo', cvSkills: 'TECNOLOGÍAS', cvLocation: 'Sevilla, España', cvDisclaimer: 'PERFIL PRELIMINAR — añade tu centro educativo, fechas y cualquier otra experiencia antes de utilizarlo como CV formal.', cvPrint: 'Imprimir / Guardar como PDF', cvPrintHint: 'Abre el diálogo de impresión del navegador.', cvTitle: 'Estudiante de Desarrollo de Aplicaciones Web', cvPrintProfile: 'PERFIL', cvPrintEducation: 'FORMACIÓN', cvPrintExperience: 'ACTIVIDAD', cvPrintCertificates: 'CERTIFICADOS', cvPrintSkills: 'COMPETENCIAS TÉCNICAS'
    }
  };

  const toolDescriptions = {
    en: {
      HTML5: 'The markup foundation used to organise page content and give interfaces meaningful structure.',
      CSS3: 'The presentation layer: layout, responsive behaviour, visual hierarchy and interaction states.',
      JavaScript: 'The language I use to add behaviour, handle user input and make web interfaces interactive.',
      Java: 'A programming language I am studying as part of my application-development foundations.',
      Git: 'Version control for tracking changes and keeping experiments organised.',
      GitHub: 'The place where I publish code, manage repositories and make my work visible.'
    },
    es: {
      HTML5: 'La base de marcado que organiza el contenido y da estructura semántica a las interfaces.',
      CSS3: 'La capa visual: composición, diseño adaptable, jerarquía y estados de interacción.',
      JavaScript: 'El lenguaje que utilizo para añadir comportamiento, gestionar entradas y hacer interactivas las webs.',
      Java: 'Un lenguaje de programación que estudio como parte de mis fundamentos de desarrollo.',
      Git: 'Control de versiones para registrar cambios y mantener los experimentos organizados.',
      GitHub: 'El lugar donde publico código, gestiono repositorios y hago visible mi trabajo.'
    }
  };

  const state = {
    language: document.documentElement.lang === 'es' ? 'es' : 'en',
    theme: document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light',
    commandIndex: 0,
    toastTimer: null,
    githubLoaded: false,
    activeTool: null
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const t = (key) => copy[state.language][key] ?? copy.en[key] ?? key;

  function safeStorageGet(key) {
    try { return localStorage.getItem(key); } catch { return null; }
  }
  function safeStorageSet(key, value) {
    try { localStorage.setItem(key, value); } catch { /* Continue without persistence. */ }
  }

  function applyLanguage(language) {
    state.language = language;
    document.documentElement.lang = language;
    safeStorageSet(STORAGE.language, language);
    $$('[data-i18n]').forEach((element) => {
      const key = element.dataset.i18n;
      if (copy[language][key] !== undefined) element.innerHTML = copy[language][key];
    });
    $$('[data-i18n-placeholder]').forEach((element) => {
      const key = element.dataset.i18nPlaceholder;
      if (copy[language][key] !== undefined) element.placeholder = copy[language][key];
    });
    $('#language-toggle').textContent = language === 'en' ? 'ES' : 'EN';
    $('#command-search').placeholder = t('commandPlaceholder');
    state.commandIndex = 0;
    renderCommandItems();
    if (state.activeTool) renderToolDetail(state.activeTool);
    const status = $('#github-updated');
    if (!state.githubLoaded) status.textContent = t('githubLoading');
    if (state.githubLoaded) loadGithubData(true);
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.dataset.theme = theme;
    safeStorageSet(STORAGE.theme, theme);
    $('meta[name="theme-color"]').setAttribute('content', theme === 'dark' ? '#141719' : '#eee9df');
    $('#theme-toggle').setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }

  function toggleLanguage() { applyLanguage(state.language === 'en' ? 'es' : 'en'); }
  function toggleTheme() { applyTheme(state.theme === 'light' ? 'dark' : 'light'); }

  function updateNavigationLabels() {
    const sections = ['work', 'logbook', 'toolkit', 'about', 'contact'];
    const navLinks = $$('.main-nav a');
    const sectionEls = sections.map((id) => document.getElementById(id)).filter(Boolean);
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        navLinks.forEach((link) => {
          if (link.getAttribute('href') === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-40% 0px -52% 0px' });
    sectionEls.forEach((section) => observer.observe(section));
  }

  function initReveal() {
    const elements = $$('[data-reveal]');
    if (reducedMotion || !('IntersectionObserver' in window)) {
      elements.forEach((element) => element.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries, currentObserver) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        currentObserver.unobserve(entry.target);
      });
    }, { threshold: .12, rootMargin: '0px 0px -5% 0px' });
    elements.forEach((element) => observer.observe(element));
  }

  function initScrollMeter() {
    const fill = $('#scroll-meter-fill');
    let raf = 0;
    const update = () => {
      const scrollable = document.documentElement.scrollHeight - window.innerHeight;
      const progress = scrollable > 0 ? Math.min(window.scrollY / scrollable, 1) : 0;
      fill.style.transform = `scaleX(${progress})`;
      raf = 0;
    };
    window.addEventListener('scroll', () => {
      if (!raf) raf = requestAnimationFrame(update);
    }, { passive: true });
    update();
  }

  function initPointerMotion() {
    const art = $('#hero-art');
    if (!art || reducedMotion || !window.matchMedia('(pointer: fine)').matches) return;
    art.addEventListener('pointermove', (event) => {
      const rect = art.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      art.style.transform = `rotate(.7deg) perspective(900px) rotateY(${x * 4}deg) rotateX(${-y * 4}deg)`;
    });
    art.addEventListener('pointerleave', () => { art.style.transform = ''; });
  }

  function openDialog(dialog) {
    if (!dialog) return;
    if (!dialog.open) dialog.showModal();
  }
  function closeDialog(id) {
    const dialog = document.getElementById(id);
    if (dialog?.open) dialog.close();
  }

  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3000);
  }

  const commandActions = [
    { key: 'work', action: () => navigateTo('work') },
    { key: 'logbook', action: () => navigateTo('logbook') },
    { key: 'toolkit', action: () => navigateTo('toolkit') },
    { key: 'about', action: () => navigateTo('about') },
    { key: 'contact', action: () => navigateTo('contact') },
    { key: 'terminal', action: () => openTerminal() },
    { key: 'cv', action: () => openDialog($('#cv-dialog')) },
    { key: 'theme', action: () => { toggleTheme(); showToast(t('terminalTheme')); } },
    { key: 'language', action: () => toggleLanguage() }
  ];
  const commandLabels = {
    en: ['Selected work', 'Logbook / milestones', 'Technology toolkit', 'About / interests', 'Contact Nicolás', 'Open interactive terminal', 'Open CV preview', 'Toggle light / dark theme', 'Switch English / Spanish'],
    es: ['Proyectos seleccionados', 'Bitácora / trayectoria', 'Herramientas tecnológicas', 'Sobre mí / intereses', 'Contactar con Nicolás', 'Abrir terminal interactiva', 'Abrir vista previa del CV', 'Cambiar tema claro / oscuro', 'Cambiar español / inglés']
  };

  function renderCommandItems(filter = '') {
    const list = $('#command-results');
    if (!list) return;
    const normalized = filter.trim().toLowerCase();
    const matches = commandActions.map((item, index) => ({ ...item, index, label: commandLabels[state.language][index] }))
      .filter((item) => `${item.label} ${item.key}`.toLowerCase().includes(normalized));
    list.replaceChildren();
    if (!matches.length) {
      const empty = document.createElement('p'); empty.className = 'command-empty'; empty.textContent = t('commandNoResults'); list.append(empty); return;
    }
    matches.forEach((item, index) => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'command-item'; button.setAttribute('role', 'option');
      button.setAttribute('aria-selected', String(index === state.commandIndex));
      const label = document.createElement('span'); label.className = 'command-item__label'; label.textContent = item.label;
      const hint = document.createElement('span'); hint.className = 'command-item__hint'; hint.textContent = copy[state.language].commandHints[item.index] || '';
      button.append(label, hint);
      button.addEventListener('click', () => { closeDialog('command-dialog'); item.action(); });
      list.append(button);
    });
    state.commandIndex = Math.min(state.commandIndex, matches.length - 1);
  }

  function openCommandCenter() {
    state.commandIndex = 0;
    $('#command-search').value = '';
    renderCommandItems();
    openDialog($('#command-dialog'));
    requestAnimationFrame(() => $('#command-search').focus());
  }

  function selectCommand(direction = 1) {
    const items = $$('.command-item', $('#command-results'));
    if (!items.length) return;
    state.commandIndex = (state.commandIndex + direction + items.length) % items.length;
    items.forEach((item, index) => item.setAttribute('aria-selected', String(index === state.commandIndex)));
    items[state.commandIndex].scrollIntoView({ block: 'nearest' });
  }

  function runSelectedCommand() {
    const item = $$('.command-item', $('#command-results'))[state.commandIndex];
    item?.click();
  }

  function navigateTo(id) {
    closeDialog('command-dialog');
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
    $('.topbar').classList.remove('menu-open');
    $('#menu-toggle').setAttribute('aria-expanded', 'false');
  }

  function openTerminal() {
    closeDialog('command-dialog');
    openDialog($('#terminal-dialog'));
    requestAnimationFrame(() => $('#terminal-input').focus());
  }

  function terminalPrint(message, type = 'normal') {
    const line = document.createElement('p');
    if (type === 'strong') { const strong = document.createElement('b'); strong.textContent = message; line.append(strong); }
    else line.textContent = message;
    $('#terminal-output').append(line);
    $('#terminal-output').scrollTop = $('#terminal-output').scrollHeight;
  }

  function executeTerminal(rawCommand) {
    const command = rawCommand.trim().toLowerCase();
    if (!command) return;
    terminalPrint(`visitor@runway:~$ ${rawCommand}`);
    const outputs = {
      help: () => terminalPrint(t('terminalHelp')),
      about: () => terminalPrint(t('terminalAbout')),
      projects: () => terminalPrint(t('terminalProjects')),
      skills: () => terminalPrint(t('terminalSkills')),
      contact: () => terminalPrint(t('terminalContact')),
      cv: () => { terminalPrint(t('terminalCV')); openDialog($('#cv-dialog')); },
      theme: () => { toggleTheme(); terminalPrint(t('terminalTheme')); },
      language: () => { toggleLanguage(); terminalPrint(t('terminalLanguage')); },
      easteregg: () => activateSecret(),
      runway: () => activateSecret(),
      clear: () => $('#terminal-output').replaceChildren()
    };
    if (outputs[command]) outputs[command]();
    else terminalPrint(t('terminalUnknown'));
  }

  function activateSecret() {
    document.body.classList.toggle('secret-mode');
    terminalPrint(t('terminalEaster'), 'strong');
    showToast(t('terminalEaster'));
  }

  function initEasterEgg() {
    const sequence = ['r', 'u', 'n', 'w', 'a', 'y'];
    let buffer = [];
    document.addEventListener('keydown', (event) => {
      if (event.target instanceof HTMLElement && event.target.matches('input, textarea, select, [contenteditable="true"]')) return;
      if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
      buffer.push(event.key.toLowerCase());
      buffer = buffer.slice(-sequence.length);
      if (buffer.join('') === sequence.join('')) {
        document.body.classList.toggle('secret-mode');
        showToast(t('terminalEaster'));
        buffer = [];
      }
    });
  }

  function renderToolDetail(name) {
    const detail = $('#tool-detail');
    if (!detail) return;
    detail.replaceChildren();
    const marker = document.createElement('span'); marker.className = 'tool-detail__marker'; marker.textContent = '+';
    const text = document.createElement('span'); text.textContent = toolDescriptions[state.language][name] || '';
    detail.append(marker, text);
  }

  function initToolExplorer() {
    $$('.tool-tile').forEach((button) => {
      button.setAttribute('aria-pressed', 'false');
      button.addEventListener('click', () => {
        $$('.tool-tile').forEach((other) => other.setAttribute('aria-pressed', String(other === button)));
        state.activeTool = button.dataset.tool;
        renderToolDetail(state.activeTool);
      });
    });
  }

  async function fetchJson(url) {
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 9000);
    try {
      const response = await fetch(url, { headers: { Accept: 'application/vnd.github+json' }, signal: controller.signal, cache: 'no-store' });
      if (!response.ok) throw new Error(`GitHub returned ${response.status}`);
      return await response.json();
    } finally { window.clearTimeout(timeout); }
  }

  function addGithubStat(container, value, label) {
    const stat = document.createElement('div');
    const strong = document.createElement('strong'); strong.textContent = String(value);
    const span = document.createElement('span'); span.textContent = label;
    stat.append(strong, span); container.append(stat);
  }

  async function loadGithubData(refresh = false) {
    if (state.githubLoaded && !refresh) return;
    const stamp = $('#github-updated');
    const stats = $('#github-stats');
    const list = $('#github-repo-list');
    try {
      const [user, repos] = await Promise.all([
        fetchJson(`https://api.github.com/users/${GITHUB_USER}`),
        fetchJson(`https://api.github.com/users/${GITHUB_USER}/repos?sort=updated&per_page=3&type=owner`)
      ]);
      stats.replaceChildren();
      const joined = new Date(user.created_at);
      addGithubStat(stats, user.public_repos ?? '—', t('githubRepos'));
      addGithubStat(stats, user.followers ?? '—', t('githubFollowers'));
      addGithubStat(stats, Number.isNaN(joined.getTime()) ? '—' : joined.getFullYear(), t('githubSince'));
      list.replaceChildren();
      if (!repos.length) {
        const empty = document.createElement('li'); empty.className = 'github-empty'; empty.textContent = t('githubNoRepos'); list.append(empty);
      } else {
        repos.forEach((repo) => {
          const item = document.createElement('li');
          const link = document.createElement('a'); link.href = repo.html_url; link.target = '_blank'; link.rel = 'noopener noreferrer';
          const name = document.createElement('span'); name.textContent = repo.name;
          const arrow = document.createElement('span'); arrow.textContent = '↗'; link.append(name, arrow);
          const description = document.createElement('p'); description.textContent = repo.description || (state.language === 'es' ? 'Sin descripción pública.' : 'No public description.');
          item.append(link, description); list.append(item);
        });
      }
      const date = new Intl.DateTimeFormat(state.language === 'es' ? 'es-ES' : 'en-GB', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }).format(new Date());
      stamp.textContent = t('githubUpdated').replace('{date}', date);
      state.githubLoaded = true;
    } catch (error) {
      stamp.textContent = 'OFFLINE / FALLBACK';
      stats.replaceChildren();
      addGithubStat(stats, '—', t('githubRepos'));
      addGithubStat(stats, '—', t('githubFollowers'));
      addGithubStat(stats, '—', t('githubSince'));
      list.replaceChildren();
      const empty = document.createElement('li'); empty.className = 'github-empty'; empty.textContent = t('githubUnavailable'); list.append(empty);
      state.githubLoaded = false;
    }
  }

  function initContactForm() {
    const form = $('#contact-form');
    const status = $('#form-status');
    form.addEventListener('submit', async (event) => {
      event.preventDefault();
      status.classList.remove('is-error', 'is-success');
      if (!form.reportValidity()) {
        status.textContent = t('formValidation'); status.classList.add('is-error'); return;
      }
      const submit = $('.form-submit', form);
      submit.disabled = true;
      status.textContent = t('formSending');
      const payload = Object.fromEntries(new FormData(form).entries());
      payload._replyto = payload.email;
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload)
        });
        let result = {};
        try { result = await response.json(); } catch { /* Handle a non-JSON response below. */ }
        if (!response.ok || result.success === false || String(result.success).toLowerCase() === 'false') throw new Error(result.message || `Request failed (${response.status})`);
        status.textContent = t('formSent'); status.classList.add('is-success');
        form.reset();
      } catch (error) {
        status.textContent = t('formError'); status.classList.add('is-error');
      } finally { submit.disabled = false; }
    });
  }

  function initCV() {
    $('#print-cv').addEventListener('click', () => {
      closeDialog('cv-dialog');
      window.setTimeout(() => window.print(), 100);
    });
  }

  function initDialogs() {
    $('#project-open').addEventListener('click', () => openDialog($('#case-dialog')));
    $('#cv-open').addEventListener('click', () => openDialog($('#cv-dialog')));
    $('#case-open-secondary').addEventListener('click', () => openDialog($('#case-dialog')));
    $('#terminal-open').addEventListener('click', openTerminal);
    $('#command-open').addEventListener('click', openCommandCenter);
    $('#theme-toggle').addEventListener('click', toggleTheme);
    $('#language-toggle').addEventListener('click', toggleLanguage);
    $$('[data-close]').forEach((button) => button.addEventListener('click', () => closeDialog(button.dataset.close)));
    $$('.overlay-dialog').forEach((dialog) => {
      dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
    });
    $('#command-search').addEventListener('input', (event) => { state.commandIndex = 0; renderCommandItems(event.target.value); });
    $('#command-search').addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') { event.preventDefault(); selectCommand(1); }
      if (event.key === 'ArrowUp') { event.preventDefault(); selectCommand(-1); }
      if (event.key === 'Enter') { event.preventDefault(); runSelectedCommand(); }
    });
    $('#terminal-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const input = $('#terminal-input'); const command = input.value;
      input.value = ''; executeTerminal(command);
    });
    $('#menu-toggle').addEventListener('click', () => {
      const header = $('.topbar'); const isOpen = header.classList.toggle('menu-open');
      $('#menu-toggle').setAttribute('aria-expanded', String(isOpen));
    });
    $$('.main-nav a').forEach((link) => link.addEventListener('click', () => {
      $('.topbar').classList.remove('menu-open'); $('#menu-toggle').setAttribute('aria-expanded', 'false');
    }));
    document.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if ($('#command-dialog').open) closeDialog('command-dialog'); else openCommandCenter();
      }
      if (event.key === 'Escape') {
        $('.topbar').classList.remove('menu-open'); $('#menu-toggle').setAttribute('aria-expanded', 'false');
      }
    });
  }

  function init() {
    const savedLanguage = safeStorageGet(STORAGE.language);
    if (savedLanguage === 'es' || savedLanguage === 'en') state.language = savedLanguage;
    const savedTheme = safeStorageGet(STORAGE.theme);
    if (savedTheme === 'light' || savedTheme === 'dark') state.theme = savedTheme;
    applyTheme(state.theme);
    applyLanguage(state.language);
    $('#current-year').textContent = new Date().getFullYear();
    initReveal();
    initScrollMeter();
    initPointerMotion();
    initToolExplorer();
    initDialogs();
    initContactForm();
    initCV();
    initEasterEgg();
    updateNavigationLabels();
    loadGithubData();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
