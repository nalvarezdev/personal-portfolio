const STORAGE_KEYS = {
    language: "portfolio-language",
    theme: "portfolio-theme"
};

const EMAIL = "nicolasalvareztrabajo@gmail.com";
const GITHUB_API = "https://api.github.com/repos/";
const THEME_COLORS = { light: "#F5F6F8", dark: "#12141A" };
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const desktopQuery = window.matchMedia("(min-width: 56.01rem)");

const translations = {
    en: {
        "meta.title": "Nicolás Álvarez | Web development student",
        "meta.description": "Personal portfolio of Nicolás Álvarez, a first-year Web Application Development student in Seville.",
        "ui.skip": "Skip to content",
        "ui.nav": "Main navigation",
        "ui.brand": "Back to top",
        "ui.backToTop": "Back to top",
        "ui.menuOpen": "Open menu",
        "ui.menuClose": "Close menu",
        "ui.language": "Switch to Spanish",
        "ui.themeToDark": "Switch to dark theme",
        "ui.themeToLight": "Switch to light theme",
        "nav.work": "Work",
        "nav.journey": "Journey",
        "nav.tech": "Tech",
        "nav.about": "About",
        "nav.contact": "Contact",
        "hero.intro": "Hi, I'm Nicolás",
        "hero.title": "Web development student",
        "hero.description": "I'm a first year student of Web Application Development in Seville, turning ideas into functional and accessible web applications.",
        "hero.work": "See my work",
        "hero.contact": "Contact me",
        "hero.imageAlt": "Code preview",
        "projects.title": "Selected work",
        "projects.filterLabel": "Filter projects by technology",
        "projects.all": "All",
        "projects.demo": "Live demo",
        "projects.code": "GitHub",
        "projects.tags": "Technologies used",
        "projects.zoom": "Enlarge image",
        "projects.updated": "Updated {date}",
        "projects.star": "{count} star",
        "projects.stars": "{count} stars",
        "lightbox.close": "Close image",
        "journey.title": "Studies and achievements",
        "journey.studies.type": "Studies",
        "journey.studies.title": "Web Application Development",
        "journey.studies.text": "First year. Subjects include programming, databases, markup languages and computer systems.",
        "journey.competition.type": "Competition",
        "journey.competition.title": "AWS GameDay National Championship 2026",
        "journey.competition.text": "Took part with a team of classmates, solving cloud challenges on AWS.",
        "journey.certificate.type": "Certificate",
        "journey.certificate.title": "Cambridge English B1",
        "journey.certificate.text": "Certified level B1 in English.",
        "tech.title": "Technologies",
        "about.title": "About me",
        "about.p1": "I'm Nicolás, a first year student of Web Application Development in Seville. In high school I took the science and technology track, and now I'm learning how websites are built from the ground up.",
        "about.p2": "I build my own projects to study. I like to understand how each part works before I move on, and I want my pages to look professional and work properly, so I keep improving this portfolio as I learn.",
        "about.location": "Location",
        "about.locationValue": "Seville, Spain",
        "about.studying": "Studying",
        "about.studyingValue": "Web Application Development",
        "about.english": "English",
        "contact.title": "Got a project or an opportunity? Write to me.",
        "contact.copy": "Copy email",
        "contact.github": "GitHub profile",
        "contact.copied": "Email copied",
        "contact.copyError": "Could not copy. My email is " + EMAIL,
        "form.name": "Name",
        "form.email": "Email",
        "form.message": "Message",
        "form.send": "Send message",
        "form.errorRequired": "This field is required",
        "form.errorEmail": "Enter a valid email address",
        "form.errorShort": "Write at least 10 characters",
        "form.success": "Your email app should open with the message ready to send.",
        "form.subject": "Portfolio contact from {name}",
        "form.bodyFrom": "From: {name} ({email})"
    },
    es: {
        "meta.title": "Nicolás Álvarez | Estudiante de desarrollo web",
        "meta.description": "Portfolio personal de Nicolás Álvarez, estudiante de primer curso de Desarrollo de Aplicaciones Web en Sevilla.",
        "ui.skip": "Saltar al contenido",
        "ui.nav": "Navegación principal",
        "ui.brand": "Volver arriba",
        "ui.backToTop": "Volver arriba",
        "ui.menuOpen": "Abrir menú",
        "ui.menuClose": "Cerrar menú",
        "ui.language": "Cambiar a inglés",
        "ui.themeToDark": "Cambiar a tema oscuro",
        "ui.themeToLight": "Cambiar a tema claro",
        "nav.work": "Proyectos",
        "nav.journey": "Trayectoria",
        "nav.tech": "Tecnologías",
        "nav.about": "Sobre mí",
        "nav.contact": "Contacto",
        "hero.intro": "Hola, soy Nicolás",
        "hero.title": "Estudiante de desarrollo web",
        "hero.description": "Soy estudiante de primer curso de Desarrollo de Aplicaciones Web en Sevilla y convierto ideas en aplicaciones web funcionales y accesibles.",
        "hero.work": "Ver mi trabajo",
        "hero.contact": "Contáctame",
        "hero.imageAlt": "Vista previa de código",
        "projects.title": "Proyectos destacados",
        "projects.filterLabel": "Filtrar proyectos por tecnología",
        "projects.all": "Todos",
        "projects.demo": "Demo en vivo",
        "projects.code": "GitHub",
        "projects.tags": "Tecnologías usadas",
        "projects.zoom": "Ampliar imagen",
        "projects.updated": "Actualizado en {date}",
        "projects.star": "{count} estrella",
        "projects.stars": "{count} estrellas",
        "lightbox.close": "Cerrar imagen",
        "journey.title": "Estudios y logros",
        "journey.studies.type": "Estudios",
        "journey.studies.title": "Desarrollo de Aplicaciones Web",
        "journey.studies.text": "Primer curso. Asignaturas como programación, bases de datos, lenguajes de marcas y sistemas informáticos.",
        "journey.competition.type": "Competición",
        "journey.competition.title": "Campeonato Nacional AWS GameDay 2026",
        "journey.competition.text": "Participé con un equipo de compañeros de clase resolviendo retos de nube en AWS.",
        "journey.certificate.type": "Certificado",
        "journey.certificate.title": "Cambridge English B1",
        "journey.certificate.text": "Nivel B1 de inglés certificado.",
        "tech.title": "Tecnologías",
        "about.title": "Sobre mí",
        "about.p1": "Soy Nicolás, estudiante de primer curso de Desarrollo de Aplicaciones Web en Sevilla. En el bachillerato hice la rama de ciencias y tecnología, y ahora estoy aprendiendo cómo se construyen las webs desde cero.",
        "about.p2": "Hago mis propios proyectos para estudiar. Me gusta entender cómo funciona cada parte antes de seguir, y quiero que mis páginas se vean profesionales y funcionen bien, así que voy mejorando este portfolio a medida que aprendo.",
        "about.location": "Ubicación",
        "about.locationValue": "Sevilla, España",
        "about.studying": "Estudios",
        "about.studyingValue": "Desarrollo de Aplicaciones Web",
        "about.english": "Inglés",
        "contact.title": "¿Tienes un proyecto o una oportunidad? Escríbeme.",
        "contact.copy": "Copiar email",
        "contact.github": "Perfil de GitHub",
        "contact.copied": "Email copiado",
        "contact.copyError": "No se pudo copiar. Mi email es " + EMAIL,
        "form.name": "Nombre",
        "form.email": "Email",
        "form.message": "Mensaje",
        "form.send": "Enviar mensaje",
        "form.errorRequired": "Este campo es obligatorio",
        "form.errorEmail": "Introduce un email válido",
        "form.errorShort": "Escribe al menos 10 caracteres",
        "form.success": "Tu app de correo debería abrirse con el mensaje listo para enviar.",
        "form.subject": "Contacto desde el portfolio de {name}",
        "form.bodyFrom": "De: {name} ({email})"
    }
};

const projects = [
    {
        id: "momentumbaby",
        title: "MomentumBaby",
        image: "recursos/momentumbaby.png",
        tags: ["HTML5", "CSS3"],
        demo: "https://wellm3id08.github.io/MomentumBaby/",
        code: "https://github.com/wellm3id08/MomentumBaby",
        repo: "wellm3id08/MomentumBaby",
        description: {
            en: "Web app that generates a random baby name based on the parameters you choose, helping parents who can't agree on one.",
            es: "Aplicación web que genera un nombre de bebé aleatorio a partir de los parámetros que elijas, para padres que no se ponen de acuerdo."
        },
        alt: {
            en: "MomentumBaby home screen showing the generated name Oliver Finn",
            es: "Pantalla de inicio de MomentumBaby con el nombre generado Oliver Finn"
        }
    }
];

const state = {
    language: "en",
    theme: "light",
    activeFilter: "all",
    github: {}
};

const ui = {};

let revealObserver = null;
let typingTimer = null;
let toastTimer = null;

function readStorage(key) {
    try {
        return localStorage.getItem(key);
    } catch (error) {
        return null;
    }
}

function writeStorage(key, value) {
    try {
        localStorage.setItem(key, value);
    } catch (error) {
        return;
    }
}

function t(key, values = {}) {
    const text = translations[state.language][key] ?? translations.en[key] ?? key;
    return text.replace(/\{(\w+)\}/g, (match, name) => values[name] ?? match);
}

function detectLanguage() {
    const stored = readStorage(STORAGE_KEYS.language);
    if (stored === "en" || stored === "es") {
        return stored;
    }
    return navigator.language.toLowerCase().startsWith("es") ? "es" : "en";
}

function applyTranslations() {
    stopTyping();
    document.documentElement.lang = state.language;
    document.title = t("meta.title");
    document.querySelector('meta[name="description"]').setAttribute("content", t("meta.description"));

    document.querySelectorAll("[data-i18n]").forEach((element) => {
        element.textContent = t(element.dataset.i18n);
    });

    document.querySelectorAll("[data-i18n-attrs]").forEach((element) => {
        element.dataset.i18nAttrs.split(";").forEach((pair) => {
            const [attribute, key] = pair.split(":");
            element.setAttribute(attribute, t(key));
        });
    });

    document.querySelectorAll(".form__error[data-key]").forEach((element) => {
        element.textContent = t(element.dataset.key);
    });

    updateLanguageButton();
    updateThemeButton();
    updateMenuButton();
    renderFilters();
    renderProjects(false);
}

function setLanguage(language) {
    state.language = language;
    writeStorage(STORAGE_KEYS.language, language);
    applyTranslations();
}

function updateLanguageButton() {
    ui.languageToggle.textContent = state.language === "en" ? "ES" : "EN";
    ui.languageToggle.setAttribute("aria-label", t("ui.language"));
}

function applyTheme(theme) {
    state.theme = theme;
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').setAttribute("content", THEME_COLORS[theme]);
    writeStorage(STORAGE_KEYS.theme, theme);
    updateThemeButton();
}

function updateThemeButton() {
    const key = state.theme === "dark" ? "ui.themeToLight" : "ui.themeToDark";
    ui.themeToggle.setAttribute("aria-label", t(key));
}

function setMenu(open) {
    ui.header.classList.toggle("is-menu-open", open);
    ui.menuToggle.setAttribute("aria-expanded", String(open));
    updateMenuButton();
    if (open) {
        ui.header.classList.remove("is-hidden");
    }
}

function updateMenuButton() {
    const open = ui.menuToggle.getAttribute("aria-expanded") === "true";
    ui.menuToggle.setAttribute("aria-label", t(open ? "ui.menuClose" : "ui.menuOpen"));
}

function initActiveLink() {
    const links = [...document.querySelectorAll(".navbar__links a")];
    const sections = document.querySelectorAll("main section[id]");

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
            if (!entry.isIntersecting) {
                return;
            }
            links.forEach((link) => {
                if (link.getAttribute("href") === "#" + entry.target.id) {
                    link.setAttribute("aria-current", "true");
                } else {
                    link.removeAttribute("aria-current");
                }
            });
        });
    }, { rootMargin: "-45% 0px -50% 0px" });

    sections.forEach((section) => observer.observe(section));
}

function initScrollEffects() {
    let lastScrollY = window.scrollY;
    let ticking = false;

    function update() {
        const y = window.scrollY;
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        const progress = maxScroll > 0 ? Math.min(y / maxScroll, 1) : 0;
        ui.progress.style.setProperty("--progress", progress);
        ui.backToTop.classList.toggle("is-visible", y > 600);

        const headerHeight = ui.header.offsetHeight;
        if (y <= headerHeight) {
            ui.header.classList.remove("is-hidden");
            lastScrollY = y;
        } else if (Math.abs(y - lastScrollY) >= 6) {
            const goingDown = y > lastScrollY;
            const menuOpen = ui.header.classList.contains("is-menu-open");
            const focusInside = ui.header.querySelector(":focus-visible") !== null;
            ui.header.classList.toggle("is-hidden", goingDown && !menuOpen && !focusInside);
            lastScrollY = y;
        }
        ticking = false;
    }

    function requestUpdate() {
        if (!ticking) {
            ticking = true;
            window.requestAnimationFrame(update);
        }
    }

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate);
    update();
}

function initReveal() {
    if ("IntersectionObserver" in window) {
        revealObserver = new IntersectionObserver((entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    revealObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.12, rootMargin: "0px 0px -6% 0px" });
    }

    const selector = ".section__header, .filters, .milestone, .tech-item, .about__text, .about__fact, .contact__intro, .form";
    document.querySelectorAll(selector).forEach((element) => observeReveal(element));
}

function observeReveal(element) {
    element.classList.add("reveal");
    if (revealObserver) {
        revealObserver.observe(element);
    } else {
        element.classList.add("is-visible");
    }
}

function stopTyping() {
    if (typingTimer !== null) {
        window.clearInterval(typingTimer);
        typingTimer = null;
    }
}

function typeTitle() {
    if (prefersReducedMotion) {
        return;
    }
    const title = document.getElementById("hero-title");
    const text = t("hero.title");
    const typed = document.createElement("span");
    const rest = document.createElement("span");
    rest.className = "typed__rest";
    rest.textContent = text;
    title.setAttribute("aria-label", text);
    title.replaceChildren(typed, rest);

    let index = 0;
    typingTimer = window.setInterval(() => {
        index += 1;
        typed.textContent = text.slice(0, index);
        rest.textContent = text.slice(index);
        if (index >= text.length) {
            stopTyping();
            title.textContent = text;
            title.removeAttribute("aria-label");
        }
    }, 45);
}

function createLink(href, text, className) {
    const link = document.createElement("a");
    link.href = href;
    link.className = className;
    link.textContent = text;
    link.target = "_blank";
    link.rel = "noopener";
    return link;
}

function formatGithubMeta(data) {
    const date = new Intl.DateTimeFormat(state.language, { month: "long", year: "numeric" })
        .format(new Date(data.pushed_at));
    const parts = [t("projects.updated", { date })];
    if (data.stars > 0) {
        parts.push(t(data.stars === 1 ? "projects.star" : "projects.stars", { count: data.stars }));
    }
    return parts.join(", ");
}

function createProjectCard(project, animate) {
    const card = document.createElement("article");
    card.className = "project-card";

    const media = document.createElement("div");
    media.className = "project-card__media";
    const zoom = document.createElement("button");
    zoom.type = "button";
    zoom.className = "project-card__zoom";
    zoom.setAttribute("aria-label", t("projects.zoom") + ": " + project.title);
    const image = document.createElement("img");
    image.src = project.image;
    image.alt = project.alt[state.language];
    image.loading = "lazy";
    zoom.append(image);
    zoom.addEventListener("click", () => openLightbox(project));
    media.append(zoom);

    const body = document.createElement("div");
    body.className = "project-card__body";

    const title = document.createElement("h3");
    title.className = "project-card__title";
    title.textContent = project.title;

    const description = document.createElement("p");
    description.className = "project-card__description";
    description.textContent = project.description[state.language];

    const tags = document.createElement("ul");
    tags.className = "tag-list";
    tags.setAttribute("aria-label", t("projects.tags"));
    project.tags.forEach((tag) => {
        const item = document.createElement("li");
        item.className = "tag";
        item.textContent = tag;
        tags.append(item);
    });

    body.append(title, description, tags);

    const github = state.github[project.id];
    if (github) {
        const meta = document.createElement("p");
        meta.className = "project-card__meta";
        meta.textContent = formatGithubMeta(github);
        body.append(meta);
    }

    const links = document.createElement("div");
    links.className = "project-card__links";
    links.append(
        createLink(project.demo, t("projects.demo"), "btn btn--primary btn--small btn--external"),
        createLink(project.code, t("projects.code"), "btn btn--secondary btn--small btn--external")
    );
    body.append(links);

    card.append(media, body);

    if (animate) {
        observeReveal(card);
    }
    return card;
}

function renderProjects(animate) {
    const visibleProjects = projects.filter((project) => {
        return state.activeFilter === "all" || project.tags.includes(state.activeFilter);
    });
    ui.projectsList.replaceChildren(...visibleProjects.map((project) => createProjectCard(project, animate)));
}

function renderFilters() {
    ui.filters.replaceChildren();
    ui.filters.hidden = projects.length < 2;
    if (projects.length < 2) {
        return;
    }

    const tags = [...new Set(projects.flatMap((project) => project.tags))];
    ["all", ...tags].forEach((tag) => {
        const button = document.createElement("button");
        button.type = "button";
        button.className = "filter-button";
        button.dataset.filter = tag;
        button.textContent = tag === "all" ? t("projects.all") : tag;
        button.setAttribute("aria-pressed", String(tag === state.activeFilter));
        button.addEventListener("click", () => {
            state.activeFilter = tag;
            ui.filters.querySelectorAll(".filter-button").forEach((other) => {
                other.setAttribute("aria-pressed", String(other.dataset.filter === tag));
            });
            renderProjects(false);
        });
        ui.filters.append(button);
    });
}

async function loadGithubData() {
    await Promise.all(projects.map(async (project) => {
        if (!project.repo) {
            return;
        }
        const cacheKey = "github:" + project.repo;
        try {
            const cached = sessionStorage.getItem(cacheKey);
            if (cached) {
                state.github[project.id] = JSON.parse(cached);
                return;
            }
            const response = await fetch(GITHUB_API + project.repo);
            if (!response.ok) {
                return;
            }
            const data = await response.json();
            const info = { pushed_at: data.pushed_at, stars: data.stargazers_count };
            state.github[project.id] = info;
            sessionStorage.setItem(cacheKey, JSON.stringify(info));
        } catch (error) {
            return;
        }
    }));
    renderProjects(false);
}

function openLightbox(project) {
    ui.lightboxImage.src = project.image;
    ui.lightboxImage.alt = project.alt[state.language];
    ui.lightbox.showModal();
}

function showToast(message) {
    ui.toast.textContent = message;
    ui.toast.classList.add("is-visible");
    window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(() => ui.toast.classList.remove("is-visible"), 2600);
}

async function copyEmail() {
    try {
        await navigator.clipboard.writeText(EMAIL);
        showToast(t("contact.copied"));
    } catch (error) {
        showToast(t("contact.copyError"));
    }
}

function getFieldError(input) {
    const value = input.value.trim();
    if (!value) {
        return "form.errorRequired";
    }
    if (input.type === "email" && !EMAIL_PATTERN.test(value)) {
        return "form.errorEmail";
    }
    if (input.id === "contact-message" && value.length < 10) {
        return "form.errorShort";
    }
    return "";
}

function validateField(input) {
    const error = document.getElementById(input.id + "-error");
    const key = getFieldError(input);
    if (key) {
        input.setAttribute("aria-invalid", "true");
        error.dataset.key = key;
        error.textContent = t(key);
    } else {
        input.removeAttribute("aria-invalid");
        delete error.dataset.key;
        error.textContent = "";
    }
    return key === "";
}

function handleFormSubmit(event) {
    event.preventDefault();
    ui.formStatus.textContent = "";

    const fields = [...ui.form.querySelectorAll(".form__control")];
    const results = fields.map((field) => validateField(field));
    const firstInvalid = fields[results.indexOf(false)];
    if (firstInvalid) {
        firstInvalid.focus();
        return;
    }

    const name = ui.form.elements.name.value.trim();
    const email = ui.form.elements.email.value.trim();
    const message = ui.form.elements.message.value.trim();
    const subject = t("form.subject", { name });
    const body = message + "\n\n" + t("form.bodyFrom", { name, email });

    window.location.href = "mailto:" + EMAIL
        + "?subject=" + encodeURIComponent(subject)
        + "&body=" + encodeURIComponent(body);

    ui.form.reset();
    ui.formStatus.textContent = t("form.success");
}

function bindEvents() {
    ui.languageToggle.addEventListener("click", () => {
        setLanguage(state.language === "en" ? "es" : "en");
    });

    ui.themeToggle.addEventListener("click", () => {
        applyTheme(state.theme === "dark" ? "light" : "dark");
    });

    ui.menuToggle.addEventListener("click", () => {
        setMenu(ui.menuToggle.getAttribute("aria-expanded") !== "true");
    });

    document.querySelectorAll(".navbar__links a").forEach((link) => {
        link.addEventListener("click", () => setMenu(false));
    });

    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            setMenu(false);
        }
    });

    document.addEventListener("click", (event) => {
        if (!ui.header.contains(event.target)) {
            setMenu(false);
        }
    });

    desktopQuery.addEventListener("change", (event) => {
        if (event.matches) {
            setMenu(false);
        }
    });

    ui.backToTop.addEventListener("click", () => window.scrollTo({ top: 0 }));

    ui.copyEmail.addEventListener("click", copyEmail);

    ui.lightboxClose.addEventListener("click", () => ui.lightbox.close());
    ui.lightbox.addEventListener("click", (event) => {
        if (event.target === ui.lightbox) {
            ui.lightbox.close();
        }
    });

    ui.form.addEventListener("submit", handleFormSubmit);
    ui.form.querySelectorAll(".form__control").forEach((input) => {
        input.addEventListener("input", () => {
            if (input.getAttribute("aria-invalid") === "true") {
                validateField(input);
            }
        });
    });
}

function init() {
    ui.header = document.getElementById("site-header");
    ui.progress = document.querySelector(".scroll-progress");
    ui.languageToggle = document.getElementById("language-toggle");
    ui.themeToggle = document.getElementById("theme-toggle");
    ui.menuToggle = document.getElementById("menu-toggle");
    ui.filters = document.getElementById("project-filters");
    ui.projectsList = document.getElementById("projects-list");
    ui.copyEmail = document.getElementById("copy-email");
    ui.form = document.getElementById("contact-form");
    ui.formStatus = document.getElementById("form-status");
    ui.backToTop = document.getElementById("back-to-top");
    ui.lightbox = document.getElementById("lightbox");
    ui.lightboxImage = document.getElementById("lightbox-image");
    ui.lightboxClose = document.getElementById("lightbox-close");
    ui.toast = document.getElementById("toast");

    state.language = detectLanguage();
    state.theme = document.documentElement.dataset.theme === "dark" ? "dark" : "light";
    document.querySelector('meta[name="theme-color"]').setAttribute("content", THEME_COLORS[state.theme]);
    document.getElementById("year").textContent = new Date().getFullYear();

    initReveal();
    bindEvents();
    applyTranslations();
    renderProjects(true);
    typeTitle();
    initActiveLink();
    initScrollEffects();
    loadGithubData();
}

init();
