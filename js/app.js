/* Renders the page from js/i18n/*.js and js/config.js, and handles interaction. */
(() => {
  const { I18N, CONFIG } = window;
  const $ = (selector) => document.querySelector(selector);
  const $$ = (selector) => [...document.querySelectorAll(selector)];

  // Storage can be unavailable (private mode, sandboxed frames).
  const storage = {
    get(key) {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, value);
      } catch {
        /* keep working without it */
      }
    },
  };

  const state = {
    lang: storage.get("lang") === "en" ? "en" : "tr",
    layer: 6, // operating system
    filter: 0, // all projects
  };

  const text = () => I18N[state.lang];

  const link = (url, label, className = "") =>
    `<a class="${className}" href="${url}" target="_blank" rel="noopener">${label}</a>`;

  const rows = (items) =>
    items
      .map(([title, detail]) => `<div class="row">${title}<span>${detail}</span></div>`)
      .join("");

  function renderHeader() {
    const t = text();
    document.documentElement.lang = state.lang;
    document.title = t.title;
    $("#nav").innerHTML = t.nav
      .map((label, i) => `<a href="#${CONFIG.sections[i]}">${label}</a>`)
      .join("");
    $("#lang").textContent = t.langBtn;
    renderThemeButton();
  }

  function renderThemeButton() {
    const isDark = document.documentElement.dataset.theme === "dark";
    $("#theme").textContent = isDark ? text().light : text().dark;
  }

  function renderIntro() {
    const t = text();
    $("#intro").innerHTML = `
      <h1>Dilge Nisa Üstüntaş</h1>
      <p class="role">${t.role}</p>
      ${t.intro.map((paragraph) => `<p class="lead">${paragraph}</p>`).join("")}
      <div class="cta">
        <a class="btn main" href="#contact">${t.cta1}</a>
        ${link(CONFIG.links.linkedin, "LinkedIn", "btn")}
        ${link(CONFIG.links.github, "GitHub", "btn")}
      </div>`;
  }

  function renderStack() {
    const t = text();
    $("#stackTitle").textContent = t.stackTitle;
    $("#stackHint").textContent = t.stackHint;
    $("#layers").innerHTML = t.layers
      .map(([name, note, , skills], i) => {
        const suffix = note ? `<small>(${note})</small>` : "";
        const preview = skills
          .slice(0, 2)
          .map((s) => s.replace(/ \(.*/, ""))
          .join(", ");
        return `<button class="layer" style="--c:var(--l${i + 1})" data-layer="${i}">
          <span>${name} ${suffix}</span><small>${preview}</small>
        </button>`;
      })
      .join("");
    renderLayerDetail();
  }

  function renderLayerDetail() {
    const [name, , description, skills] = text().layers[state.layer];
    $$(".layer").forEach((button, i) => button.setAttribute("aria-pressed", i === state.layer));
    $("#detail").innerHTML = `
      <h3>${name}</h3>
      <p>${description}</p>
      <div class="chips">${skills.map((s) => `<span>${s}</span>`).join("")}</div>`;
  }

  function renderExperience() {
    const t = text();
    const openStates = $$("#jobs details").map((d) => d.open);
    $("#jobs").innerHTML = t.jobs
      .map(([period, role, company, duties], i) => {
        const isOpen = openStates.length ? openStates[i] : i === 0;
        const repo = company === "JFORCE" ? `<li>${link(CONFIG.links.hrRepo, t.code)}</li>` : "";
        return `<details ${isOpen ? "open" : ""}>
          <summary><time>${period}</time><div><h3>${role}</h3><em>${company}</em></div></summary>
          <ul>${duties.map((d) => `<li>${d}</li>`).join("")}${repo}</ul>
        </details>`;
      })
      .join("");
  }

  function renderProjects() {
    const t = text();
    const category = CONFIG.filters[state.filter];

    $("#filters").innerHTML = t.filters
      .map(
        (label, i) =>
          `<button data-filter="${i}" aria-pressed="${i === state.filter}">${label}</button>`,
      )
      .join("");

    $("#cards").classList.toggle("filtered", category !== null);
    $("#cards").innerHTML = t.projects
      .map(([name, kind, description], i) => ({ name, kind, description, ...CONFIG.projects[i] }))
      .filter((p) => category === null || p.category === category)
      .map((p) => {
        const label = p.status ? t[p.status] : "";
        const footer = label ? `<p class="foot">${p.url ? link(p.url, label) : label}</p>` : "";
        return `<article class="card ${p.category}${p.wide ? " big" : ""}">
          <h3>${p.name}</h3><p class="kind">${p.kind}</p><p>${p.description}</p>${footer}
        </article>`;
      })
      .join("");
  }

  function renderEducation() {
    const t = text();
    $("#edu").innerHTML = [
      [t.edu, t.schools],
      [t.cert, t.certs],
      [t.langs, t.langList],
      [t.more, t.extra],
    ]
      .map(([heading, items]) => `<div><h3>${heading}</h3>${rows(items)}</div>`)
      .join("");
  }

  function renderContact() {
    const t = text();
    $("#reach").innerHTML = `
      <p>${t.reach}</p>
      <div class="contact">
        <span class="mail">${CONFIG.email}</span>
        <button class="btn main" id="copy">${t.copy}</button>
      </div>
      <div class="contact">
        ${link(CONFIG.links.linkedin, "LinkedIn")}
        ${link(CONFIG.links.github, "GitHub")}
      </div>`;
  }

  function render() {
    renderHeader();
    renderIntro();
    renderStack();
    renderExperience();
    renderProjects();
    renderEducation();
    renderContact();
    CONFIG.sections.forEach((id, i) => ($(`#${id} h2`).textContent = text().h[i]));
  }

  async function copyEmail(button) {
    try {
      await navigator.clipboard.writeText(CONFIG.email);
      button.textContent = text().copied;
    } catch {
      button.textContent = text().select;
    }
  }

  function toggleTheme() {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    storage.set("theme", root.dataset.theme);
    renderThemeButton();
  }

  function toggleLanguage() {
    state.lang = state.lang === "tr" ? "en" : "tr";
    storage.set("lang", state.lang);
    render();
  }

  function handleClick(event) {
    const button = event.target.closest("button");
    if (!button) return;

    if (button.dataset.layer) {
      state.layer = Number(button.dataset.layer);
      renderLayerDetail();
    } else if (button.dataset.filter) {
      state.filter = Number(button.dataset.filter);
      renderProjects();
      $(`[data-filter="${state.filter}"]`).focus();
    } else if (button.id === "lang") {
      toggleLanguage();
    } else if (button.id === "theme") {
      toggleTheme();
    } else if (button.id === "copy") {
      copyEmail(button);
    }
  }

  // Underlines the nav link of the section currently on screen.
  function watchSections() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries
          .filter((entry) => entry.isIntersecting)
          .forEach((entry) => {
            $$("#nav a").forEach((a) => a.classList.toggle("on", a.hash === `#${entry.target.id}`));
          });
      },
      { rootMargin: "-30% 0px -60% 0px" },
    );
    CONFIG.sections.forEach((id) => observer.observe($(`#${id}`)));
  }

  const prefersDark = matchMedia("(prefers-color-scheme: dark)").matches;
  document.documentElement.dataset.theme = storage.get("theme") || (prefersDark ? "dark" : "light");

  document.addEventListener("click", handleClick);
  render();
  watchSections();
})();
