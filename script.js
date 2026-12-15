(() => {
  'use strict';

  const EMAIL = 'nicolasalvareztrabajo@gmail.com';
  const GITHUB_USER = 'nalvarezdev';
  const STORAGE = { language: 'portfolio-language', theme: 'portfolio-theme' };
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const finePointer = window.matchMedia('(pointer: fine)').matches;

  const copy = {
    en: {
      skip: 'Skip to content', flightAlt: 'A navigation chart with a commercial airliner following a route.', aviationAlt: 'A passenger airliner following a mapped route.', automotiveAlt: 'A car silhouette with a telemetry trace.', physicsAlt: 'A mathematical graph showing a curve and vector.', openProjectAlt: 'Open the MomentumBaby project experience.', projectUnavailable: 'This project experience is temporarily unavailable.', navWork: 'Work', navLogbook: 'Logbook', navToolkit: 'Toolkit', navAbout: 'About', navContact: 'Contact', navCV: 'CV', command: 'Command',
      heroKicker: 'DAW STUDENT / PERSONAL ARCHIVE', heroLocation: 'SEVILLE, ES · 37°23′N', heroIntro: 'Nicolás Álvarez · Developer in progress', heroLine1: 'Curious', heroLine2: 'by design.', heroDescription: 'I build web experiences, take things apart to understand how they work, and turn what I learn into something useful.', heroWork: 'Explore selected work', heroTerminal: 'Open terminal', heroFootnote: 'LEARNING BY BUILDING — SINCE DAY ONE', artTitle: 'FIG. 01 / A STUDY IN MOTION', systemReady: 'SYSTEM READY', artNote: 'A PERSONAL FLIGHT PLAN', scrollCue: 'SCROLL TO EXPLORE', heroNote: 'No autopilot. Just curiosity.',
      workTitle: 'Selected work<span class="heading-mark">.</span>', workAside: 'One documented project so far. Each piece gets its own space, not just another card.', projectStatus: 'LIVE PROJECT', projectKicker: 'A SMALL IDEA WITH A HUMAN PROBLEM', projectDescription: 'A name generator that turns a difficult decision into a playful moment. Choose your parameters and let a random suggestion break the tie.', liveDemo: 'Live demo', sourceCode: 'Source code', readCase: 'Enter the project experience', projectNote: 'Small idea. Clear purpose. Real interaction.', workCounter: '01 PROJECT DOCUMENTED', workNext: 'THE NEXT ONE WILL HAVE ITS OWN WORLD ↗',
      logbookTitle: 'Progress, not polish<span class="heading-mark">.</span>', logbookAside: 'The milestones that are part of the journey so far.', studyType: 'STUDIES', studyTitle: 'Web Application Development', studyText: 'First-year student. Current subjects include programming, databases, markup languages and computer systems.', awsType: 'TEAM CHALLENGE', awsTitle: 'AWS GameDay National Championship 2026', awsText: 'Took part with a team of classmates, solving cloud challenges on AWS.', englishType: 'CERTIFICATE', englishText: 'Certified B1 level in English.', logbookStamp: 'A record of what I learn, not a list of claims.',
      toolkitTitle: 'Tools of the trade<span class="heading-mark">.</span>', toolkitAside: 'The technologies I am currently learning and using.', toolkitStatus: 'CURRENTLY IN USE', toolDefault: 'Pick a technology. No inflated skill bars — just the tools I am working with.',
      signalIndex: 'SIDE FREQUENCIES / 04', signalTitle: 'Curiosity does not stay in one lane.', signalIntro: 'The things I like outside the browser often shape the way I look at problems inside it.', interestAviation: 'Commercial aviation', interestAviationText: 'Routes, aircraft, systems and the engineering behind getting people across the world.', interestCars: 'Automotive', interestCarsText: 'The design, mechanics and detail behind machines built to move.', interestPhysics: 'Physics & mathematics', interestPhysicsText: 'Patterns, models and the satisfaction of understanding why something works.',
      githubTitle: 'Open-source footprint<span class="heading-mark">.</span>', githubLive: 'PUBLIC GITHUB DATA', githubLoading: 'CONNECTING…', githubRepos: 'PUBLIC REPOS', githubFollowers: 'FOLLOWERS', githubSince: 'MEMBER SINCE', githubRecent: 'RECENT PUBLIC REPOSITORIES', githubLoadingRepos: 'Fetching public repositories…', githubFootnote: 'Live information from GitHub’s public API. No made-up activity score.', githubUnavailable: 'GitHub data is temporarily unavailable. Visit the profile for the latest information.', githubNoRepos: 'No public repositories found.', githubUpdated: 'UPDATED {date}',
      contactLine1: 'Have something', contactLine2: 'in mind', contactText: 'A project, an opportunity, a question or just a good conversation. My inbox is open.', formHeading: 'SEND A TRANSMISSION', formName: 'Your name', formEmail: 'Your email', formMessage: 'Message', formSend: 'Send message', formPrivacy: 'Your details are only used to reply to this message.', formService: 'First-time FormSubmit activation may be required.', formSending: 'SENDING…', formSent: 'MESSAGE SENT. THANK YOU — I WILL GET BACK TO YOU.', formError: `Something went wrong. Email me directly at ${EMAIL}`, formValidation: 'Please complete all fields with a valid email address.', placeholderName: 'Jane Doe', placeholderEmail: 'jane@example.com', placeholderMessage: 'Tell me what you are thinking…',
      footerLine: 'DESIGNED TO KEEP MOVING · BUILT BY NICOLÁS ÁLVAREZ', backTop: 'BACK TO TOP ↑',
      commandTitle: 'COMMAND CENTER', commandPlaceholder: 'Search a section or action…', commandNoResults: 'No matching commands.', commandHints: ['GO TO / WORK', 'GO TO / LOGBOOK', 'GO TO / TOOLKIT', 'GO TO / ABOUT', 'GO TO / CONTACT', 'OPEN / TERMINAL', 'OPEN / CV', 'ACTION / THEME', 'ACTION / LANGUAGE', 'OPEN / MOMENTUMBABY CASE'],
      terminalWelcome: 'Type help to inspect the available commands.', terminalHint: 'TRY: help · about · projects · skills · contact · runway', terminalHelp: 'Commands: help, about, projects, project, skills, contact, cv, theme, language, runway, clear.', terminalAbout: 'I am Nicolás, a Web Application Development student in Seville. I like building things and understanding how they work.', terminalProjects: 'PROJECT 001 — MomentumBaby: a baby-name generator based on parameters selected by the user.', terminalSkills: 'CURRENT TOOLKIT — HTML5 / CSS3 / JavaScript / Java / Git / GitHub.', terminalContact: `EMAIL — ${EMAIL}`, terminalCV: 'Opening the quick CV preview.', terminalTheme: 'Theme changed.', terminalLanguage: 'Language changed.', terminalEaster: 'RUNWAY LIGHTS ON. You found the hidden mode.', terminalUnknown: 'Command not recognised. Type help to see what is available.',
      cvPreview: 'CV / QUICK PROFILE', cvSummary: 'First-year student building practical web projects while developing foundations in programming, databases, markup languages and computer systems.', cvStudy: 'STUDIES', cvStudyValue: 'Web Application Development · First year', cvCertificate: 'CERTIFICATE', cvExperience: 'TEAM EXPERIENCE', cvExperienceValue: 'AWS GameDay National Championship 2026 · Team participant', cvSkills: 'TECHNOLOGIES', cvLocation: 'Seville, Spain', cvDisclaimer: 'PREVIEW ONLY — add your education centre, dates and further experience before using this as a formal CV.', cvPrint: 'Print / Save as PDF', cvPrintHint: 'Opens your browser’s print dialog.', cvTitle: 'Web Application Development Student', cvPrintProfile: 'PROFILE', cvPrintEducation: 'EDUCATION', cvPrintExperience: 'ACTIVITY', cvPrintCertificates: 'CERTIFICATIONS', cvPrintSkills: 'TECHNICAL SKILLS',

      back: 'Back to portfolio', kicker: 'PROJECT 001 / WEB EXPERIMENT', lede: 'Two people. One name. A lot of opinions. A playful little tool to get the conversation moving.', live: 'Try the live project', source: 'Explore source code', metaType: 'NAME GENERATOR', stickerTop: 'THE NAME GAME', stickerBottom: 'A LITTLE LESS DEBATE',
      premiseStamp: 'THE PREMISE', premiseEyebrow: 'A HUMAN-SIZED PROBLEM', premiseTitle: 'Choosing a name should feel like a beginning, not a negotiation.', premiseText: 'MomentumBaby approaches the decision with a simple idea: let people set their preferences and bring a random suggestion into the conversation.',
      flowStamp: 'HOW IT WORKS', flowEyebrow: 'THREE SIMPLE MOVES', stepOneTitle: 'Set the parameters', stepOneText: 'Choose the preferences that will guide the suggestion.', stepTwoTitle: 'Generate a name', stepTwoText: 'The app produces a random name based on the selected options.', stepThreeTitle: 'Start a conversation', stepThreeText: 'Use the result as a new possibility to discuss together.', quoteKicker: 'THE IDEA IN ONE LINE', quote: 'A random name can be the start of a very good conversation.',
      buildStamp: 'BUILD NOTES', buildEyebrow: 'THE PROJECT, WITHOUT THE FLUFF', buildTitle: 'A focused web experiment.', buildText: 'The scope is deliberately clear: a browser-based experience that accepts user-selected parameters and returns a random baby-name suggestion.', factType: 'PROJECT TYPE', factTypeValue: 'Interactive web application', factPurpose: 'PURPOSE', factPurposeValue: 'Random baby-name generation', factStack: 'TECHNOLOGIES', factOutput: 'EXAMPLE OUTPUT', tryKicker: 'ENOUGH TALKING', tryTitle: 'See the idea<br>in action.', backFooter: "Back to Nicolás' portfolio",
    },
    es: {
      skip: 'Saltar al contenido', flightAlt: 'Carta de navegación con un avión comercial siguiendo una ruta.', aviationAlt: 'Un avión de pasajeros siguiendo una ruta trazada.', automotiveAlt: 'Silueta de un coche con una señal de telemetría.', physicsAlt: 'Gráfico matemático con una curva y un vector.', openProjectAlt: 'Abrir la experiencia del proyecto MomentumBaby.', projectUnavailable: 'Esta experiencia de proyecto no está disponible temporalmente.', navWork: 'Proyectos', navLogbook: 'Bitácora', navToolkit: 'Herramientas', navAbout: 'Sobre mí', navContact: 'Contacto', navCV: 'CV', command: 'Comandos',
      heroKicker: 'ESTUDIANTE DAW / ARCHIVO PERSONAL', heroLocation: 'SEVILLA, ES · 37°23′N', heroIntro: 'Nicolás Álvarez · Desarrollador en construcción', heroLine1: 'Curiosidad', heroLine2: 'por diseño.', heroDescription: 'Construyo experiencias web, desmonto ideas para entender cómo funcionan y convierto lo que aprendo en algo útil.', heroWork: 'Explorar proyectos', heroTerminal: 'Abrir terminal', heroFootnote: 'APRENDER CONSTRUYENDO — DESDE EL PRIMER DÍA', artTitle: 'FIG. 01 / UN ESTUDIO EN MOVIMIENTO', systemReady: 'SISTEMA LISTO', artNote: 'UN PLAN DE VUELO PERSONAL', scrollCue: 'DESLIZA PARA EXPLORAR', heroNote: 'Sin piloto automático. Solo curiosidad.',
      workTitle: 'Proyectos seleccionados<span class="heading-mark">.</span>', workAside: 'Un proyecto documentado hasta ahora. Cada trabajo tendrá su propio espacio, no otra tarjeta más.', projectStatus: 'PROYECTO PUBLICADO', projectKicker: 'UNA IDEA PEQUEÑA CON UN PROBLEMA HUMANO', projectDescription: 'Un generador de nombres que convierte una decisión difícil en un momento más divertido. Elige tus parámetros y deja que una sugerencia aleatoria deshaga el empate.', liveDemo: 'Demo en vivo', sourceCode: 'Código fuente', readCase: 'Entrar en la experiencia del proyecto', projectNote: 'Idea pequeña. Propósito claro. Interacción real.', workCounter: '01 PROYECTO DOCUMENTADO', workNext: 'EL PRÓXIMO TENDRÁ SU PROPIO UNIVERSO ↗',
      logbookTitle: 'Progreso, no apariencia<span class="heading-mark">.</span>', logbookAside: 'Los hitos que forman parte del camino hasta ahora.', studyType: 'ESTUDIOS', studyTitle: 'Desarrollo de Aplicaciones Web', studyText: 'Estudiante de primer curso. Entre las asignaturas actuales están programación, bases de datos, lenguajes de marcas y sistemas informáticos.', awsType: 'RETO EN EQUIPO', awsTitle: 'Campeonato Nacional AWS GameDay 2026', awsText: 'Participé con un equipo de compañeros resolviendo retos de computación en la nube con AWS.', englishType: 'CERTIFICADO', englishText: 'Nivel B1 de inglés certificado.', logbookStamp: 'Un registro de lo que aprendo, no una lista de afirmaciones.',
      toolkitTitle: 'Herramientas de trabajo<span class="heading-mark">.</span>', toolkitAside: 'Las tecnologías que estoy aprendiendo y utilizando actualmente.', toolkitStatus: 'EN USO ACTUALMENTE', toolDefault: 'Elige una tecnología. Sin barras de habilidad infladas: solo las herramientas con las que trabajo.',
      signalIndex: 'FRECUENCIAS LATERALES / 04', signalTitle: 'La curiosidad no circula por un solo carril.', signalIntro: 'Las cosas que me gustan fuera del navegador también influyen en cómo miro los problemas dentro de él.', interestAviation: 'Aviación comercial', interestAviationText: 'Rutas, aeronaves, sistemas y la ingeniería que permite conectar lugares del mundo.', interestCars: 'Automoción', interestCarsText: 'El diseño, la mecánica y los detalles de las máquinas creadas para moverse.', interestPhysics: 'Física y matemáticas', interestPhysicsText: 'Patrones, modelos y la satisfacción de entender por qué funciona algo.',
      githubTitle: 'Huella de código abierto<span class="heading-mark">.</span>', githubLive: 'DATOS PÚBLICOS DE GITHUB', githubLoading: 'CONECTANDO…', githubRepos: 'REPOS PÚBLICOS', githubFollowers: 'SEGUIDORES', githubSince: 'MIEMBRO DESDE', githubRecent: 'REPOSITORIOS PÚBLICOS RECIENTES', githubLoadingRepos: 'Consultando repositorios públicos…', githubFootnote: 'Información en directo desde la API pública de GitHub. Sin puntuaciones de actividad inventadas.', githubUnavailable: 'Los datos de GitHub no están disponibles temporalmente. Visita el perfil para consultar la información actualizada.', githubNoRepos: 'No se han encontrado repositorios públicos.', githubUpdated: 'ACTUALIZADO {date}',
      contactLine1: '¿Tienes algo', contactLine2: 'en mente', contactText: 'Un proyecto, una oportunidad, una pregunta o simplemente una buena conversación. Mi bandeja está abierta.', formHeading: 'ENVIAR UN MENSAJE', formName: 'Tu nombre', formEmail: 'Tu email', formMessage: 'Mensaje', formSend: 'Enviar mensaje', formPrivacy: 'Tus datos solo se utilizarán para responder a este mensaje.', formService: 'Puede ser necesario activar FormSubmit la primera vez.', formSending: 'ENVIANDO…', formSent: 'MENSAJE ENVIADO. ¡GRACIAS! ME PONDRÉ EN CONTACTO.', formError: `Algo ha fallado. Escríbeme directamente a ${EMAIL}`, formValidation: 'Completa todos los campos e introduce un email válido.', placeholderName: 'Tu nombre', placeholderEmail: 'tu@email.com', placeholderMessage: 'Cuéntame qué tienes en mente…',
      footerLine: 'DISEÑADO PARA SEGUIR EN MOVIMIENTO · CREADO POR NICOLÁS ÁLVAREZ', backTop: 'VOLVER ARRIBA ↑',
      commandTitle: 'CENTRO DE COMANDOS', commandPlaceholder: 'Busca una sección o acción…', commandNoResults: 'No hay comandos coincidentes.', commandHints: ['IR A / PROYECTOS', 'IR A / BITÁCORA', 'IR A / HERRAMIENTAS', 'IR A / SOBRE MÍ', 'IR A / CONTACTO', 'ABRIR / TERMINAL', 'ABRIR / CV', 'ACCIÓN / TEMA', 'ACCIÓN / IDIOMA', 'ABRIR / CASO MOMENTUMBABY'],
      terminalWelcome: 'Escribe help para consultar los comandos disponibles.', terminalHint: 'PRUEBA: help · about · projects · skills · contact · runway', terminalHelp: 'Comandos: help, about, projects, project, skills, contact, cv, theme, language, runway, clear.', terminalAbout: 'Soy Nicolás, estudiante de Desarrollo de Aplicaciones Web en Sevilla. Me gusta construir cosas y entender cómo funcionan.', terminalProjects: 'PROYECTO 001 — MomentumBaby: generador de nombres de bebé según los parámetros elegidos por el usuario.', terminalSkills: 'HERRAMIENTAS ACTUALES — HTML5 / CSS3 / JavaScript / Java / Git / GitHub.', terminalContact: `EMAIL — ${EMAIL}`, terminalCV: 'Abriendo la vista previa del CV.', terminalTheme: 'Tema cambiado.', terminalLanguage: 'Idioma cambiado.', terminalEaster: 'LUCES DE PISTA ACTIVADAS. Has encontrado el modo secreto.', terminalUnknown: 'No reconozco ese comando. Escribe help para consultar los comandos disponibles.',
      cvPreview: 'CV / PERFIL RÁPIDO', cvSummary: 'Estudiante de primer curso que desarrolla proyectos web prácticos mientras construye una base en programación, bases de datos, lenguajes de marcas y sistemas informáticos.', cvStudy: 'ESTUDIOS', cvStudyValue: 'Desarrollo de Aplicaciones Web · Primer curso', cvCertificate: 'CERTIFICADO', cvExperience: 'EXPERIENCIA EN EQUIPO', cvExperienceValue: 'Campeonato Nacional AWS GameDay 2026 · Participante en equipo', cvSkills: 'TECNOLOGÍAS', cvLocation: 'Sevilla, España', cvDisclaimer: 'SOLO VISTA PREVIA — añade tu centro educativo, fechas y más experiencia antes de utilizarlo como CV formal.', cvPrint: 'Imprimir / Guardar como PDF', cvPrintHint: 'Abre el diálogo de impresión del navegador.', cvTitle: 'Estudiante de Desarrollo de Aplicaciones Web', cvPrintProfile: 'PERFIL', cvPrintEducation: 'FORMACIÓN', cvPrintExperience: 'ACTIVIDAD', cvPrintCertificates: 'CERTIFICADOS', cvPrintSkills: 'COMPETENCIAS TÉCNICAS',

      back: 'Volver al portfolio', kicker: 'PROYECTO 001 / EXPERIMENTO WEB', lede: 'Dos personas. Un nombre. Muchas opiniones. Una pequeña herramienta para poner la conversación en marcha.', live: 'Probar el proyecto', source: 'Ver código fuente', metaType: 'GENERADOR DE NOMBRES', stickerTop: 'EL JUEGO DEL NOMBRE', stickerBottom: 'UN POCO MENOS DE DEBATE',
      premiseStamp: 'LA PREMISA', premiseEyebrow: 'UN PROBLEMA MUY HUMANO', premiseTitle: 'Elegir un nombre debería sentirse como un comienzo, no como una negociación.', premiseText: 'MomentumBaby aborda la decisión con una idea sencilla: permitir que cada persona elija sus preferencias y poner una sugerencia aleatoria sobre la mesa.',
      flowStamp: 'CÓMO FUNCIONA', flowEyebrow: 'TRES PASOS SENCILLOS', stepOneTitle: 'Define los parámetros', stepOneText: 'Elige las preferencias que guiarán la sugerencia.', stepTwoTitle: 'Genera un nombre', stepTwoText: 'La aplicación propone un nombre aleatorio según las opciones seleccionadas.', stepThreeTitle: 'Abre la conversación', stepThreeText: 'Utiliza el resultado como una nueva posibilidad que comentar juntos.', quoteKicker: 'LA IDEA EN UNA FRASE', quote: 'Un nombre aleatorio puede ser el principio de una conversación estupenda.',
      buildStamp: 'NOTAS DE CONSTRUCCIÓN', buildEyebrow: 'EL PROYECTO, SIN RELLENO', buildTitle: 'Un experimento web con un propósito claro.', buildText: 'El alcance es deliberadamente sencillo: una experiencia en el navegador que recibe parámetros elegidos por el usuario y devuelve una sugerencia aleatoria de nombre para bebé.', factType: 'TIPO DE PROYECTO', factTypeValue: 'Aplicación web interactiva', factPurpose: 'PROPÓSITO', factPurposeValue: 'Generación aleatoria de nombres', factStack: 'TECNOLOGÍAS', factOutput: 'EJEMPLO DE RESULTADO', tryKicker: 'MENOS PALABRAS', tryTitle: 'Mira la idea<br>en acción.', backFooter: 'Volver al portfolio de Nicolás',
    }
  };

  const toolDescriptions = {
    en: {
      HTML5: 'The markup foundation I use to structure content and give interfaces meaningful semantics.',
      CSS3: 'The visual layer: layout, responsive behaviour, hierarchy and interaction states.',
      JavaScript: 'The language I use to add behaviour, handle user input and make interfaces interactive.',
      Java: 'A programming language I am studying as part of my application-development foundations.',
      Git: 'Version control for tracking changes and keeping experiments organised.',
      GitHub: 'The place where I publish code, manage repositories and make my work visible.'
    },
    es: {
      HTML5: 'La base de marcado que utilizo para estructurar contenido y dar semántica a las interfaces.',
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
    commandMatches: [],
    toastTimer: null,
    githubLoaded: false,
    activeTool: null,
    scrollFrame: 0,
    activeProject: null,
    returnScrollY: 0,
    originalTitle: document.title,
    projectRevealObserver: null,
    projectTrigger: null
  };

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const t = (key) => copy[state.language][key] ?? copy.en[key] ?? key;

  function safeGet(key) { try { return localStorage.getItem(key); } catch { return null; } }
  function safeSet(key, value) { try { localStorage.setItem(key, value); } catch { /* Continue without persistent preferences. */ } }

  function applyLanguage(language) {
    state.language = language;
    document.documentElement.lang = language;
    safeSet(STORAGE.language, language);
    $$('[data-i18n]').forEach((element) => {
      const value = copy[language][element.dataset.i18n];
      if (value !== undefined) element.innerHTML = value;
    });
    $$('[data-i18n-placeholder]').forEach((element) => {
      const value = copy[language][element.dataset.i18nPlaceholder];
      if (value !== undefined) element.placeholder = value;
    });
    $$('[data-i18n-alt]').forEach((element) => {
      const value = copy[language][element.dataset.i18nAlt];
      if (value !== undefined) element.alt = value;
    });
    $$('[data-i18n-aria-label]').forEach((element) => {
      const value = copy[language][element.dataset.i18nAriaLabel];
      if (value !== undefined) element.setAttribute('aria-label', value);
    });
    $('#language-toggle').textContent = language === 'en' ? 'ES' : 'EN';
    $('#language-toggle').setAttribute('aria-label', language === 'en' ? 'Switch to Spanish' : 'Cambiar a inglés');
    const projectLanguageToggle = $('#project-language-toggle');
    if (projectLanguageToggle) {
      projectLanguageToggle.textContent = language === 'en' ? 'ES' : 'EN';
      projectLanguageToggle.setAttribute('aria-label', language === 'en' ? 'Switch to Spanish' : 'Cambiar a inglés');
    }
    $('#command-search').placeholder = t('commandPlaceholder');
    if (state.activeTool) renderToolDetail(state.activeTool);
    renderCommandItems($('#command-search').value);
    if (state.githubLoaded) loadGithubData(true);
    else $('#github-updated').textContent = t('githubLoading');
    if (state.activeProject === 'momentumbaby') document.title = language === 'es' ? 'MomentumBaby — Proyecto 001 | Nicolás Álvarez' : 'MomentumBaby — Project 001 | Nicolás Álvarez';
  }

  function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.dataset.theme = theme;
    safeSet(STORAGE.theme, theme);
    $('meta[name="theme-color"]').setAttribute('content', theme === 'dark' ? '#15191a' : '#eee9df');
    $('#theme-toggle').setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
  }

  function toggleLanguage() { applyLanguage(state.language === 'en' ? 'es' : 'en'); }
  function toggleTheme() { applyTheme(state.theme === 'light' ? 'dark' : 'light'); }

  function showToast(message) {
    const toast = $('#toast');
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(state.toastTimer);
    state.toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2800);
  }

  function closeMenu() {
    $('.topbar').classList.remove('menu-open');
    $('#menu-toggle').setAttribute('aria-expanded', 'false');
    $('#menu-toggle').setAttribute('aria-label', state.language === 'es' ? 'Abrir menú' : 'Open menu');
  }

  function navigateTo(id) {
    closeMenu();
    closeDialog('command-dialog');
    if (state.activeProject) {
      history.replaceState(null, '', `${location.pathname}${location.search}#${id}`);
      closeProjectView({ restore: false });
      requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' }));
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
  }

  function updateNavigation() {
    const links = $$('.main-nav a[href^="#"]');
    const sections = links.map((link) => document.querySelector(link.getAttribute('href'))).filter(Boolean);
    if (!('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((link) => {
          if (link.hash === `#${entry.target.id}`) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      });
    }, { rootMargin: '-40% 0px -52% 0px' });
    sections.forEach((section) => observer.observe(section));
  }

  function initReveal() {
    const items = $$('[data-reveal]');
    if (reducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries, current) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        current.unobserve(entry.target);
      });
    }, { threshold: .02, rootMargin: '0px 0px -2% 0px' });
    items.forEach((item) => observer.observe(item));
    document.body.classList.add('reveal-ready');
  }

  function updateScrollEffects() {
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    const progress = maxScroll > 0 ? Math.min(window.scrollY / maxScroll, 1) : 0;
    const homeMeter = $('#scroll-meter-fill');
    if (homeMeter) homeMeter.style.transform = `scaleX(${progress})`;
    const projectMeter = $('#project-reading-progress-fill');
    if (projectMeter) projectMeter.style.transform = `scaleX(${progress})`;
    const timeline = $('#timeline');
    if (timeline) {
      const rect = timeline.getBoundingClientRect();
      const progressInView = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      timeline.style.setProperty('--timeline-progress', String(progressInView));
    }
    state.scrollFrame = 0;
  }

  function initScrollEffects() {
    const requestUpdate = () => {
      if (!state.scrollFrame) state.scrollFrame = requestAnimationFrame(updateScrollEffects);
    };
    window.addEventListener('scroll', requestUpdate, { passive: true });
    window.addEventListener('resize', requestUpdate);
    updateScrollEffects();
  }

  function initPointerEffects() {
    if (reducedMotion || !finePointer) return;
    document.body.classList.add('has-pointer');
    const aura = $('#cursor-aura');
    let auraFrame = 0;
    window.addEventListener('pointermove', (event) => {
      if (auraFrame) cancelAnimationFrame(auraFrame);
      auraFrame = requestAnimationFrame(() => {
        aura.style.left = `${event.clientX}px`;
        aura.style.top = `${event.clientY}px`;
        auraFrame = 0;
      });
    }, { passive: true });
    const art = $('#hero-art');
    art.addEventListener('pointermove', (event) => {
      const rect = art.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - .5;
      const y = (event.clientY - rect.top) / rect.height - .5;
      art.style.setProperty('--tilt-x', `${x * 2.4}deg`);
      art.style.setProperty('--tilt-y', `${-y * 2.4}deg`);
    });
    art.addEventListener('pointerleave', () => {
      art.style.setProperty('--tilt-x', '0deg');
      art.style.setProperty('--tilt-y', '0deg');
    });
  }

  function openDialog(dialog, focusSelector = null) {
    if (!dialog || dialog.open) return;
    dialog.showModal();
    if (focusSelector) requestAnimationFrame(() => $(focusSelector, dialog)?.focus());
  }

  function closeDialog(id) {
    const dialog = document.getElementById(id);
    if (dialog?.open) dialog.close();
  }

  const PROJECT_HASH = '#project-momentumbaby';

  function initProjectReveals(projectRoot) {
    const items = $$('[data-case-reveal]', projectRoot);
    if (!items.length) return;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      items.forEach((item) => item.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries, current) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        current.unobserve(entry.target);
      });
    }, { threshold: .02, rootMargin: '0px 0px -2% 0px' });
    items.forEach((item) => observer.observe(item));
    projectRoot.classList.add('case-reveal-ready');
    state.projectRevealObserver = observer;
  }

  function renderProject(slug, { push = true, restoreY = null } = {}) {
    if (slug !== 'momentumbaby') return;
    const host = $('#project-host');
    const template = $('#momentumbaby-template');
    if (!host || !template) {
      showToast(t('projectUnavailable'));
      return;
    }
    if (state.activeProject === slug) return;

    if (state.activeProject) closeProjectView({ restore: false });
    state.projectTrigger = document.activeElement instanceof HTMLElement && document.activeElement !== document.body ? document.activeElement : null;
    state.returnScrollY = restoreY ?? window.scrollY;
    state.activeProject = slug;
    if (push) {
      history.pushState({ portfolioProject: slug, returnScrollY: state.returnScrollY }, '', PROJECT_HASH);
    }

    host.replaceChildren(template.content.cloneNode(true));
    host.hidden = false;
    $('#main').hidden = true;
    $('.site-footer').hidden = true;
    document.body.classList.add('project-open');
    document.title = 'MomentumBaby — Project 001 | Nicolás Álvarez';
    applyLanguage(state.language);

    const projectRoot = $('.project-experience', host);
    initProjectReveals(projectRoot);
    const languageButton = $('#project-language-toggle', host);
    if (languageButton) languageButton.addEventListener('click', toggleLanguage);

    requestAnimationFrame(() => {
      window.scrollTo({ top: 0, behavior: 'auto' });
      $('#case-title', host)?.setAttribute('tabindex', '-1');
      $('#case-title', host)?.focus({ preventScroll: true });
      updateScrollEffects();
    });
  }

  function openProject(slug, options = {}) {
    closeDialog('command-dialog');
    closeDialog('terminal-dialog');
    renderProject(slug, options);
  }

  function closeProjectView({ restore = true } = {}) {
    if (!state.activeProject) return;
    state.projectRevealObserver?.disconnect();
    state.projectRevealObserver = null;
    const host = $('#project-host');
    host.replaceChildren();
    host.hidden = true;
    $('#main').hidden = false;
    $('.site-footer').hidden = false;
    document.body.classList.remove('project-open');
    state.activeProject = null;
    document.title = state.language === 'es' ? 'Nicolás Álvarez | Estudiante de desarrollo web' : state.originalTitle;
    const trigger = state.projectTrigger;
    state.projectTrigger = null;
    requestAnimationFrame(() => {
      if (restore) window.scrollTo({ top: state.returnScrollY, behavior: reducedMotion ? 'auto' : 'smooth' });
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
      updateScrollEffects();
    });
  }

  function closeProject() {
    if (!state.activeProject) return;
    if (history.state?.portfolioProject === 'momentumbaby') {
      history.back();
    } else {
      history.replaceState(null, '', `${location.pathname}${location.search}#work`);
      closeProjectView({ restore: false });
      requestAnimationFrame(() => $('#work')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' }));
    }
  }

  function syncProjectRoute() {
    if (location.hash === PROJECT_HASH) {
      if (!state.activeProject) {
        const restoreY = history.state?.returnScrollY ?? 0;
        renderProject('momentumbaby', { push: false, restoreY });
      }
    } else if (state.activeProject) {
      closeProjectView({ restore: true });
    }
  }

  function initProjectRouting() {
    document.addEventListener('click', (event) => {
      const target = event.target instanceof Element ? event.target : event.target?.parentElement;
      if (!target) return;
      const inProjectAnchor = target.closest('#project-host a[href^="#"]');
      if (inProjectAnchor && inProjectAnchor.getAttribute('href') === '#project-case-main') {
        event.preventDefault();
        $('#project-case-main')?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth', block: 'start' });
        return;
      }
      const routeLink = target.closest('[data-project-route]');
      if (routeLink && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
        event.preventDefault();
        renderProject(routeLink.dataset.projectRoute);
        return;
      }
      const backLink = target.closest('[data-project-back]');
      if (backLink && event.button === 0 && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
        event.preventDefault();
        closeProject();
      }
    });
    window.addEventListener('popstate', syncProjectRoute);
    window.addEventListener('hashchange', syncProjectRoute);
    if (location.hash === PROJECT_HASH) renderProject('momentumbaby', { push: false, restoreY: 0 });
  }

  const commandActions = [
    { key: 'work', section: 'work', action: () => navigateTo('work') },
    { key: 'logbook', section: 'logbook', action: () => navigateTo('logbook') },
    { key: 'toolkit', section: 'toolkit', action: () => navigateTo('toolkit') },
    { key: 'about', section: 'about', action: () => navigateTo('about') },
    { key: 'contact', section: 'contact', action: () => navigateTo('contact') },
    { key: 'terminal', hint: 5, action: () => openTerminal() },
    { key: 'cv', hint: 6, action: () => openDialog($('#cv-dialog')) },
    { key: 'theme', hint: 7, action: () => { toggleTheme(); showToast(t('terminalTheme')); } },
    { key: 'language', hint: 8, action: () => toggleLanguage() },
    { key: 'momentumbaby', hint: 9, action: () => openProject('momentumbaby') }
  ];
  const commandLabels = {
    en: ['Selected work', 'Logbook / milestones', 'Technology toolkit', 'About / interests', 'Contact Nicolás', 'Open interactive terminal', 'Open CV preview', 'Toggle light / dark theme', 'Switch English / Spanish', 'Open MomentumBaby case study'],
    es: ['Proyectos seleccionados', 'Bitácora / trayectoria', 'Herramientas tecnológicas', 'Sobre mí / intereses', 'Contactar con Nicolás', 'Abrir terminal interactiva', 'Abrir vista previa del CV', 'Cambiar tema claro / oscuro', 'Cambiar español / inglés', 'Abrir caso MomentumBaby']
  };

  function renderCommandItems(filter = '') {
    const list = $('#command-results');
    if (!list) return;
    const query = filter.trim().toLowerCase();
    state.commandMatches = commandActions.map((item, index) => ({ ...item, index, label: commandLabels[state.language][index] }))
      .filter((item) => `${item.label} ${item.key}`.toLowerCase().includes(query));
    list.replaceChildren();
    if (!state.commandMatches.length) {
      const empty = document.createElement('p'); empty.className = 'command-empty'; empty.textContent = t('commandNoResults'); list.append(empty); return;
    }
    state.commandIndex = Math.min(state.commandIndex, state.commandMatches.length - 1);
    state.commandMatches.forEach((item, index) => {
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'command-item'; button.setAttribute('role', 'option');
      button.setAttribute('aria-selected', String(index === state.commandIndex));
      const label = document.createElement('span'); label.className = 'command-item-label'; label.textContent = item.label;
      const hint = document.createElement('span'); hint.className = 'command-item-hint'; hint.textContent = t('commandHints')[item.hint ?? item.index] || '';
      button.append(label, hint);
      button.addEventListener('click', () => { closeDialog('command-dialog'); item.action(); });
      list.append(button);
    });
  }

  function openCommandCenter() {
    closeMenu();
    state.commandIndex = 0;
    $('#command-search').value = '';
    renderCommandItems();
    openDialog($('#command-dialog'), '#command-search');
  }

  function moveCommandSelection(direction) {
    const items = $$('.command-item', $('#command-results'));
    if (!items.length) return;
    state.commandIndex = (state.commandIndex + direction + items.length) % items.length;
    items.forEach((item, index) => item.setAttribute('aria-selected', String(index === state.commandIndex)));
    items[state.commandIndex].scrollIntoView({ block: 'nearest' });
  }

  function selectCommand() { $$('.command-item', $('#command-results'))[state.commandIndex]?.click(); }

  function terminalPrint(message, type = 'normal') {
    const line = document.createElement('p');
    if (type === 'strong') { const strong = document.createElement('b'); strong.textContent = message; line.append(strong); }
    else line.textContent = message;
    $('#terminal-output').append(line);
    $('#terminal-output').scrollTop = $('#terminal-output').scrollHeight;
  }

  function activateSecret() {
    document.body.classList.toggle('secret-mode');
    terminalPrint(t('terminalEaster'), 'strong');
    showToast(t('terminalEaster'));
  }

  function executeTerminal(rawCommand) {
    const command = rawCommand.trim().toLowerCase();
    if (!command) return;
    terminalPrint(`visitor@runway:~$ ${rawCommand}`);
    const outputs = {
      help: () => terminalPrint(t('terminalHelp')),
      about: () => terminalPrint(t('terminalAbout')),
      projects: () => terminalPrint(t('terminalProjects')),
      project: () => { terminalPrint(t('terminalProjects')); openProject('momentumbaby'); },
      skills: () => terminalPrint(t('terminalSkills')),
      contact: () => terminalPrint(t('terminalContact')),
      cv: () => { terminalPrint(t('terminalCV')); openDialog($('#cv-dialog')); },
      theme: () => { toggleTheme(); terminalPrint(t('terminalTheme')); },
      language: () => { toggleLanguage(); terminalPrint(t('terminalLanguage')); },
      runway: activateSecret,
      easteregg: activateSecret,
      clear: () => $('#terminal-output').replaceChildren()
    };
    (outputs[command] || (() => terminalPrint(t('terminalUnknown'))))();
  }

  function openTerminal() {
    closeDialog('command-dialog');
    openDialog($('#terminal-dialog'), '#terminal-input');
  }

  function initTerminalAndCommands() {
    $('#command-open').addEventListener('click', openCommandCenter);
    $('#terminal-open').addEventListener('click', openTerminal);
    $('#command-search').addEventListener('input', (event) => { state.commandIndex = 0; renderCommandItems(event.target.value); });
    $('#command-search').addEventListener('keydown', (event) => {
      if (event.key === 'ArrowDown') { event.preventDefault(); moveCommandSelection(1); }
      if (event.key === 'ArrowUp') { event.preventDefault(); moveCommandSelection(-1); }
      if (event.key === 'Enter') { event.preventDefault(); selectCommand(); }
    });
    $('#terminal-form').addEventListener('submit', (event) => {
      event.preventDefault();
      const input = $('#terminal-input'); const command = input.value;
      input.value = ''; executeTerminal(command);
    });
    document.addEventListener('keydown', (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        if ($('#command-dialog').open) closeDialog('command-dialog'); else openCommandCenter();
      }
      if (event.key === 'Escape') {
        const openOverlay = $('.overlay-dialog[open]');
        if (openOverlay) {
          event.preventDefault();
          openOverlay.close();
        } else if (state.activeProject) {
          event.preventDefault();
          closeProject();
        }
        closeMenu();
      }
    });
    $$('.overlay-dialog').forEach((dialog) => {
      dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
    });
    $$('[data-close]').forEach((button) => button.addEventListener('click', () => closeDialog(button.dataset.close)));
  }

  function initEasterEgg() {
    const sequence = 'runway';
    let buffer = '';
    document.addEventListener('keydown', (event) => {
      const target = event.target;
      if (target instanceof HTMLElement && target.matches('input, textarea, select, [contenteditable="true"]')) return;
      if (event.key.length !== 1 || event.ctrlKey || event.metaKey || event.altKey) return;
      buffer = (buffer + event.key.toLowerCase()).slice(-sequence.length);
      if (buffer === sequence) { activateSecret(); buffer = ''; }
    });
  }

  function initNavigation() {
    $('#menu-toggle').addEventListener('click', () => {
      const open = $('.topbar').classList.toggle('menu-open');
      $('#menu-toggle').setAttribute('aria-expanded', String(open));
      $('#menu-toggle').setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    });
    $$('.main-nav a').forEach((link) => link.addEventListener('click', closeMenu));
    $('#cv-open').addEventListener('click', () => openDialog($('#cv-dialog')));
    $('#theme-toggle').addEventListener('click', () => toggleTheme());
    $('#language-toggle').addEventListener('click', toggleLanguage);
    $('#print-cv').addEventListener('click', () => {
      closeDialog('cv-dialog');
      window.setTimeout(() => window.print(), 120);
    });
    updateNavigation();
  }

  function renderToolDetail(name) {
    const detail = $('#tool-detail');
    if (!detail) return;
    detail.replaceChildren();
    const marker = document.createElement('span'); marker.className = 'tool-detail-marker'; marker.textContent = '↳';
    const text = document.createElement('span'); text.textContent = toolDescriptions[state.language][name] || '';
    detail.append(marker, text);
  }

  function initToolExplorer() {
    $$('.tool-tile').forEach((button) => {
      button.addEventListener('click', () => {
        $$('.tool-tile').forEach((other) => {
          const selected = other === button;
          other.setAttribute('aria-pressed', String(selected));
        });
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
    const cell = document.createElement('div');
    const strong = document.createElement('strong'); strong.textContent = '0';
    const span = document.createElement('span'); span.textContent = label;
    cell.append(strong, span); container.append(cell);
    const target = Number(value);
    if (!Number.isFinite(target)) { strong.textContent = String(value); return; }
    if (reducedMotion) { strong.textContent = String(target); return; }
    const start = performance.now();
    const duration = 850;
    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      strong.textContent = String(Math.round(target * eased));
      if (progress < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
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
      repos.forEach((repo) => {
        const item = document.createElement('li');
        const link = document.createElement('a'); link.href = repo.html_url;
        const name = document.createElement('span'); name.textContent = repo.name;
        const arrow = document.createElement('span'); arrow.textContent = '↗'; link.append(name, arrow);
        const description = document.createElement('p'); description.textContent = repo.description || (state.language === 'es' ? 'Sin descripción pública.' : 'No public description.');
        item.append(link, description); list.append(item);
      });
      if (!repos.length) { const empty = document.createElement('li'); empty.className = 'github-empty'; empty.textContent = t('githubNoRepos'); list.append(empty); }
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
      if (!form.reportValidity()) { status.textContent = t('formValidation'); status.classList.add('is-error'); return; }
      const payload = Object.fromEntries(new FormData(form).entries());
      if (payload._honey) return;
      const submit = $('.form-submit', form);
      submit.disabled = true;
      status.textContent = t('formSending');
      payload._replyto = payload.email;
      try {
        const response = await fetch(form.action, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Accept': 'application/json' },
          body: JSON.stringify(payload)
        });
        let result = {};
        try { result = await response.json(); } catch { /* A non-JSON response is treated as an error below. */ }
        if (!response.ok || String(result.success).toLowerCase() !== 'true') throw new Error(result.message || `Request failed (${response.status})`);
        status.textContent = t('formSent'); status.classList.add('is-success');
        form.reset();
      } catch (error) {
        status.textContent = t('formError'); status.classList.add('is-error');
      } finally { submit.disabled = false; }
    });
  }

  function init() {
    if (reducedMotion) $$('animate, animateMotion, animateTransform').forEach((element) => element.remove());
    const savedLanguage = safeGet(STORAGE.language);
    const savedTheme = safeGet(STORAGE.theme);
    if (savedLanguage === 'es' || savedLanguage === 'en') state.language = savedLanguage;
    if (savedTheme === 'light' || savedTheme === 'dark') state.theme = savedTheme;
    applyTheme(state.theme);
    applyLanguage(state.language);
    $('#current-year').textContent = new Date().getFullYear();
    initReveal();
    initScrollEffects();
    initPointerEffects();
    initToolExplorer();
    initNavigation();
    initProjectRouting();
    initTerminalAndCommands();
    initEasterEgg();
    initContactForm();
    loadGithubData();
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init, { once: true });
  else init();
})();
