/* Question and answer panel. Answers are prepared in js/i18n/*.js; nothing is sent anywhere. */
(() => {
  const toggle = document.querySelector("#assistantToggle");
  const panel = document.querySelector("#assistant");
  const log = document.querySelector("#assistantLog");
  const questions = document.querySelector("#assistantQuestions");
  const closeButton = document.querySelector("#assistantClose");

  const text = () => window.I18N[document.documentElement.lang].assistant;

  function addMessage(content, className) {
    const message = document.createElement("p");
    message.className = className;
    message.textContent = content;
    log.append(message);
    return message;
  }

  // Also runs on language change, which clears the conversation.
  function render() {
    const t = text();
    toggle.textContent = t.button;
    closeButton.textContent = t.close;
    document.querySelector("#assistantTitle").textContent = t.title;
    log.replaceChildren();
    addMessage(t.hint, "answer");
    questions.replaceChildren(
      ...t.items.map(({ q, a }) => {
        const button = document.createElement("button");
        button.type = "button";
        button.textContent = q;
        button.addEventListener("click", () => {
          const asked = addMessage(q, "question");
          addMessage(a, "answer");
          log.scrollTop = asked.offsetTop - log.offsetTop;
        });
        return button;
      }),
    );
  }

  function setOpen(open) {
    panel.hidden = !open;
    toggle.hidden = open;
    toggle.setAttribute("aria-expanded", open);
    (open ? closeButton : toggle).focus();
  }

  toggle.addEventListener("click", () => setOpen(true));
  closeButton.addEventListener("click", () => setOpen(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) setOpen(false);
  });
  new MutationObserver(render).observe(document.documentElement, { attributeFilter: ["lang"] });
  render();
})();
