/* ==========================================================================
   KINETIC MOTION ENGINE — Lando Norris Editorial Motorsport Choreography
   Author: motion-js | Zero dependencies | Single unified 60fps rAF loop
   Coexists seamlessly with app.js (preloader, reticle cursor, marquee,
   dual-mode ARC/GaN hero canvas, drawer, sticky track, SVG signatures)
   and pairs 1:1 with motion-pack.css.
   ========================================================================== */
(() => {
  "use strict";

  if (window.__KM_MOTION_INIT__) return;
  window.__KM_MOTION_INIT__ = true;

  const docEl = document.documentElement;
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  const clamp = (v, lo, hi) => (v < lo ? lo : v > hi ? hi : v);
  const clamp01 = (v) => (v < 0 ? 0 : v > 1 ? 1 : v);
  const lerp = (a, b, t) => a + (b - a) * t;
  const eps = (a, b, e = 0.002) => Math.abs(a - b) < e;

  /* ------------------------------------------------------------------------
     State registries (all continuous physics run in one 60fps rAF loop)
     ------------------------------------------------------------------------ */
  const kineticTexts = [];
  const curtainItems = [];
  const parallaxItems = [];
  const watermarkItems = [];
  const tiltItems = [];
  const magneticItems = [];
  const dividerItems = [];
  const countupItems = [];
  const activeCounters = new Set();
  const staggerContainers = [];
  const clipRevealItems = [];
  let timelineState = null;

  let navIndicatorState = null;
  let lapRailState = null;
  let hoverPreviewState = null;
  let heroGridState = null;

  let themeSections = [];
  let topbarEl = null;
  let navDrawerEl = null;

  // Global scroll velocity & progress state
  let lastScrollY = window.scrollY;
  let targetScrollVel = 0;
  let smoothScrollVel = 0;
  let lastWrittenScrollVel = null;
  let scrollActivityUntil = 0;

  // Preloader gate (so hero split-text, curtains & counters fire right as curtain lifts)
  let introReleased = false;
  const pendingIntroCallbacks = [];

  function runAfterIntro(fn) {
    if (introReleased) fn();
    else pendingIntroCallbacks.push(fn);
  }

  function releaseIntro() {
    if (introReleased) return;
    introReleased = true;
    while (pendingIntroCallbacks.length) {
      const cb = pendingIntroCallbacks.shift();
      try { cb(); } catch (_) {}
    }
  }

  function watchPreloader() {
    const pre = document.getElementById("preloader");
    if (prefersReduced || !pre || pre.classList.contains("is-done")) {
      releaseIntro();
      return;
    }
    const done = () => {
      obs.disconnect();
      clearTimeout(fallbackTimer);
      setTimeout(releaseIntro, 85);
    };
    const obs = new MutationObserver(() => {
      if (pre.classList.contains("is-done")) done();
    });
    obs.observe(pre, { attributes: true, attributeFilter: ["class"] });
    const fallbackTimer = setTimeout(releaseIntro, 950);
  }

  /* ------------------------------------------------------------------------
     Helper: Auto-enhance fallback tagging without double-binding
     ------------------------------------------------------------------------ */
  function queryUnique(primarySelector, fallbackSelector, filterFn) {
    const seen = new Set();
    const out = [];
    const add = (el) => {
      if (!el || seen.has(el)) return;
      if (filterFn && !filterFn(el)) return;
      seen.add(el);
      out.push(el);
    };
    if (primarySelector) document.querySelectorAll(primarySelector).forEach(add);
    if (fallbackSelector) document.querySelectorAll(fallbackSelector).forEach(add);
    return out;
  }

  /* ------------------------------------------------------------------------
     MODULE 1: Masked Kinetic Split-Word Headlines + Bulletproof 中 / EN i18n
     ------------------------------------------------------------------------ */
  const CJK_TEST_RE = /[\u3000-\u303F\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF]/;
  const CJK_SEG_RE =
    /[（《「【“‘]?[\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF]{1,2}[，。、：；！？）》」】”’·—…]?|[^\s\u3000-\u303F\u3400-\u4DBF\u4E00-\u9FFF\uF900-\uFAFF\uFF00-\uFFEF]+[，。、：；！？）》」】”’]?|[\u3000-\u303F\uFF00-\uFFEF]|./g;
  const PUNCT_ONLY_RE = /^[，。、：；！？）》」】”’,.!?;:]+$/;

  function tokenizeSegment(segment) {
    if (!segment) return [];
    if (!CJK_TEST_RE.test(segment)) return [segment];
    return segment.match(CJK_SEG_RE) || [segment];
  }

  function unwrapExistingMasks(root) {
    // Re-merge any .km-punct-pair wrappers before unwrapping individual word masks
    root.querySelectorAll(".km-punct-pair").forEach((pair) => {
      const prevEl =
        pair.previousSibling && pair.previousSibling.nodeType === Node.ELEMENT_NODE
          ? pair.previousSibling
          : null;
      const cloneEl = pair.querySelector(":scope > [data-km-pair-clone='1']");
      if (cloneEl && prevEl && prevEl.tagName === cloneEl.tagName) {
        prevEl.style.removeProperty("padding-right");
        while (cloneEl.firstChild) prevEl.appendChild(cloneEl.firstChild);
        cloneEl.remove();
      }
      while (pair.firstChild) pair.parentNode.insertBefore(pair.firstChild, pair);
      pair.remove();
    });

    const masks = root.querySelectorAll(".km-word-mask");
    masks.forEach((mask) => {
      const txt = document.createTextNode(mask.textContent || "");
      mask.replaceWith(txt);
    });
    root.normalize();
  }

  function pairOrphanPunctuation(root) {
    const masks = Array.from(root.querySelectorAll(".km-word-mask"));
    for (let i = 0; i < masks.length; i++) {
      const punctMask = masks[i];
      if (!punctMask.parentNode || punctMask.closest(".km-punct-pair")) continue;
      if (!PUNCT_ONLY_RE.test(punctMask.textContent || "")) continue;

      // Locate immediately preceding non-empty sibling (do not glue across spaces)
      let prev = punctMask.previousSibling;
      while (prev && prev.nodeType === Node.TEXT_NODE && prev.nodeValue === "") {
        prev = prev.previousSibling;
      }
      if (!prev || prev.nodeType !== Node.ELEMENT_NODE) continue;

      const pair = document.createElement("span");
      pair.className = "km-punct-pair";
      pair.style.whiteSpace = "nowrap";

      if (prev.classList.contains("km-word-mask")) {
        punctMask.parentNode.insertBefore(pair, prev);
        pair.appendChild(prev);
        pair.appendChild(punctMask);
        continue;
      }

      // Preceding sibling is an inline styled span (e.g. .accent-teal / .accent-sky)
      const innerMasks = prev.querySelectorAll(".km-word-mask");
      if (!innerMasks.length) continue;

      if (innerMasks.length === 1) {
        punctMask.parentNode.insertBefore(pair, prev);
        pair.appendChild(prev);
        pair.appendChild(punctMask);
      } else {
        const lastMask = innerMasks[innerMasks.length - 1];
        const styledClone = prev.cloneNode(false);
        styledClone.removeAttribute("id");
        styledClone.setAttribute("data-km-pair-clone", "1");
        prev.style.paddingRight = "0";
        styledClone.style.paddingLeft = "0";
        styledClone.appendChild(lastMask);

        punctMask.parentNode.insertBefore(pair, punctMask);
        pair.appendChild(styledClone);
        pair.appendChild(punctMask);
      }
    }
  }

  function splitKineticHeading(el) {
    if (!el || el.hasAttribute("data-split-hover") || el.closest("[data-split-hover]")) return;

    if (el.querySelector(".km-word-mask")) {
      unwrapExistingMasks(el);
    }

    let wordIndex = 0;

    function walk(node) {
      const children = Array.from(node.childNodes);
      for (let i = 0; i < children.length; i++) {
        const child = children[i];
        if (child.nodeType === Node.TEXT_NODE) {
          const raw = child.nodeValue;
          if (!raw || !raw.trim()) continue;

          const parts = raw.split(/(\s+)/);
          const frag = document.createDocumentFragment();

          for (let p = 0; p < parts.length; p++) {
            const part = parts[p];
            if (!part) continue;
            if (/^\s+$/.test(part)) {
              frag.appendChild(document.createTextNode(" "));
              continue;
            }
            const tokens = tokenizeSegment(part);
            for (let t = 0; t < tokens.length; t++) {
              const tok = tokens[t];
              const mask = document.createElement("span");
              mask.className = "km-word-mask";
              mask.style.setProperty("--wi", String(wordIndex));

              const word = document.createElement("span");
              word.className = "km-word";
              word.style.setProperty("--wi", String(wordIndex));
              word.textContent = tok;

              mask.appendChild(word);
              frag.appendChild(mask);
              wordIndex += 1;
            }
          }
          child.replaceWith(frag);
        } else if (child.nodeType === Node.ELEMENT_NODE) {
          if (child.classList.contains("km-word-mask")) continue;
          walk(child);
        }
      }
    }

    walk(el);
    pairOrphanPunctuation(el);
    el.classList.add("km-split-ready");
    el.dataset.kmSplitLang = docEl.lang || "en";
  }

  let kineticIO = null;
  let resplitRafA = 0;
  let resplitRafB = 0;
  let resplitSafetyTimer = 0;

  function initKineticText() {
    const targets = queryUnique(
      "[data-kinetic-text]",
      "main h1, .track-headline, main section h2, .scope-box h3",
      (el) => !el.hasAttribute("data-split-hover") && !el.closest("[data-split-hover], #navDrawer, .preloader")
    );

    if (prefersReduced) {
      targets.forEach((el) => el.classList.add("km-in"));
      return;
    }

    kineticIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target;
            const inHero = Boolean(el.closest(".hero"));
            const reveal = () => {
              el.classList.add("km-in");
              if (kineticIO) kineticIO.unobserve(el);
            };
            if (inHero && !introReleased) runAfterIntro(reveal);
            else reveal();
          }
        });
      },
      { threshold: 0.04, rootMargin: "40px 0px -24px 0px" }
    );

    targets.forEach((el) => {
      if (el.dataset.kmTextInit === "1") return;
      el.dataset.kmTextInit = "1";
      kineticTexts.push(el);
      splitKineticHeading(el);
      kineticIO.observe(el);
    });
  }

  function resplitAllKineticText(force = false) {
    if (prefersReduced) {
      kineticTexts.forEach((el) => el.classList.add("km-in"));
      if (navIndicatorState) navIndicatorState.reposition(true);
      return;
    }

    const curLang = docEl.lang || "en";
    if (
      !force &&
      kineticTexts.length > 0 &&
      kineticTexts.every(
        (el) => el.dataset.kmSplitLang === curLang && Boolean(el.querySelector(".km-word-mask"))
      )
    ) {
      if (navIndicatorState) navIndicatorState.reposition(true);
      return;
    }

    cancelAnimationFrame(resplitRafA);
    cancelAnimationFrame(resplitRafB);
    clearTimeout(resplitSafetyTimer);

    const vh = window.innerHeight;
    const toReplay = [];

    for (let i = 0; i < kineticTexts.length; i++) {
      const el = kineticTexts[i];
      const rect = el.getBoundingClientRect();
      const wasVisible =
        el.classList.contains("km-in") || (rect.top < vh + 60 && rect.bottom > -40);

      el.classList.remove("km-in");
      el.classList.remove("km-split-ready");
      splitKineticHeading(el);

      if (wasVisible) {
        toReplay.push(el);
      } else if (kineticIO) {
        kineticIO.observe(el);
      }
    }

    // Smoothly replay footer clip-reveal on language switch without mutating text
    clipRevealItems.forEach((el) => {
      if (el.classList.contains("km-in")) {
        el.classList.remove("km-in");
        toReplay.push(el);
      }
    });

    resplitRafA = requestAnimationFrame(() => {
      resplitRafB = requestAnimationFrame(() => {
        for (let i = 0; i < toReplay.length; i++) {
          toReplay[i].classList.add("km-in");
        }
      });
    });

    resplitSafetyTimer = setTimeout(() => {
      for (let i = 0; i < toReplay.length; i++) {
        toReplay[i].classList.add("km-in");
      }
      sweepVisibleReveals();
      if (navIndicatorState) navIndicatorState.reposition(true);
    }, 130);

    // Nav links change width between EN and ZH — resync sliding indicator
    if (navIndicatorState) {
      requestAnimationFrame(() => navIndicatorState.reposition(true));
    }
  }

  function bindLanguageSync() {
    let lastLang = docEl.lang;
    let queued = false;

    const triggerResync = () => {
      if (queued) return;
      queued = true;
      queueMicrotask(() => {
        queued = false;
        resplitAllKineticText();
      });
    };

    const langObserver = new MutationObserver(() => {
      const nextLang = docEl.lang;
      if (nextLang !== lastLang) {
        lastLang = nextLang;
        triggerResync();
      }
    });
    langObserver.observe(docEl, { attributes: true, attributeFilter: ["lang"] });

    // Backup listener on #langToggle (idempotent — skips if MutationObserver already split)
    const langBtn = document.getElementById("langToggle");
    if (langBtn) {
      langBtn.addEventListener("click", () => {
        requestAnimationFrame(() => resplitAllKineticText(false));
      });
    }
  }

  /* ------------------------------------------------------------------------
     MODULE 2: Angled Clip-Path Curtain + Racing-Lime Lead Edge
     ------------------------------------------------------------------------ */
  let curtainIO = null;

  function initCurtains() {
    const nodes = queryUnique(
      "[data-curtain]",
      ".hero-panel, .plate-card, .project-card, .tool-card, .service-card, .scope-box"
    );

    if (prefersReduced) {
      nodes.forEach((el) => {
        el.classList.add("km-curtain", "km-curtain-in");
        el.style.setProperty("--reveal-p", "1");
      });
      return;
    }

    curtainIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const item = curtainItems.find((c) => c.el === entry.target);
            if (!item || item.triggered) return;
            const activate = () => {
              if (item.triggered) return;
              item.triggered = true;
              item.el.classList.add("km-curtain-in");
              if (curtainIO) curtainIO.unobserve(item.el);
            };
            if (item.inHero && !introReleased) runAfterIntro(activate);
            else activate();
          }
        });
      },
      { threshold: 0.02, rootMargin: "50px 0px -10px 0px" }
    );

    nodes.forEach((el) => {
      if (el.dataset.kmCurtainInit === "1") return;
      el.dataset.kmCurtainInit = "1";
      if (!el.hasAttribute("data-curtain")) el.setAttribute("data-curtain", "up");
      el.classList.add("km-curtain");
      el.style.setProperty("--reveal-p", "0");

      const item = {
        el,
        inHero: Boolean(el.closest(".hero")),
        curP: 0,
        tgtP: 0,
        lastWritten: 0,
        triggered: false,
      };
      curtainItems.push(item);
      curtainIO.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     MODULE 3 & 4: Damped Scroll Velocity Skew, Depth Parallax & Giant Watermarks
     ------------------------------------------------------------------------ */
  function initParallaxAndWatermarks() {
    docEl.style.setProperty("--scroll-vel", "0");
    if (prefersReduced) return;

    queryUnique(
      "[data-vel-skew]",
      ".plate-card, .project-card, .tool-card, .service-card"
    ).forEach((el) => {
      if (!el.hasAttribute("data-vel-skew")) el.setAttribute("data-vel-skew", "");
    });

    const pNodes = queryUnique("[data-parallax]", ".hero-copy, .hero-panel, #heroTopo");
    pNodes.forEach((el) => {
      if (el.dataset.kmParallaxInit === "1") return;
      el.dataset.kmParallaxInit = "1";
      let speed = parseFloat(el.getAttribute("data-parallax"));
      if (Number.isNaN(speed)) {
        if (el.id === "heroTopo") speed = 28;
        else if (el.classList.contains("hero-panel")) speed = 22;
        else speed = -16;
        el.setAttribute("data-parallax", String(speed));
      }
      el.style.setProperty("--py", "0px");
      parallaxItems.push({
        el,
        speed,
        curPy: 0,
        tgtPy: 0,
        lastWritten: 0,
      });
    });

    const wNodes = queryUnique(".km-watermark-text, [data-parallax-x]");
    wNodes.forEach((el, idx) => {
      if (el.dataset.kmWatermarkInit === "1") return;
      el.dataset.kmWatermarkInit = "1";
      let range = parseFloat(el.getAttribute("data-parallax-x"));
      if (Number.isNaN(range)) range = idx % 2 === 0 ? -160 : 160;
      const host = el.closest("section, footer, .km-watermark-layer") || el.parentElement;
      el.style.setProperty("--wx", "0px");
      watermarkItems.push({
        el,
        host,
        range,
        curWx: 0,
        tgtWx: 0,
        lastWritten: 0,
      });
    });
  }

  /* ------------------------------------------------------------------------
     MODULE 5: Spring-Damped 3D Tilt + Matte-Lime Sheen + Grid Spotlight
     ------------------------------------------------------------------------ */
  function initTiltAndGridFocus() {
    if (!isFinePointer || prefersReduced) return;

    queryUnique(
      "[data-grid-focus]",
      "#projectsGrid, .tools-grid, .services-grid"
    ).forEach((grid) => {
      if (!grid.hasAttribute("data-grid-focus")) grid.setAttribute("data-grid-focus", "");
    });

    const nodes = queryUnique(
      "[data-tilt]",
      ".hero-panel, .plate-card, .project-card, .tool-card, .service-card, .focus-card"
    );

    nodes.forEach((el) => {
      if (el.dataset.kmTiltInit === "1") return;
      el.dataset.kmTiltInit = "1";
      el.classList.add("km-tilt");
      const isHeroPanel = el.classList.contains("hero-panel");
      const maxAngle = parseFloat(el.getAttribute("data-tilt-max")) || (isHeroPanel ? 3.0 : 4.6);

      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.style.setProperty("--mx", "50%");
      el.style.setProperty("--my", "50%");

      const item = {
        el,
        isHeroPanel,
        maxAngle,
        hovering: false,
        active: false,
        curRx: 0,
        curRy: 0,
        tgtRx: 0,
        tgtRy: 0,
        curMx: 50,
        curMy: 50,
        tgtMx: 50,
        tgtMy: 50,
      };
      tiltItems.push(item);

      el.addEventListener("pointerenter", () => {
        item.hovering = true;
        item.active = true;
        el.classList.add("km-tilting");
      });

      el.addEventListener("pointermove", (e) => {
        const r = el.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) return;
        const nx = clamp01((e.clientX - r.left) / r.width);
        const ny = clamp01((e.clientY - r.top) / r.height);

        // Dampen hero-panel tilt while user actively scrubs the telemetry canvas
        const dampen =
          item.isHeroPanel && e.target && e.target.closest(".mini-chart-wrap") ? 0.22 : 1;

        item.tgtRy = (nx - 0.5) * 2 * item.maxAngle * dampen;
        item.tgtRx = (0.5 - ny) * 2 * item.maxAngle * dampen;
        item.tgtMx = nx * 100;
        item.tgtMy = ny * 100;
        item.active = true;
      });

      el.addEventListener("pointerleave", () => {
        item.hovering = false;
        item.tgtRx = 0;
        item.tgtRy = 0;
      });
    });
  }

  /* ------------------------------------------------------------------------
     MODULE 6: Staggered Cascades + Animated Filter Choreography
     ------------------------------------------------------------------------ */
  let staggerIO = null;

  function initStaggerAndFilters() {
    const containers = queryUnique(
      "[data-stagger]",
      ".hero-metrics, #projectsGrid, .tools-grid, .services-grid, .timeline, .focus-cards, .stack-box .tag-row, #drawerLinks"
    );

    if (prefersReduced) {
      containers.forEach((box) => {
        box.classList.add("km-in");
        Array.from(box.children).forEach((child, idx) => {
          child.classList.add("km-stagger-item", "km-in");
          child.style.setProperty("--stagger-i", String(idx));
        });
      });
      return;
    }

    staggerIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const box = entry.target;
            const inHero = Boolean(box.closest(".hero"));
            const trigger = () => {
              box.classList.add("km-in");
              Array.from(box.children).forEach((child) => child.classList.add("km-in"));
              if (staggerIO) staggerIO.unobserve(box);
            };
            if (inHero && !introReleased) runAfterIntro(trigger);
            else trigger();
          }
        });
      },
      { threshold: 0.03, rootMargin: "50px 0px -16px 0px" }
    );

    containers.forEach((box) => {
      if (box.dataset.kmStaggerInit === "1") return;
      box.dataset.kmStaggerInit = "1";
      staggerContainers.push(box);

      Array.from(box.children).forEach((child, idx) => {
        child.classList.add("km-stagger-item");
        child.style.setProperty("--stagger-i", String(idx));
      });

      if (box.id === "drawerLinks" && navDrawerEl) {
        const drawerObs = new MutationObserver(() => {
          const open = navDrawerEl.classList.contains("is-open");
          if (open) {
            box.classList.remove("km-in");
            Array.from(box.children).forEach((child) => child.classList.remove("km-in"));
            requestAnimationFrame(() => {
              requestAnimationFrame(() => {
                box.classList.add("km-in");
                Array.from(box.children).forEach((child) => child.classList.add("km-in"));
              });
            });
          } else {
            box.classList.remove("km-in");
            Array.from(box.children).forEach((child) => child.classList.remove("km-in"));
          }
        });
        drawerObs.observe(navDrawerEl, { attributes: true, attributeFilter: ["class"] });
      } else {
        staggerIO.observe(box);
      }
    });

    // Animated Project Filter Choreography (fires right after app.js toggles .hidden)
    const filterBtns = document.querySelectorAll(".filter-btn");
    const projectsGrid = document.getElementById("projectsGrid");
    if (filterBtns.length && projectsGrid) {
      filterBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          requestAnimationFrame(() => {
            const visible = Array.from(
              projectsGrid.querySelectorAll(".project-card:not(.hidden)")
            );
            visible.forEach((card, idx) => {
              card.style.setProperty("--stagger-i", String(idx));
              card.classList.remove("km-filter-enter");
              card.classList.add("km-in", "km-curtain-in");
              card.style.setProperty("--reveal-p", "1");
            });
            void projectsGrid.offsetWidth;
            visible.forEach((card) => card.classList.add("km-filter-enter"));
            scrollActivityUntil = performance.now() + 600;
          });
        });
      });
    }
  }

  /* ------------------------------------------------------------------------
     MODULE 7: Spring Magnetic Controls (2nd-Order Harmonic Recoil)
     Drives inline transform (paired with un-transitioned .km-magnetic in
     motion-pack.css) and synchronously overrides app.js's instant .magnetic
     writes before paint for zero 1-frame snap and silky elastic recoil.
     ------------------------------------------------------------------------ */
  function initMagneticControls() {
    if (!isFinePointer || prefersReduced) return;

    const nodes = queryUnique(
      "[data-magnetic], .magnetic",
      ".cta-lime-pill, #menuToggle, .hero-cta .btn, #mailtoBrief, #copyEmailBtn, .card-actions .btn, .filter-btn, .scope-chip, .brand"
    );

    nodes.forEach((el) => {
      if (el.dataset.kmMagInit === "1") return;
      el.dataset.kmMagInit = "1";
      el.classList.add("km-magnetic");

      const isSubtle =
        el.classList.contains("filter-btn") ||
        el.classList.contains("scope-chip") ||
        el.classList.contains("brand");

      const customAmp = parseFloat(el.getAttribute("data-magnetic"));
      const ampX = !Number.isNaN(customAmp) ? customAmp : isSubtle ? 5.5 : 10;
      const ampY = !Number.isNaN(customAmp) ? customAmp * 0.78 : isSubtle ? 4.5 : 8;

      const item = {
        el,
        ampX,
        ampY,
        curX: 0,
        curY: 0,
        velX: 0,
        velY: 0,
        tgtX: 0,
        tgtY: 0,
        active: false,
        hasLegacyMagnetic: el.classList.contains("magnetic"),
      };
      magneticItems.push(item);

      const syncTransform = () => {
        el.style.setProperty("--mag-x", `${item.curX.toFixed(2)}px`);
        el.style.setProperty("--mag-y", `${item.curY.toFixed(2)}px`);
        el.style.setProperty(
          "transform",
          `translate3d(${item.curX.toFixed(2)}px, ${item.curY.toFixed(2)}px, 0)`,
          "important"
        );
      };

      // Runs synchronously right after app.js's listener before browser paint
      el.addEventListener("mousemove", (e) => {
        const r = el.getBoundingClientRect();
        if (r.width <= 0 || r.height <= 0) return;
        const nx = (e.clientX - r.left) / r.width - 0.5;
        const ny = (e.clientY - r.top) / r.height - 0.5;
        item.tgtX = clamp(nx * 2, -1, 1) * item.ampX;
        item.tgtY = clamp(ny * 2, -1, 1) * item.ampY;
        item.active = true;
        if (item.hasLegacyMagnetic) syncTransform();
      });

      el.addEventListener("mouseleave", () => {
        item.tgtX = 0;
        item.tgtY = 0;
        item.active = true;
        if (item.hasLegacyMagnetic) syncTransform();
      });
    });
  }

  /* ------------------------------------------------------------------------
     MODULE 8: Motorsport Telemetry Odometer Counters + Reactive Pulses
     Lossless scientific precision: preserves exact units, signs, arrows,
     child tags (<small>+), skips base-10 in scientific notation (1.34×10¹⁶),
     and snaps back to byte-exact originalHTML at t=1.
     ------------------------------------------------------------------------ */
  const SUPERSCRIPT_RE = /^[⁰¹²³⁴⁵⁶⁷⁸⁹⁻⁺]/;

  function buildCounterModel(el) {
    const originalHTML = el.innerHTML;
    const textNodes = [];

    const walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, null);
    let node;
    while ((node = walker.nextNode())) {
      const text = node.nodeValue || "";
      const numRe = /([+-]?)(\d+(?:\.\d+)?)/g;
      const tokens = [];
      let lastIdx = 0;
      let match;
      let hasAnimatable = false;

      while ((match = numRe.exec(text)) !== null) {
        const full = match[0];
        const sign = match[1];
        const digits = match[2];
        const start = match.index;
        const end = start + full.length;

        if (start > lastIdx) {
          tokens.push({ type: "lit", val: text.slice(lastIdx, start) });
        }

        const prevChar = start > 0 ? text[start - 1] : "";
        const afterStr = text.slice(end);
        const isSciBase10 =
          digits === "10" &&
          !sign &&
          (prevChar === "×" || prevChar === "x" || prevChar === "X") &&
          SUPERSCRIPT_RE.test(afterStr);

        if (isSciBase10) {
          tokens.push({ type: "lit", val: full });
        } else {
          const target = parseFloat(digits);
          const decimals = digits.includes(".") ? digits.split(".")[1].length : 0;
          tokens.push({ type: "num", sign, target, decimals });
          hasAnimatable = true;
        }
        lastIdx = end;
      }

      if (lastIdx < text.length) {
        tokens.push({ type: "lit", val: text.slice(lastIdx) });
      }
      if (hasAnimatable) {
        textNodes.push({ node, tokens });
      }
    }

    return textNodes.length
      ? { el, originalHTML, textNodes, started: false, startTime: 0, duration: 820 }
      : null;
  }

  function renderCounter(model, progress) {
    const eased = 1 - Math.pow(1 - clamp01(progress), 4);
    for (let i = 0; i < model.textNodes.length; i++) {
      const entry = model.textNodes[i];
      let out = "";
      for (let t = 0; t < entry.tokens.length; t++) {
        const tok = entry.tokens[t];
        if (tok.type === "lit") {
          out += tok.val;
        } else {
          const cur = tok.target * eased;
          const formatted =
            tok.decimals > 0 ? cur.toFixed(tok.decimals) : String(Math.round(cur));
          out += tok.sign + formatted;
        }
      }
      entry.node.nodeValue = out;
    }
  }

  let counterIO = null;

  function triggerCounterModel(model) {
    if (!model || model.started) return;
    model.started = true;
    model.startTime = performance.now();
    model.el.classList.add("km-counting");
    renderCounter(model, 0);
    activeCounters.add(model);
    if (counterIO) counterIO.unobserve(model.el);
  }

  function initCountersAndPulses() {
    // Mechanical odometer flip on #trackStepNum (01 -> 02 -> 03 -> 04)
    const stepNum = document.getElementById("trackStepNum");
    if (stepNum && !prefersReduced) {
      let lastStepText = stepNum.textContent;
      const stepObs = new MutationObserver(() => {
        if (stepNum.textContent !== lastStepText) {
          lastStepText = stepNum.textContent;
          stepNum.classList.remove("km-step-flip");
          void stepNum.offsetWidth;
          stepNum.classList.add("km-step-flip");
        }
      });
      stepObs.observe(stepNum, { childList: true, characterData: true, subtree: true });
    }

    // Reactive telemetry flash on Quick Cell Estimator outputs
    const calcInputs = ["calcCap", "calcVolt", "calcMass"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    const calcOutputs = ["outWh", "outWhKg", "outKj"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if (calcInputs.length && calcOutputs.length && !prefersReduced) {
      const flashOutputs = () => {
        calcOutputs.forEach((o) => {
          o.classList.remove("km-calc-flash");
          void o.offsetWidth;
          o.classList.add("km-calc-flash");
        });
      };
      calcInputs.forEach((inp) => inp.addEventListener("input", flashOutputs));
    }

    if (prefersReduced) return;

    // Strictly skip any element carrying data-i18n
    const candidates = queryUnique(
      "[data-countup], [data-count-to]",
      ".metric-val, .plate-stats strong, .card-metrics strong",
      (el) => !el.hasAttribute("data-i18n") && !el.closest("[data-i18n]")
    );

    counterIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          const model = countupItems.find((m) => m.el === entry.target);
          if (!model || model.started) return;
          if (model.inHero && !introReleased) runAfterIntro(() => triggerCounterModel(model));
          else triggerCounterModel(model);
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -16px 0px" }
    );

    candidates.forEach((el) => {
      if (el.dataset.kmCountInit === "1") return;
      el.dataset.kmCountInit = "1";
      const model = buildCounterModel(el);
      if (!model) return;
      model.inHero = Boolean(el.closest(".hero"));
      model.duration = model.inHero ? 760 : 880;
      countupItems.push(model);
      counterIO.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     MODULE 9: Theme-Inverting Topbar + Sliding Nav Pill + Desktop Lap-Rail
     ------------------------------------------------------------------------ */
  function initNavThemeAndLapRail() {
    topbarEl = document.getElementById("topbar");
    navDrawerEl = document.getElementById("navDrawer");

    themeSections = Array.from(document.querySelectorAll("[data-section-label]")).map((sec) => {
      let theme = sec.getAttribute("data-nav-theme");
      if (!theme) {
        theme =
          sec.classList.contains("section-alt") || sec.classList.contains("footer")
            ? "dark"
            : "light";
      }
      const rawLabel = sec.getAttribute("data-section-label") || "";
      const parts = rawLabel.split("/").map((s) => s.trim());
      return {
        el: sec,
        id: sec.id || "top",
        theme,
        code: parts[0] || "01",
        name: parts[1] || rawLabel,
      };
    });

    // Sliding active/hover highlight indicator inside .nav-links
    const navLinksWrap = document.querySelector(".nav-links");
    if (navLinksWrap) {
      let indicator = navLinksWrap.querySelector(".km-nav-indicator");
      if (!indicator) {
        indicator = document.createElement("span");
        indicator.className = "km-nav-indicator";
        indicator.setAttribute("aria-hidden", "true");
        navLinksWrap.appendChild(indicator);
      }

      const links = Array.from(navLinksWrap.querySelectorAll("a"));
      let hoveredLink = null;

      const moveTo = (targetLink, immediate = false) => {
        if (!targetLink || navLinksWrap.offsetWidth === 0) {
          indicator.classList.remove("is-visible");
          return;
        }
        const wrapRect = navLinksWrap.getBoundingClientRect();
        const linkRect = targetLink.getBoundingClientRect();
        const x = linkRect.left - wrapRect.left;
        const w = linkRect.width;

        if (immediate) indicator.classList.add("km-no-trans");
        indicator.style.setProperty("--nav-x", `${x.toFixed(1)}px`);
        indicator.style.setProperty("--nav-w", `${w.toFixed(1)}px`);
        indicator.classList.add("is-visible");
        if (immediate) {
          void indicator.offsetWidth;
          indicator.classList.remove("km-no-trans");
        }
      };

      const reposition = (immediate = false) => {
        const activeLink = hoveredLink || navLinksWrap.querySelector("a.active") || null;
        moveTo(activeLink, immediate);
      };

      links.forEach((a) => {
        a.addEventListener("mouseenter", () => {
          hoveredLink = a;
          moveTo(a, false);
        });
        a.addEventListener("focus", () => {
          hoveredLink = a;
          moveTo(a, false);
        });
      });

      navLinksWrap.addEventListener("mouseleave", () => {
        hoveredLink = null;
        reposition(false);
      });

      navIndicatorState = {
        wrap: navLinksWrap,
        indicator,
        links,
        reposition,
        lastActiveHref: null,
      };

      requestAnimationFrame(() => reposition(true));
    }

    // Desktop vertical race-lap section rail (#kmLapRail, >=1280px via CSS)
    let rail = document.getElementById("kmLapRail");
    if (!rail && themeSections.length) {
      rail = document.createElement("aside");
      rail.id = "kmLapRail";
      rail.className = "km-lap-rail";
      rail.setAttribute("aria-hidden", "true");
      const mainEl = document.querySelector("main");
      if (mainEl) mainEl.appendChild(rail);
      else document.body.appendChild(rail);
    }

    if (rail && themeSections.length) {
      rail.innerHTML = "";
      const track = document.createElement("div");
      track.className = "km-lap-track";
      const fill = document.createElement("div");
      fill.className = "km-lap-fill";
      track.appendChild(fill);
      rail.appendChild(track);

      const ticksWrap = document.createElement("div");
      ticksWrap.className = "km-lap-ticks";

      const tickButtons = themeSections.map((sec, idx) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "km-lap-tick";
        btn.setAttribute("data-lap-index", String(idx));
        btn.setAttribute("aria-label", `${sec.code} ${sec.name}`);
        btn.setAttribute("tabindex", "-1");
        btn.innerHTML = `<span class="km-lap-label">${sec.name}</span><span class="km-lap-code">${sec.code}</span><i class="km-lap-pip"></i>`;
        btn.addEventListener("click", () => {
          if (sec.id === "top") {
            window.scrollTo({ top: 0, behavior: prefersReduced ? "auto" : "smooth" });
          } else {
            sec.el.scrollIntoView({
              behavior: prefersReduced ? "auto" : "smooth",
              block: "start",
            });
          }
        });
        ticksWrap.appendChild(btn);
        return btn;
      });

      rail.appendChild(ticksWrap);
      rail.style.setProperty("--lap-prog", "0");

      lapRailState = {
        rail,
        tickButtons,
        lastActiveIdx: -1,
        lastProg: -1,
        lastDark: null,
      };
    }

    syncNavThemeAndRail();
  }

  function syncNavThemeAndRail() {
    if (!themeSections.length) return;
    const vh = window.innerHeight || 900;
    const topbarProbe = topbarEl ? Math.max(32, topbarEl.offsetHeight * 0.55) : 36;
    const midProbe = vh * 0.48;
    const activeProbe = vh * 0.34;

    let topTheme = "light";
    let midTheme = "light";
    let activeIdx = 0;

    for (let i = 0; i < themeSections.length; i++) {
      const r = themeSections[i].el.getBoundingClientRect();
      if (r.top <= topbarProbe && r.bottom >= topbarProbe) {
        topTheme = themeSections[i].theme;
      }
      if (r.top <= midProbe && r.bottom >= midProbe) {
        midTheme = themeSections[i].theme;
      }
      if (r.top <= activeProbe) {
        activeIdx = i;
      }
    }

    const maxScroll = Math.max(1, docEl.scrollHeight - vh);
    const pct = clamp01(window.scrollY / maxScroll);
    if (pct > 0.96) activeIdx = themeSections.length - 1;

    if (topbarEl) {
      const drawerOpen = document.body.classList.contains("drawer-open");
      topbarEl.classList.toggle("km-dark", !drawerOpen && topTheme === "dark");
    }

    if (lapRailState) {
      const drawerOpen = document.body.classList.contains("drawer-open");
      lapRailState.rail.classList.toggle("km-hidden", drawerOpen);

      const isDark = midTheme === "dark";
      if (isDark !== lapRailState.lastDark) {
        lapRailState.lastDark = isDark;
        lapRailState.rail.classList.toggle("km-dark", isDark);
      }

      if (!eps(pct, lapRailState.lastProg, 0.002)) {
        lapRailState.lastProg = pct;
        lapRailState.rail.style.setProperty("--lap-prog", pct.toFixed(4));
      }

      if (activeIdx !== lapRailState.lastActiveIdx) {
        lapRailState.lastActiveIdx = activeIdx;
        lapRailState.tickButtons.forEach((btn, idx) => {
          btn.classList.toggle("is-active", idx === activeIdx);
          btn.classList.toggle("is-passed", idx < activeIdx);
        });
      }
    }

    if (navIndicatorState) {
      const activeSecId = themeSections[activeIdx] ? themeSections[activeIdx].id : "top";
      const expectedHref = `#${activeSecId}`;
      if (expectedHref !== navIndicatorState.lastActiveHref) {
        navIndicatorState.lastActiveHref = expectedHref;
        const matched = navIndicatorState.links.find(
          (a) => a.getAttribute("href") === expectedHref
        );
        navIndicatorState.links.forEach((a) => a.classList.toggle("active", a === matched));
        navIndicatorState.reposition(false);
      }
    }
  }

  /* ------------------------------------------------------------------------
     MODULE 10: Scroll-Scrubbed Section Divider Wipes & Timeline Rail Draw
     ------------------------------------------------------------------------ */
  function initDividersAndTimeline() {
    const divTargets = queryUnique(
      "[data-divider-wipe]",
      "#track, #projects, #tools, #services, #profile"
    );

    divTargets.forEach((sec) => {
      if (sec.dataset.kmDividerInit === "1") return;
      sec.dataset.kmDividerInit = "1";
      if (!sec.hasAttribute("data-divider-wipe")) sec.setAttribute("data-divider-wipe", "");
      let line = sec.querySelector(":scope > .km-divider-line");
      if (!line) {
        line = document.createElement("div");
        line.className = "km-divider-line";
        line.setAttribute("aria-hidden", "true");
        sec.insertBefore(line, sec.firstChild);
      }
      const initP = prefersReduced ? 1 : 0;
      line.style.setProperty("--div-p", String(initP));
      if (!prefersReduced) {
        dividerItems.push({ sec, line, curP: 0, tgtP: 0, lastWritten: 0 });
      }
    });

    const timeline =
      document.querySelector("[data-timeline-rail]") ||
      document.querySelector("#profile .timeline");

    if (timeline && timeline.dataset.kmTimelineInit !== "1") {
      timeline.dataset.kmTimelineInit = "1";
      timeline.classList.add("km-timeline-ready");

      let track = timeline.querySelector(":scope > .km-tl-track");
      if (!track) {
        track = document.createElement("div");
        track.className = "km-tl-track";
        track.setAttribute("aria-hidden", "true");
        const fill = document.createElement("div");
        fill.className = "km-tl-fill";
        track.appendChild(fill);
        timeline.insertBefore(track, timeline.firstChild);
      }

      const items = Array.from(timeline.querySelectorAll(".tl-item"));
      if (prefersReduced) {
        timeline.style.setProperty("--tl-prog", "1");
        items.forEach((it) => it.classList.add("km-tl-active"));
      } else {
        timeline.style.setProperty("--tl-prog", "0");
        timelineState = {
          el: timeline,
          items,
          curP: 0,
          tgtP: 0,
          lastWritten: 0,
          itemTops: null,
        };
      }
    }
  }

  /* ------------------------------------------------------------------------
     MODULE 11: Floating Hover Telemetry Preview Follower (Desktop Only)
     Positioned offset (+22px, -58px) so it never overlaps #cursorRing.
     ------------------------------------------------------------------------ */
  function derivePreviewMeta(el) {
    const code =
      el.getAttribute("data-preview-code") ||
      (el.querySelector(".card-year, .svc-num, .tl-date")?.textContent || "").trim() ||
      (el.classList.contains("focus-card") ? "TRACK" : "TELEMETRY");

    const metric =
      el.getAttribute("data-preview-metric") ||
      (el.querySelector(".card-metrics strong, h3, h4, strong")?.textContent || "")
        .trim()
        .slice(0, 44) ||
      "LIVE SPEC";

    const tag =
      el.getAttribute("data-preview-tag") ||
      (el.querySelector(".badge, .tag-row span")?.textContent || "").trim() ||
      "LAB DATA";

    return { code, metric, tag };
  }

  function computePreviewCoords(clientX, clientY, box) {
    const bw = box.offsetWidth || 226;
    const bh = box.offsetHeight || 86;
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    // Offset keeps clear of #cursorRing (+14px, +14px)
    let x = clientX + 22;
    let y = clientY - bh - 16;

    if (x + bw > vw - 14) x = clientX - bw - 22;
    if (y < 76) y = clientY + 46;
    x = clamp(x, 12, Math.max(12, vw - bw - 12));
    y = clamp(y, 74, Math.max(74, vh - bh - 12));
    return { x, y };
  }

  function initHoverPreview() {
    if (!isFinePointer || prefersReduced) return;

    let box = document.getElementById("kmHoverPreview");
    if (!box) {
      box = document.createElement("div");
      box.id = "kmHoverPreview";
      box.className = "km-hover-preview";
      box.setAttribute("aria-hidden", "true");
      const toast = document.getElementById("toast");
      if (toast && toast.parentNode) toast.parentNode.insertBefore(box, toast);
      else document.body.appendChild(box);
    }

    box.innerHTML =
      '<div class="km-hp-head"><span class="km-hp-dot"></span><span class="km-hp-code"></span><span class="km-hp-tag"></span></div>' +
      '<div class="km-hp-metric"></div>' +
      '<div class="km-hp-bar"><i class="km-hp-fill"></i></div>' +
      '<div class="km-hp-coords">X:0000 · Y:0000</div>';

    const codeEl = box.querySelector(".km-hp-code");
    const tagEl = box.querySelector(".km-hp-tag");
    const metricEl = box.querySelector(".km-hp-metric");
    const fillEl = box.querySelector(".km-hp-fill");
    const coordsEl = box.querySelector(".km-hp-coords");

    hoverPreviewState = {
      box,
      codeEl,
      tagEl,
      metricEl,
      fillEl,
      coordsEl,
      visible: false,
      curX: -400,
      curY: -400,
      tgtX: -400,
      tgtY: -400,
      barP: 0.5,
      tiltDeg: 0,
    };

    const hosts = queryUnique(
      "[data-hover-preview]",
      ".project-card, .service-card, .tl-item, .focus-card"
    );

    const hidePreview = () => {
      if (!hoverPreviewState || !hoverPreviewState.visible) return;
      hoverPreviewState.visible = false;
      hoverPreviewState.box.classList.remove("is-visible");
    };

    hosts.forEach((host) => {
      if (host.dataset.kmPreviewInit === "1") return;
      host.dataset.kmPreviewInit = "1";

      host.addEventListener("pointerenter", (e) => {
        if (window.innerWidth < 1024 || document.body.classList.contains("drawer-open")) return;
        const meta = derivePreviewMeta(host);
        hoverPreviewState.codeEl.textContent = meta.code;
        hoverPreviewState.tagEl.textContent = meta.tag;
        hoverPreviewState.metricEl.textContent = meta.metric;

        const pos = computePreviewCoords(e.clientX, e.clientY, box);
        if (!hoverPreviewState.visible) {
          hoverPreviewState.curX = pos.x;
          hoverPreviewState.curY = pos.y;
        }
        hoverPreviewState.tgtX = pos.x;
        hoverPreviewState.tgtY = pos.y;
        hoverPreviewState.visible = true;
        box.classList.add("is-visible");
      });

      host.addEventListener("pointermove", (e) => {
        if (!hoverPreviewState.visible) return;
        const pos = computePreviewCoords(e.clientX, e.clientY, box);
        const dx = pos.x - hoverPreviewState.tgtX;
        hoverPreviewState.tgtX = pos.x;
        hoverPreviewState.tgtY = pos.y;
        hoverPreviewState.tiltDeg = clamp(dx * 0.22, -3.5, 3.5);

        const r = host.getBoundingClientRect();
        if (r.width > 0) {
          hoverPreviewState.barP = clamp01((e.clientX - r.left) / r.width);
        }
        hoverPreviewState.coordsEl.textContent =
          `X:${String(Math.round(e.clientX)).padStart(4, "0")} · Y:${String(Math.round(e.clientY)).padStart(4, "0")}`;
      });

      host.addEventListener("pointerleave", hidePreview);
    });

    window.addEventListener("scroll", hidePreview, { passive: true });
    document.addEventListener("visibilitychange", hidePreview);
  }

  /* ------------------------------------------------------------------------
     MODULE 12: Architectural Hero Drafting Grid Impulse & Footer Clip-Wipe
     ------------------------------------------------------------------------ */
  let clipIO = null;

  function initDraftingGridAndFooterWipe() {
    const hero = document.querySelector("[data-hero-grid]") || document.querySelector(".hero");
    if (hero) {
      if (!hero.hasAttribute("data-hero-grid")) hero.setAttribute("data-hero-grid", "");
      if (isFinePointer && !prefersReduced) {
        hero.style.setProperty("--grid-x", "0px");
        hero.style.setProperty("--grid-y", "0px");
        hero.style.setProperty("--grid-vel", "0");
        heroGridState = {
          el: hero,
          curX: 0,
          curY: 0,
          tgtX: 0,
          tgtY: 0,
          vel: 0,
          lastClientX: 0,
          lastClientY: 0,
          hasPointer: false,
          active: false,
        };

        hero.addEventListener("pointermove", (e) => {
          const r = hero.getBoundingClientRect();
          if (r.width <= 0 || r.height <= 0) return;
          const nx = (e.clientX - r.left) / r.width - 0.5;
          const ny = (e.clientY - r.top) / r.height - 0.5;
          heroGridState.tgtX = nx * -22;
          heroGridState.tgtY = ny * -14;

          if (heroGridState.hasPointer) {
            const speed = Math.hypot(
              e.clientX - heroGridState.lastClientX,
              e.clientY - heroGridState.lastClientY
            );
            heroGridState.vel = clamp(heroGridState.vel + speed * 0.015, 0, 1);
          }
          heroGridState.lastClientX = e.clientX;
          heroGridState.lastClientY = e.clientY;
          heroGridState.hasPointer = true;
          heroGridState.active = true;
        });

        hero.addEventListener("pointerleave", () => {
          heroGridState.tgtX = 0;
          heroGridState.tgtY = 0;
          heroGridState.hasPointer = false;
        });
      }
    }

    queryUnique("[data-dark-grid]", "#tools, #profile").forEach((sec) => {
      if (!sec.hasAttribute("data-dark-grid")) sec.setAttribute("data-dark-grid", "");
    });

    // Footer clip-reveal (pure visual clip-path wipe — NEVER mutates text!)
    const clipNodes = queryUnique("[data-clip-reveal]", "#typedFooterNote");
    if (prefersReduced) {
      clipNodes.forEach((el) => el.classList.add("km-in"));
      return;
    }

    clipIO = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("km-in");
            if (clipIO) clipIO.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );

    clipNodes.forEach((el) => {
      if (el.dataset.kmClipInit === "1") return;
      el.dataset.kmClipInit = "1";
      if (!el.hasAttribute("data-clip-reveal")) el.setAttribute("data-clip-reveal", "");
      clipRevealItems.push(el);
      clipIO.observe(el);
    });
  }

  /* ------------------------------------------------------------------------
     Visibility Sweep Safety Net (prevents stuck opacity-0 on fast scrolls / jumps)
     ------------------------------------------------------------------------ */
  function sweepVisibleReveals() {
    if (!introReleased && !prefersReduced) return;
    const vh = window.innerHeight + 60;

    for (let i = 0; i < kineticTexts.length; i++) {
      const el = kineticTexts[i];
      if (el.classList.contains("km-in")) continue;
      const r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > -40) {
        el.classList.add("km-in");
        if (kineticIO) kineticIO.unobserve(el);
      }
    }

    for (let i = 0; i < curtainItems.length; i++) {
      const it = curtainItems[i];
      if (it.triggered || it.el.classList.contains("hidden")) continue;
      const r = it.el.getBoundingClientRect();
      if (r.top < vh && r.bottom > -40) {
        it.triggered = true;
        it.el.classList.add("km-curtain-in");
        if (curtainIO) curtainIO.unobserve(it.el);
      }
    }

    for (let i = 0; i < staggerContainers.length; i++) {
      const box = staggerContainers[i];
      if (box.id === "drawerLinks" || box.classList.contains("km-in")) continue;
      const r = box.getBoundingClientRect();
      if (r.top < vh && r.bottom > -40) {
        box.classList.add("km-in");
        Array.from(box.children).forEach((child) => child.classList.add("km-in"));
        if (staggerIO) staggerIO.unobserve(box);
      }
    }

    for (let i = 0; i < countupItems.length; i++) {
      const model = countupItems[i];
      if (model.started) continue;
      const r = model.el.getBoundingClientRect();
      if (r.top < vh && r.bottom > -20) {
        triggerCounterModel(model);
      }
    }

    for (let i = 0; i < clipRevealItems.length; i++) {
      const el = clipRevealItems[i];
      if (el.classList.contains("km-in")) continue;
      const r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > -20) {
        el.classList.add("km-in");
        if (clipIO) clipIO.unobserve(el);
      }
    }
  }

  /* ------------------------------------------------------------------------
     UNIFIED 60FPS PHYSICS LOOP (Batched DOM Reads -> Batched DOM Writes)
     ------------------------------------------------------------------------ */
  let lastFrameTime = performance.now();

  function tick(now) {
    requestAnimationFrame(tick);
    if (document.hidden) return;

    const dt = clamp((now - lastFrameTime) / 16.6667, 0.25, 2.5);
    lastFrameTime = now;

    const vh = window.innerHeight || 900;
    const scrollY = window.scrollY;
    const scrollDelta = scrollY - lastScrollY;
    lastScrollY = scrollY;

    if (Math.abs(scrollDelta) > 0.1) {
      targetScrollVel = clamp(scrollDelta / 44, -1, 1);
      scrollActivityUntil = now + 900;
    } else {
      targetScrollVel = 0;
    }

    const velRate = 1 - Math.pow(1 - (targetScrollVel === 0 ? 0.12 : 0.22), dt);
    smoothScrollVel = lerp(smoothScrollVel, targetScrollVel, velRate);
    if (Math.abs(smoothScrollVel) < 0.002 && targetScrollVel === 0) {
      smoothScrollVel = 0;
    }

    const scrollActive = now < scrollActivityUntil || Math.abs(smoothScrollVel) > 0.001;

    /* ===== PHASE 1: BATCHED DOM READS ===== */
    if (scrollActive) {
      for (let i = 0; i < parallaxItems.length; i++) {
        const it = parallaxItems[i];
        const r = it.el.getBoundingClientRect();
        if (r.bottom < -120 || r.top > vh + 120) continue;
        const norm = clamp((r.top + r.height * 0.5 - vh * 0.5) / (vh * 0.75), -1, 1);
        it.tgtPy = norm * it.speed;
      }

      for (let i = 0; i < watermarkItems.length; i++) {
        const it = watermarkItems[i];
        if (!it.host) continue;
        const r = it.host.getBoundingClientRect();
        if (r.bottom < -160 || r.top > vh + 160) continue;
        const progress = clamp(
          (vh * 0.5 - (r.top + r.height * 0.5)) / (vh * 0.75 + r.height * 0.5),
          -1,
          1
        );
        it.tgtWx = progress * it.range;
      }

      for (let i = 0; i < curtainItems.length; i++) {
        const it = curtainItems[i];
        if (it.curP >= 0.999) continue;
        if (it.triggered) {
          it.tgtP = 1;
        } else if (!it.el.classList.contains("hidden")) {
          const r = it.el.getBoundingClientRect();
          if (r.top < vh * 0.98) {
            const p = clamp01((vh * 0.98 - r.top) / (vh * 0.36));
            if (p > it.tgtP) it.tgtP = p;
          }
        }
      }

      for (let i = 0; i < dividerItems.length; i++) {
        const it = dividerItems[i];
        const r = it.sec.getBoundingClientRect();
        if (r.top < vh * 1.05 && r.bottom > -80) {
          it.tgtP = clamp01((vh * 0.95 - r.top) / (vh * 0.65));
        } else if (r.top <= 0) {
          it.tgtP = 1;
        }
      }

      if (timelineState) {
        const tr = timelineState.el.getBoundingClientRect();
        if (tr.height > 0 && tr.top < vh * 1.1 && tr.bottom > -80) {
          const probe = vh * 0.68;
          timelineState.tgtP = clamp01((probe - tr.top) / tr.height);
          timelineState.itemTops = timelineState.items.map((el) => el.getBoundingClientRect().top);
        } else {
          timelineState.itemTops = null;
        }
      }
    }

    /* ===== PHASE 2: BATCHED DOM WRITES ===== */
    if (lastWrittenScrollVel === null || !eps(smoothScrollVel, lastWrittenScrollVel, 0.0015)) {
      lastWrittenScrollVel = smoothScrollVel;
      docEl.style.setProperty("--scroll-vel", smoothScrollVel.toFixed(4));
    }

    const smoothK = 1 - Math.pow(1 - 0.14, dt);

    for (let i = 0; i < parallaxItems.length; i++) {
      const it = parallaxItems[i];
      it.curPy = eps(it.curPy, it.tgtPy, 0.04) ? it.tgtPy : lerp(it.curPy, it.tgtPy, smoothK);
      if (!eps(it.curPy, it.lastWritten, 0.05)) {
        it.lastWritten = it.curPy;
        it.el.style.setProperty("--py", `${it.curPy.toFixed(2)}px`);
      }
    }

    for (let i = 0; i < watermarkItems.length; i++) {
      const it = watermarkItems[i];
      it.curWx = eps(it.curWx, it.tgtWx, 0.08) ? it.tgtWx : lerp(it.curWx, it.tgtWx, smoothK);
      if (!eps(it.curWx, it.lastWritten, 0.1)) {
        it.lastWritten = it.curWx;
        it.el.style.setProperty("--wx", `${it.curWx.toFixed(1)}px`);
      }
    }

    const curtainK = 1 - Math.pow(1 - 0.16, dt);
    for (let i = 0; i < curtainItems.length; i++) {
      const it = curtainItems[i];
      if (it.curP >= 1) continue;
      if (it.triggered) it.tgtP = 1;
      it.curP = eps(it.curP, it.tgtP, 0.004) ? it.tgtP : lerp(it.curP, it.tgtP, curtainK);
      if (!eps(it.curP, it.lastWritten, 0.004) || (it.curP === 1 && it.lastWritten !== 1)) {
        it.lastWritten = it.curP;
        it.el.style.setProperty("--reveal-p", it.curP.toFixed(3));
      }
    }

    for (let i = 0; i < dividerItems.length; i++) {
      const it = dividerItems[i];
      it.curP = eps(it.curP, it.tgtP, 0.003) ? it.tgtP : lerp(it.curP, it.tgtP, smoothK);
      if (!eps(it.curP, it.lastWritten, 0.004)) {
        it.lastWritten = it.curP;
        it.line.style.setProperty("--div-p", it.curP.toFixed(3));
      }
    }

    if (timelineState) {
      timelineState.curP = eps(timelineState.curP, timelineState.tgtP, 0.003)
        ? timelineState.tgtP
        : lerp(timelineState.curP, timelineState.tgtP, smoothK);
      if (!eps(timelineState.curP, timelineState.lastWritten, 0.004)) {
        timelineState.lastWritten = timelineState.curP;
        timelineState.el.style.setProperty("--tl-prog", timelineState.curP.toFixed(4));
      }
      if (timelineState.itemTops) {
        const thresh = vh * 0.72;
        for (let i = 0; i < timelineState.items.length; i++) {
          timelineState.items[i].classList.toggle(
            "km-tl-active",
            timelineState.itemTops[i] <= thresh
          );
        }
      }
    }

    const tiltK = 1 - Math.pow(1 - 0.14, dt);
    for (let i = 0; i < tiltItems.length; i++) {
      const it = tiltItems[i];
      if (!it.active) continue;

      it.curRx = lerp(it.curRx, it.tgtRx, tiltK);
      it.curRy = lerp(it.curRy, it.tgtRy, tiltK);
      it.curMx = lerp(it.curMx, it.tgtMx, tiltK);
      it.curMy = lerp(it.curMy, it.tgtMy, tiltK);

      if (!it.hovering && Math.abs(it.curRx) < 0.02 && Math.abs(it.curRy) < 0.02) {
        it.curRx = 0;
        it.curRy = 0;
        it.active = false;
        it.el.classList.remove("km-tilting");
      }

      it.el.style.setProperty("--rx", `${it.curRx.toFixed(2)}deg`);
      it.el.style.setProperty("--ry", `${it.curRy.toFixed(2)}deg`);
      it.el.style.setProperty("--mx", `${it.curMx.toFixed(1)}%`);
      it.el.style.setProperty("--my", `${it.curMy.toFixed(1)}%`);
    }

    // 2nd-order harmonic spring magnetic pull
    for (let i = 0; i < magneticItems.length; i++) {
      const it = magneticItems[i];
      if (!it.active) continue;

      const fx = (it.tgtX - it.curX) * 0.19;
      const fy = (it.tgtY - it.curY) * 0.19;
      it.velX = (it.velX + fx * dt) * Math.pow(0.72, dt);
      it.velY = (it.velY + fy * dt) * Math.pow(0.72, dt);
      it.curX += it.velX * dt;
      it.curY += it.velY * dt;

      const settled =
        it.tgtX === 0 &&
        it.tgtY === 0 &&
        Math.abs(it.curX) < 0.05 &&
        Math.abs(it.curY) < 0.05 &&
        Math.abs(it.velX) < 0.05 &&
        Math.abs(it.velY) < 0.05;

      if (settled) {
        it.curX = 0;
        it.curY = 0;
        it.velX = 0;
        it.velY = 0;
        it.active = false;
        it.el.style.setProperty("--mag-x", "0px");
        it.el.style.setProperty("--mag-y", "0px");
        it.el.style.removeProperty("transform");
      } else {
        it.el.style.setProperty("--mag-x", `${it.curX.toFixed(2)}px`);
        it.el.style.setProperty("--mag-y", `${it.curY.toFixed(2)}px`);
        it.el.style.setProperty(
          "transform",
          `translate3d(${it.curX.toFixed(2)}px, ${it.curY.toFixed(2)}px, 0)`,
          "important"
        );
      }
    }

    // Floating hover telemetry preview follower
    if (hoverPreviewState && hoverPreviewState.visible) {
      const hp = hoverPreviewState;
      const followK = 1 - Math.pow(1 - 0.2, dt);
      hp.curX = lerp(hp.curX, hp.tgtX, followK);
      hp.curY = lerp(hp.curY, hp.tgtY, followK);
      hp.tiltDeg = lerp(hp.tiltDeg, 0, followK);

      hp.box.style.transform = `translate3d(${hp.curX.toFixed(1)}px, ${hp.curY.toFixed(1)}px, 0) rotate(${hp.tiltDeg.toFixed(2)}deg)`;
      hp.fillEl.style.transform = `scaleX(${(0.18 + hp.barP * 0.82).toFixed(3)})`;
    }

    // Hero drafting grid pointer-velocity impulse (--grid-x, --grid-y, --grid-vel)
    if (heroGridState && heroGridState.active) {
      const hg = heroGridState;
      const gk = 1 - Math.pow(1 - 0.1, dt);
      hg.curX = lerp(hg.curX, hg.tgtX, gk);
      hg.curY = lerp(hg.curY, hg.tgtY, gk);
      hg.vel *= Math.pow(0.9, dt);
      if (hg.vel < 0.005) hg.vel = 0;

      hg.el.style.setProperty("--grid-x", `${hg.curX.toFixed(2)}px`);
      hg.el.style.setProperty("--grid-y", `${hg.curY.toFixed(2)}px`);
      hg.el.style.setProperty("--grid-vel", hg.vel.toFixed(3));

      if (
        !hg.hasPointer &&
        Math.abs(hg.curX) < 0.05 &&
        Math.abs(hg.curY) < 0.05 &&
        hg.vel === 0
      ) {
        hg.curX = 0;
        hg.curY = 0;
        hg.active = false;
        hg.el.style.setProperty("--grid-x", "0px");
        hg.el.style.setProperty("--grid-y", "0px");
        hg.el.style.setProperty("--grid-vel", "0");
      }
    }

    // Active motorsport odometer counters (exact originalHTML snap at t=1)
    if (activeCounters.size > 0) {
      activeCounters.forEach((model) => {
        const p = (now - model.startTime) / model.duration;
        if (p >= 1) {
          model.el.innerHTML = model.originalHTML;
          model.el.classList.remove("km-counting");
          activeCounters.delete(model);
        } else {
          renderCounter(model, p);
        }
      });
    }
  }

  /* ------------------------------------------------------------------------
     Boot & Global Listeners
     ------------------------------------------------------------------------ */
  function onScroll() {
    scrollActivityUntil = performance.now() + 750;
    syncNavThemeAndRail();
    sweepVisibleReveals();
  }

  function onResize() {
    scrollActivityUntil = performance.now() + 500;
    syncNavThemeAndRail();
    if (navIndicatorState) navIndicatorState.reposition(true);
  }

  function boot() {
    docEl.classList.add("km-js-ready");

    watchPreloader();
    initNavThemeAndLapRail();
    initKineticText();
    initCurtains();
    initParallaxAndWatermarks();
    initTiltAndGridFocus();
    initStaggerAndFilters();
    initMagneticControls();
    initCountersAndPulses();
    initDividersAndTimeline();
    initHoverPreview();
    initDraftingGridAndFooterWipe();
    bindLanguageSync();
    runAfterIntro(sweepVisibleReveals);

    if (navDrawerEl) {
      new MutationObserver(() => syncNavThemeAndRail()).observe(navDrawerEl, {
        attributes: true,
        attributeFilter: ["class"],
      });
    }

    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("hashchange", () => setTimeout(onScroll, 80));

    if (!prefersReduced) {
      scrollActivityUntil = performance.now() + 900;
      lastFrameTime = performance.now();
      requestAnimationFrame(tick);
    }
  }

  window.KineticMotion = {
    version: "2.0",
    resplit: () => resplitAllKineticText(true),
    refresh: () => {
      onResize();
      onScroll();
    },
    getScrollVel: () => smoothScrollVel,
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", boot, { once: true });
  } else {
    boot();
  }
})();
