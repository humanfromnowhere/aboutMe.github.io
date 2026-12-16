/* Language-independent data: contact details, links and project metadata. */
const GITHUB = "https://github.com/";

window.CONFIG = {
  email: "dilge.nisa@ustuntas.net",
  links: {
    linkedin: "https://linkedin.com/in/dilge-nisa-ustuntas",
    github: GITHUB + "humanfromnowhere",
    hrRepo: GITHUB + "humanfromnowhere/hr-project",
  },
  sections: ["experience", "projects", "education", "contact"],
  // Same order as the "projects" list in js/i18n/*.js.
  // status: translation key shown under the card; url turns it into a link.
  projects: [
    {
      category: "software",
      status: "code",
      url: GITHUB + "humanfromnowhere/discoverprojesi",
      wide: true,
    },
    { category: "software", status: "secret", wide: true },
    { category: "software", status: "code", url: GITHUB + "serbeii/cmpe232-project" },
    { category: "software", status: "code", url: GITHUB + "humanfromnowhere/hr-project" },
    { category: "games", status: "ongoing" },
    { category: "games", status: "play", url: "https://mbcalico.itch.io/apart" },
    { category: "games", status: "watch", url: "https://www.youtube.com/watch?v=nxlQH7N0T30" },
    { category: "games" },
  ],
  // Same order as the "filters" list in js/i18n/*.js; null shows everything.
  filters: [null, "software", "games"],
};
