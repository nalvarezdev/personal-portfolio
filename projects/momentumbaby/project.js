(() => {
  'use strict';
  const translations = {
    en: {
      skip:'Skip to content', back:'Back to portfolio', kicker:'PROJECT 001 / WEB EXPERIMENT', lede:'Two people. One name. A lot of opinions. A playful little tool to get the conversation moving.', live:'Try the live project', source:'Explore source code', metaType:'NAME GENERATOR', stickerTop:'THE NAME GAME', stickerBottom:'A LITTLE LESS DEBATE',
      premiseStamp:'THE PREMISE', premiseEyebrow:'A HUMAN-SIZED PROBLEM', premiseTitle:'Choosing a name should feel like a beginning, not a negotiation.', premiseText:'MomentumBaby approaches the decision with a simple idea: let people set their preferences and bring a random suggestion into the conversation.',
      flowStamp:'HOW IT WORKS', flowEyebrow:'THREE SIMPLE MOVES', stepOneTitle:'Set the parameters', stepOneText:'Choose the preferences that will guide the suggestion.', stepTwoTitle:'Generate a name', stepTwoText:'The app produces a random name based on the selected options.', stepThreeTitle:'Start a conversation', stepThreeText:'Use the result as a new possibility to discuss together.', quoteKicker:'THE IDEA IN ONE LINE', quote:'A random name can be the start of a very good conversation.',
      buildStamp:'BUILD NOTES', buildEyebrow:'THE PROJECT, WITHOUT THE FLUFF', buildTitle:'A focused web experiment.', buildText:'The scope is deliberately clear: a browser-based experience that accepts user-selected parameters and returns a random baby-name suggestion.', factType:'PROJECT TYPE', factTypeValue:'Interactive web application', factPurpose:'PURPOSE', factPurposeValue:'Random baby-name generation', factStack:'TECHNOLOGIES', factOutput:'EXAMPLE OUTPUT', tryKicker:'ENOUGH TALKING', tryTitle:'See the idea<br>in action.', backFooter:"Back to Nicolás' portfolio"
    },
    es: {
      skip:'Saltar al contenido', back:'Volver al portfolio', kicker:'PROYECTO 001 / EXPERIMENTO WEB', lede:'Dos personas. Un nombre. Muchas opiniones. Una pequeña herramienta para poner la conversación en marcha.', live:'Probar el proyecto', source:'Ver código fuente', metaType:'GENERADOR DE NOMBRES', stickerTop:'EL JUEGO DEL NOMBRE', stickerBottom:'UN POCO MENOS DEBATE',
      premiseStamp:'LA PREMISA', premiseEyebrow:'UN PROBLEMA MUY HUMANO', premiseTitle:'Elegir un nombre debería sentirse como un comienzo, no como una negociación.', premiseText:'MomentumBaby aborda la decisión con una idea sencilla: permitir que cada persona elija sus preferencias y poner una sugerencia aleatoria sobre la mesa.',
      flowStamp:'CÓMO FUNCIONA', flowEyebrow:'TRES PASOS SENCILLOS', stepOneTitle:'Define los parámetros', stepOneText:'Elige las preferencias que guiarán la sugerencia.', stepTwoTitle:'Genera un nombre', stepTwoText:'La aplicación propone un nombre aleatorio según las opciones seleccionadas.', stepThreeTitle:'Abre la conversación', stepThreeText:'Utiliza el resultado como una nueva posibilidad que comentar juntos.', quoteKicker:'LA IDEA EN UNA FRASE', quote:'Un nombre aleatorio puede ser el principio de una conversación estupenda.',
      buildStamp:'NOTAS DE CONSTRUCCIÓN', buildEyebrow:'EL PROYECTO, SIN RELLENO', buildTitle:'Un experimento web con un propósito claro.', buildText:'El alcance es deliberadamente sencillo: una experiencia en el navegador que recibe parámetros elegidos por el usuario y devuelve una sugerencia aleatoria de nombre para bebé.', factType:'TIPO DE PROYECTO', factTypeValue:'Aplicación web interactiva', factPurpose:'PROPÓSITO', factPurposeValue:'Generación aleatoria de nombres', factStack:'TECNOLOGÍAS', factOutput:'EJEMPLO DE RESULTADO', tryKicker:'MENOS PALABRAS', tryTitle:'Mira la idea<br>en acción.', backFooter:'Volver al portfolio de Nicolás'
    }
  };
  const $ = (selector) => document.querySelector(selector);
  let language = 'en';
  try { const saved = localStorage.getItem('portfolio-language'); if (saved === 'en' || saved === 'es') language = saved; } catch (_) {}
  function applyLanguage(next) {
    language = next;
    document.documentElement.lang = next;
    try { localStorage.setItem('portfolio-language', next); } catch (_) {}
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const value = translations[next][el.dataset.i18n];
      if (value !== undefined) el.innerHTML = value;
    });
    $('#language-toggle').textContent = next === 'en' ? 'ES' : 'EN';
    $('#language-toggle').setAttribute('aria-label', next === 'en' ? 'Switch to Spanish' : 'Cambiar a inglés');
  }
  $('#language-toggle').addEventListener('click', () => applyLanguage(language === 'en' ? 'es' : 'en'));
  const fill = $('#reading-progress-fill');
  let raf = 0;
  function updateProgress() {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    fill.style.transform = `scaleX(${max > 0 ? Math.min(window.scrollY / max, 1) : 0})`;
    raf = 0;
  }
  window.addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(updateProgress); }, { passive: true });
  window.addEventListener('resize', updateProgress);
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const observer = new IntersectionObserver((entries, current) => {
      entries.forEach((entry) => { if (entry.isIntersecting) { entry.target.classList.add('is-visible'); current.unobserve(entry.target); } });
    }, { threshold: .12, rootMargin: '0px 0px -5% 0px' });
    document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
  } else document.querySelectorAll('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
  applyLanguage(language);
  updateProgress();
})();
