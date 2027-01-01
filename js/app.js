/* ==========================================================================
   1:1 Dennis Snellenberg Multi-Page SPA Engine — 栗润腾 (Runteng Li)
   - Curved Black Curtain Page Transitions (#141517 top/bottom convex arcs)
   - Hash SPA Router: #/ (Home), #/work/:id (Full-Page Case Study), #/about
   - Frame-rate independent Inertia Smooth Scroll + Dynamic Multi-Page Parallax
   - Real Harmonic Spring Magnetics (Elastic.easeOut) + 3-Layer Hover Tracking
   - Case Study MacBook/Tablet Device Mockups + "Next Case" Peek Footer
   ========================================================================== */

(function () {
  'use strict';

  const ALL_DATA = window.PORTFOLIO_DATA;
  if (!ALL_DATA) return;

  let lang = (() => {
    const requested = new URLSearchParams(location.search).get('lang');
    if (requested === 'zh' || requested === 'en') return requested;
    try {
      const saved = localStorage.getItem('lrt-lang-v2');
      if (saved === 'zh' || saved === 'en') return saved;
    } catch {}
    const navLang = (navigator.language || (navigator.languages && navigator.languages[0]) || '').toLowerCase();
    return navLang.startsWith('zh') ? 'zh' : 'en';
  })();
  let currentRoute = parseHash();
  let isTransitioning = false;
  let queuedNavigation = null;
  let pendingAnchorScroll = null;
  let pendingTourId = null;

  const t = () => ALL_DATA[lang];
  const pageRoot = document.getElementById('pageRoot');
  const prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouchDevice = () => ('ontouchstart' in window && navigator.maxTouchPoints > 0 && window.innerWidth <= 1024);
  const isMobileDevice = () => window.innerWidth <= 1024 || isTouchDevice();
  const VIDEO_INLINE_ATTRS = 'playsinline webkit-playsinline="true" x5-playsinline="true" x5-video-player-type="h5-page" x5-video-player-fullscreen="false" disablepictureinpicture disableremoteplayback controlslist="nodownload noremoteplayback"';

  function parseHash() {
    const raw = (window.location.hash || '#/').replace(/^#/, '').replace(/[?#].*$/, '').replace(/\/+$/, '') || '/';
    if (raw === '/') return { view: 'home' };
    if (raw === '/work') return { view: 'works' };
    if (raw === '/about') return { view: 'about' };
    if (raw === '/contact') return { view: 'contact' };
    const m = raw.match(/^\/work\/([a-z0-9-]+)$/i);
    if (m) return { view: 'work', id: m[1] };
    return { view: 'home' };
  }

  function routeLabel(route) {
    const D = t();
    if (route.view === 'home') return lang === 'zh' ? '栗润腾' : 'Home';
    if (route.view === 'works') return lang === 'zh' ? '作品' : 'Work';
    if (route.view === 'about') return lang === 'zh' ? '关于与履历' : 'About';
    if (route.view === 'contact') return lang === 'zh' ? '联系我' : 'Contact';
    if (route.view === 'work') {
      const w = D.works.find((x) => x.id === route.id);
      return w ? w.title : 'Work';
    }
    return 'Home';
  }

  /* ==================== 1. Inertia Smooth Scroll Engine ==================== */
  let targetScroll = 0;
  let smoothScroll = 0;
  let smoothVelocity = 0;
  let isWheelActive = false;
  let isProgrammaticScroll = false;

  function maxScrollY() {
    return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
  }

  function isNavOpen() {
    const nav = document.getElementById('fixedNav');
    return Boolean(nav && nav.classList.contains('is-open'));
  }

  function hardResetScroll(y = 0) {
    targetScroll = y;
    smoothScroll = y;
    smoothVelocity = 0;
    isWheelActive = false;
    isProgrammaticScroll = true;
    window.scrollTo(0, y);
  }

  window.addEventListener('wheel', (e) => {
    if (prefersReducedMotion || isTouchDevice() || isNavOpen() || isTransitioning || mediaLightbox?.classList.contains('is-open')) return;
    if (e.ctrlKey || e.metaKey) return;
    e.preventDefault();
    let delta = e.deltaY;
    if (e.deltaMode === 1) delta *= 32;
    if (e.deltaMode === 2) delta *= window.innerHeight;
    if (!isWheelActive) {
      targetScroll = window.scrollY || 0;
      smoothScroll = targetScroll;
    }
    targetScroll = Math.max(0, Math.min(maxScrollY(), targetScroll + delta * 1.02));
    isWheelActive = true;
  }, { passive: false });

  window.addEventListener('scroll', () => {
    if (isProgrammaticScroll) {
      isProgrammaticScroll = false;
      return;
    }
    const nativeY = window.scrollY || 0;
    if (Math.abs(nativeY - smoothScroll) > 2) {
      targetScroll = nativeY;
      smoothScroll = nativeY;
      isWheelActive = false;
    }
  }, { passive: true });

  function scrollSmoothToElement(selector, offset = 0) {
    const el = document.querySelector(selector);
    if (!el) return;
    const destY = Math.max(0, Math.min(maxScrollY(), el.getBoundingClientRect().top + (window.scrollY || 0) - offset));
    if (prefersReducedMotion || isTouchDevice()) {
      window.scrollTo({ top: destY, behavior: prefersReducedMotion ? 'instant' : 'smooth' });
    } else {
      targetScroll = destY;
      isWheelActive = true;
    }
  }

  /* ==================== 2. 1:1 Curved Black Curtain Page Transition ==================== */
  const transitionScreen = document.getElementById('transitionScreen');
  const transitionTopArc = document.getElementById('transitionTopArc');
  const transitionBottomArc = document.getElementById('transitionBottomArc');
  const transitionWords = document.getElementById('transitionWords');
  const transitionTitle = document.getElementById('transitionTitle');

  function runCurvedTransition(nextRoute, options = {}) {
    if (isTransitioning) {
      queuedNavigation = { route: nextRoute, options };
      return;
    }
    const sameRoute =
      nextRoute.view === currentRoute.view &&
      (nextRoute.id || '') === (currentRoute.id || '');

    setMenuOpen(false);
    setFloatMode('none');

    if (sameRoute) {
      if (options.scrollTo) scrollSmoothToElement(options.scrollTo);
      else if (options.tourId) activateCaseTour(options.tourId, true);
      else {
        if (prefersReducedMotion || isTouchDevice()) hardResetScroll();
        else {
          targetScroll = 0;
          isWheelActive = true;
        }
      }
      return;
    }

    const newHash = nextRoute.view === 'home'
      ? '#/'
      : nextRoute.view === 'works'
        ? '#/work'
        : nextRoute.view === 'about'
          ? '#/about'
          : nextRoute.view === 'contact'
            ? '#/contact'
            : `#/work/${nextRoute.id}`;

    if (!transitionScreen) {
      currentRoute = nextRoute;
      if (window.location.hash !== newHash) history.pushState(null, '', newHash);
      renderRoute();
      hardResetScroll();
      if (options.scrollTo) scrollSmoothToElement(options.scrollTo);
      else if (options.tourId) activateCaseTour(options.tourId, true);
      return;
    }

    pendingAnchorScroll = options.scrollTo || null;
    pendingTourId = options.tourId || null;
    isTransitioning = true;
    document.documentElement.style.cursor = 'wait';
    if (transitionTitle) transitionTitle.textContent = routeLabel(nextRoute);

    const arcHeight = window.innerWidth > 540 ? '16vh' : '8vh';

    // Stage 0: Reset curtain below viewport with lush convex top & bottom arcs
    transitionScreen.style.transition = 'none';
    transitionScreen.style.transform = 'translate3d(0, 118%, 0)';
    transitionTopArc.style.transition = 'none';
    transitionTopArc.style.height = arcHeight;
    transitionBottomArc.style.transition = 'none';
    transitionBottomArc.style.height = arcHeight;
    transitionWords.style.transition = 'none';
    transitionWords.style.opacity = '0';
    transitionWords.style.transform = 'translate(-50%, -18%)';

    // Double-rAF guarantees Chromium GPU compositor commits Stage 0 before starting Stage 1 transition
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        // Stage 1 (0 -> 580ms): Rise from bottom with curved leading lip flattening into full dark veil
        transitionScreen.style.transition = 'transform 0.58s cubic-bezier(0.76, 0, 0.24, 1)';
        transitionScreen.style.transform = 'translate3d(0, 0%, 0)';
        transitionTopArc.style.transition = 'height 0.56s cubic-bezier(0.76, 0, 0.24, 1)';
        transitionTopArc.style.height = '0vh';

        // Route title glides cleanly into center
        setTimeout(() => {
          transitionWords.style.transition = 'opacity 0.36s ease, transform 0.56s cubic-bezier(0.16, 1, 0.3, 1)';
          transitionWords.style.opacity = '1';
          transitionWords.style.transform = 'translate(-50%, -50%)';
        }, 150);

        // Stage 2 (600ms): Swap full page invisibly behind black curtain
        setTimeout(() => {
          currentRoute = nextRoute;
          if (window.location.hash !== newHash) history.pushState(null, '', newHash);
          renderRoute();
          hardResetScroll(0);
        }, 600);

        // Stage 3 (940ms -> 1820ms): Pull curtain cleanly up out the top with prominent trailing curved lip
        // while simultaneously lifting the new page (.once-in) from 34vh -> 0 in one unified motion
        setTimeout(() => {
          transitionWords.style.transition = 'opacity 0.36s ease, transform 0.55s cubic-bezier(0.76, 0, 0.24, 1)';
          transitionWords.style.opacity = '0';
          transitionWords.style.transform = 'translate(-50%, -82%)';

          transitionScreen.style.transition = 'transform 0.88s cubic-bezier(0.76, 0, 0.24, 1)';
          transitionScreen.style.transform = 'translate3d(0, -118%, 0)';
          transitionBottomArc.style.transition = 'height 0.92s cubic-bezier(0.76, 0, 0.24, 1)';
          transitionBottomArc.style.height = '0vh';

          triggerOnceIn();
        }, 940);

        // Stage 4 (1880ms): Cleanup & optional scroll to section/tour
        setTimeout(() => {
          transitionScreen.style.transition = 'none';
          transitionScreen.style.transform = 'translate3d(0, 120%, 0)';
          document.documentElement.style.cursor = '';
          isTransitioning = false;

          if (queuedNavigation) {
            const q = queuedNavigation;
            queuedNavigation = null;
            const differs = q.route.view !== currentRoute.view || (q.route.id || '') !== (currentRoute.id || '');
            if (differs || q.options?.scrollTo || q.options?.tourId) {
              runCurvedTransition(q.route, q.options);
              return;
            }
          }

          if (pendingAnchorScroll) {
            const sel = pendingAnchorScroll;
            pendingAnchorScroll = null;
            setTimeout(() => scrollSmoothToElement(sel), 60);
          } else if (pendingTourId) {
            const tid = pendingTourId;
            pendingTourId = null;
            setTimeout(() => activateCaseTour(tid, true), 60);
          }
        }, 1880);
      });
    });
  }

  function runOpeningPreloader() {
    let alreadyPlayed = false;
    try { alreadyPlayed = sessionStorage.getItem('lrt_intro_played') === '1'; } catch {}

    if (!transitionScreen || alreadyPlayed) {
      renderRoute();
      hardResetScroll(0);
      requestAnimationFrame(() => triggerOnceIn());
      return;
    }

    try { sessionStorage.setItem('lrt_intro_played', '1'); } catch {}

    isTransitioning = true;
    const arcHeight = window.innerWidth > 540 ? '18vh' : '9vh';
    const isHome = currentRoute.view === 'home';
    const greetings = isHome
      ? (lang === 'zh'
          ? ['Hello', 'Bonjour', 'こんにちは', 'Hola', '你好', '栗润腾']
          : ['Hello', 'Bonjour', 'こんにちは', 'Hola', '你好', 'Runteng Li'])
      : [routeLabel(currentRoute)];

    // Cover screen immediately before mounting route behind it
    transitionScreen.style.transition = 'none';
    transitionScreen.style.transform = 'translate3d(0, 0%, 0)';
    transitionTopArc.style.transition = 'none';
    transitionTopArc.style.height = '0vh';
    transitionBottomArc.style.transition = 'none';
    transitionBottomArc.style.height = arcHeight;
    transitionWords.style.transition = 'none';
    transitionWords.style.opacity = '0';
    transitionWords.style.transform = 'translate(-50%, -30%)';
    if (transitionTitle) transitionTitle.textContent = greetings[0];

    renderRoute();
    hardResetScroll(0);

    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        transitionWords.style.transition = 'opacity 0.28s ease, transform 0.45s cubic-bezier(0.16, 1, 0.3, 1)';
        transitionWords.style.opacity = '1';
        transitionWords.style.transform = 'translate(-50%, -50%)';

        // Dennis Snellenberg rhythmic accelerating multilingual greeting sequence
        let exitAt = 480;
        if (isHome) {
          const delays = [240, 410, 580, 750, 960];
          delays.forEach((ms, i) => {
            setTimeout(() => {
              if (transitionTitle && greetings[i + 1]) {
                transitionTitle.textContent = greetings[i + 1];
              }
            }, ms);
          });
          exitAt = 1320;
        }

        setTimeout(() => {
          transitionWords.style.transition = 'opacity 0.34s ease, transform 0.52s cubic-bezier(0.76, 0, 0.24, 1)';
          transitionWords.style.opacity = '0';
          transitionWords.style.transform = 'translate(-50%, -82%)';

          transitionScreen.style.transition = 'transform 0.9s cubic-bezier(0.76, 0, 0.24, 1)';
          transitionScreen.style.transform = 'translate3d(0, -118%, 0)';
          transitionBottomArc.style.transition = 'height 0.94s cubic-bezier(0.76, 0, 0.24, 1)';
          transitionBottomArc.style.height = '0vh';

          triggerOnceIn();
        }, exitAt);

        setTimeout(() => {
          transitionScreen.style.transition = 'none';
          transitionScreen.style.transform = 'translate3d(0, 120%, 0)';
          isTransitioning = false;
          if (queuedNavigation) {
            const q = queuedNavigation;
            queuedNavigation = null;
            const differs = q.route.view !== currentRoute.view || (q.route.id || '') !== (currentRoute.id || '');
            if (differs || q.options?.scrollTo || q.options?.tourId) {
              runCurvedTransition(q.route, q.options);
            }
          }
        }, exitAt + 960);
      });
    });
  }

  function triggerOnceIn() {
    const items = Array.from(document.querySelectorAll('.once-in'));
    items.forEach((el, i) => {
      setTimeout(() => el.classList.add('is-entered'), 40 + i * 75);
    });
  }

  function syncFromBrowserUrl() {
    const target = parseHash();
    const differs = target.view !== currentRoute.view || (target.id || '') !== (currentRoute.id || '');
    if (differs || isTransitioning) {
      runCurvedTransition(target);
    }
  }
  window.addEventListener('popstate', syncFromBrowserUrl);
  window.addEventListener('hashchange', syncFromBrowserUrl);

  /* ==================== 3. Real Harmonic Spring Magnetic Physics ==================== */
  let magneticInstances = [];

  function bindMagnetic(el) {
    if (el.dataset.magneticBound) return;
    el.dataset.magneticBound = '1';
    const strength = parseFloat(el.dataset.strength || '24');
    const strengthText = parseFloat(el.dataset.strengthText || String(strength * 0.5));
    const textEl = el.querySelector('.btn-text');
    let leaveTimer = null;

    const state = {
      el, textEl, hovering: false, active: false,
      x: 0, y: 0, vx: 0, vy: 0, tx: 0, ty: 0,
      x2: 0, y2: 0, vx2: 0, vy2: 0, tx2: 0, ty2: 0
    };
    magneticInstances.push(state);

    el.addEventListener('pointerenter', () => {
      clearTimeout(leaveTimer);
      state.hovering = true;
      state.active = true;
      el.classList.remove('is-leaving');
      el.classList.add('is-hovered');
    });

    el.addEventListener('pointermove', (e) => {
      if (window.innerWidth <= 1024) return;
      const rect = el.getBoundingClientRect();
      const cx = rect.left - state.x + rect.width / 2;
      const cy = rect.top - state.y + rect.height / 2;
      const relX = Math.max(-0.65, Math.min(0.65, (e.clientX - cx) / rect.width));
      const relY = Math.max(-0.65, Math.min(0.65, (e.clientY - cy) / rect.height));
      state.tx = relX * strength;
      state.ty = relY * strength;
      state.tx2 = relX * strengthText;
      state.ty2 = relY * strengthText;
      state.active = true;
    });

    el.addEventListener('pointerleave', () => {
      state.hovering = false;
      state.tx = state.ty = state.tx2 = state.ty2 = 0;
      state.active = true;
      el.classList.remove('is-hovered');
      el.classList.add('is-leaving');
      leaveTimer = setTimeout(() => el.classList.remove('is-leaving'), 580);
    });
  }

  function refreshMagnetics() {
    // Prune detached DOM elements from previous routes
    magneticInstances = magneticInstances.filter((s) => document.body.contains(s.el));
    document.querySelectorAll('.magnetic').forEach(bindMagnetic);
  }

  function stepMagnetics(dt) {
    const stepDt = Math.min(dt, 0.032);
    for (let i = 0; i < magneticInstances.length; i++) {
      const s = magneticInstances[i];
      if (!s.active) continue;
      if (s.hovering) {
        const follow = Math.min(0.32, 1 - Math.pow(0.001, stepDt));
        s.x += (s.tx - s.x) * follow;
        s.y += (s.ty - s.y) * follow;
        s.x2 += (s.tx2 - s.x2) * follow;
        s.y2 += (s.ty2 - s.y2) * follow;
        s.vx = s.vy = s.vx2 = s.vy2 = 0;
      } else {
        const k = 175, d = 11.5;
        s.vx += ((s.tx - s.x) * k - s.vx * d) * stepDt;
        s.vy += ((s.ty - s.y) * k - s.vy * d) * stepDt;
        s.x += s.vx * stepDt;
        s.y += s.vy * stepDt;

        s.vx2 += ((s.tx2 - s.x2) * k - s.vx2 * d) * stepDt;
        s.vy2 += ((s.ty2 - s.y2) * k - s.vy2 * d) * stepDt;
        s.x2 += s.vx2 * stepDt;
        s.y2 += s.vy2 * stepDt;

        if (Math.abs(s.x) < 0.05 && Math.abs(s.y) < 0.05 && Math.abs(s.vx) < 0.05 && Math.abs(s.vy) < 0.05) {
          s.x = s.y = s.vx = s.vy = s.x2 = s.y2 = s.vx2 = s.vy2 = 0;
          s.active = false;
        }
      }
      s.el.style.transform = `translate3d(${s.x.toFixed(2)}px, ${s.y.toFixed(2)}px, 0)`;
      if (s.textEl) s.textEl.style.transform = `translate3d(${s.x2.toFixed(2)}px, ${s.y2.toFixed(2)}px, 0)`;
    }
  }

  /* ==================== 4. 3-Layer Staggered Cursor Follower (/12, /7, /6) ==================== */
  const floatImage = document.getElementById('floatImage');
  const floatImageBounce = document.getElementById('floatImageBounce');
  const floatImageSlider = document.getElementById('floatImageSlider');
  const floatBtn = document.getElementById('floatBtn');
  const floatLabel = document.getElementById('floatLabel');
  const floatBtnLabel = document.getElementById('floatBtnLabel');

  let mouseX = window.innerWidth / 2;
  let mouseY = window.innerHeight / 2;
  let imgX = mouseX, imgY = mouseY;
  let btnX = mouseX, btnY = mouseY;
  let lblX = mouseX, lblY = mouseY;
  let bounceTimer = null;
  let lastHoverIdx = -1;

  window.addEventListener('pointermove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  // mode: 'none' | 'work' (image + circle + View) | 'next' (circle + Next case)
  function setFloatMode(mode, index) {
    if (!floatImage || !floatBtn || !floatLabel) return;
    // Hard guard: never show stale floating previews during transitions, open menu, or mismatched routes
    if (
      mode !== 'none' &&
      (isTransitioning ||
        isNavOpen() ||
        (mode === 'work' && currentRoute.view !== 'home' && currentRoute.view !== 'works') ||
        (mode === 'next' && currentRoute.view !== 'work'))
    ) {
      mode = 'none';
    }
    if (mode === 'work') {
      if (floatBtnLabel) floatBtnLabel.textContent = t().viewBadge;
      floatImage.classList.add('is-active');
      floatBtn.classList.add('is-active');
      floatLabel.classList.add('is-active');
      if (typeof index === 'number' && floatImageSlider) {
        if (floatImageBounce && floatImageBounce.scrollTop !== 0) floatImageBounce.scrollTop = 0;
        floatImageSlider.style.transform = `translate3d(0, ${-index * 100}%, 0)`;
        if (lastHoverIdx !== -1 && lastHoverIdx !== index && floatImageBounce) {
          floatImageBounce.classList.add('is-bouncing');
          clearTimeout(bounceTimer);
          bounceTimer = setTimeout(() => floatImageBounce.classList.remove('is-bouncing'), 260);
        }
        lastHoverIdx = index;
      }
    } else if (mode === 'next') {
      if (floatBtnLabel) floatBtnLabel.textContent = t().nextCaseCursor;
      floatImage.classList.remove('is-active');
      floatBtn.classList.add('is-active');
      floatLabel.classList.add('is-active');
      lastHoverIdx = -1;
    } else {
      floatImage.classList.remove('is-active');
      floatBtn.classList.remove('is-active');
      floatLabel.classList.remove('is-active');
      lastHoverIdx = -1;
    }
  }

  window.addEventListener('blur', () => setFloatMode('none'));
  document.addEventListener('pointerleave', () => setFloatMode('none'));

  /* ==================== 5. Reusable HTML Partials ==================== */
  function renderNavBar(theme, activeNav) {
    const D = t();
    const isLight = theme === 'light';
    return `
      <nav class="nav-bar ${isLight ? 'theme-light' : ''}" aria-label="主导航">
        <a href="#/" class="credit-btn magnetic" data-strength="18" data-route="/">
          <span class="btn-text credit-inner">
            <span class="credit-copy">©</span>
            <span class="credit-roll">
              <span class="roll-default">${D.creditDefault}</span>
              <span class="roll-hover">${D.creditHover}</span>
            </span>
          </span>
        </a>

        <ul class="nav-links">
          <li><a href="#/" class="nav-item magnetic ${activeNav === 'home' ? 'is-active' : ''}" data-strength="16" data-route="/"><span class="btn-text">${D.navHome}</span></a></li>
          <li><a href="#/work" class="nav-item magnetic ${activeNav === 'work' ? 'is-active' : ''}" data-strength="16" data-route="/work"><span class="btn-text">${D.navWork}</span></a></li>
          <li><a href="#/about" class="nav-item magnetic ${activeNav === 'about' ? 'is-active' : ''}" data-strength="16" data-route="/about"><span class="btn-text">${D.navAbout}</span></a></li>
          <li><a href="#/contact" class="nav-item magnetic ${activeNav === 'contact' ? 'is-active' : ''}" data-strength="16" data-route="/contact"><span class="btn-text">${D.navContact}</span></a></li>
          <li><a href="assets/Li-Runteng-Resume.pdf" download="栗润腾-AI产品经理简历.pdf" class="nav-item magnetic" data-strength="16"><span class="btn-text">${D.navResumeShort}</span></a></li>
          <li><button type="button" class="nav-item lang-switch magnetic" data-strength="16" data-lang-toggle><span class="btn-text">${lang === 'zh' ? 'EN' : '中文'}</span></button></li>
          <li class="nav-mobile-only"><button type="button" class="nav-item lang-switch nav-mobile-lang magnetic" data-strength="16" data-lang-toggle aria-label="切换中英文 / Switch language"><span class="btn-text">${lang === 'zh' ? 'EN' : '中文'}</span></button></li>
          <li class="nav-mobile-only"><button type="button" class="nav-item nav-menu-trigger magnetic" data-strength="16" data-open-menu><span class="btn-text">${D.navMenu}</span></button></li>
        </ul>
      </nav>
    `;
  }

  function renderStandardFooter() {
    const D = t();
    return `
      <div class="footer-rounded-div" id="footerCurveTrigger">
        <div class="rounded-div-wrap" id="roundedDivWrap">
          <div class="rounded-div"></div>
        </div>
      </div>

      <footer class="footer-wrap" id="contact">
        <div class="footer-parallax-inner" id="footerParallaxInner">
          <div class="container medium">
            <div class="footer-top-row">
              <h2 class="footer-cta">${D.footerCtaHTML}</h2>
              <div class="footer-status-note">
                <span class="footer-status-dot" aria-hidden="true"></span>
                <span>${D.footerStatusText}</span>
              </div>
            </div>

            <div class="footer-stripe-wrap">
              <div class="stripe-light"></div>
              <div class="footer-orb-parallax" id="footerOrbParallax">
                <a href="#/contact" class="btn-round btn-blue magnetic" data-strength="100" data-strength-text="50" data-route="/contact">
                  <span class="btn-fill"></span>
                  <span class="btn-text">${D.getInTouchBtn}</span>
                </a>
              </div>
            </div>

            <div class="footer-contact-pills">
              <button type="button" class="btn-pill btn-pill-dark magnetic" data-strength="25" data-strength-text="15" data-copy="369805210@qq.com">
                <span class="btn-fill"></span>
                <span class="btn-text">369805210@qq.com</span>
              </button>
              <button type="button" class="btn-pill btn-pill-dark magnetic" data-strength="25" data-strength-text="15" data-copy="15037208116">
                <span class="btn-fill"></span>
                <span class="btn-text">+86 150 3720 8116</span>
              </button>
              <a href="assets/Li-Runteng-Resume.pdf" target="_blank" rel="noopener noreferrer" class="btn-pill btn-pill-dark magnetic" data-strength="25" data-strength-text="15">
                <span class="btn-fill"></span>
                <span class="btn-text">${D.previewResumePill}</span>
              </a>
            </div>
          </div>

          ${renderBottomBar()}
        </div>
      </footer>
    `;
  }

  function renderBottomBar() {
    const D = t();
    return `
      <div class="bottom-footer">
        <div class="bottom-left">
          <div class="meta-col">
            <h5 class="micro-label">${D.versionLabel}</h5>
            <p>2026 © Edition</p>
          </div>
          <div class="meta-col">
            <h5 class="micro-label">${D.localTimeLabel}</h5>
            <p class="local-time-clock">--:-- GMT+8</p>
          </div>
        </div>
        <div class="bottom-right">
          <div class="meta-col">
            <h5 class="micro-label">${D.socialsLabel}</h5>
            <ul class="social-links">
              <li><a href="https://waynex.lincolab.com/" target="_blank" rel="noopener noreferrer" class="underline-link magnetic" data-strength="20" data-strength-text="10"><span class="btn-text">Waynex</span></a></li>
              <li><a href="https://github.com/lincotalk/linco-bridge" target="_blank" rel="noopener noreferrer" class="underline-link magnetic" data-strength="20" data-strength-text="10"><span class="btn-text">GitHub</span></a></li>
              <li><a href="assets/Li-Runteng-Resume.pdf" download="栗润腾-AI产品经理简历.pdf" class="underline-link magnetic" data-strength="20" data-strength-text="10"><span class="btn-text">${D.resumeShort}</span></a></li>
              <li><a href="#/about" class="underline-link magnetic" data-strength="20" data-strength-text="10" data-route="/about"><span class="btn-text">${D.profileLink}</span></a></li>
            </ul>
          </div>
        </div>
      </div>
    `;
  }

  /* ==================== 6. Page Views (Home | Case Study | About) ==================== */
  function renderGalleryTile(tile) {
    const tourAttr = tile.tour ? ` data-tour-id="${tile.tour}"` : '';
    const routeAttr = ` data-route="/work/${tile.id}"`;
    if (tile.type === 'video') {
      const mobilePosterOnly = isMobileDevice() || prefersReducedMotion;
      return `
        <a href="#/work/${tile.id}" class="gallery-tile is-media" style="background:${tile.bg}; color:${tile.fg};"${routeAttr}${tourAttr}>
          <div class="tile-media-frame">
            ${mobilePosterOnly
              ? `<img src="${tile.poster}" alt="${tile.caption}" loading="lazy" decoding="async" />`
              : `<video class="auto-play-video" src="${tile.video}" poster="${tile.poster}" muted loop preload="metadata" ${VIDEO_INLINE_ATTRS}></video>`}
          </div>
          <div class="tile-foot">
            <span class="tile-caption">${tile.caption}</span>
            <span class="tile-badge">${tile.badge}</span>
          </div>
        </a>
      `;
    }
    if (tile.type === 'image') {
      return `
        <a href="#/work/${tile.id}" class="gallery-tile is-media" style="background:${tile.bg}; color:${tile.fg};"${routeAttr}${tourAttr}>
          <div class="tile-media-frame">
            <img src="${tile.src}" alt="${tile.caption}" loading="lazy" />
          </div>
          <div class="tile-foot">
            <span class="tile-caption">${tile.caption}</span>
            <span class="tile-badge">${tile.badge}</span>
          </div>
        </a>
      `;
    }
    return `
      <a href="#/work/${tile.id}" class="gallery-tile" style="background:${tile.bg}; color:${tile.fg};"${routeAttr}${tourAttr}>
        <span class="tile-kicker">${tile.kicker}</span>
        <div class="tile-big">${tile.big}</div>
        <span class="tile-label">${tile.label}</span>
      </a>
    `;
  }

  function wrapSpanLines(text, startIdx = 0) {
    // 1:1 Dennis Snellenberg word/CJK-unit split inside overflow-hidden line masks
    // Keeps ASCII words/numbers intact and attaches CJK punctuation to preceding glyph so punctuation never orphans at line start.
    const tokens = [];
    const re = /([A-Za-z0-9][A-Za-z0-9.+_-]*|\s+|[\u4e00-\u9fff\u3400-\u4dbf][，。、；：！？）》】”’]*|[^\s])/g;
    let match;
    while ((match = re.exec(text)) !== null) {
      tokens.push(match[0]);
    }
    let idx = startIdx;
    const html = tokens.map((tok) => {
      if (/^\s+$/.test(tok)) return tok;
      const escaped = tok
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      return `<span class="span-line"><span class="span-line-inner" style="--stagger-i:${idx++}">${escaped}</span></span>`;
    }).join('');
    return { html, nextIdx: idx };
  }

  function buildHomeHTML() {
    const D = t();
    const leadWrapped = wrapSpanLines(D.introStatementLead, 0);
    const subWrapped = wrapSpanLines(D.introStatementSub, leadWrapped.nextIdx);
    return `
      <header class="home-header" id="hero">
        <div class="hero-backdrop" aria-hidden="true">
          <div class="hero-ambient-blur"></div>
          <figure class="editorial-portrait-frame once-in" id="heroPortraitFrame">
            <img src="assets/hero-original.webp" alt="栗润腾" class="editorial-portrait-img" fetchpriority="high" decoding="async" />
            <div class="frame-film-overlay"></div>
            <figcaption class="frame-caption">
              <span>GREATER BAY AREA</span>
              <span>SHENZHEN · HONG KONG</span>
            </figcaption>
          </figure>
          <div class="hero-vignette"></div>
        </div>

        ${renderNavBar('dark', 'home')}

        <div class="hanger once-in" aria-label="所在城市">
          <p class="hanger-text">${D.hangerHTML}</p>
          <div class="digital-ball">
            <div class="globe" aria-hidden="true">
              <div class="globe-wrap" id="heroGlobe">
                <div class="circle"></div><div class="circle"></div><div class="circle"></div>
                <div class="circle-hor"></div><div class="circle-hor-middle"></div>
              </div>
            </div>
          </div>
        </div>

        <div class="hero-role-wrap once-in">
          <div class="hero-role-accent" aria-hidden="true">
            <span class="hero-accent-bar"></span>
            <span class="hero-accent-tag">${D.heroRoleKicker}</span>
          </div>
          <h4 class="hero-role">${D.heroRoleHTML}</h4>
        </div>

        <div class="big-name once-in" aria-label="栗润腾">
          <div class="name-wrap" id="marqueeTrack">
            <h1 class="marquee-item" id="marqueeA">${D.marqueeHTML}</h1>
            <h1 class="marquee-item" id="marqueeB" aria-hidden="true">${D.marqueeHTML}</h1>
          </div>
        </div>
      </header>

      <section class="home-intro" id="aboutIntro">
        <div class="container medium">
          <div class="intro-row">
            <div class="intro-left">
              <h2 class="intro-statement span-lines-animate">
                <span class="stmt-lead">${leadWrapped.html}</span>
                <span class="stmt-sub">${subWrapped.html}</span>
              </h2>
            </div>
            <div class="intro-right">
              <p class="intro-body fade-in-animate">${D.introBody}</p>
              <div class="intro-btn-wrap" id="aboutOrbParallax">
                <a href="#/about" class="btn-round magnetic" data-strength="100" data-strength-text="50" data-route="/about">
                  <span class="btn-fill"></span>
                  <span class="btn-text">${D.aboutBtn}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section class="work-section" id="work">
        <div class="container">
          <div class="work-subhead">
            <h5 class="micro-label">${D.recentWorkLabel}</h5>
            <span class="micro-label">${D.recentWorkHint}</span>
          </div>
        </div>

        <div class="container">
          <ul class="work-list" id="workList">
            ${D.works.map((w, idx) => `
              <li class="work-item" data-work-idx="${idx}">
                <a href="#/work/${w.id}" class="work-row" data-route="/work/${w.id}">
                  <h3 class="work-title">${w.title}</h3>
                  <span class="work-role">${w.workLabel || w.role}</span>
                </a>
              </li>
            `).join('')}
          </ul>
        </div>

        <div class="center-btn-row">
          <a href="#/work" class="btn-pill magnetic" data-strength="26" data-route="/work">
            <span class="btn-fill"></span>
            <span class="btn-text"><span>${D.allWorkBtn}</span><sup class="pill-count">${D.works.length}</sup></span>
          </a>
        </div>
      </section>

      <section class="horizontal-gallery" id="gallery" aria-label="核心成果与能力画廊">
        <div class="gallery-row" id="galleryRow1">${D.galleryRow1.map(renderGalleryTile).join('')}</div>
        <div class="gallery-row" id="galleryRow2">${D.galleryRow2.map(renderGalleryTile).join('')}</div>
      </section>

      ${renderStandardFooter()}
    `;
  }

  // Apple / Awwwards Sticky Full-Width Stacking Gallery (pure vertical wheel scroll, supports crisp images & auto-playing micro-videos)
  function renderStackGallery(sg, useImageBackdrop = false) {
    const total = String(sg.items.length).padStart(2, '0');
    const mobile = isMobileDevice();
    return `
      <section class="stack-gallery-section" id="stackGallery">
        <div class="container">
          <div class="stack-gallery-head">
            <span class="micro-label">${sg.kicker}</span>
            <h2 class="stack-gallery-title">${sg.title}</h2>
          </div>
          <div class="stack-gallery-list">
            ${sg.items.map((item, i) => {
              const mediaHTML = item.video
                ? `
                  <div class="stack-card-media is-video">
                    ${mobile
                      ? `<video src="${item.video}" poster="${item.poster || ''}" controls muted loop preload="none" ${VIDEO_INLINE_ATTRS}></video>`
                      : `<video class="auto-play-video" src="${item.video}" poster="${item.poster || ''}" muted loop preload="metadata" ${VIDEO_INLINE_ATTRS}></video>`}
                  </div>`
                : `
                  <div class="stack-card-media js-zoomable" data-zoom-src="${item.img}" data-zoom-caption="${item.title}">
                    <img src="${item.img}" alt="${item.title}" loading="lazy" decoding="async" />
                  </div>`;
              const backdropSrc = item.img || item.poster || '';
              return `
              <article class="stack-card" id="stack-card-${item.id || i}" style="--stack-i:${i};">
                <div class="stack-card-inner">
                  <div class="stack-card-bar"${useImageBackdrop && backdropSrc ? ` style="--card-photo: url('${new URL(backdropSrc, document.baseURI).href}')"` : ''}>
                    <div class="stack-card-left">
                      <span class="stack-card-num">${String(i + 1).padStart(2, '0')} / ${total}</span>
                      <h3 class="stack-card-title">${item.title}</h3>
                    </div>
                    <span class="stack-card-tag">${item.tag}</span>
                  </div>
                  ${mediaHTML}
                </div>
              </article>
            `;
            }).join('')}
          </div>
        </div>
      </section>
    `;
  }

  function updateStackGallery(galleryEl) {
    const cards = Array.from(galleryEl.querySelectorAll('.stack-card'));
    if (!cards.length) return;
    if (window.innerWidth <= 900 || prefersReducedMotion) {
      cards.forEach((c) => {
        const inner = c.querySelector('.stack-card-inner');
        if (inner) { inner.style.transform = ''; inner.style.filter = ''; }
      });
      return;
    }
    const vh = window.innerHeight || 900;
    cards.forEach((card, i) => {
      const inner = card.querySelector('.stack-card-inner');
      if (!inner) return;
      const next = cards[i + 1];
      if (!next) {
        inner.style.transform = 'scale(1)';
        inner.style.filter = 'brightness(1)';
        return;
      }
      const curTop = card.getBoundingClientRect().top;
      const nextTop = next.getBoundingClientRect().top;
      const gap = nextTop - curTop;
      const overlap = Math.max(0, Math.min(1, 1 - gap / (vh * 0.78)));
      // Smooth cubic ease-out curve for silkier depth recession
      const eased = 1 - Math.pow(1 - overlap, 2);
      const scale = 1 - eased * 0.048;
      const bright = 1 - eased * 0.10;
      inner.style.transform = `scale(${scale.toFixed(4)})`;
      inner.style.filter = `brightness(${bright.toFixed(3)})`;
    });
  }

  function renderCoverVisual(w) {
    if (w.id === 'vertical') {
      return '<div class="cover-object"><img src="assets/covers/lab-knot.webp" alt="" width="2660" height="1950" fetchpriority="high"></div>';
    }
    const desktop = w.id === 'linco'
      ? '<img class="cover-bridge" src="assets/covers/linco-devices.webp" alt="" width="2320" height="1315" fetchpriority="high">'
      : `<span class="cover-window">
          ${w.id === 'waynex' ? '<span class="cover-browser">waynex.lincolab.com</span>' : ''}
          <img src="${w.screenshot}" alt="" fetchpriority="high">
        </span>`;
    return `
      <button type="button" class="cover-screenshot js-zoomable" data-zoom-src="${w.screenshot}" data-zoom-caption="${w.title}" aria-label="${t().zoomImage} · ${w.title}">
        ${desktop}
      </button>
      ${w.id === 'waynex' ? `
        <button type="button" class="cover-phone js-zoomable" data-zoom-src="assets/waynex/mobile-home.webp" data-zoom-caption="Waynex · Mobile" aria-label="${t().zoomImage} · Waynex Mobile">
          <img src="assets/waynex/mobile-home.webp" alt="" width="1170" height="2532">
        </button>` : ''}`;
  }

  function renderCoverActions(w) {
    const D = t();
    const external = w.url ? `
      <a href="${w.url}" class="cover-action" target="_blank" rel="noopener noreferrer">
        ${w.id === 'linco' ? D.openRepoBtn : D.liveSiteBtn}
        <svg width="17" height="17" viewBox="0 0 20 20" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 16 16 4M4.6 4H16v11.4"/></svg>
      </a>` : '';
    const watch = w.mediaShowcase?.fullDemoVideo ? `
      <button type="button" class="${w.url ? 'cover-watch' : 'cover-action'}" id="playWalkthrough" aria-controls="walkthrough">
        ${w.url ? '<span class="cover-play" aria-hidden="true"></span>' : ''}
        ${D.watchDemo}
        ${w.url ? '' : '<span aria-hidden="true">↓</span>'}
      </button>` : '';
    if (external || watch) return external + watch;
    if (w.recognition) {
      return `
        <button type="button" class="cover-action" data-local-scroll="#recognition">${D.viewRecognitionBtn || D.downloadResume}<span aria-hidden="true">↓</span></button>`;
    }
    return `
      <a href="assets/Li-Runteng-Resume.pdf" download="${lang === 'zh' ? '栗润腾-AI产品经理简历.pdf' : 'Runteng-Li-AI-PM-Resume.pdf'}" class="cover-action">${D.downloadResume}<span aria-hidden="true">↓</span></a>`;
  }

  function renderAwardLedger(items, proofLabel, isCompact = false) {
    if (!items || !items.length) return '';
    return `
      <div class="award-ledger ${isCompact ? 'is-compact' : ''}">
        ${items.map((item) => {
          if (typeof item === 'string') {
            return `<div class="award-row"><div class="award-main"><span class="award-title">${item}</span></div></div>`;
          }
          const hasCert = Boolean(item.cert);
          const tag = hasCert ? 'button' : 'div';
          const attrs = hasCert
            ? `type="button" class="award-row is-clickable js-zoomable" data-zoom-src="${item.cert}" data-zoom-caption="${item.certCaption || item.title}"`
            : `class="award-row"`;
          return `
            <${tag} ${attrs}>
              <span class="award-year">${item.year}</span>
              <div class="award-main">
                <span class="award-title">${item.title}</span>
                ${item.detail ? `<span class="award-detail">${item.detail}</span>` : ''}
              </div>
              <span class="award-tier">${item.award}</span>
              <span class="award-action">${hasCert ? `${proofLabel} ↗` : ''}</span>
            </${tag}>
          `;
        }).join('')}
      </div>
    `;
  }

  function renderCaseCover(w) {
    const D = t();
    const mark = w.id === 'vertical'
      ? '<span aria-hidden="true" class="cover-symbol">✳</span>'
      : `<img class="cover-mark" alt="" src="assets/covers/${w.id}-mark.webp">`;
    return `
      <section class="case-cover" aria-labelledby="coverTitle">
        ${renderNavBar('light', 'work')}
        <div class="cover-layout">
          <div class="cover-intro">
            <div class="cover-copy once-in">
              <div class="cover-category">${mark}${w.category}<span class="cover-year">${w.year}</span></div>
              <h1 id="coverTitle" class="case-hero-title">${w.title}</h1>
              <p class="case-manifesto">${w.summary}</p>
              <div class="cover-actions">${renderCoverActions(w)}</div>
            </div>
            <div class="cover-visual once-in">${renderCoverVisual(w)}</div>
          </div>
          <div class="cover-details once-in">
            <dl class="case-kpi-grid">
              ${w.kpis.map(k => `
                <div class="case-kpi-cell">
                  <dt class="case-kpi-label">${k.label}</dt>
                  <dd class="case-kpi-val">${k.value.replace(/(★|亿\+|[WK]?\+|%)$/, '<small>$1</small>')}</dd>
                </div>`).join('')}
            </dl>
            <dl class="cover-credits">
              <div><dt>${D.caseMetaRole}</dt><dd>${w.role}</dd></div>
              <div><dt>${D.caseMetaScope}</dt><dd>${w.scope}</dd></div>
              <div><dt>${D.caseMetaLocation}</dt><dd>${w.location || (lang === 'zh' ? '深圳' : 'Shenzhen')}</dd></div>
            </dl>
          </div>
        </div>
      </section>`;
  }

  function buildCaseHTML(workId) {
    const D = t();
    const idx = Math.max(0, D.works.findIndex((w) => w.id === workId));
    const w = D.works[idx];
    const nextW = D.works[(idx + 1) % D.works.length];
    const ms = w.mediaShowcase;

    let deviceBlocksHTML = '';
    if (ms) {
      const muteDemo = ms.muted || (ms.playInView && !isMobileDevice() && !prefersReducedMotion);
      const firstTour = ms.tours && ms.tours[0];
      const firstScreen = ms.screenTours && ms.screenTours.items && ms.screenTours.items[0];
      const proof = ms.engineeringProof || ms.agentWorkflow;
      deviceBlocksHTML = `
        ${ms.fullDemoVideo ? `
        <!-- Full product walkthrough -->
        <section class="block-device block-cinema">
          <div class="container medium">
            <div class="cinema-header">
              <span class="micro-label">${ms.fullDemoKicker}</span>
              <h3 class="cinema-title">${ms.fullDemoTitle}</h3>
              ${ms.fullDemoCaption ? `<p class="cinema-sub">${ms.fullDemoCaption}</p>` : ''}
            </div>
            <div class="macbook-mockup${ms.playInView ? ' recorded-demo' : ''}" id="walkthrough">
              <div class="macbook-lid">
                <div class="macbook-camera"></div>
                <div class="macbook-screen">
                  <video src="${ms.fullDemoVideo}" poster="${ms.fullDemoPoster}" controls aria-label="${ms.fullDemoTitle}" ${ms.playInView ? 'data-play-in-view' : ''} ${muteDemo ? 'muted' : ''} preload="none" ${VIDEO_INLINE_ATTRS}></video>
                </div>
              </div>
              <div class="macbook-base"></div>
            </div>
            ${ms.fullDemoFootnote ? `<p class="cinema-footnote">${ms.fullDemoFootnote}</p>` : ''}
          </div>
        </section>
        ` : ''}

        ${firstScreen ? `
        <section class="block-device block-cinema" id="screenTourStage">
          <div class="container">
            <div class="cinema-header">
              <span class="micro-label">${ms.screenTours.kicker}</span>
              <h3 class="cinema-title">${ms.screenTours.title}</h3>
              <p class="cinema-sub">${ms.screenTours.sub}</p>
            </div>
            <div class="screen-tour-bar" role="group" aria-label="${ms.screenTours.title}">
              ${ms.screenTours.items.map((item) => `
                <button type="button" class="screen-tour-pill ${item.id === firstScreen.id ? 'is-active' : ''}" data-screen-switch="${item.id}" aria-pressed="${item.id === firstScreen.id}">
                  ${item.tab}
                </button>
              `).join('')}
            </div>
            <div class="screen-tour-meta" aria-live="polite">
              <h4 id="screenTourTitle">${firstScreen.title}</h4>
              <p id="screenTourDesc">${firstScreen.desc}</p>
            </div>
            <button type="button" class="screen-tour-frame js-zoomable" id="screenTourFrame" data-zoom-src="${firstScreen.img}" data-zoom-caption="${firstScreen.caption}">
              <img id="screenTourImg" src="${firstScreen.img}" alt="${firstScreen.caption}" />
            </button>
          </div>
        </section>
        ` : ''}

        ${ms.mobileShowcase ? `
        <!-- Block 2: Apple / Awwwards Sticky Horizontal Scroll-Driven iPhone Reel + Floating Glass Dock -->
        <section class="mobile-scroll-stage" id="mobileScrollStage" data-reel-count="${ms.mobileShowcase.screens.length}">
          <div class="mobile-sticky-viewport">
            <div class="container">
              <div class="mobile-reel-head">
                <div>
                  <span class="micro-label">${ms.mobileShowcase.kicker}</span>
                  <h3 class="mobile-reel-title">${ms.mobileShowcase.title}</h3>
                </div>
                <div class="mobile-reel-controls">
                  <div class="reel-stepper-pill" role="group" aria-label="${ms.mobileShowcase.title}">
                    <button type="button" class="reel-step-btn is-disabled" id="mobileReelPrev" data-reel-step="-1" aria-label="上一屏">
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M9.75 3.75L5.5 8L9.75 12.25" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </button>
                    <div class="reel-odometer" aria-live="polite">
                      <span class="reel-digit-window">
                        <span class="reel-digit-strip" id="mobileReelDigitStrip">
                          ${ms.mobileShowcase.screens.map((_, i) => `<span>${String(i + 1).padStart(2, '0')}</span>`).join('')}
                        </span>
                      </span>
                      <span class="reel-num-sep">/</span>
                      <span class="reel-num-total">${String(ms.mobileShowcase.screens.length).padStart(2, '0')}</span>
                    </div>
                    <button type="button" class="reel-step-btn" id="mobileReelNext" data-reel-step="1" aria-label="下一屏">
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                        <path d="M6.25 3.75L10.5 8L6.25 12.25" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round"/>
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div class="mobile-reel-window" id="mobileReelWindow">
              <div class="mobile-stage-aura" id="mobileStageAura" aria-hidden="true"></div>
              <div class="mobile-reel-track" id="mobileReelTrack">
                ${ms.mobileShowcase.screens.map((sc, i) => `
                  <article class="mobile-reel-card ${i === 0 ? 'is-focused' : ''}" data-reel-idx="${i}">
                    <div class="iphone-mockup" data-zoom-src="${sc.img}" data-zoom-caption="${sc.label} — ${sc.sub}">
                      <div class="iphone-screen">
                        <div class="iphone-statusbar" aria-hidden="true">
                          <span class="iphone-time">9:41</span>
                          <span class="iphone-island"></span>
                          <span class="iphone-indicators">
                            <span class="iphone-sig"></span>
                            <span class="iphone-bat"></span>
                          </span>
                        </div>
                        <div class="iphone-viewport">
                          <img src="${sc.img}" alt="${sc.label}" loading="lazy" decoding="async" />
                        </div>
                      </div>
                    </div>
                    <div class="mobile-device-meta">
                      <span class="mobile-device-label">${sc.label}</span>
                      <span class="mobile-device-sub">${sc.sub}</span>
                    </div>
                  </article>
                `).join('')}
              </div>
            </div>

            <div class="container">
              <div class="mobile-reel-foot">
                <div class="reel-dock-wrap">
                  <div class="reel-dock" id="mobileReelDock" role="tablist" aria-label="${ms.mobileShowcase.title}">
                    <div class="reel-dock-pill" id="mobileReelDockPill" aria-hidden="true">
                      <span class="reel-dock-pill-glow"></span>
                    </div>
                    ${ms.mobileShowcase.screens.map((sc, i) => {
                      const m = String(sc.shortTab || '').match(/^(\d{2})\s+(.*)$/);
                      const tabNum = m ? m[1] : String(i + 1).padStart(2, '0');
                      const tabLabel = m ? m[2] : sc.shortTab;
                      return `
                        <button type="button" class="reel-dock-tab ${i === 0 ? 'is-active' : ''}" data-reel-goto="${i}" role="tab" aria-selected="${i === 0}">
                          <span class="reel-dock-num">${tabNum}</span>
                          <span class="reel-dock-label">${tabLabel}</span>
                        </button>
                      `;
                    }).join('')}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
        ` : ''}

        ${ms.panorama ? `
        <!-- Block 3: Pure Visual Breather — Full-Width 6-City Campus Panorama -->
        <section class="block-fullwidth">
          <div class="fullwidth-media">
            <div class="fullwidth-media-inner js-zoomable" data-zoom-src="${ms.panorama.img}" data-zoom-caption="${ms.panorama.caption}">
              <img src="${ms.panorama.img}" alt="Waynex Campus Panorama" loading="lazy" />
            </div>
          </div>
          <div class="fullwidth-caption">${ms.panorama.caption}</div>
        </section>
        ` : ''}

        ${firstTour ? `
        <!-- Block 4: Soft Tinted Stage — Centered 6-Module Interactive Tablet -->
        <section class="block-device is-tinted" id="caseTourStage">
          <div class="container medium">
            <div class="centered-block-header">
              <span class="micro-label">${ms.toursKicker}</span>
              <h3 class="device-caption-title">${ms.toursTitle}</h3>
            </div>
            <div class="case-tour-bar" role="tablist">
              ${ms.tours.map((tr) => `
                <button type="button" class="case-tour-pill ${tr.id === firstTour.id ? 'is-active' : ''}" data-tour-switch="${tr.id}">
                  ${tr.tab}
                </button>
              `).join('')}
            </div>
            <div class="case-tour-meta is-above">
              <h4 id="caseTourTitle">${firstTour.title}</h4>
              <p id="caseTourDesc">${firstTour.desc}</p>
            </div>
            <div class="tablet-mockup">
              <div class="tablet-screen">
                ${isMobileDevice()
                  ? `<video id="caseTourVideo" src="${firstTour.video}" poster="${firstTour.poster}" controls muted loop preload="none" ${VIDEO_INLINE_ATTRS}></video>`
                  : `<video id="caseTourVideo" class="auto-play-video" src="${firstTour.video}" poster="${firstTour.poster}" autoplay muted loop ${VIDEO_INLINE_ATTRS}></video>`}
              </div>
            </div>
          </div>
        </section>
        ` : ''}

        ${ms.stackGallery ? renderStackGallery(ms.stackGallery, w.id === 'insightagent' && !isMobileDevice()) : ''}

        ${ms.adminShowcase ? `
        <!-- Block 5: Pure White Canvas — Unified Context + 6 Pillars ABOVE 2x Retina Stage -->
        <section class="block-admin-cockpit">
          <div class="container">
            <div class="admin-header-unified">
              <div class="device-caption-row">
                <div>
                  <span class="micro-label">${ms.adminShowcase.kicker}</span>
                  <h3 class="device-caption-title">${ms.adminShowcase.title}</h3>
                </div>
                <p class="device-caption-sub">${ms.adminShowcase.desc}</p>
              </div>
              <div class="admin-pillars-strip">
                ${ms.adminShowcase.pillars.map((p) => `<div class="admin-pillar-chip">${p}</div>`).join('')}
              </div>
            </div>
            <div class="admin-cockpit-stage js-zoomable" data-zoom-src="${ms.adminShowcase.img}" data-zoom-caption="${ms.adminShowcase.caption}">
              <img src="${ms.adminShowcase.img}" alt="${ms.adminShowcase.title}" loading="lazy" />
            </div>
          </div>
        </section>
        ` : ''}

        ${ms.spotlightBand ? `
        <!-- Block 5B: Tinted Executive Spotlight — Xiaomi MiMo Trend Agent -->
        <section class="case-editorial-block is-tinted">
          <div class="container medium">
            <div class="spotlight-top-grid">
              <div>
                <span class="micro-label">${ms.spotlightBand.kicker}</span>
                <h3 class="device-caption-title">${ms.spotlightBand.title}</h3>
                <p class="device-caption-sub" style="margin-top:16px;">${ms.spotlightBand.desc}</p>
              </div>
              <div class="spotlight-metric-card">
                <div class="spotlight-metric-val">${ms.spotlightBand.badgeValue}</div>
                <div class="spotlight-metric-label">${ms.spotlightBand.badgeLabel}</div>
              </div>
            </div>
            <div class="spotlight-pipeline-grid">
              ${ms.spotlightBand.steps.map((st) => `
                <article class="spotlight-step-card">
                  <span class="spotlight-step-num">${st.num}</span>
                  <h4>${st.title}</h4>
                  <p>${st.desc}</p>
                </article>
              `).join('')}
            </div>
          </div>
        </section>
        ` : ''}

        ${ms.ossExperience ? `
        <!-- Block 5C: Open-Source Links, 6 Pillars & Scannable WeChat Mini Program QR -->
        <section class="block-admin-cockpit is-tinted">
          <div class="container medium">
            <div class="oss-experience-grid">
              <div class="oss-experience-main">
                <span class="micro-label">${ms.ossExperience.kicker}</span>
                <h3 class="device-caption-title">${ms.ossExperience.title}</h3>
                <p class="device-caption-sub" style="margin-top:16px;">${ms.ossExperience.desc}</p>
                <div class="oss-links-row">
                  ${ms.ossExperience.links.map((lk) => `
                    <a href="${lk.href}" target="_blank" rel="noopener noreferrer" class="btn-pill magnetic" data-strength="20">
                      <span class="btn-fill"></span>
                      <span class="btn-text">${lk.label}</span>
                    </a>
                  `).join('')}
                </div>
                <div class="admin-pillars-strip oss-pillars-grid">
                  ${ms.ossExperience.pillars.map((p) => `<div class="admin-pillar-chip">${p}</div>`).join('')}
                </div>
              </div>
              <div class="oss-qr-card">
                <div class="oss-qr-img-wrap js-zoomable" data-zoom-src="${ms.ossExperience.qrImg}" data-zoom-caption="${ms.ossExperience.qrTitle}">
                  <img src="${ms.ossExperience.qrImg}" alt="${ms.ossExperience.qrTitle}" loading="lazy" decoding="async" />
                </div>
                <div class="oss-qr-title">${ms.ossExperience.qrTitle}</div>
                <p class="oss-qr-sub">${ms.ossExperience.qrSub}</p>
              </div>
            </div>
          </div>
        </section>
        ` : ''}

        ${proof ? `
        <!-- Supporting evidence -->
        <section class="case-editorial-block is-tinted">
          <div class="container medium">
            <div class="git-proof-grid">
              <div class="git-proof-copy">
                <span class="micro-label">${proof.kicker}</span>
                <h3 class="device-caption-title">${proof.title}</h3>
                <p class="device-caption-sub" style="margin-top:14px;">${proof.desc}</p>
                <div class="git-proof-ledger">
                  ${proof.highlights.map((h) => `
                    <div class="git-ledger-row">
                      <span class="git-ledger-period">${h.period}</span>
                      <div class="git-ledger-right">
                        <strong class="git-ledger-val">${h.value}</strong>
                        <span class="git-ledger-sub">${h.sub}</span>
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
              <div class="git-proof-card js-zoomable" data-zoom-src="${proof.fullImage || proof.img}" data-zoom-caption="${proof.title}">
                <img src="${proof.img}" alt="${proof.title}" loading="lazy" />
              </div>
            </div>
          </div>
        </section>
        ` : ''}
      `;
    }

    const nextPeekInnerBg = nextW.fg === '#FFFFFF' ? '#141518' : '#FFFFFF';
    const nextPeekInnerFg = nextW.fg === '#FFFFFF' ? '#FFFFFF' : '#1C1D20';

    const closingEditorialHTML = w.decisions
      ? `
        <section class="case-decisions-section">
          <div class="container medium">
            <div class="decisions-header">
              <span class="micro-label">${D.decisionsKicker}</span>
              <h2 class="decisions-heading">${w.decisionsTitle || D.decisionsTitle}</h2>
            </div>
            <div class="case-decisions-grid">
              ${w.decisions.map((dec) => `
                <article class="decision-card">
                  <span class="decision-num">${dec.num}</span>
                  <h3 class="decision-title">${dec.title}</h3>
                  <p class="decision-body">${dec.body}</p>
                </article>
              `).join('')}
            </div>
          </div>
        </section>
      `
      : (w.sections && w.sections.length
        ? `
        <section class="case-editorial-block">
          <div class="container medium">
            <div class="case-story-rows">
              ${w.sections.map((s) => `
                <div class="case-story-row">
                  <h3>${s.heading}</h3>
                  <div class="case-story-body">
                    ${s.body ? `<p>${s.body}</p>` : ''}
                    ${s.bullets ? `<ul>${s.bullets.map((b) => `<li>${b}</li>`).join('')}</ul>` : ''}
                  </div>
                </div>
              `).join('')}
            </div>
          </div>
        </section>
      `
        : '');

    return `
      <div class="case-page" data-case="${w.id}">
        ${renderCaseCover(w)}

        ${deviceBlocksHTML}

        ${closingEditorialHTML}

        ${w.recognition ? `
        <section class="case-recognition-section" id="recognition">
          <div class="container medium">
            <div class="recognition-header">
              <span class="micro-label">${w.recognition.kicker}</span>
              <h2 class="decisions-heading">${w.recognition.title}</h2>
            </div>
            <div class="recognition-split">
              <div class="recognition-ledger-col">
                ${renderAwardLedger(w.recognition.items, w.recognition.proofLabel || '凭证', true)}
              </div>
              <figure class="recognition-stage-card">
                <div class="recognition-stage-media js-zoomable" data-zoom-src="${w.recognition.stageImg}" data-zoom-caption="${w.recognition.stageTitle} — ${w.recognition.stageSub}">
                  <img src="${w.recognition.stageImg}" alt="${w.recognition.stageTitle}" loading="lazy" />
                </div>
                <figcaption class="recognition-stage-meta">
                  <span class="about-moment-tag">${w.recognition.stageTag}</span>
                  <div class="recognition-stage-title">${w.recognition.stageTitle}</div>
                  <p class="recognition-stage-sub">${w.recognition.stageSub}</p>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>
        ` : ''}

        ${w.complianceNote ? `
        <aside class="case-compliance-bar" aria-label="Compliance notice">
          <div class="container medium">
            <p class="case-compliance-note">${w.complianceNote}</p>
          </div>
        </aside>
        ` : ''}
      </div>

      <!-- 1:1 Dennis Curved Dark "Next Case" Peek Footer -->
      <div class="footer-rounded-div" id="footerCurveTrigger">
        <div class="rounded-div-wrap" id="roundedDivWrap">
          <div class="rounded-div"></div>
        </div>
      </div>

      <footer class="footer-wrap footer-case-wrap" id="contact">
        <div class="footer-parallax-inner" id="footerParallaxInner">
          <div class="container medium">
            <a href="#/work/${nextW.id}" class="next-case-btn" id="nextCaseBtn" data-route="/work/${nextW.id}">
              <p class="next-case-kicker">${D.nextCaseLabel}</p>
              <h2 class="next-case-title">${nextW.title}</h2>
              <div class="next-case-peek-wrap" aria-hidden="true">
                <div class="next-case-peek-card" style="background:${nextW.bg};">
                  <div class="next-case-peek-inner ${nextW.screenshot ? 'is-shot' : ''}" style="background:${nextPeekInnerBg}; color:${nextPeekInnerFg};">
                    ${nextW.screenshot
                      ? `<img src="${nextW.thumb || nextW.screenshot}" alt="${nextW.title}" loading="lazy" decoding="async" />`
                      : `<span class="float-slide-tag">${nextW.previewTag}</span><div class="float-slide-stat">${nextW.previewStat}</div>`}
                  </div>
                </div>
              </div>
            </a>
            <div class="stripe-light"></div>
            <div class="next-case-all-row">
              <a href="#/work" class="btn-pill btn-pill-dark magnetic" data-strength="25" data-strength-text="15" data-route="/work">
                <span class="btn-fill"></span>
                <span class="btn-text"><span>${D.allWorkBtn}</span><sup class="pill-count">${D.works.length}</sup></span>
              </a>
            </div>
          </div>

          ${renderBottomBar()}
        </div>
      </footer>
    `;
  }

  /* ==================== 6B. Standalone /work Archive & /contact Dark Page ==================== */
  let workFilter = 'all';
  let workViewMode = 'list';

  function workMatchesFilter(w, f) {
    if (f === 'all') return true;
    const isEnterprise = w.id === 'insightagent' || w.id === 'enterprise';
    return f === 'oss' ? isEnterprise : !isEnterprise;
  }

  function buildWorksHTML() {
    const D = t();
    const productCount = D.works.filter((w) => workMatchesFilter(w, 'product')).length;
    const ossCount = D.works.filter((w) => workMatchesFilter(w, 'oss')).length;
    const indexed = D.works.map((w, idx) => ({ w, idx })).filter(({ w }) => workMatchesFilter(w, workFilter));

    return `
      <div class="works-page">
        ${renderNavBar('light', 'work')}

        <section class="works-hero-wrap">
          <div class="container medium">
            <h1 class="works-hero-title once-in">${D.workPageHeadline}</h1>

            <div class="works-controls-row once-in">
              <div class="works-filter-group" role="tablist" aria-label="Filter projects">
                <button type="button" class="btn-pill ${workFilter === 'all' ? 'btn-pill-solid' : ''} magnetic" data-strength="20" data-work-filter="all">
                  <span class="btn-fill"></span>
                  <span class="btn-text"><span>${D.workFilterAll}</span><sup class="pill-count">${D.works.length}</sup></span>
                </button>
                <button type="button" class="btn-pill ${workFilter === 'product' ? 'btn-pill-solid' : ''} magnetic" data-strength="20" data-work-filter="product">
                  <span class="btn-fill"></span>
                  <span class="btn-text"><span>${D.workFilterProduct}</span><sup class="pill-count">${productCount}</sup></span>
                </button>
                <button type="button" class="btn-pill ${workFilter === 'oss' ? 'btn-pill-solid' : ''} magnetic" data-strength="20" data-work-filter="oss">
                  <span class="btn-fill"></span>
                  <span class="btn-text"><span>${D.workFilterOss}</span><sup class="pill-count">${ossCount}</sup></span>
                </button>
              </div>

              <div class="works-view-toggle" role="group" aria-label="Toggle layout">
                <button type="button" class="view-icon-btn ${workViewMode === 'list' ? 'is-active' : ''} magnetic" data-strength="18" data-work-view="list" aria-label="List view">
                  <span class="btn-fill"></span>
                  <span class="btn-text">
                    <svg width="18" height="14" viewBox="0 0 18 14" fill="none" aria-hidden="true">
                      <path d="M1 1.5H17M1 7H17M1 12.5H17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                  </span>
                </button>
                <button type="button" class="view-icon-btn ${workViewMode === 'grid' ? 'is-active' : ''} magnetic" data-strength="18" data-work-view="grid" aria-label="Grid view">
                  <span class="btn-fill"></span>
                  <span class="btn-text">
                    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                      <rect x="1" y="1" width="5.5" height="5.5" rx="1" stroke="currentColor" stroke-width="1.4"/>
                      <rect x="9.5" y="1" width="5.5" height="5.5" rx="1" stroke="currentColor" stroke-width="1.4"/>
                      <rect x="1" y="9.5" width="5.5" height="5.5" rx="1" stroke="currentColor" stroke-width="1.4"/>
                      <rect x="9.5" y="9.5" width="5.5" height="5.5" rx="1" stroke="currentColor" stroke-width="1.4"/>
                    </svg>
                  </span>
                </button>
              </div>
            </div>
          </div>
        </section>

        <section class="works-archive-section once-in">
          <div class="container" id="worksArchiveBody">
            ${renderWorksArchiveInner()}
          </div>
        </section>
      </div>

      ${renderStandardFooter()}
    `;
  }

  function renderWorksArchiveInner() {
    const D = t();
    const indexed = D.works.map((w, idx) => ({ w, idx })).filter(({ w }) => workMatchesFilter(w, workFilter));
    if (workViewMode === 'list') {
      return `
        <div class="works-table-head">
          <span class="micro-label">${D.workColProject}</span>
          <span class="micro-label">${D.workColLocation}</span>
          <span class="micro-label">${D.workColScope}</span>
          <span class="micro-label" style="text-align:right;">${D.workColYear}</span>
        </div>
        <ul class="work-list works-archive-list" id="workList">
          ${indexed.map(({ w, idx }) => `
            <li class="work-item" data-work-idx="${idx}">
              <a href="#/work/${w.id}" class="work-row works-archive-row" data-route="/work/${w.id}">
                <h3 class="work-title">${w.title}</h3>
                <span class="work-meta-cell">${w.location || (lang === 'zh' ? '深圳' : 'Shenzhen')}</span>
                <span class="work-meta-cell">${w.workLabel || w.role}</span>
                <span class="work-meta-year">${w.year}</span>
              </a>
            </li>
          `).join('')}
        </ul>
      `;
    }
    return `
      <div class="works-card-grid">
        ${indexed.map(({ w }, i) => `
          <a href="#/work/${w.id}" class="work-grid-card" data-route="/work/${w.id}">
            <div class="work-grid-thumb" style="background:${w.bg};">
              <img src="${w.thumb || w.screenshot}" alt="${w.title}" loading="${i < 2 ? 'eager' : 'lazy'}" decoding="async" />
            </div>
            <div class="work-grid-info">
              <h3 class="work-grid-title">${w.title}</h3>
              <div class="work-grid-stripe"></div>
              <div class="work-grid-foot">
                <span>${w.workLabel || w.role}</span>
                <span class="work-grid-year">${w.year}</span>
              </div>
            </div>
          </a>
        `).join('')}
      </div>
    `;
  }

  function updateWorksArchiveSmooth() {
    const body = document.getElementById('worksArchiveBody');
    if (!body) return;
    setFloatMode('none');
    document.querySelectorAll('[data-work-filter]').forEach((b) => {
      b.classList.toggle('btn-pill-solid', b.dataset.workFilter === workFilter);
    });
    document.querySelectorAll('[data-work-view]').forEach((b) => {
      b.classList.toggle('is-active', b.dataset.workView === workViewMode);
    });
    body.style.transition = 'opacity 0.2s ease, transform 0.2s ease';
    body.style.opacity = '0';
    body.style.transform = 'translate3d(0, 12px, 0)';
    setTimeout(() => {
      body.innerHTML = renderWorksArchiveInner();
      const wl = document.getElementById('workList');
      if (wl) {
        wl.onpointerleave = () => setFloatMode('none');
        wl.querySelectorAll('.work-item').forEach((li) => {
          li.addEventListener('pointerenter', () => setFloatMode('work', Number(li.dataset.workIdx)));
        });
      }
      requestAnimationFrame(() => {
        body.style.transition = 'opacity 0.42s cubic-bezier(0.16, 1, 0.3, 1), transform 0.42s cubic-bezier(0.16, 1, 0.3, 1)';
        body.style.opacity = '1';
        body.style.transform = 'translate3d(0, 0, 0)';
      });
    }, 180);
  }

  function buildContactHTML() {
    const D = t();
    const ICONS = {
      copy: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="9" y="9" width="13" height="13" rx="2"/><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"/></svg>',
      eye: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>',
      download: '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>'
    };
    const renderAction = (a) => {
      const svg = ICONS[a.icon] || '';
      const cls = 'contact-icon-btn';
      if (a.type === 'copy') {
        return `<button type="button" class="${cls}" data-copy="${a.value}" title="${a.label}" aria-label="${a.label}">${svg}</button>`;
      }
      if (a.type === 'download') {
        return `<a href="${a.href}" download="${a.filename}" class="${cls}" title="${a.label}" aria-label="${a.label}">${svg}</a>`;
      }
      if (a.type === 'external') {
        return `<a href="${a.href}" target="_blank" rel="noopener noreferrer" class="${cls}" title="${a.label}" aria-label="${a.label}">${svg}</a>`;
      }
      return `<a href="${a.href}" class="${cls}" title="${a.label}" aria-label="${a.label}">${svg}</a>`;
    };

    return `
      <div class="contact-page">
        ${renderNavBar('dark', 'contact')}

        <section class="contact-hero-wrap">
          <div class="container contact-shell">
            <div class="contact-hero-row once-in">
              <h1 class="contact-hero-title">${D.contactPageHeadline}</h1>
              <div class="contact-status-chip">
                <span class="footer-status-dot" aria-hidden="true"></span>
                <span>${D.footerStatusText}</span>
              </div>
            </div>

            <div class="contact-full-divider once-in" aria-hidden="true"></div>

            <div class="contact-ledger once-in">
              ${D.contactChannels.map((ch) => `
                <article class="contact-channel">
                  <span class="contact-channel-num">${ch.num}</span>
                  <div class="contact-channel-body">
                    <h2 class="contact-channel-label">${ch.label}</h2>
                    <div class="contact-channel-val-wrap">
                      ${ch.copyVal
                        ? `<button type="button" class="contact-channel-value is-interactive" data-copy="${ch.copyVal}">${ch.value}</button>`
                        : (ch.href
                            ? `<a href="${ch.href}" target="_blank" rel="noopener noreferrer" class="contact-channel-value is-interactive">${ch.value}</a>`
                            : `<span class="contact-channel-value">${ch.value}</span>`)}
                      ${ch.note ? `<span class="contact-channel-note">${ch.note}</span>` : ''}
                    </div>
                  </div>
                  <div class="contact-channel-actions">
                    ${(ch.actions || []).map(renderAction).join('')}
                  </div>
                </article>
              `).join('')}
            </div>
          </div>
        </section>

        <div class="container contact-bottom-wrap">
          ${renderBottomBar()}
        </div>
      </div>
    `;
  }

  function buildAboutHTML() {
    const D = t();
    const ab = D.aboutModal;
    return `
      <div class="about-page">
        ${renderNavBar('light', 'about')}

        <section class="about-hero-wrap">
          <div class="container medium">
            <h1 class="about-hero-title once-in">${D.aboutPageHeadline}</h1>

            <div class="about-divider-row once-in">
              <div class="about-divider-stripe"></div>
              <div class="about-globe-orb">
                <div class="globe" aria-hidden="true">
                  <div class="globe-wrap">
                    <div class="circle"></div><div class="circle"></div><div class="circle"></div>
                    <div class="circle-hor"></div><div class="circle-hor-middle"></div>
                  </div>
                </div>
              </div>
            </div>

            <div class="about-split once-in">
              <div>
                <p class="about-bio">${ab.intro}</p>
                <div style="display:flex; gap:12px; flex-wrap:wrap;">
                  <a href="assets/Li-Runteng-Resume.pdf" download="${lang === 'zh' ? '栗润腾-AI产品经理简历.pdf' : 'Runteng-Li-AI-PM-Resume.pdf'}" class="btn-pill btn-pill-solid magnetic" data-strength="24">
                    <span class="btn-fill"></span>
                    <span class="btn-text"><span>${D.ctaResumePill}</span><sup class="pill-count">PDF</sup></span>
                  </a>
                  <a href="#/work/waynex" class="btn-pill magnetic" data-strength="24" data-route="/work/waynex">
                    <span class="btn-fill"></span>
                    <span class="btn-text">Waynex ↗</span>
                  </a>
                </div>
              </div>
              <figure class="about-photo-figure">
                <div class="about-photo-frame js-zoomable" data-zoom-src="${(ab.portrait && ab.portrait.img) || 'assets/hero-original.webp'}" data-zoom-caption="${(ab.portrait && ab.portrait.caption) || '栗润腾'}">
                  <img src="${(ab.portrait && ab.portrait.img) || 'assets/hero-original.webp'}" alt="${(ab.portrait && ab.portrait.alt) || '栗润腾'}" fetchpriority="high" decoding="async" />
                </div>
                ${ab.portrait && ab.portrait.caption ? `<figcaption class="about-photo-caption">${ab.portrait.caption}</figcaption>` : ''}
              </figure>
            </div>
          </div>
        </section>

        <section class="about-pillars">
          <div class="container medium">
            <h2 class="about-section-h2">${D.aboutPillarsTitle}</h2>
            <div class="about-pillars-grid">
              ${D.aboutPillars.map((p) => `
                <div class="about-pillar">
                  <span class="about-pillar-num">${p.num}</span>
                  <h3>${p.title}</h3>
                  <p>${p.desc}</p>
                </div>
              `).join('')}
            </div>
          </div>
        </section>

        <section class="about-pillars">
          <div class="container medium">
            <h2 class="about-section-h2">${ab.expTitle}</h2>
            <div style="border-top:1px solid var(--color-border);">
              ${ab.experiences.map((e) => {
                const links = e.cases || (e.caseId ? [{ id: e.caseId, label: e.caseLabel }] : []);
                return `
                <div class="about-exp-row">
                  <span class="about-exp-period">${e.period}</span>
                  <div>
                    <span class="about-exp-company">${e.company}</span>
                    <span class="about-exp-role">${e.role}</span>
                  </div>
                  <div class="about-exp-desc">
                    <p>${e.desc}</p>
                    ${links.length ? `<div class="experience-cases-row">${links.map((lk) => `<a class="experience-case" href="#/work/${lk.id}" data-route="/work/${lk.id}">${lk.label} ↗</a>`).join('')}</div>` : ''}
                  </div>
                </div>
              `;
              }).join('')}
            </div>
          </div>
        </section>

        <section class="about-pillars">
          <div class="container medium">
            <h2 class="about-section-h2">${ab.eduTitle} &amp; ${ab.honorsTitle}</h2>
            <div style="border-top:1px solid var(--color-border); margin-bottom:44px;">
              ${ab.education.map((ed) => `
                <div class="about-exp-row">
                  <span class="about-exp-period">${ed.period}</span>
                  <div class="about-exp-company">${ed.school}</div>
                  <p class="about-exp-desc">${ed.detail}</p>
                </div>
              `).join('')}
            </div>
            ${renderAwardLedger(ab.honors, ab.honorsProofLabel || '凭证', false)}
          </div>
        </section>

        ${ab.moments && ab.moments.length ? `
          <section class="about-pillars about-moments-section">
            <div class="container medium">
              <h2 class="about-section-h2">${ab.momentsTitle}</h2>
              <div class="about-moments-grid">
                ${ab.moments.map((m) => `
                  <figure class="about-moment-card">
                    <div class="about-moment-media js-zoomable" data-zoom-src="${m.img}" data-zoom-caption="${m.title} — ${m.sub}">
                      <img src="${m.img}" alt="${m.title}" style="object-position:${m.pos || '50% 45%'};" loading="lazy" />
                    </div>
                    <figcaption class="about-moment-meta">
                      <span class="about-moment-tag">${m.tag}</span>
                      <div class="about-moment-title">${m.title}</div>
                      <p class="about-moment-sub">${m.sub}</p>
                    </figcaption>
                  </figure>
                `).join('')}
              </div>
            </div>
          </section>
        ` : ''}
      </div>

      ${renderStandardFooter()}
    `;
  }

  /* ==================== 7. Mount Current Route & Bind View Interactions ==================== */
  let videoObserver = null;

  function observeAutoVideos() {
    if (videoObserver) videoObserver.disconnect();
    const mobile = isMobileDevice();
    const videos = Array.from(document.querySelectorAll(mobile ? 'video' : '.auto-play-video, [data-play-in-view]'));
    if (!videos.length || !('IntersectionObserver' in window)) return;
    videoObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const video = entry.target;
        if (video.hasAttribute('data-play-in-view')) {
          // Respect manual pauses and never resume with sound on scroll.
          if (!entry.isIntersecting) {
            video.toggleAttribute('data-resume', !video.paused && video.muted);
            video.pause();
          } else if (!mobile && !prefersReducedMotion && entry.intersectionRatio >= 0.6 &&
                     video.muted && (video.currentTime === 0 || video.hasAttribute('data-resume'))) {
            video.removeAttribute('data-resume');
            video.play().catch(() => {});
          }
          return;
        }
        if (mobile) {
          // On mobile (esp. QQ/Quark/UC/X5 browsers), never hijack-autoplay; always pause when scrolled away
          if (!entry.isIntersecting && !entry.target.paused) entry.target.pause();
        } else {
          if (entry.isIntersecting) entry.target.play().catch(() => {});
          else entry.target.pause();
        }
      });
    }, { threshold: videos.some(v => v.hasAttribute('data-play-in-view')) ? [0, 0.6] : 0.12 });
    videos.forEach((v) => videoObserver.observe(v));
  }

  function activateCaseTour(tourId, scrollIntoView = false) {
    // Direct smooth scroll to matching Sticky Stack Gallery card (Waynex vertical video gallery)
    const stackCard = document.getElementById(`stack-card-${tourId}`);
    if (stackCard) {
      if (scrollIntoView) scrollSmoothToElement(`#stack-card-${tourId}`, 56);
      const vid = stackCard.querySelector('video');
      if (vid && !isMobileDevice()) vid.play().catch(() => {});
      return;
    }

    const D = t();
    const w = D.works.find((x) => x.id === currentRoute.id);
    const ms = w && w.mediaShowcase;
    if (!ms || !ms.tours) return;
    const tr = ms.tours.find((x) => x.id === tourId);
    if (!tr) return;

    const stage = document.getElementById('caseTourStage');
    const vid = document.getElementById('caseTourVideo');
    const title = document.getElementById('caseTourTitle');
    const desc = document.getElementById('caseTourDesc');
    if (stage) {
      stage.querySelectorAll('.case-tour-pill').forEach((b) => {
        b.classList.toggle('is-active', b.dataset.tourSwitch === tourId);
      });
    }
    if (vid) {
      vid.pause();
      vid.src = tr.video;
      vid.poster = tr.poster;
      if (!isMobileDevice()) {
        vid.play().catch(() => {});
      } else {
        vid.load();
      }
    }
    if (title) title.textContent = tr.title;
    if (desc) desc.textContent = tr.desc;
    if (scrollIntoView && stage) scrollSmoothToElement('#caseTourStage');
  }

  function renderFloatingWorkSlides() {
    if (!floatImageSlider) return;
    // Skip desktop cursor-hover previews on mobile/touch devices so they never waste initial bandwidth
    if (isMobileDevice()) {
      floatImageSlider.innerHTML = '';
      return;
    }
    const D = t();
    floatImageSlider.innerHTML = D.works.map((w) => {
      const innerBg = w.fg === '#FFFFFF' ? '#141518' : '#FFFFFF';
      const innerFg = w.fg === '#FFFFFF' ? '#FFFFFF' : '#1C1D20';
      return `
        <div class="float-slide" style="background:${w.bg};">
          <div class="float-slide-inner ${w.screenshot ? 'is-shot' : ''}" style="background:${innerBg}; color:${innerFg};">
            ${w.screenshot
              ? `<img src="${w.thumb || w.screenshot}" alt="${w.title}" loading="lazy" decoding="async" />`
              : `<span class="float-slide-tag">${w.previewTag}</span><div class="float-slide-stat">${w.previewStat}</div><span class="float-slide-sub">${w.previewSub}</span>`}
          </div>
        </div>
      `;
    }).join('');
  }

  function renderRoute() {
    setFloatMode('none');
    const D = t();
    document.documentElement.setAttribute('data-lang', lang);
    document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-CN' : 'en');
    document.body.classList.toggle('viewing-case', currentRoute.view === 'work');
    document.body.classList.toggle('viewing-contact', currentRoute.view === 'contact');
    document.title = currentRoute.view !== 'home'
      ? `${routeLabel(currentRoute)} — ${D.pageTitle}`
      : D.pageTitle;

    // Update fixed side-nav static i18n & floating/drawer language controls
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.dataset.i18n;
      if (D[key] !== undefined) el.textContent = D[key];
    });
    document.querySelectorAll('[data-lang-opt]').forEach((el) => {
      el.classList.toggle('is-active', el.dataset.langOpt === lang);
    });
    document.querySelectorAll('#fixedNavLinks .fixed-nav-item').forEach((item) => {
      const key = item.dataset.navKey;
      const active = (currentRoute.view === 'home' && key === 'home')
        || ((currentRoute.view === 'work' || currentRoute.view === 'works') && key === 'work')
        || (currentRoute.view === 'about' && key === 'about')
        || (currentRoute.view === 'contact' && key === 'contact');
      item.classList.toggle('is-active', active);
    });

    renderFloatingWorkSlides();

    if (pageRoot) {
      if (currentRoute.view === 'work') {
        pageRoot.innerHTML = buildCaseHTML(currentRoute.id);
      } else if (currentRoute.view === 'works') {
        pageRoot.innerHTML = buildWorksHTML();
      } else if (currentRoute.view === 'about') {
        pageRoot.innerHTML = buildAboutHTML();
      } else if (currentRoute.view === 'contact') {
        pageRoot.innerHTML = buildContactHTML();
      } else {
        pageRoot.innerHTML = buildHomeHTML();
      }
    }

    // Bind /work filter pills & list/grid toggle (smooth archive transition without re-animating header)
    document.querySelectorAll('[data-work-filter]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (workFilter === (btn.dataset.workFilter || 'all')) return;
        workFilter = btn.dataset.workFilter || 'all';
        updateWorksArchiveSmooth();
      });
    });
    document.querySelectorAll('[data-work-view]').forEach((btn) => {
      btn.addEventListener('click', () => {
        if (workViewMode === (btn.dataset.workView || 'list')) return;
        workViewMode = btn.dataset.workView || 'list';
        updateWorksArchiveSmooth();
      });
    });

    // Bind /contact form submit (opens mailto + copies structured message to clipboard)
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
      contactForm.addEventListener('submit', (ev) => {
        ev.preventDefault();
        const fd = new FormData(contactForm);
        const name = String(fd.get('name') || '').trim();
        const email = String(fd.get('email') || '').trim();
        const org = String(fd.get('org') || '').trim();
        const topic = String(fd.get('topic') || '').trim();
        const msg = String(fd.get('message') || '').trim();
        const subject = encodeURIComponent(`[Portfolio] ${topic || 'AI PM / Collaboration'} — ${name || 'Visitor'}`);
        const bodyText = `Name: ${name}\nEmail: ${email}\nOrg: ${org}\nTopic: ${topic}\n\n${msg}`;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(bodyText).catch(() => {});
        }
        showToast(D.contactSentToast);
        window.location.href = `mailto:369805210@qq.com?subject=${subject}&body=${encodeURIComponent(bodyText)}`;
      });
    }

    const stackGal = document.getElementById('stackGallery');
    if (stackGal) updateStackGallery(stackGal);

    const playDemo = document.getElementById('playWalkthrough');
    if (playDemo) {
      const video = document.querySelector('#walkthrough video');
      playDemo.addEventListener('click', () => {
        const laptop = document.getElementById('walkthrough');
        // Keep the full heading in view when it fits, otherwise frame just the laptop.
        const heading = laptop.previousElementSibling;
        const headerHeight = laptop.offsetTop - heading.offsetTop;
        const freeSpace = window.innerHeight - laptop.offsetHeight;
        const inset = freeSpace >= headerHeight + 112
          ? headerHeight + Math.min(96, Math.max(76, (freeSpace - headerHeight) / 2))
          : Math.min(48, Math.max(0, freeSpace / 2));
        scrollSmoothToElement('#walkthrough', inset);
        video.play().catch(() => video.focus({ preventScroll: true }));
      });
    }

    // Bind Home Recent Work 3-layer hover
    const workList = document.getElementById('workList');
    if (workList) {
      workList.onpointerleave = () => setFloatMode('none');
      workList.querySelectorAll('.work-item').forEach((li) => {
        li.addEventListener('pointerenter', () => setFloatMode('work', Number(li.dataset.workIdx)));
      });
    }

    // Bind Case Study Next-Case floating cursor
    const nextCaseBtn = document.getElementById('nextCaseBtn');
    if (nextCaseBtn) {
      nextCaseBtn.addEventListener('pointerenter', () => setFloatMode('next'));
      nextCaseBtn.addEventListener('pointerleave', () => setFloatMode('none'));
    }

    // Bind Case Study 6-module tour switcher
    document.querySelectorAll('[data-tour-switch]').forEach((btn) => {
      btn.addEventListener('click', () => activateCaseTour(btn.dataset.tourSwitch, false));
    });

    // Bind Case Study dark interactive multi-screen Retina switcher
    document.querySelectorAll('[data-screen-switch]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const w = D.works.find((x) => x.id === currentRoute.id);
        const items = w && w.mediaShowcase && w.mediaShowcase.screenTours && w.mediaShowcase.screenTours.items;
        if (!items) return;
        const item = items.find((it) => it.id === btn.dataset.screenSwitch);
        if (!item) return;
        const stage = document.getElementById('screenTourStage');
        if (stage) {
          stage.querySelectorAll('[data-screen-switch]').forEach((b) => {
            b.classList.toggle('is-active', b.dataset.screenSwitch === item.id);
            b.setAttribute('aria-pressed', String(b.dataset.screenSwitch === item.id));
          });
        }
        const img = document.getElementById('screenTourImg');
        const frame = document.getElementById('screenTourFrame');
        const title = document.getElementById('screenTourTitle');
        const desc = document.getElementById('screenTourDesc');
        if (img) { img.src = item.img; img.alt = item.caption; }
        if (frame) { frame.dataset.zoomSrc = item.img; frame.dataset.zoomCaption = item.caption; }
        if (title) title.textContent = item.title;
        if (desc) desc.textContent = item.desc;
      });
    });

    // Bind Mobile Horizontal Reel native swipe sync (<= 1024px) & interactive dock scrubbing
    const reelWin = document.getElementById('mobileReelWindow');
    const reelStageEl = document.getElementById('mobileScrollStage');
    const reelDockEl = document.getElementById('mobileReelDock');
    if (reelStageEl) {
      // Position liquid pill immediately on mount & after fonts/resize settle
      requestAnimationFrame(() => updateMobileReelControls(reelStageEl, 0, parseInt(reelStageEl.dataset.reelCount || '5', 10), false));
    }
    if (reelDockEl && reelStageEl) {
      let draggingDock = false;
      let dockStartX = 0;
      let dockMoved = false;
      const scrubToClientX = (clientX) => {
        const tabs = Array.from(reelDockEl.querySelectorAll('.reel-dock-tab'));
        if (tabs.length < 2) return;
        const firstR = tabs[0].getBoundingClientRect();
        const lastR = tabs[tabs.length - 1].getBoundingClientRect();
        const minX = firstR.left + firstR.width / 2;
        const maxX = lastR.left + lastR.width / 2;
        const ratio = Math.max(0, Math.min(1, (clientX - minX) / Math.max(1, maxX - minX)));
        scrollMobileReelToRatio(ratio);
      };
      reelDockEl.addEventListener('pointerdown', (e) => {
        if (window.innerWidth <= 1024 || e.button !== 0) return;
        draggingDock = true;
        dockMoved = false;
        dockStartX = e.clientX;
        reelDockEl.setPointerCapture(e.pointerId);
      });
      reelDockEl.addEventListener('pointermove', (e) => {
        if (!draggingDock) return;
        if (!dockMoved && Math.abs(e.clientX - dockStartX) > 6) {
          dockMoved = true;
          reelDockEl.classList.add('is-scrubbing');
        }
        if (dockMoved) scrubToClientX(e.clientX);
      });
      const endDockDrag = (e) => {
        if (!draggingDock) return;
        draggingDock = false;
        reelDockEl.classList.remove('is-scrubbing');
        if (reelDockEl.hasPointerCapture && reelDockEl.hasPointerCapture(e.pointerId)) {
          reelDockEl.releasePointerCapture(e.pointerId);
        }
        if (dockMoved) {
          reelDockEl.dataset.suppressClickUntil = String(Date.now() + 120);
        }
      };
      reelDockEl.addEventListener('pointerup', endDockDrag);
      reelDockEl.addEventListener('pointercancel', endDockDrag);
    }
    if (reelWin && reelStageEl) {
      let swipeRaf = 0;
      reelWin.addEventListener('scroll', () => {
        if (window.innerWidth > 1024 || swipeRaf) return;
        swipeRaf = requestAnimationFrame(() => {
          swipeRaf = 0;
          const cards = Array.from(reelStageEl.querySelectorAll('.mobile-reel-card'));
          if (!cards.length) return;
          const winRect = reelWin.getBoundingClientRect();
          const centerX = winRect.left + winRect.width / 2;
          let bestIdx = 0;
          let bestDist = Infinity;
          cards.forEach((c, i) => {
            const r = c.getBoundingClientRect();
            const d = Math.abs((r.left + r.width / 2) - centerX);
            if (d < bestDist) { bestDist = d; bestIdx = i; }
          });
          reelStageEl.dataset.activeIdx = String(bestIdx);
          cards.forEach((c, i) => c.classList.toggle('is-focused', i === bestIdx));
          updateMobileReelControls(reelStageEl, bestIdx, cards.length, true);
        });
      }, { passive: true });
    }

    // Bind Scroll Reveal
    const revealEls = Array.from(document.querySelectorAll('.reveal-up'));
    if ('IntersectionObserver' in window && revealEls.length) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.15 });
      revealEls.forEach((el) => io.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add('is-visible'));
    }

    observeAutoVideos();
    refreshMagnetics();
    updateAllClocks();

    if (!isTransitioning) {
      triggerOnceIn();
    }
  }

  /* ==================== 8. Unified Master 60/120fps Loop (Works Across All Pages) ==================== */
  let marqueeX = 0;
  let marqueeDir = -1;
  let lastFrameTime = performance.now();

  function stepPageParallax(sy, velocity) {
    const vh = window.innerHeight || 800;
    const isDesktop = window.innerWidth > 1024;

    // 1) Floating Hamburger exact 30% vh trigger
    document.body.classList.toggle('scrolled', sy > vh * 0.3);

    const heroSection = document.getElementById('hero');
    const curveTrigger = document.getElementById('footerCurveTrigger');
    const cinemaSection = document.querySelector('.block-cinema');
    const inDarkHero = heroSection ? heroSection.getBoundingClientRect().bottom > 80 : false;
    const inDarkFooter = curveTrigger ? curveTrigger.getBoundingClientRect().top < 90 : false;
    const inDarkContact = currentRoute.view === 'contact';
    const inDarkCinema = cinemaSection
      ? (cinemaSection.getBoundingClientRect().top < 80 && cinemaSection.getBoundingClientRect().bottom > 80)
      : false;
    document.body.classList.toggle('on-dark-surface', inDarkHero || inDarkFooter || inDarkCinema || inDarkContact);

    // 0) Auto-dismiss floating preview if user scrolled past its trigger zone without moving pointer
    if (floatImage && floatImage.classList.contains('is-active')) {
      const wl = document.getElementById('workList');
      if (!wl) {
        setFloatMode('none');
      } else {
        const wr = wl.getBoundingClientRect();
        if (mouseY < wr.top || mouseY > wr.bottom || mouseX < wr.left || mouseX > wr.right) {
          setFloatMode('none');
        }
      }
    } else if (floatBtn && floatBtn.classList.contains('is-active') && currentRoute.view === 'work') {
      const nb = document.getElementById('nextCaseBtn');
      if (!nb) {
        setFloatMode('none');
      } else {
        const nr = nb.getBoundingClientRect();
        if (mouseY < nr.top || mouseY > nr.bottom) setFloatMode('none');
      }
    }

    // 2) Home Hero portrait depth + globe
    if (heroSection) {
      const heroRect = heroSection.getBoundingClientRect();
      if (heroRect.bottom > -100) {
        const heroProgress = Math.max(0, Math.min(1.2, sy / vh));
        const frame = document.getElementById('heroPortraitFrame');
        if (frame && isDesktop && frame.classList.contains('is-entered')) {
          frame.style.transform = `translate3d(0, calc(-2vh + ${(sy * 0.24).toFixed(1)}px), 0) scale(${(1 + heroProgress * 0.035).toFixed(4)})`;
        }
        const globe = document.getElementById('heroGlobe');
        if (globe) globe.style.transform = `rotateZ(${(heroProgress * 45).toFixed(1)}deg)`;
      }
    }

    // 3) Intro "About me" orb float
    const introSection = document.getElementById('aboutIntro');
    const aboutOrb = document.getElementById('aboutOrbParallax');
    if (introSection && aboutOrb && isDesktop) {
      const rect = introSection.getBoundingClientRect();
      if (rect.top < vh && rect.bottom > 0) {
        const prog = (vh - rect.top) / (vh + rect.height);
        aboutOrb.style.transform = `translate3d(0, ${((0.5 - prog) * 115).toFixed(1)}px, 0)`;
      }
    }

    // 3b) 1:1 Dennis Snellenberg Split-Line & Slow Fade-In Scroll Triggers (play on enter, reset when scrolled back above)
    document.querySelectorAll('.span-lines-animate').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 0.98 && r.bottom > 0) {
        if (!el.classList.contains('is-inview')) {
          el.classList.remove('is-reset');
          el.classList.add('is-inview');
        }
      } else if (r.top >= vh + 24) {
        if (el.classList.contains('is-inview')) {
          el.classList.add('is-reset');
          el.classList.remove('is-inview');
        }
      }
    });
    document.querySelectorAll('.fade-in-animate').forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh * 1.08 && r.bottom > 0) {
        if (!el.classList.contains('is-inview')) {
          el.classList.remove('is-reset');
          el.classList.add('is-inview');
        }
      } else if (r.top >= vh * 1.12 + 24) {
        if (el.classList.contains('is-inview')) {
          el.classList.add('is-reset');
          el.classList.remove('is-inview');
        }
      }
    });

    // 4) Dual-row horizontal gallery parallax
    const gallery = document.getElementById('gallery');
    const row1 = document.getElementById('galleryRow1');
    const row2 = document.getElementById('galleryRow2');
    if (gallery && row1 && row2 && isDesktop) {
      const rect = gallery.getBoundingClientRect();
      if (rect.top < vh && rect.bottom > 0) {
        const prog = (vh - rect.top) / (vh + rect.height);
        const shiftX = (prog - 0.5) * 170;
        row1.style.transform = `translate3d(${(-shiftX).toFixed(1)}px, 0, 0)`;
        row2.style.transform = `translate3d(${shiftX.toFixed(1)}px, 0, 0)`;
      }
    }

    const stackGal = document.getElementById('stackGallery');
    if (stackGal) updateStackGallery(stackGal);

    // 5) Scroll-driven phone reel and dock
    if (isDesktop) {
      const reelStage = document.getElementById('mobileScrollStage');
      const reelTrack = document.getElementById('mobileReelTrack');
      if (reelStage && reelTrack) {
        const REEL_DWELL = 0.12;
        const sRect = reelStage.getBoundingClientRect();
        const scrollable = Math.max(1, reelStage.offsetHeight - vh);
        const rawProg = Math.max(0, Math.min(1, -sRect.top / scrollable));
        const prog = Math.max(0, Math.min(1, (rawProg - REEL_DWELL) / (1 - REEL_DWELL * 2)));

        // Subtle aura breathing during entry/exit dwell (never scale the phone itself so text & UI stay 1:1 razor sharp)
        let auraScale = 1;
        if (rawProg < REEL_DWELL) {
          auraScale = 0.92 + (rawProg / REEL_DWELL) * 0.08;
        } else if (rawProg > 1 - REEL_DWELL) {
          auraScale = 1 - ((rawProg - (1 - REEL_DWELL)) / REEL_DWELL) * 0.08;
        }

        const maxShift = Math.max(0, reelTrack.scrollWidth - window.innerWidth);
        const shiftX = Math.round(prog * maxShift);
        reelTrack.style.transform = shiftX === 0 ? 'none' : `translateX(${-shiftX}px)`;

        const cards = reelTrack.querySelectorAll('.mobile-reel-card');
        const count = cards.length;
        const activeFloat = prog * Math.max(1, count - 1);
        const activeIdx = Math.round(activeFloat);
        reelStage.dataset.activeIdx = String(activeIdx);

        cards.forEach((card, i) => {
          const signedDist = i - activeFloat;
          const absDist = Math.abs(signedDist);
          // Snap centered active phone to transform: none so Chromium renders native HiDPI text & Retina UI with zero 3D texture blur
          if (absDist < 0.025) {
            card.style.transform = 'none';
            card.style.opacity = '1';
          } else {
            const focus = Math.max(0, 1 - absDist * 0.62);
            const scale = 0.89 + focus * 0.11;
            const liftY = Math.round((1 - focus) * 18);
            const rotY = Math.max(-10, Math.min(10, -signedDist * 5.2));
            const opa = 0.42 + focus * 0.58;
            card.style.transform = `perspective(1400px) translate3d(0, ${liftY}px, 0) scale(${scale.toFixed(4)}) rotateY(${rotY.toFixed(2)}deg)`;
            card.style.opacity = opa.toFixed(3);
          }
          card.classList.toggle('is-focused', i === activeIdx);
        });

        const aura = document.getElementById('mobileStageAura');
        if (aura) {
          const auraX = (prog - 0.5) * 48;
          aura.style.transform = `translate3d(calc(-50% + ${auraX.toFixed(1)}px), -50%, 0) scale(${auraScale.toFixed(3)})`;
        }

        updateMobileReelControls(reelStage, activeFloat, count, false);
      }
    }

    // 6) Curved white-to-dark wipe + Dark footer curtain rise + horizontal Contact orb
    const roundedWrap = document.getElementById('roundedDivWrap');
    const footerWrap = document.getElementById('contact');
    const footerInner = document.getElementById('footerParallaxInner');
    const footerOrb = document.getElementById('footerOrbParallax');
    const footerArrow = document.getElementById('footerArrow');

    if (curveTrigger && roundedWrap) {
      const curveRect = curveTrigger.getBoundingClientRect();
      const ratio = Math.min(1, Math.max(0, curveRect.top / vh));
      const maxH = window.innerWidth > 720 ? 10 : 5;
      roundedWrap.style.height = (ratio * maxH).toFixed(2) + 'vh';

      if (footerWrap && footerInner && isDesktop) {
        const fRect = footerWrap.getBoundingClientRect();
        const reveal = Math.min(1, Math.max(0, (vh - fRect.top) / Math.max(1, fRect.height)));
        footerInner.style.transform = `translate3d(0, ${((1 - reveal) * -145).toFixed(1)}px, 0)`;
        if (footerOrb) {
          footerOrb.style.transform = `translate3d(${((1 - reveal) * 78 - 18).toFixed(1)}px, 0, 0)`;
        }
        if (footerArrow) {
          footerArrow.style.transform = `rotate(${((1 - reveal) * 18).toFixed(1)}deg)`;
        }
      }
    }

    if (Math.abs(velocity) > 0.15) {
      marqueeDir = velocity > 0 ? -1 : 1;
    }
  }

  function mainLoop(now) {
    const dt = Math.min(0.05, Math.max(0.001, (now - lastFrameTime) / 1000));
    lastFrameTime = now;
    const frameScale = dt * 60;

    // A) Inertia smooth scroll
    const prevSmooth = smoothScroll;
    if (isWheelActive && !prefersReducedMotion && !isTouchDevice() && !isTransitioning) {
      const alpha = 1 - Math.pow(1 - 0.095, frameScale);
      const diff = targetScroll - smoothScroll;
      if (Math.abs(diff) < 0.25) {
        smoothScroll = targetScroll;
        isWheelActive = false;
      } else {
        smoothScroll += diff * alpha;
      }
      isProgrammaticScroll = true;
      window.scrollTo(0, smoothScroll);
    } else {
      smoothScroll = window.scrollY || 0;
      targetScroll = smoothScroll;
    }
    smoothVelocity = (smoothScroll - prevSmooth) / Math.max(0.2, frameScale);

    // B) Multi-page parallax
    stepPageParallax(smoothScroll, smoothVelocity);

    // C) Giant marquee on Home
    const marqueeTrack = document.getElementById('marqueeTrack');
    const marqueeA = document.getElementById('marqueeA');
    if (marqueeTrack && marqueeA) {
      const halfWidth = marqueeA.offsetWidth || 1200;
      const velBoost = Math.min(22, Math.abs(smoothVelocity) * 0.42);
      marqueeX += marqueeDir * (1.05 + velBoost) * frameScale;
      if (marqueeX <= -halfWidth) marqueeX += halfWidth;
      if (marqueeX >= 0) marqueeX -= halfWidth;
      marqueeTrack.style.transform = `translate3d(${marqueeX.toFixed(1)}px, 0, 0)`;
    }

    // D) 3-layer staggered cursor tracking (/12, /7, /6)
    const aImg = 1 - Math.pow(1 - 1 / 12, frameScale);
    const aBtn = 1 - Math.pow(1 - 1 / 7, frameScale);
    const aLbl = 1 - Math.pow(1 - 1 / 6, frameScale);

    imgX += (mouseX - imgX) * aImg;
    imgY += (mouseY - imgY) * aImg;
    btnX += (mouseX - btnX) * aBtn;
    btnY += (mouseY - btnY) * aBtn;
    lblX += (mouseX - lblX) * aLbl;
    lblY += (mouseY - lblY) * aLbl;

    if (floatImage) { floatImage.style.left = imgX.toFixed(1) + 'px'; floatImage.style.top = imgY.toFixed(1) + 'px'; }
    if (floatBtn) { floatBtn.style.left = btnX.toFixed(1) + 'px'; floatBtn.style.top = btnY.toFixed(1) + 'px'; }
    if (floatLabel) { floatLabel.style.left = lblX.toFixed(1) + 'px'; floatLabel.style.top = lblY.toFixed(1) + 'px'; }

    // E) Harmonic spring magnetics
    stepMagnetics(dt);

    requestAnimationFrame(mainLoop);
  }
  requestAnimationFrame(mainLoop);

  /* ==================== 9. Global Event Delegation (Routing, Nav, Language, Copy) ==================== */
  const hamburgerWrap = document.getElementById('hamburgerWrap');
  const hamburgerBtn = document.getElementById('hamburgerBtn');
  const fixedNav = document.getElementById('fixedNav');
  const fixedNavBack = document.getElementById('fixedNavBack');

  function setMenuOpen(open) {
    if (fixedNav && fixedNavBack && hamburgerWrap) {
      if (open) setFloatMode('none');
      fixedNav.classList.toggle('is-open', open);
      fixedNavBack.classList.toggle('is-open', open);
      hamburgerWrap.classList.toggle('is-open', open);
      document.body.classList.toggle('nav-active', open);
      fixedNav.setAttribute('aria-hidden', String(!open));
    }
  }

  if (hamburgerBtn) {
    hamburgerBtn.addEventListener('click', () => {
      setMenuOpen(!(fixedNav && fixedNav.classList.contains('is-open')));
    });
  }
  if (fixedNavBack) fixedNavBack.addEventListener('click', () => setMenuOpen(false));

  // 1:1 Retina Media Zoom Lightbox
  const mediaLightbox = document.getElementById('mediaLightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  function openLightbox(src, caption) {
    if (!mediaLightbox || !lightboxImg) return;
    lightboxImg.src = src;
    lightboxImg.alt = caption || '';
    if (lightboxCaption) lightboxCaption.textContent = caption || '';
    mediaLightbox.classList.add('is-open');
    mediaLightbox.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }
  function closeLightbox() {
    if (!mediaLightbox) return;
    mediaLightbox.classList.remove('is-open');
    mediaLightbox.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
    if (lightboxImg) {
      setTimeout(() => {
        if (!mediaLightbox.classList.contains('is-open')) {
          lightboxImg.removeAttribute('src');
        }
      }, 260);
    }
  }
  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (mediaLightbox) {
    mediaLightbox.addEventListener('click', (e) => {
      if (e.target === mediaLightbox) closeLightbox();
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      setMenuOpen(false);
      closeLightbox();
    }
  });

  function toggleLang() {
    lang = lang === 'zh' ? 'en' : 'zh';
    const url = new URL(location.href);
    if (url.searchParams.has('lang')) {
      url.searchParams.set('lang', lang);
      history.replaceState(null, '', url);
    }
    try { localStorage.setItem('lrt-lang-v2', lang); } catch {}
    renderRoute();
  }
  const drawerLangToggle = document.getElementById('drawerLangToggle');
  if (drawerLangToggle) drawerLangToggle.addEventListener('click', toggleLang);

  const toast = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toast) return;
    toast.textContent = msg;
    toast.classList.add('is-shown');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toast.classList.remove('is-shown'), 2200);
  }
  function copyText(value) {
    const msg = `${t().copiedPrefix}${value}`;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(value).then(() => showToast(msg)).catch(() => fallbackCopy(value, msg));
    } else {
      fallbackCopy(value, msg);
    }
  }
  function fallbackCopy(text, msg) {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch {}
    document.body.removeChild(ta);
    showToast(msg);
  }

  function updateMobileReelControls(reelStage, activeFloat, count, centerTabOnMobile) {
    const clampedFloat = Math.max(0, Math.min(Math.max(0, count - 1), activeFloat));
    const activeIdx = Math.round(clampedFloat);

    // 1) Odometer vertical rolling digits
    const digitStrip = document.getElementById('mobileReelDigitStrip');
    if (digitStrip) {
      digitStrip.style.transform = `translate3d(0, ${-activeIdx * 20}px, 0)`;
    }
    const prevBtn = document.getElementById('mobileReelPrev');
    const nextBtn = document.getElementById('mobileReelNext');
    if (prevBtn) prevBtn.classList.toggle('is-disabled', activeIdx <= 0);
    if (nextBtn) nextBtn.classList.toggle('is-disabled', activeIdx >= count - 1);

    // 2) Liquid sliding pill inside floating frosted glass dock
    const dock = document.getElementById('mobileReelDock');
    const pill = document.getElementById('mobileReelDockPill');
    if (!dock) return;
    const tabs = Array.from(dock.querySelectorAll('.reel-dock-tab'));
    if (!tabs.length) return;

    tabs.forEach((tab, i) => {
      const isAct = i === activeIdx;
      tab.classList.toggle('is-active', isAct);
      tab.setAttribute('aria-selected', String(isAct));
    });

    if (pill) {
      const i0 = Math.floor(clampedFloat);
      const i1 = Math.min(tabs.length - 1, i0 + 1);
      const frac = clampedFloat - i0;
      const eased = frac < 0.5 ? 2 * frac * frac : 1 - Math.pow(-2 * frac + 2, 2) / 2;
      const t0 = tabs[i0];
      const t1 = tabs[i1];
      if (t0 && t1) {
        const left = t0.offsetLeft + (t1.offsetLeft - t0.offsetLeft) * eased;
        const width = t0.offsetWidth + (t1.offsetWidth - t0.offsetWidth) * eased;
        const stretch = Math.sin(frac * Math.PI) * 6;
        pill.style.transform = `translate3d(${(left - stretch * 0.5).toFixed(1)}px, 0, 0)`;
        pill.style.width = `${(width + stretch).toFixed(1)}px`;
        pill.style.opacity = '1';
      }
    }

    if (centerTabOnMobile && tabs[activeIdx]) {
      const tEl = tabs[activeIdx];
      const targetLeft = tEl.offsetLeft - (dock.clientWidth - tEl.offsetWidth) / 2;
      dock.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }

  function scrollMobileReelToRatio(ratio) {
    const stage = document.getElementById('mobileScrollStage');
    if (!stage) return;
    const REEL_DWELL = 0.12;
    const clampedRatio = Math.max(0, Math.min(1, ratio));
    const mappedRatio = REEL_DWELL + clampedRatio * (1 - REEL_DWELL * 2);
    const vh = window.innerHeight || 800;
    const stageTop = stage.getBoundingClientRect().top + (window.scrollY || 0);
    const scrollable = Math.max(1, stage.offsetHeight - vh);
    const destY = Math.max(0, Math.min(maxScrollY(), stageTop + mappedRatio * scrollable));
    if (!prefersReducedMotion && !isTouchDevice()) {
      targetScroll = destY;
      isWheelActive = true;
    } else {
      window.scrollTo({ top: destY, behavior: prefersReducedMotion ? 'instant' : 'smooth' });
    }
  }

  function scrollMobileReelToIndex(idx) {
    const stage = document.getElementById('mobileScrollStage');
    if (!stage) return;
    const count = parseInt(stage.dataset.reelCount || '6', 10);
    const clamped = Math.max(0, Math.min(count - 1, idx));
    if (window.innerWidth <= 1024) {
      const card = stage.querySelector(`.mobile-reel-card[data-reel-idx="${clamped}"]`);
      if (card) card.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      return;
    }
    const ratio = count > 1 ? clamped / (count - 1) : 0;
    scrollMobileReelToRatio(ratio);
  }

  document.addEventListener('click', (e) => {
    // -1) Mobile Horizontal Reel controls (tabs, prev/next arrows, clicking side phone to focus vs centered phone to zoom)
    const reelGoto = e.target.closest('[data-reel-goto]');
    if (reelGoto) {
      const dock = document.getElementById('mobileReelDock');
      if (dock && Number(dock.dataset.suppressClickUntil || 0) > Date.now()) {
        e.preventDefault();
        return;
      }
      e.preventDefault();
      scrollMobileReelToIndex(parseInt(reelGoto.dataset.reelGoto || '0', 10));
      return;
    }
    const reelStep = e.target.closest('[data-reel-step]');
    if (reelStep) {
      e.preventDefault();
      const stage = document.getElementById('mobileScrollStage');
      const cur = parseInt((stage && stage.dataset.activeIdx) || '0', 10);
      scrollMobileReelToIndex(cur + parseInt(reelStep.dataset.reelStep || '0', 10));
      return;
    }
    const reelCard = e.target.closest('.mobile-reel-card');
    if (reelCard) {
      const idx = parseInt(reelCard.dataset.reelIdx || '0', 10);
      const mockup = reelCard.querySelector('.iphone-mockup');
      if (reelCard.classList.contains('is-focused') && mockup && mockup.dataset.zoomSrc) {
        e.preventDefault();
        openLightbox(mockup.dataset.zoomSrc, mockup.dataset.zoomCaption || '');
      } else {
        e.preventDefault();
        scrollMobileReelToIndex(idx);
      }
      return;
    }
    // 0) 1:1 Retina Zoom Lightbox
    const zoomEl = e.target.closest('.js-zoomable');
    if (zoomEl && zoomEl.dataset.zoomSrc) {
      e.preventDefault();
      openLightbox(zoomEl.dataset.zoomSrc, zoomEl.dataset.zoomCaption || '');
      return;
    }
    // 1) Open menu trigger (mobile top-right "• Menu")
    if (e.target.closest('[data-open-menu]')) {
      e.preventDefault();
      setMenuOpen(true);
      return;
    }
    // 1b) Language toggle
    if (e.target.closest('[data-lang-toggle]')) {
      e.preventDefault();
      toggleLang();
      return;
    }
    // 2) Copy to clipboard
    const copyEl = e.target.closest('[data-copy]');
    if (copyEl) {
      e.preventDefault();
      copyText(copyEl.dataset.copy);
      return;
    }
    // 3) Same-page smooth scroll anchor
    const localScroll = e.target.closest('[data-local-scroll]');
    if (localScroll) {
      e.preventDefault();
      setMenuOpen(false);
      scrollSmoothToElement(localScroll.dataset.localScroll);
      return;
    }
    // 4) SPA Curved Curtain Route Navigation
    const routeEl = e.target.closest('[data-route]');
    if (routeEl) {
      e.preventDefault();
      const raw = routeEl.dataset.route;
      let next = { view: 'home' };
      if (raw === '/work') next = { view: 'works' };
      else if (raw === '/about') next = { view: 'about' };
      else if (raw === '/contact') next = { view: 'contact' };
      else if (raw.startsWith('/work/')) next = { view: 'work', id: raw.replace('/work/', '') };
      runCurvedTransition(next, {
        scrollTo: routeEl.dataset.scrollTarget || null,
        tourId: routeEl.dataset.tourId || null
      });
    }
  });

  /* ==================== 10. Live Shenzhen GMT+8 Clocks ==================== */
  function updateAllClocks() {
    const els = document.querySelectorAll('.local-time-clock');
    if (!els.length) return;
    let label = 'GMT+8';
    try {
      const timeStr = new Intl.DateTimeFormat('en-US', {
        timeZone: 'Asia/Shanghai',
        hour: '2-digit',
        minute: '2-digit',
        hour12: true
      }).format(new Date());
      label = `${timeStr} GMT+8`;
    } catch {}
    els.forEach((el) => { el.textContent = label; });
  }
  setInterval(updateAllClocks, 15000);

  // Initial mount with Dennis curved opening preloader (once per session)
  runOpeningPreloader();
})();
