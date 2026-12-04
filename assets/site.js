/* Netra API docs — interactions. No dependencies. */
(() => {
  "use strict";

  const lang = window.__NETRA_LANG__ || "en";
  const L = {
    en: {
      copied: "Copied",
      copy: "Copy",
      showing: (p, n) => `Showing ${p} · ${n} routes`,
      paper: "Paper",
      velocity: "Velocity",
      menu: "Menu",
      close: "Close menu",
      noResults: "No matches. Try “players”, “bearer” or “freshness”.",
      empty: "Type a route, a field or a topic.",
      results: (n) => `${n} result${n === 1 ? "" : "s"}`,
    },
    ar: {
      copied: "تم النسخ",
      copy: "نسخ",
      showing: (p, n) => `عرض ${p} · ${n} مسارات`,
      paper: "Paper",
      velocity: "Velocity",
      menu: "القائمة",
      close: "إغلاق القائمة",
      noResults: "لا نتائج. جرّب «اللاعبون» أو «Bearer» أو «الحداثة».",
      empty: "اكتب مسارًا أو حقلًا أو موضوعًا.",
      results: (n) => `${n} نتيجة`,
    },
  }[lang];

  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------------- hero entrance ---------------- */
  const ready = () => document.documentElement.classList.add("is-ready");
  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", () => requestAnimationFrame(ready), { once: true });
  } else {
    requestAnimationFrame(ready);
  }

  /* ---------------- mobile menu ---------------- */
  const menuBtn = document.querySelector("[data-menu-toggle]");
  const sheet = document.querySelector("[data-menu-sheet]");
  if (sheet) sheet.inert = true;

  function setMenu(open) {
    if (!menuBtn || !sheet) return;
    menuBtn.setAttribute("aria-expanded", String(open));
    menuBtn.setAttribute("aria-label", open ? L.close : L.menu);
    menuBtn.innerHTML = open
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6 6 18"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true"><path d="M4 7h16M4 12h16M4 17h16"/></svg>';
    sheet.classList.toggle("is-open", open);
    sheet.inert = !open;
    document.body.style.overflow = open ? "hidden" : "";
    if (open) {
      const first = sheet.querySelector("a, button");
      if (first) first.focus({ preventScroll: true });
    }
  }

  menuBtn?.addEventListener("click", () => setMenu(menuBtn.getAttribute("aria-expanded") !== "true"));
  sheet?.addEventListener("click", (e) => {
    if (e.target.closest("a")) setMenu(false);
  });
  window.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menuBtn?.getAttribute("aria-expanded") === "true") {
      setMenu(false);
      menuBtn.focus();
    }
  });
  window.addEventListener("resize", () => {
    if (window.innerWidth > 960) setMenu(false);
  });

  /* ---------------- copy buttons ---------------- */
  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch {
      const area = document.createElement("textarea");
      area.value = text;
      area.setAttribute("readonly", "");
      area.style.position = "fixed";
      area.style.opacity = "0";
      document.body.appendChild(area);
      area.select();
      let ok = false;
      try {
        ok = document.execCommand("copy");
      } catch {
        ok = false;
      }
      area.remove();
      return ok;
    }
  }

  document.addEventListener("click", async (e) => {
    const btn = e.target.closest("[data-copy]");
    if (!btn) return;
    const scope = btn.closest("[data-copy-scope]");
    const code = scope?.querySelector("pre code") || scope?.querySelector("pre");
    if (!code) return;
    const ok = await copyText(code.textContent);
    if (!ok) return;
    const label = btn.querySelector("span");
    if (label) {
      const old = label.textContent;
      label.textContent = L.copied;
      btn.classList.add("is-done");
      window.setTimeout(() => {
        label.textContent = old || L.copy;
        btn.classList.remove("is-done");
      }, 1600);
    }
  });

  /* ---------------- generic tabs (guide) ---------------- */
  document.querySelectorAll("[data-tabs]").forEach((tabs) => {
    if (tabs.hasAttribute("data-api-control")) return;
    const buttons = [...tabs.querySelectorAll("[data-tab]")];
    const panels = [...tabs.querySelectorAll("[data-panel]")];
    if (!buttons.length || !panels.length) return;
    const activate = (id) => {
      buttons.forEach((b) => {
        const on = b.dataset.tab === id;
        b.setAttribute("aria-selected", String(on));
        b.tabIndex = on ? 0 : -1;
      });
      panels.forEach((p) => p.classList.toggle("is-active", p.dataset.panel === id));
    };
    buttons.forEach((b) => {
      b.tabIndex = b.getAttribute("aria-selected") === "true" ? 0 : -1;
      b.addEventListener("click", () => activate(b.dataset.tab));
      b.addEventListener("keydown", (e) => {
        const i = buttons.indexOf(b);
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          const next = buttons[(i + 1) % buttons.length];
          next.focus();
          activate(next.dataset.tab);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          const prev = buttons[(i - 1 + buttons.length) % buttons.length];
          prev.focus();
          activate(prev.dataset.tab);
        }
      });
    });
  });

  /* ---------------- home preview tabs ---------------- */
  const preview = document.querySelector("[data-preview]");
  if (preview) {
    const tabs = [...preview.querySelectorAll("[data-preview-tab]")];
    const activate = (id) => {
      tabs.forEach((t) => {
        const on = t.dataset.previewTab === id;
        t.setAttribute("aria-selected", String(on));
        t.tabIndex = on ? 0 : -1;
      });
      preview.querySelectorAll("[data-preview-tab]").forEach((t) => {
        const panel = document.getElementById(`preview-panel-${t.dataset.previewTab}`);
        if (panel) panel.classList.toggle("is-active", t.dataset.previewTab === id);
      });
    };
    tabs.forEach((t) => {
      t.tabIndex = t.getAttribute("aria-selected") === "true" ? 0 : -1;
      t.addEventListener("click", () => activate(t.dataset.previewTab));
    });
  }

  /* ---------------- request tabs ---------------- */
  document.querySelectorAll(".code-tabs").forEach((tabs) => {
    const buttons = [...tabs.querySelectorAll("[data-req-tab]")];
    const owner = buttons[0]?.dataset.target?.replace(/-(curl|js|py)$/, "");
    if (!buttons.length || !owner) return;
    const panels = [...document.querySelectorAll(`[data-owner="${owner}"]`)].filter((p) =>
      p.hasAttribute("data-req-panel"),
    );
    const activate = (id) => {
      buttons.forEach((b) => {
        const on = b.dataset.reqTab === id;
        b.setAttribute("aria-selected", String(on));
        b.tabIndex = on ? 0 : -1;
      });
      panels.forEach((p) => {
        p.classList.toggle("is-active", p.dataset.owner === `${owner}-${id}`);
      });
    };
    buttons.forEach((b) => {
      b.tabIndex = b.getAttribute("aria-selected") === "true" ? 0 : -1;
      b.addEventListener("click", () => activate(b.dataset.reqTab));
      b.addEventListener("keydown", (e) => {
        const i = buttons.indexOf(b);
        if (e.key === "ArrowRight" || e.key === "ArrowDown") {
          e.preventDefault();
          const n = buttons[(i + 1) % buttons.length];
          n.focus();
          activate(n.dataset.reqTab);
        } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          const p = buttons[(i - 1 + buttons.length) % buttons.length];
          p.focus();
          activate(p.dataset.reqTab);
        }
      });
    });
  });

  /* ---------------- status tabs ---------------- */
  document.querySelectorAll(".status-tabs").forEach((tabs) => {
    const buttons = [...tabs.querySelectorAll("[data-status-tab]")];
    const owner = buttons[0]?.dataset.owner;
    if (!buttons.length || !owner) return;
    const panel = tabs.closest(".panel");
    const set = panel?.querySelector(`[data-status-set="${owner}"]`);
    if (!set) return;
    const activate = (status) => {
      buttons.forEach((b) => {
        const on = b.dataset.statusTab === status;
        b.setAttribute("aria-selected", String(on));
        b.tabIndex = on ? 0 : -1;
      });
      set.querySelectorAll("[data-status-panel]").forEach((p) => {
        p.classList.toggle("is-active", p.dataset.statusPanel === status);
      });
    };
    buttons.forEach((b) => {
      b.tabIndex = b.getAttribute("aria-selected") === "true" ? 0 : -1;
      b.addEventListener("click", () => activate(b.dataset.statusTab));
    });
  });

  /* ---------------- base URL + platform filter ---------------- */
  const control = document.querySelector("[data-api-control]");
  const baseInput = document.querySelector("[data-base-url]");
  const platformButtons = control ? [...control.querySelectorAll("[data-api-platform]")] : [];
  const defaults = { paper: "http://127.0.0.1:8765", velocity: "http://127.0.0.1:8766" };
  let platform = "paper";

  function replaceText(root, from, to) {
    const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    for (const node of nodes) {
      if (node.nodeValue.includes(from)) node.nodeValue = node.nodeValue.replaceAll(from, to);
    }
  }

  function applyBase(next) {
    document.querySelectorAll("pre code").forEach((code) => {
      const old = code.dataset.baseValue;
      if (!old) {
        if (code.textContent.includes("{{BASE}}")) {
          code.dataset.baseValue = next;
          replaceText(code, "{{BASE}}", next);
        }
      } else if (old !== next) {
        replaceText(code, old, next);
        code.dataset.baseValue = next;
      }
    });
  }

  function setPlatform(next, updateUrl = true) {
    platform = next === "velocity" ? "velocity" : "paper";
    document.body.dataset.platform = platform;
    platformButtons.forEach((b) => {
      const on = b.dataset.apiPlatform === platform;
      b.setAttribute("aria-selected", String(on));
      b.tabIndex = on ? 0 : -1;
    });

    const cards = [...document.querySelectorAll("#api-groups .endpoint")];
    let visible = 0;
    let routes = 0;
    cards.forEach((card) => {
      const list = (card.dataset.platforms || "").split(" ");
      const on = list.includes(platform);
      card.hidden = !on;
      if (on) {
        visible += 1;
        if (card.closest("[data-group=health]") === null) routes += 1;
      }
    });
    document.querySelectorAll("#api-groups [data-group]").forEach((group) => {
      const any = [...group.querySelectorAll(".endpoint")].some((c) => !c.hidden);
      group.hidden = !any;
    });

    const base = localStorage.getItem(`netra-base-${platform}`) || defaults[platform];
    if (baseInput) baseInput.value = base;
    applyBase(base);

    const count = document.querySelector("[data-api-count]");
    if (count) count.textContent = L.showing(platform === "paper" ? L.paper : L.velocity, routes);

    if (updateUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set("platform", platform);
      history.replaceState({}, "", url);
    }
    document.dispatchEvent(new CustomEvent("netra:platform", { detail: { platform } }));
  }

  if (control) {
    const query = new URLSearchParams(window.location.search).get("platform");
    const initial = query === "velocity" ? "velocity" : query === "paper" ? "paper" : "paper";
    platformButtons.forEach((b) => {
      b.addEventListener("click", () => setPlatform(b.dataset.apiPlatform));
      b.addEventListener("keydown", (e) => {
        const i = platformButtons.indexOf(b);
        if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "ArrowLeft" || e.key === "ArrowUp") {
          e.preventDefault();
          const dir = e.key === "ArrowRight" || e.key === "ArrowDown" ? 1 : -1;
          const next = platformButtons[(i + dir + platformButtons.length) % platformButtons.length];
          next.focus();
          setPlatform(next.dataset.apiPlatform);
        }
      });
    });
    baseInput?.addEventListener("input", () => {
      const value = baseInput.value.trim().replace(/\/+$/, "") || defaults[platform];
      localStorage.setItem(`netra-base-${platform}`, value);
      applyBase(value);
      document.dispatchEvent(new CustomEvent("netra:base", { detail: { base: value } }));
    });
    setPlatform(initial, false);
    if (query) setPlatform(initial, false);
  } else {
    const query = new URLSearchParams(window.location.search).get("platform");
    if (query === "velocity") document.body.dataset.platform = "velocity";
  }

  /* ---------------- scroll spy ---------------- */
  const links = [...document.querySelectorAll(".sidebar a[href^='#']")];
  if (links.length) {
    const map = new Map();
    links.forEach((a) => {
      const id = decodeURIComponent(a.getAttribute("href").slice(1));
      if (id) map.set(id, a);
    });
    let current = null;
    const setCurrent = (id) => {
      if (id === current) return;
      current = id;
      links.forEach((a) => a.removeAttribute("aria-current"));
      const a = map.get(id);
      if (a) a.setAttribute("aria-current", "true");
    };
    const targets = [...map.keys()]
      .map((id) => document.getElementById(id))
      .filter(Boolean);
    if ("IntersectionObserver" in window) {
      const seen = new Map();
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => seen.set(entry.target.id, entry));
          const visible = [...seen.values()]
            .filter((e) => e.isIntersecting)
            .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
          if (visible[0]) setCurrent(visible[0].target.id);
        },
        { rootMargin: "-15% 0px -70% 0px", threshold: [0, 1] },
      );
      targets.forEach((t) => io.observe(t));
    }
  }

  /* ---------------- search ---------------- */
  const dialog = document.querySelector("[data-search-dialog]");
  const input = document.querySelector("[data-search-input]");
  const results = document.querySelector("[data-search-results]");
  const searchButtons = [...document.querySelectorAll("[data-search-open]")];
  let data = [];
  let trigger = null;
  let items = [];
  let active = -1;

  try {
    const node = document.getElementById("search-data");
    data = node ? JSON.parse(node.textContent) : [];
  } catch {
    data = [];
  }

  function openSearch(source) {
    if (!dialog) return;
    trigger = source || document.activeElement;
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
    document.body.style.overflow = "hidden";
    input.value = "";
    render("");
    window.setTimeout(() => input.focus(), 20);
  }

  function closeSearch() {
    if (!dialog) return;
    if (typeof dialog.close === "function") dialog.close();
    else dialog.removeAttribute("open");
    document.body.style.overflow = "";
    if (trigger && typeof trigger.focus === "function") trigger.focus();
  }

  function score(item, q) {
    const hay = `${item.t} ${item.d} ${item.k} ${item.p}`.toLowerCase();
    const tokens = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!tokens.length) return 1;
    let s = 0;
    for (const token of tokens) {
      const inTitle = item.t.toLowerCase().includes(token);
      const inDesc = item.d.toLowerCase().includes(token);
      const inKey = item.k.toLowerCase().includes(token);
      if (!inTitle && !inDesc && !inKey) return 0;
      if (inTitle) s += 6;
      if (inKey) s += 3;
      if (inDesc) s += 1;
    }
    return s;
  }

  function render(q) {
    if (!results) return;
    const query = q.trim();
    results.innerHTML = "";
    items = [];
    active = -1;
    if (!query) {
      const p = document.createElement("p");
      p.className = "search-dialog__hint";
      p.textContent = L.empty;
      results.appendChild(p);
      return;
    }
    const matched = data
      .map((item) => ({ item, s: score(item, query) }))
      .filter((x) => x.s > 0)
      .sort((a, b) => b.s - a.s)
      .slice(0, 18)
      .map((x) => x.item);

    if (!matched.length) {
      const p = document.createElement("p");
      p.className = "search-dialog__hint";
      p.textContent = L.noResults;
      results.appendChild(p);
      return;
    }

    const head = document.createElement("p");
    head.className = "search-dialog__hint";
    head.style.padding = "6px 10px";
    head.textContent = L.results(matched.length);
    results.appendChild(head);

    matched.forEach((item, i) => {
      const a = document.createElement("a");
      a.className = "search-result";
      a.href = item.h;
      a.innerHTML = "";
      const page = document.createElement("span");
      page.className = "search-result__page";
      page.textContent = item.p;
      const title = document.createElement("span");
      title.className = "search-result__title";
      title.textContent = item.t;
      const desc = document.createElement("span");
      desc.className = "search-result__desc";
      desc.textContent = item.d;
      a.append(page, title, desc);
      a.addEventListener("click", () => closeSearch());
      results.appendChild(a);
      items.push(a);
    });
  }

  function move(delta) {
    if (!items.length) return;
    active = (active + delta + items.length) % items.length;
    items.forEach((a, i) => a.setAttribute("aria-selected", String(i === active)));
    items[active].focus();
  }

  searchButtons.forEach((b) => b.addEventListener("click", () => openSearch(b)));
  input?.addEventListener("input", () => render(input.value));
  input?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      move(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      move(-1);
    } else if (e.key === "Enter") {
      e.preventDefault();
      if (items.length) window.location.href = items[active >= 0 ? active : 0].href;
    } else if (e.key === "Escape") {
      e.preventDefault();
      closeSearch();
    }
  });
  results?.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      move(1);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      move(-1);
    }
  });
  document.querySelector("[data-search-close]")?.addEventListener("click", closeSearch);
  dialog?.addEventListener("click", (e) => {
    if (e.target === dialog) closeSearch();
  });
  dialog?.addEventListener("close", () => {
    document.body.style.overflow = "";
  });
  window.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      openSearch(document.activeElement);
    }
  });
})();

/* ---------------- v2: theme, progress, reveals, parallax ---------------- */
(() => {
  "use strict";
  const root = document.documentElement;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
  const lang = window.__NETRA_LANG__ || "en";

  /* theme */
  const themeMeta = document.querySelector('meta[name="theme-color"]');
  function syncTheme() {
    const dark = root.dataset.theme === "dark";
    if (themeMeta) themeMeta.setAttribute("content", dark ? "#141110" : "#fff8e0");
    document.querySelectorAll("[data-theme-toggle]").forEach((b) => {
      b.setAttribute("aria-pressed", String(dark));
      b.setAttribute("aria-label", dark
        ? (lang === "en" ? "Switch to light mode" : "بدّل إلى الوضع الفاتح")
        : (lang === "en" ? "Switch to dark mode" : "بدّل إلى الوضع الداكن"));
    });
    const sheetBtn = document.querySelector(".nav__sheet [data-theme-toggle]");
    if (sheetBtn) sheetBtn.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" aria-hidden="true">${dark ? '<path d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11Z"/>' : '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>'}</svg> ${lang === "en" ? "Theme" : "الوضع"}`;
  }
  async function toggleTheme() {
    root.classList.add("theme-changing");
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    root.dataset.theme = next;
    try { localStorage.setItem("netra-theme", next); } catch {}
    syncTheme();
    window.setTimeout(() => root.classList.remove("theme-changing"), 60);
  }
  syncTheme();
  document.querySelectorAll("[data-theme-toggle]").forEach((b) => b.addEventListener("click", toggleTheme));

  /* scroll progress + nav state */
  const bar = document.querySelector("[data-progress]");
  const nav = document.querySelector(".nav");
  let raf = 0;
  function onScroll() {
    raf = 0;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
    if (bar) bar.style.transform = `scaleX(${p})`;
    if (nav) nav.classList.toggle("is-scrolled", window.scrollY > 8);
    parallax();
  }
  window.addEventListener("scroll", () => { if (!raf) raf = requestAnimationFrame(onScroll); }, { passive: true });

  /* reveals */
  const reveals = [...document.querySelectorAll(".m-reveal")];
  if (reduce || !("IntersectionObserver" in window)) {
    reveals.forEach((el) => el.classList.add("is-in"));
  } else {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
    window.setTimeout(() => reveals.forEach((el) => el.classList.add("is-in")), 4200);
  }

  /* count up */
  const counters = [...document.querySelectorAll("[data-count]")];
  function count(el) {
    if (el.dataset.counted) return;
    el.dataset.counted = "1";
    const target = Math.max(0, parseInt(el.dataset.count || "0", 10));
    const suffix = el.dataset.suffix || "";
    if (reduce || target === 0) { el.textContent = target + suffix; return; }
    const start = performance.now();
    const duration = 900;
    function tick(now) {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      el.textContent = Math.round(target * eased) + suffix;
      if (p < 1) requestAnimationFrame(tick);
      else el.textContent = target + suffix;
    }
    requestAnimationFrame(tick);
  }
  if ("IntersectionObserver" in window) {
    const cio = new IntersectionObserver((entries) => {
      entries.forEach((e) => { if (e.isIntersecting) { count(e.target); cio.unobserve(e.target); } });
    }, { threshold: 0.5 });
    counters.forEach((el) => cio.observe(el));
  } else counters.forEach(count);

  /* scroll parallax */
  const scenes = [...document.querySelectorAll("[data-parallax-scene]")];
  function parallax() {
    if (reduce) return;
    scenes.forEach((scene) => {
      const img = scene.querySelector("[data-parallax-bg]");
      if (!img) return;
      const r = scene.getBoundingClientRect();
      if (r.bottom < -100 || r.top > window.innerHeight + 100) return;
      const offset = (r.top / window.innerHeight - 0.5) * -46;
      img.style.setProperty("--py", `${offset.toFixed(1)}px`);
    });
  }
  parallax();

  /* mouse tilt on the hero console */
  if (fine && !reduce) {
    document.querySelectorAll("[data-tilt]").forEach((el) => {
      const wrap = el.closest(".m-hero__side") || el;
      wrap.addEventListener("pointermove", (e) => {
        const r = wrap.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.setProperty("--rx", `${(-y * 4).toFixed(2)}deg`);
        el.style.setProperty("--ry", `${(x * 5).toFixed(2)}deg`);
      });
      wrap.addEventListener("pointerleave", () => {
        el.style.setProperty("--rx", "0deg");
        el.style.setProperty("--ry", "0deg");
      });
    });
  }

  /* envelope field tracing */
  document.querySelectorAll("[data-field-target]").forEach((btn) => {
    const name = btn.dataset.fieldTarget;
    const line = document.querySelector(`[data-field-line="${name}"]`);
    if (!line) return;
    const on = () => line.classList.add("is-hot");
    const off = () => line.classList.remove("is-hot");
    btn.addEventListener("mouseenter", on);
    btn.addEventListener("focus", on);
    btn.addEventListener("mouseleave", off);
    btn.addEventListener("blur", off);
  });

  /* spotlight in the dark section */
  const spot = document.querySelector("[data-spotlight]");
  if (spot && fine && !reduce) {
    spot.addEventListener("pointermove", (e) => {
      const r = spot.getBoundingClientRect();
      spot.style.setProperty("--mx", `${e.clientX - r.left}px`);
      spot.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  }

  onScroll();
})();

/* ---------------- API playground (simulated) ---------------- */
(() => {
  "use strict";
  const play = document.querySelector("[data-playground]");
  if (!play) return;
  const dataNode = document.getElementById("playground-data");
  const select = play.querySelector("[data-play-route]");
  const send = play.querySelector("[data-play-send]");
  const curl = play.querySelector("[data-play-curl]");
  const response = play.querySelector("[data-play-response]");
  const status = play.querySelector("[data-play-status]");
  const baseLabel = play.querySelector("[data-play-base]");
  const baseInput = document.querySelector("[data-base-url]");
  let rows = [];
  try { rows = dataNode ? JSON.parse(dataNode.textContent) : []; } catch { rows = []; }
  let sending = false;

  const esc = (s) => String(s).replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;").replaceAll('"', "&quot;");

  function jsonHL(value) {
    const text = JSON.stringify(value, null, 2);
    let out = "";
    let last = 0;
    const re = /("(?:\\.|[^"\\])*")(\s*:)?|\b(true|false|null)\b|(-?\d+(?:\.\d+)?)/g;
    for (const m of text.matchAll(re)) {
      out += esc(text.slice(last, m.index));
      if (m[1] && m[2]) out += `<span class="tok-key">${esc(m[1])}</span><span class="tok-punc">${esc(m[2])}</span>`;
      else if (m[1]) out += `<span class="tok-str">${esc(m[1])}</span>`;
      else if (m[3]) out += `<span class="${m[3] === "null" ? "tok-null" : "tok-bool"}">${m[3]}</span>`;
      else if (m[4]) out += `<span class="tok-num">${m[4]}</span>`;
      last = m.index + m[0].length;
    }
    out += esc(text.slice(last));
    return out;
  }

  function shellHL(code) {
    let out = "";
    let last = 0;
    const re = /(#[^\n]*)|("(?:\\.|[^"\\])*")|(\$[A-Za-z_][A-Za-z0-9_]*)|(--?[A-Za-z][\w-]*)|(\bcurl\b)/g;
    for (const m of code.matchAll(re)) {
      out += esc(code.slice(last, m.index));
      const cls = m[1] ? "tok-comment" : m[2] ? "tok-str" : m[3] ? "tok-num" : m[4] ? "tok-flag" : "tok-key";
      out += `<span class="${cls}">${esc(m[0])}</span>`;
      last = m.index + m[0].length;
    }
    out += esc(code.slice(last));
    return out;
  }

  function platform() {
    return document.body.dataset.platform === "velocity" ? "velocity" : "paper";
  }

  function base() {
    return (baseInput?.value || (platform() === "velocity" ? "http://127.0.0.1:8766" : "http://127.0.0.1:8765")).replace(/\/+$/, "");
  }

  function current() {
    return rows.find((r) => r.id === select.value) || rows[0];
  }

  function renderRequest() {
    const row = current();
    if (!row) return;
    const auth = row.auth ? ' \\\n  --header "Authorization: Bearer $NETRA_KEY"' : "";
    const code = `curl --silent --show-error${auth} \\\n  "${base()}${row.path}"`;
    if (curl) curl.innerHTML = shellHL(code);
    if (baseLabel) baseLabel.textContent = base();
  }

  function updateRoutes() {
    if (!select) return;
    const p = platform();
    const keep = select.value;
    const list = rows.filter((r) => r.platforms.includes(p));
    select.innerHTML = "";
    list.forEach((r) => {
      const o = document.createElement("option");
      o.value = r.id;
      o.textContent = r.path;
      select.appendChild(o);
    });
    if (list.some((r) => r.id === keep)) select.value = keep;
    renderRequest();
    if (status) { status.className = "m-playground__status"; status.textContent = "Idle"; }
    if (response) response.textContent = "Press Send request to preview the payload.";
  }

  function sendRequest() {
    if (sending) return;
    const row = current();
    if (!row) return;
    sending = true;
    play.classList.add("is-sending");
    if (send) { send.disabled = true; send.textContent = "Sending…"; }
    if (status) { status.className = "m-playground__status is-sending"; status.textContent = "Sending"; }
    if (response) response.innerHTML = '<span class="m-skeleton">Contacting the snapshot…</span>';
    renderRequest();
    window.setTimeout(() => {
      const now = new Date().toISOString();
      const body = JSON.parse(JSON.stringify(row.body));
      if (body.meta) {
        body.meta.generatedAt = now;
        body.meta.dataAgeMs = 120 + Math.floor(Math.random() * 760);
        body.meta.freshness = "FRESH";
      }
      if (response) response.innerHTML = jsonHL(body);
      if (status) { status.className = "m-playground__status is-ok"; status.textContent = "200 OK"; }
      if (send) { send.disabled = false; send.textContent = "Send request"; }
      play.classList.remove("is-sending");
      sending = false;
    }, 720);
  }

  select?.addEventListener("change", renderRequest);
  send?.addEventListener("click", sendRequest);
  baseInput?.addEventListener("input", renderRequest);
  document.addEventListener("netra:platform", updateRoutes);
  document.addEventListener("netra:base", renderRequest);
  updateRoutes();
})();

/* ---------------- page feedback ---------------- */
(() => {
  "use strict";
  const box = document.querySelector("[data-feedback]");
  if (!box) return;
  const key = `netra-feedback:${location.pathname}`;
  const actions = box.querySelector("[data-feedback-actions]");
  const thanks = box.querySelector("[data-feedback-thanks]");
  const done = (() => { try { return localStorage.getItem(key); } catch { return null; } })();
  if (done) {
    actions.hidden = true;
    thanks.hidden = false;
  }
  box.querySelectorAll("[data-feedback-value]").forEach((b) => {
    b.addEventListener("click", () => {
      try { localStorage.setItem(key, b.dataset.feedbackValue); } catch {}
      actions.hidden = true;
      thanks.hidden = false;
    });
  });
})();
