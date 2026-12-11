(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* =========================================================
     IDIOMA (inglês é o padrão e vem do próprio HTML)
     ========================================================= */
  const PT = {
    'nav.about': 'Sobre',
    'nav.experience': 'Experiência',
    'nav.stack': 'Stack',
    'nav.contact': 'Contato',
    'nav.cv': 'Currículo',

    'hero.kicker': 'Desenvolvedor back-end',
    'hero.lead': 'Construo sistemas back-end confiáveis com PHP, Laravel e SQL e, hoje, estou focado em IA aplicada: agentes, LLMs e automações que resolvem problemas de verdade.',
    'hero.cv': 'Ver currículo',
    'hero.contact': 'Entrar em contato',

    'meta.focus.k': 'Agora',
    'meta.focus.v': 'Estudando IA aplicada e agentes',
    'meta.base.k': 'Onde',
    'meta.base.v': 'Maracanaú, CE · Brasil',
    'meta.open.k': 'Disponibilidade',
    'meta.open.v': 'Aberto a remoto ou híbrido',
    'meta.links.k': 'Links',

    'about.label': 'Sobre',
    'about.title': 'Curioso por natureza, back-end por escolha.',
    'about.p1': 'Comecei na escola técnica e logo percebi que programar era a parte que mais me prendia: criar algo do zero que resolve um problema real e facilita a vida de alguém. Desde então, o back-end virou minha casa: regras de negócio, banco de dados, arquitetura e tudo o que faz um sistema funcionar bem por trás da tela.',
    'about.p2': 'Gosto de entender o problema antes de escrever a primeira linha, de código que outra pessoa consegue ler e de soluções simples que aguentam crescer. Uso Linux no dia a dia e estou sempre testando alguma ferramenta nova.',
    'about.p3': 'Agora estou focado em IA aplicada. Quero estar do lado de quem constrói com ela: agentes que usam ferramentas, LLMs conectados a dados e regras de negócio, e um back-end sólido garantindo que tudo seja seguro e confiável.',
    'about.c1.t': 'Entender antes de codar',
    'about.c1.d': 'O bom código começa numa boa pergunta sobre o problema e sobre quem vai usar.',
    'about.c2.t': 'Simples que escala',
    'about.c2.d': 'Soluções claras e bem organizadas no lugar de soluções espertas que ninguém mantém.',
    'about.c3.t': 'Sempre aprendendo',
    'about.c3.d': 'Hoje o assunto é IA aplicada e agentes. Amanhã, o próximo problema interessante.',

    'exp.label': 'Experiência e formação',
    'exp.title': 'Da escola técnica ao back-end e à IA.',
    'tl.now.date': 'Agora',
    'tl.now.t': 'IA aplicada e agentes',
    'tl.now.o': 'Estudo independente',
    'tl.now.d': 'Agentes de IA, uso de ferramentas, engenharia de prompt e spec-driven development. Claude e Cursor fazem parte do meu dia a dia, sempre com revisão técnica do código gerado.',
    'tl.mba.date': 'Out 2026 — Atual',
    'tl.mba.t': 'MBA em Engenharia de Software',
    'tl.mba.o': 'Universidade de São Paulo (USP/ESALQ)',
    'tl.mba.d': 'Bolsa integral (100%).',
    'tl.job.date': 'Out 2023 — Atual',
    'tl.job.t': 'Desenvolvedor PHP · Back-End',
    'tl.job.o': 'Secretaria Municipal de Educação de Maracanaú (SEDUC)',
    'tl.job.d': 'Sistema de gestão escolar que centraliza a base educacional do município: mais de 120 escolas, cerca de 41 mil alunos por ano e mais de 20 módulos.',
    'tl.job.l1': 'Um dos líderes da atualização completa do Laravel 5.1 para o 13 e do PHP 5.6 para o 8.3, com ganho de desempenho de 50% a 100% e refatoração dos mais de 20 módulos.',
    'tl.job.l2': 'Escrita e otimização de consultas SQL complexas e relatórios críticos em PostgreSQL, reduzindo o tempo de resposta e a carga no banco.',
    'tl.job.l3': 'Filas e jobs assíncronos (Laravel Queues) para relatórios e rotinas em lote, sem travar o uso do sistema.',
    'tl.job.l4': 'Novos módulos de ponta a ponta: regras de negócio, banco de dados, back-end e interface.',
    'tl.job.l5': 'Evolução da arquitetura com organização modular, arquitetura em camadas e Repository Pattern.',
    'tl.ads.t': 'Tecnólogo em Análise e Desenvolvimento de Sistemas',
    'tl.ads.o': 'UNOPAR · Concluído',
    'tl.tec.t': 'Técnico em Informática',
    'tl.tec.o': 'Escola Profª Luiza de Teodoro Vieira · Pacatuba, CE',
    'tl.tec.d': 'Onde tudo começou.',

    'stack.title': 'Ferramentas com que trabalho.',
    'stack.data': 'Dados',
    'stack.data.v': 'Otimização de queries · Modelagem',
    'stack.ai': 'IA aplicada',
    'stack.ai.v': 'Agentes · Tool use · Engenharia de prompt · Spec-driven development',
    'stack.quality': 'Práticas',

    'contact.label': 'Contato',
    'contact.title': 'Vamos construir algo<br>que funcione de verdade.',
    'contact.sub': 'Aberto a oportunidades remotas ou híbridas em back-end e IA aplicada.',
    'contact.cv': 'Currículo',
    'footer.top': 'Voltar ao topo ↑',

    'cv.title': 'Currículo',
    'cv.print': 'Imprimir',
    'cv.tab': 'Nova aba',
    'cv.download': 'Baixar PDF',
    'cv.close': 'Fechar',
  };

  // textos que só existem em atributos (o resto do inglês é lido do HTML)
  const EN_EXTRA = { 'cv.close': 'Close' };

  const META = {
    en: {
      title: 'John Alyson — Back-End Developer',
      description: 'John Alyson, back-end developer (PHP, Laravel, SQL) based in Brazil, focused on applied AI and agents.',
      menuOpen: 'Open menu', menuClose: 'Close menu',
      toLight: 'Switch to light theme', toDark: 'Switch to dark theme',
    },
    pt: {
      title: 'John Alyson — Desenvolvedor Back-End',
      description: 'John Alyson, desenvolvedor back-end (PHP, Laravel, SQL) no Brasil, com foco em IA aplicada e agentes.',
      menuOpen: 'Abrir menu', menuClose: 'Fechar menu',
      toLight: 'Mudar para o tema claro', toDark: 'Mudar para o tema escuro',
    },
  };

  const textEls = [...document.querySelectorAll('[data-i18n]')];
  const attrEls = [...document.querySelectorAll('[data-i18n-attr]')];
  const EN = { ...EN_EXTRA };
  textEls.forEach((el) => { EN[el.dataset.i18n] = el.innerHTML.trim().replace(/\s+/g, ' '); });

  let lang = 'en';
  const t = (key) => (lang === 'pt' ? PT[key] : EN[key]) ?? EN[key];

  const applyLang = (next) => {
    lang = next === 'pt' ? 'pt' : 'en';
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    textEls.forEach((el) => { el.innerHTML = t(el.dataset.i18n); });
    attrEls.forEach((el) => {
      el.dataset.i18nAttr.split(';').forEach((pair) => {
        const [attr, key] = pair.split(':');
        el.setAttribute(attr, t(key));
      });
    });
    document.title = META[lang].title;
    document.querySelector('meta[name="description"]').setAttribute('content', META[lang].description);
    document.querySelectorAll('.lang__btn').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.lang === lang)));
    document.querySelector('.lang').dataset.active = lang;
    updateMenuLabel();
    updateThemeLabel();
    updateCvLinks();
    try { localStorage.setItem('lang', lang); } catch {}
  };

  /* =========================================================
     TEMA (escuro / claro)
     ========================================================= */
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeToggle');
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  const currentTheme = () => (root.dataset.theme === 'light' ? 'light' : 'dark');

  function updateThemeLabel() {
    const label = currentTheme() === 'light' ? META[lang].toDark : META[lang].toLight;
    themeBtn.setAttribute('aria-label', label);
    themeBtn.setAttribute('title', label);
  }

  const applyTheme = (theme) => {
    if (theme === 'light') root.dataset.theme = 'light';
    else delete root.dataset.theme;
    themeMeta.setAttribute('content', theme === 'light' ? '#f3f1ec' : '#0a0b0d');
    updateThemeLabel();
    updateCvLinks();
    try { localStorage.setItem('theme', theme); } catch {}
  };

  // círculo que nasce no canto superior direito e cobre a tela até o canto inferior esquerdo
  const switchTheme = () => {
    const next = currentTheme() === 'light' ? 'dark' : 'light';
    if (!document.startViewTransition || reduceMotion) { applyTheme(next); return; }

    root.classList.add('theme-switching');
    const transition = document.startViewTransition(() => applyTheme(next));
    transition.ready.then(() => {
      const radius = Math.hypot(window.innerWidth, window.innerHeight);
      root.animate(
        { clipPath: ['circle(0px at 100% 0%)', `circle(${radius}px at 100% 0%)`] },
        { duration: 800, easing: 'cubic-bezier(.7, 0, .25, 1)', pseudoElement: '::view-transition-new(root)' }
      );
    }).catch(() => {});
    transition.finished.finally(() => root.classList.remove('theme-switching'));
  };
  themeBtn.addEventListener('click', switchTheme);

  /* =========================================================
     NAV
     ========================================================= */
  document.getElementById('year').textContent = new Date().getFullYear();

  const nav = document.getElementById('nav');
  const toggle = document.getElementById('navToggle');
  const links = document.getElementById('navLinks');

  const onScrollNav = () => nav.classList.toggle('is-scrolled', window.scrollY > 10);
  onScrollNav();
  window.addEventListener('scroll', onScrollNav, { passive: true });

  function updateMenuLabel() {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-label', open ? META[lang].menuClose : META[lang].menuOpen);
  }
  const setMenu = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    links.classList.toggle('is-open', open);
    nav.classList.toggle('menu-open', open);
    updateMenuLabel();
  };
  toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
  links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => setMenu(false)));
  document.addEventListener('keydown', (e) => e.key === 'Escape' && setMenu(false));

  document.querySelectorAll('.lang__btn').forEach((b) => b.addEventListener('click', () => applyLang(b.dataset.lang)));

  // link ativo conforme a seção visível
  const navAnchors = [...links.querySelectorAll('a[href^="#"]')];
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navAnchors.forEach((a) => a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  navAnchors.forEach((a) => { const s = document.querySelector(a.getAttribute('href')); if (s) spy.observe(s); });

  /* =========================================================
     REVEAL
     ========================================================= */
  const revealEls = document.querySelectorAll('.reveal');
  if (reduceMotion || !('IntersectionObserver' in window)) {
    revealEls.forEach((el) => el.classList.add('is-in'));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in');
        io.unobserve(entry.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach((el) => {
      const siblings = [...el.parentElement.children].filter((c) => c.classList.contains('reveal'));
      const i = siblings.indexOf(el);
      if (i > 0) el.style.transitionDelay = `${Math.min(i * 60, 240)}ms`;
      io.observe(el);
    });
  }

  /* =========================================================
     MODAL DO CURRÍCULO
     ========================================================= */
  const modal = document.getElementById('cvModal');
  const frame = document.getElementById('cvFrame');
  const newTab = document.getElementById('cvNewTab');
  const cvUrl = (embed) => `cv/index.html?${embed ? 'embed=1&' : ''}lang=${lang}&theme=${currentTheme()}`;

  function updateCvLinks() {
    document.querySelectorAll('[data-cv-open]').forEach((a) => a.setAttribute('href', cvUrl(false)));
    if (newTab) newTab.setAttribute('href', cvUrl(false));
    if (frame && frame.src) frame.src = cvUrl(true);
  }

  if (modal && typeof modal.showModal === 'function') {
    const open = (e) => {
      e.preventDefault();
      setMenu(false);
      if (!frame.src) frame.src = cvUrl(true);
      modal.showModal();
      document.body.classList.add('no-scroll');
    };
    document.querySelectorAll('[data-cv-open]').forEach((a) => a.addEventListener('click', open));
    document.getElementById('cvClose').addEventListener('click', () => modal.close());
    modal.addEventListener('close', () => document.body.classList.remove('no-scroll'));
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.close(); });
    document.getElementById('cvPrint').addEventListener('click', () => {
      try { frame.contentWindow.focus(); frame.contentWindow.print(); }
      catch { window.open(cvUrl(false), '_blank', 'noopener'); }
    });
  }

  /* ---------- idioma inicial: escolha salva, senão inglês ---------- */
  let saved = null;
  try { saved = localStorage.getItem('lang'); } catch {}
  applyLang(saved || 'en');
  themeMeta.setAttribute('content', currentTheme() === 'light' ? '#f3f1ec' : '#0a0b0d');
})();
